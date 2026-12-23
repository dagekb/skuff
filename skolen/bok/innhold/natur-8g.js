/* Naturfag 8, kapittel 7: Jorda. Skiferbiten hentes og undersøkes torsdag 15. april 2027.
   Bladet i skiferen er fra et løvtre. Britisk kull er omtrent 300 mill. år, og da fantes det ikke løvtrær. Kullet ved Longyearbyen er omtrent 60 mill. år.
   Kull med løvblad finnes også på Færøyene, Island og Grønland, så bladet alene avgjør det ikke. Regnskapet til rederiet gjør resten: siste kulltur til Longyear City i september 1918.
   Svalbard: nær ekvator for ca. 360–390 mill. år siden, rundt 75° N for 60 mill. år siden, 78° N i dag. 75° · 111 km = 8300 km på 310 mill. år = 2,7 cm i året. */
{
const { S, SJO, DYP, BLEK, RUST, KALK, GUL, GRONN, ROD, BLA, GRA, BUNN, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, vrakplan } = BOKER["natur-8"].v;

const seri3 = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const bladfossil = () => { const r = terning(31); return fig(640, 300, P("M40 214C60 120 96 58 190 38C300 14 420 24 520 60C586 92 612 150 596 204C580 252 500 270 400 276C270 286 120 290 70 260C48 246 38 232 40 214Z", "#5b616b", 3) + P("M40 214C48 236 60 246 84 252C200 276 400 262 500 244C560 232 590 220 597 200C594 252 520 268 400 276C270 286 120 290 70 260C48 246 38 232 40 214Z", "#3f444d", 1.4) + seri(40, () => { const x = 90 + r() * 460, y = 60 + r() * 170; return strek(`M${rd(x)} ${rd(y)}h${rd(8 + r() * 30)}`, "#767d88", 1.4); })
  + G(330, 146, 1, P("M-172 6C-130 -52 -40 -84 40 -66C98 -52 140 -22 166 4C136 38 84 64 26 68C-50 74 -128 50 -172 6Z", "#2d3037", 2.6) + strek("M-206 14C-120 4 40 2 166 4", "#a9afb8", 3.4) + seri(6, i => { const x = -128 + i * 42; return strek(`M${x} 5C${x + 16} -${16 + i * 3} ${x + 34} -${30 + (i < 4 ? i * 6 : 24 - (i - 3) * 6)} ${x + 48} -${36 + (i < 4 ? i * 6 : 24 - (i - 3) * 9)}M${x} 5C${x + 16} ${16 + i * 3} ${x + 32} ${28 + (i < 4 ? i * 6 : 24 - (i - 3) * 6)} ${x + 44} ${32 + (i < 4 ? i * 6 : 24 - (i - 3) * 10)}`, "#a9afb8", 2); }) + seri(12, i => strek(`M${-108 + i * 21} ${i % 2 ? -16 : 18}l12 ${i % 2 ? -5 : 5}l4 ${i % 2 ? -12 : 11}`, "#7e858f", 1.2)), -6)
  + strek("M446 238H546M446 230v16M546 230v16", "#fff", 3) + TX(496, 224, "2 cm", { s: 20, f: "#fff" }), "En mørk skiferbit med avtrykk av et bredt blad. Midtnerven og sidenervene er tydelige", 560); };
/* ---------- Magnetiske striper ---------- */
const striper = () => { const f = ["#e2835f", "#f4e9d2"], b = [26, 40, 34, 52, 44, 56]; let u = "", vh = 320, hh = 320; b.forEach((w, i) => { const c = f[i % 2]; u += R(vh - w, 60, w, 92, c, 0, 1.4) + R(hh, 60, w, 92, c, 0, 1.4); vh -= w; hh += w; }); return fig(640, 262, R(vh, 0, hh - vh, 60, "#8dbfd6", 0, 0) + u + P(`M${vh} 152H${hh}V204H${vh}Z`, "#c9875f", 1.8) + P("M300 204L316 60H324L340 204Z", "#d9412c", 1.6) + P("M290 60L320 42L350 60Z", "#6f6a62", 1.8) + pil(270, 24, 150, 24, S, 4) + pil(370, 24, 490, 24, S, 4) + TX(320, 30, "ryggen", { s: 19 }) + TX(vh + 6, 176, "eldst", { s: 19, a: "start" }) + TX(hh - 6, 176, "eldst", { s: 19, a: "end" }) + TX(246, 176, "yngst", { s: 19 }) + TX(394, 176, "yngst", { s: 19 }) + R(86, 224, 24, 22, f[0], 0, 1.6) + TX(120, 241, "magnetisk nord som i dag", { s: 18, a: "start", v: 500 }) + R(370, 224, 24, 22, f[1], 0, 1.6) + TX(404, 241, "motsatt vei", { s: 18, a: "start", v: 500 }), "Snitt av havbunnen på begge sider av en midthavsrygg. Stripene i havbunnen har annenhver magnetisk retning og er speilbilder av hverandre. Eldst er lengst fra ryggen", 580); };
const alder = () => diagram({ b: 560, h: 290, x: [-1000, 1000, 500], y: [0, 100, 25], xn: "avstand fra ryggen (km)", yn: "alder på havbunnen (mill. år)", serier: [{ p: [[-1000, 99], [-800, 81], [-600, 58], [-400, 41], [-200, 19], [0, 0], [200, 21], [400, 39], [600, 61], [800, 79], [1000, 101]], f: BLA, glatt: false }], alt: "Alderen er null ved ryggen og øker jevnt til omtrent 100 millioner år på 1000 kilometers avstand på begge sider", maks: 520 });
const gpsgraf = () => { const r = terning(18); return diagram({ b: 560, h: 290, x: [2005, 2025, 5], y: [0, 40, 10], xn: "år", yn: "økt avstand siden 2005 (cm)", xt: v => v, serier: [{ p: seri3(21, i => [2005 + i, Math.max(0, Math.round((i * 1.9 + (r() - .5) * 1.6) * 10) / 10)]), f: ROD, linje: false }], ekstra: (X, Y) => strek(`M${X(2005)} ${Y(0)}L${X(2025)} ${Y(38)}`, S, 2, 'stroke-dasharray="7 6"'), alt: "Tjueen punkter som ligger nesten på en rett linje, fra 0 i 2005 til omtrent 38 centimeter i 2025", maks: 520 }); };
/* ---------- Svalbards reise nordover ---------- */
const reisen = () => { const X0 = 66, Y0 = 312, r0 = 286, p = g => [X0 + r0 * Math.cos(g * Math.PI / 180), Y0 - r0 * Math.sin(g * Math.PI / 180)]; let u = P(`M${X0} ${Y0}L${X0 + r0} ${Y0}A${r0} ${r0} 0 0 0 ${X0} ${Y0 - r0}Z`, "#bcdcea") + P(`M${X0} ${Y0}L${rd(p(23)[0])} ${rd(p(23)[1])}A${r0} ${r0} 0 0 1 ${X0 + r0} ${Y0}Z`, "#f6dca0", 0) + P(`M${X0} ${Y0}L${rd(p(66)[0])} ${rd(p(66)[1])}A${r0} ${r0} 0 0 0 ${X0} ${Y0 - r0}Z`, "#eef6fa", 0); u += [30, 60].map(g => strek(`M${X0} ${Y0}L${rd(p(g)[0])} ${rd(p(g)[1])}`, S, 1.2, 'stroke-dasharray="4 6" opacity=".6"')).join("") + P(`M${X0} ${Y0}L${X0 + r0} ${Y0}A${r0} ${r0} 0 0 0 ${X0} ${Y0 - r0}Z`, "none", 2.4) + TX(X0 + 120, Y0 - 14, "tropene", { s: 18 }) + TX(X0 + 52, Y0 - 194, "Arktis", { s: 18 });
  const a = q => { const [x, y] = p(q); return [x, y]; }, R2 = r0 + 14, b = g => `${rd(X0 + R2 * Math.cos(g * Math.PI / 180))} ${rd(Y0 - R2 * Math.sin(g * Math.PI / 180))}`; u += strek(`M${b(6)}A${R2} ${R2} 0 0 0 ${b(71)}`, ROD, 4); const [e1, e2] = b(70).split(" ").map(Number); u += pil(e1 + 9, e2 + 3.4, e1 - 9, e2 - 3, ROD, 4);
  u += [[3, "for 360–390 mill. år siden:\nnær ekvator"], [75, "for 60 mill. år siden:\nomtrent 75° nord"], [78, ""]].map(([g, t], i) => { const [x, y] = a(g); return C(x, y, 9, i === 2 ? GUL : "#d9623d", 2.4) + (t ? (i ? strek(`M${rd(x + 10)} ${rd(y + 3)}L282 62`, S, 1.6) : "") + TX(i ? 290 : x + 22, i ? 62 : y - 22, t, { s: 18, a: "start" }) : ""); }).join("") + TX(a(78)[0] + 14, a(78)[1] - 10, "i dag: 78° nord", { s: 18, a: "start" }); return fig(620, 324, u, "Et kvart jordklodesnitt fra ekvator til Nordpolen. Svalbard lå nær ekvator for 360 til 390 millioner år siden, rundt 75 grader nord for 60 millioner år siden og ligger på 78 grader nord i dag", 580); };

BOKER["natur-8"].mer = [...(BOKER["natur-8"].mer || []), () => [
/* ==================== 7 JORDA ==================== */
{ navn: "Jorda", f: bladfossil(),
  laer: ["forklare hva jordplatene er, og hva som får dem til å bevege seg", "beskrive hva som skjer der platene går fra hverandre, mot hverandre og forbi hverandre", "gi eksempler på observasjoner som støtter platetektonikken", "forklare hvordan en idé kan bli til en teori", "regne med fart og tid over millioner av år"],
  inn: [
    `Torsdag 15. april 2027 skyller Idris grus av en håndfull kull. Det kommer fra kullboksen på vraket. En av bitene er lettere grå enn de andre og flat som en skive. Det er skifer, stein som har fulgt med fra gruva. Han snur den.

På baksiden er det et blad.

Det er bredt, med en midtnerve og fine sidenerver. Det kunne vært plukket i hagen utenfor skolen, bortsett fra at det er av stein. «Hvor kommer kullet fra?» spør Thea. Det viser seg å være et mye bedre spørsmål enn hun tror.

For å svare må du vite hvordan et blad kan bli til stein, og hvordan vi kan finne ut hvor på jorda fjellet lå da skogen vokste.`
  ],
  del: [
  { navn: "Platene som bærer oss", ferd: ["nf8-plater"], km: "KM13871", antall: [2, 2, 2, 1, 1], inn: [
    `Se på et verdenskart. Østkysten av Sør-Amerika passer påfallende godt inn i vestkysten av Afrika. Mange hadde lagt merke til det. I 1912 gjorde den tyske meteorologen **Alfred Wegener** noe med det. Han foreslo at alle kontinentene en gang hang sammen, og at de så gled fra hverandre.

Han kalte superkontinentet **Pangea**, «hele landet». Slik så det omtrent ut for 200 millioner år siden:`,
    { f: F.pangea(200, { navn: true }), stor: true },
    `### Hva er det som beveger seg?

Jorda er bygd i lag. Ytterst er **skorpa**. Den er 5–10 kilometer tykk under havet og gjerne 30–50 kilometer under land. Under ligger **mantelen**, og innerst **kjernen**, som er for det meste jern.`,
    { f: F.bilde("jordlag", { navn: true, anim: false }) },
    `Skorpa og den øverste, stive delen av mantelen er delt i store stykker: **jordplatene**. De er omtrent 100 kilometer tykke. Hver av dem kan bære både land og havbunn. Norge ligger på den eurasiske plata, og det gjør den østlige halvdelen av Nord-Atlanteren også.`,
    { f: F.bilde("platekart", { navn: true, anim: false }), stor: true },
    { feil: "«Platene flyter på et hav av lava.»", rett: "Mantelen er nesten helt *fast* stein. Men den er så varm at den kan sige, litt som en isbre: hard hvis du slår på den, og myk hvis du gir den tid. Bare små deler er smeltet." },
    `### Hva er det som driver dem?

Jorda er varm inni. Noe av varmen er igjen fra da kloden ble til, og resten kommer fra radioaktive stoffer i berget. Varm stein i mantelen stiger svært sakte, og kald synker. Det er **konveksjon**, det samme som i kjelen i kapittel 6.

Den viktigste kraften ser likevel ut til å være tyngden av platene selv. Gammel havbunn er kald og tett. Der den når kanten av et kontinent, synker den ned i mantelen og *trekker* resten av plata med seg, som en duk som glir av bordet.

Farten er noen centimeter i året, omtrent som en negl vokser.`,
    { eks: "Europa og Nord-Amerika går fra hverandre med omtrent 2 cm i året. Hvor mye bredere er Nord-Atlanteren blitt på 55 millioner år?", los: ["**Strekning = fart · tid:** 2 cm · 55 000 000 = 110 000 000 cm.", "**Gjør om:** 100 cm er 1 m, og 1000 m er 1 km. 110 000 000 : 100 000 = 1100 km.", "**Rimelig?** Havet mellom Norge og Grønland begynte å åpne seg for omtrent 55 millioner år siden. I dag er det rundt 1300 km fra Lofoten til Grønland, og litt av det er kontinent som ligger under vann ved kystene. Størrelsen stemmer."] },
    `### Fire slags møter

Det er på *grensene* mellom platene det skjer noe.

**Fra hverandre.** Mantelen under får lavere trykk, og noe av den smelter. Magma stiger opp og størkner til ny havbunn. Det blir en **midthavsrygg**. På Island kommer ryggen opp av havet.`,
    { f: F.bilde("platerfra", { navn: true, anim: false }) },
    `**Havplate mot kontinent.** Havplata er tettest og dykker under. Det heter **subduksjon**. Der den bøyer seg ned, blir det en **dyphavsgrop**. Vann fra plata får mantelen over til å smelte, og det blir vulkaner. Andesfjellene er laget slik.`,
    { f: F.bilde("platermot", { navn: true, anim: false }) },
    `**Kontinent mot kontinent.** Begge er for lette til å synke. Skorpa blir skjøvet sammen til fjell. India presser fortsatt mot Asia, og Himalaya stiger fortsatt. De norske fjellene begynte på samme måte for over 400 millioner år siden, da Norge og Grønland kolliderte.

**Forbi hverandre.** Platene henger seg fast i sprekken mellom dem, en **forkastning**. Spenningen bygger seg opp i mange år, og så slipper den på noen sekunder. Det er et **jordskjelv**.`,
    { rad: [{ f: F.bilde("platerkollisjon", { anim: false }), t: "To kontinenter: fjellkjede" }, { f: F.bilde("platerforbi", { anim: false }), t: "Forbi hverandre: jordskjelv" }] },
    { tab: [["Grense", "Blir til", "Eksempel"], ["Fra hverandre", "ny havbunn", "Island"], ["Hav mot land", "grop, vulkaner", "Andesfjellene"], ["Land mot land", "fjellkjede", "Himalaya"], ["Forbi", "jordskjelv", "California"]] },
    { visste: "Norge ligger midt på en plate og har få store jordskjelv. Men det finnes én aktiv vulkan på norsk jord: Beerenberg på Jan Mayen, tett ved den midtatlantiske ryggen. Den hadde utbrudd sist i 1985.", navn: "Norges vulkan" },
    { gjor: "**Du trenger:** en skoeske, to strimler papir på 10 · 40 cm, saks, tusjer, linjal.\n\n1. Klipp en 11 cm lang spalte midt i bunnen av esken. Snu esken på hodet.\n2. Stikk begge strimlene opp gjennom spalten nedenfra, så bare 1 cm stikker opp av hver. Brett dem ut til hver sin side.\n3. Fargelegg begge kantene helt inn mot spalten med samme farge. Det er ny havbunn.\n4. Dra strimlene 2 cm ut til hver side. Bytt farge, og fargelegg det nye.\n5. Gjenta fem ganger. Skriv alderen på hver stripe: 0, 1, 2 …\n\n**Se etter:** Hvor er havbunnen yngst? Hva er likt på de to sidene?\n\n**Modellens grenser:** Skriv to ting som er annerledes i virkeligheten.", navn: "Forsøk: Lag en havbunn" }
  ], oppg: [
    { grad: 1, sp: "Hva kalles\n\na) det gamle superkontinentet\n\nb) fjellkjeden under havet der ny havbunn blir til\n\nc) sprekken der to plater glir forbi hverandre", svar: "a) Pangea b) midthavsrygg c) forkastning" },
    { grad: 2, sp: "Hvorfor er det havplata som synker når en havplate møter et kontinent?", svar: "Den er kaldere og har høyere massetetthet enn kontinentplata." },
    { grad: 3, sp: "India beveger seg nordover med omtrent 5 cm i året. Hvor langt kommer landet på 10 millioner år?", svar: "5 cm · 10 000 000 = 50 000 000 cm = 500 km" },
    { grad: 4, sp: "Forklar hvorfor det finnes havskjell høyt oppe i Himalaya.", svar: "Det var hav mellom India og Asia før de kolliderte. Skjell og slam på havbunnen ble til bergarter. Da kontinentene støtte sammen, ble havbunnen presset sammen og løftet opp." },
    { grad: 5, sp: "Et kontinent kan inneholde bergarter som er fire milliarder år gamle. Den eldste havbunnen i verdenshavene er under 200 millioner år. Forklar forskjellen ved hjelp av platene.", svar: "Havbunn blir laget ved ryggene og ødelagt der havplater synker ned i mantelen. Den blir altså fornyet hele tiden. Kontinentene er for lette til å synke, så gamle bergarter der kan bli liggende. De kan bli foldet, brutt og slitt ned, men ikke trukket ned og smeltet på samme måte." },
    { grad: 5, sp: "Hva ville skjedd med jordplatene hvis jorda ble helt kald inni? Beskriv hvordan overflaten ville sett ut etter noen hundre millioner år, og begrunn.", svar: "Konveksjonen i mantelen ville stoppet, og platene ville sluttet å bevege seg. Da ble det ikke laget nye fjell og nesten ingen vulkaner. Vann, vind og is ville fortsatt slitt ned landet, så fjellene ble lavere og havet ble fylt med sand og leire. Til slutt ville det blitt et mye flatere landskap. (Mars har ikke platetektonikk i dag.)" }
  ] },

  { navn: "Hvordan vet vi det?", km: "KM13871 KM13855 KM13856", inn: [
    `Wegener hadde gode observasjoner. Likevel ble han avvist av de fleste geologer så lenge han levde. Han døde på Grønlandsisen i 1930, femti år gammel, på en ekspedisjon. Var de andre bare sta?

Ikke bare det. De stilte et rimelig spørsmål: *Hvilken kraft* kan flytte et kontinent? Wegeners forslag var for svake, og det kunne regnes ut. En observasjon uten en forklaring som holder, er et problem, ikke et bevis.

### Det Wegener hadde

- **Kystene passer sammen**, enda bedre hvis du ser på kanten av de grunne havområdene utenfor land.
- **Samme fossiler på begge sider.** *Mesosaurus* var et lite krypdyr som levde i grunt vann inne på kontinentet. Det finnes i Brasil og i det sørlige Afrika. Det kan ikke ha svømt over Atlanterhavet.
- **Samme bergarter og fjellkjeder** fortsetter på den andre siden av havet. De norske fjellene har fortsettelsen sin på Grønland og i Skottland.
- **Spor av isbreer** i land som i dag er varme, og kull i land som i dag er iskalde.`,
    { f: F.bilde("bevis", { navn: true, anim: false }), stor: true },
    `### Kartet som endret alt

På 1950-tallet satt geologen **Marie Tharp** i New York og tegnet havbunnen ut fra tusenvis av ekkoloddmålinger. Kvinner fikk ikke være med på forskningsskipet, så hun fikk tallene av kollegaen Bruce Heezen. I 1952 så hun noe som gikk igjen på hver eneste linje over Atlanterhavet: en fjellrygg, og midt i den en dal.

En slik dal betyr at noe blir dratt fra hverandre. Heezen avviste det først som «jentesnakk». Så la en annen på kontoret et kart over jordskjelv oppå hennes. Skjelvene fulgte dalen, hele veien.

### Havbunnen som båndopptaker

Når lava størkner, blir små magnetiske korn i den låst i retningen til jordas magnetfelt. Og feltet har snudd mange ganger. På 1960-tallet fant forskerne at havbunnen har striper med annenhver retning, og at stripene er *speilbilder* av hverandre på hver side av ryggen.`,
    { f: striper(), stor: true, t: "Magma (rødt) stiger opp under ryggen og størkner." },
    `Det er vanskelig å forklare på noen annen måte enn at ny havbunn blir laget midt på og skjøvet ut til begge sider. Så boret forskerne i havbunnen og målte alderen. Forutsigelsen var klar: Yngst ved ryggen, eldst lengst ute.`,
    { f: alder(), t: "Forenklet. Slik ser mønsteret ut når forskere daterer havbunnen i Nord-Atlanteren." },
    { eks: "Bruk grafen til å finne hvor fort havbunnen har flyttet seg ut fra ryggen på én side.", los: ["**Les av:** 1000 km ut er havbunnen omtrent 100 millioner år.", "**Fart = strekning : tid:** 1000 km : 100 mill. år = 10 km per million år.", "**Gjør om:** 10 km = 1 000 000 cm. Delt på 1 000 000 år blir det 1 cm i året.", "**Begge sider:** Kontinentene kommer 2 cm lenger fra hverandre hvert år. Det er det samme som GPS viser i dag."] },
    `Der kom også kraften Wegener manglet. Det er ikke kontinentene som pløyer seg gjennom havbunnen. Havbunnen er *med*, og hele plata beveger seg.

### Nå måler vi det

GPS-mottakere som er boltet fast i fjell, kan finne posisjonen sin på noen millimeter. På Island står det mottakere på hver side av riften.`,
    { f: gpsgraf(), t: "Slik kan målingene se ut når de to stedene ligger på hver sin plate. Stiplet linje: 1,9 cm i året." },
    `Tre metoder som ikke har noe med hverandre å gjøre, gir altså samme svar: magnetiske striper, alder på havbunnen og satellitter. Når uavhengige metoder er enige, er det vanskelig å tro på en tilfeldighet.

Slik ble en hypotese til en teori. **Platetektonikken** forklarer jordskjelv, vulkaner, fjell og fossiler på en gang, og den har stått seg i seksti år med nye målinger.`,
    { gjor: "**Du trenger:** en utskrift av et verdenskart med lengde- og breddegrader, tusj, og en liste over jordskjelv fra de siste 30 dagene. Slike lister ligger åpent på nettet, for eksempel hos USGS (søk på «USGS earthquakes»).\n\n1. Velg skjelv med styrke 5 eller mer.\n2. Merk av de 40 siste på kartet ut fra bredde- og lengdegrad.\n3. Sammenlign med platekartet i 7A.\n\n**Tenk over:** Hvor mange ligger på en plategrense? Hva slags grense? Finner du noen midt på en plate? Hva kunne fått deg til å tvile på teorien?", navn: "Undersøk: Hvor rister det nå?" },
    { tenk: "En hypotese må kunne motbevises. Hvilken observasjon på havbunnen ville vært et alvorlig problem for platetektonikken?", svar: "For eksempel hvis havbunnen var like gammel overalt, eller eldst ved ryggen, hvis GPS viste at kontinentene sto stille, eller hvis jordskjelvene var jevnt fordelt over hele jorda." }
  ], oppg: [
    { grad: 1, sp: "Hvilke fire slags observasjoner bygde Wegener på?", svar: "At kystene passer sammen, samme fossiler på begge sider av havet, samme bergarter og fjellkjeder, og spor av annet klima (isbreer og kull) enn det er der i dag." },
    { grad: 2, sp: "Observasjon eller forklaring?\n\na) Skjelvene lå langs dalen midt i ryggen.\n\nb) Platene går fra hverandre.\n\nc) Havbunnen er yngst ved ryggen.\n\nd) Ny havbunn blir laget av magma.", svar: "a) observasjon b) forklaring c) observasjon d) forklaring" },
    { grad: 3, sp: "Les av GPS-grafen: Hvor mye har avstanden økt fra 2005 til 2025? Regn ut farten.", svar: "Omtrent 38 cm på 20 år: 38 : 20 = 1,9 cm i året" },
    { grad: 4, sp: "Hvorfor er det et sterkere bevis at *Mesosaurus* levde i grunt vann inne på kontinentet, enn om det hadde levd ute i havet?", svar: "Et havdyr kunne ha svømt over. Et lite dyr fra grunne innsjøer og laguner kunne ikke krysse et verdenshav. Da må landområdene ha hengt sammen, eller så må det finnes en annen forklaring som er vanskeligere å tro på." },
    { grad: 5, sp: "Var det *feil* av geologene å avvise Wegener i 1915? Drøft. Bruk ordene observasjon, mekanisme og bevis.", svar: "For at det var rimelig: Han hadde gode observasjoner, men ingen mekanisme som kunne flytte kontinenter, og kreftene han foreslo, var for små. Det er god vitenskap å kreve en forklaring som tåler utregning. For at det var feil: Observasjonene krevde en forklaring uansett, og noen avviste ham fordi han var meteorolog, eller uten å se på bevisene. Et rimelig svar er at tvilen var god, men at ideen burde vært undersøkt videre i stedet for lagt bort." },
    { grad: 5, sp: "Tharps oppdagelse ble avvist fordi den passet dårlig med det folk trodde, og kanskje fordi det var hun som kom med den. Hvordan kan forskere arbeide for at slikt skjer sjeldnere? Foreslå to tiltak og si hva de ikke løser.", svar: "For eksempel: Andre forskere vurderer resultater uten å vite hvem som har skrevet dem. Data deles åpent, så andre kan sjekke dem selv. Flere slags folk er med i forskergruppene. Det løser ikke alt: Navnet kan gjettes ut fra temaet, og folk har fortsatt lett for å avvise det som bryter med det de tror (bekreftelsesfella fra kapittel 1)." }
  ] },

  { navn: "Test deg selv", km: "KM13871 KM13855", inn: [
    `Tidene i geologien er så store at det er lett å miste taket på dem. To knep hjelper. Regn i «millioner år» og «kilometer», og husk at 1 cm i året er det samme som 10 km per million år. Og spør alltid om svaret er rimelig: Et hav er noen tusen kilometer bredt, ikke noen millioner.

Vær også nøye med hva et funn viser. Et fossil kan fortelle hvor *gammelt* et lag er, hvordan *klimaet* var, og noen ganger *hvor* på kloden det lå. Det er tre ulike slutninger, og de trenger hver sin begrunnelse. I denne saken får du bruk for alle tre, og det er lett å blande dem sammen.`,
    { eks: "Et sted på Svalbard finnes det rød sandstein som ble til nær ekvator for omtrent 370 millioner år siden. For 60 millioner år siden lå området på omtrent 75° nord. En breddegrad er 111 km. Hvor fort har plata beveget seg nordover i gjennomsnitt?", navn: "Mønstersvar: Svalbards reise", los: ["**Strekning:** 75 · 111 km = 8325 km, omtrent 8300 km.", "**Tid:** 370 − 60 = 310 millioner år.", "**Fart:** 8300 km : 310 mill. år = 27 km per million år = 2,7 cm i året.", "**Rimelig?** Ja, omtrent så fort som en negl vokser.", "**Forbehold:** Dette er bare bevegelsen *nordover*, og gjennomsnittet skjuler at farten har variert."] },
    { f: reisen(), stor: true },
    `### Saken: et blad til å stole på?

Et kullstykke kan komme fra mange steder. De fleste norske dampskip brukte britisk kull. Solveig sender bilder av bladet til en forsker som arbeider med fossile planter. Svaret kommer samme dag, og det er langt.

Bladet falt i en myr og ble dekket av slam før det rakk å råtne. Slammet ble presset sammen til skifer, og bladet ble igjen som et tynt avtrykk av karbon. Plantene i myra ble til kull. Derfor er blad og kull like gamle.

Britisk kull er omtrent 300 millioner år gammelt. Det ble laget av kråkefotplanter og sneller på størrelse med trær. Men *løvtrær med brede blad og nervenett fantes ikke ennå*. De kom mye senere, for litt over 100 millioner år siden. Kullet på «Hauktind» kan altså ikke være britisk.

Kullet ved Longyearbyen er omtrent 60 millioner år gammelt, og i skiferen rundt det ligger det blad som dette. Den gangen lå Svalbard nesten like langt nord som nå, med mer enn tre måneder uten sol hver vinter. Likevel vokste det skog der. Det forteller at hele jorda var mye varmere enn i dag.

Legg merke til hva bladet *ikke* viser. Mange tror at kullet på Svalbard er et bevis for at øya lå ved ekvator da det ble til. Det er bare delvis riktig. Svalbard har vært i tropene, men det var mye tidligere, og bergartene fra den tiden er helt andre.`,
    { f: vrakplan(7, { ut: true }), stor: true, t: "Funn nummer sju: kullboksen, der skiferbiten lå." },
    `Hvem brukte Svalbard-kull i 1919? Ikke mange. Men løvblad i kull finnes også andre steder, som på Færøyene og Island, så bladet er ikke nok alene. Solveig leter i arkivet etter rederiet, og der er det: I september 1918 gikk «Hauktind» i en siste kulltur til Longyear City, som byen het da. Rederiet beholdt en del av kullet til eget bruk. Så lå skipet i opplag til kjelen var ettersett i januar.

Fire skip på rundt 48 meter forliste eller ble borte på denne delen av kysten mellom 1900 og 1930. Bare ett av dem hadde vært på Svalbard.

Lengden, stedet, skaden, lasten og nå kullet: Alt peker samme vei. Ravna skriver svaret på det første spørsmålet på tavla. Det er «Hauktind».

To spørsmål igjen.`
  ], oppg: [
    { grad: 1, sp: "Hvorfor kunne kullet ikke være britisk?", svar: "I skiferen var det et bredt blad fra et løvtre. Britisk kull er omtrent 300 millioner år gammelt, og da fantes det ikke løvtrær." },
    { grad: 2, sp: "En plate beveger seg 3 cm i året. Hvor mange kilometer blir det på én million år?", svar: "3 cm · 1 000 000 = 3 000 000 cm = 30 km" },
    { grad: 3, sp: "Hvilken plategrense er det snakk om?\n\na) En øy vokser midt i havet, og avstanden til begge sider øker.\n\nb) Dyp grop, jordskjelv og en rekke vulkaner langs kysten.\n\nc) Veien over en sprekk blir forskjøvet en halv meter på noen sekunder.", svar: "a) fra hverandre b) havplate mot kontinent (subduksjon) c) forbi hverandre" },
    { grad: 3, sp: "Hvor kommer karbonet i kullet fra, og hvordan ble det til? Bruk det du lærte i kapittel 5.", svar: "Fra karbondioksid i lufta som trærne tok opp ved fotosyntese for omtrent 60 millioner år siden. De døde trærne ble begravd i myr uten oksygen, så de ikke ble brutt ned. Trykk og varme gjorde dem til kull." },
    { grad: 4, sp: "Skriv resonnementet om identiteten som en kjede: *observasjon → hva den utelukker*. Ta med lengden, bladet og regnskapet.", svar: "For eksempel: Lengden 48,0 ± 0,4 m → utelukker skip som er mye kortere eller lengre, som «Fjeldrein» på 44,0 m. Bladet er fra et løvtre → utelukker britisk kull. Regnskapet viser at «Hauktind» hentet kull på Svalbard, og bare ett av de fire skipene på samme lengde hadde vært der → utelukker de tre andre." },
    { grad: 4, sp: "Skogen på Svalbard for 60 millioner år siden hadde mer enn tre måneder uten sol. Hva må trærne ha gjort for å overleve mørketiden? Bruk fotosyntese og celleånding.", svar: "Uten lys er det ingen fotosyntese, men celleåndingen fortsetter og bruker av sukkerlagrene. Trærne må ha laget store lagre om sommeren, da det var lys hele døgnet, og spart på dem om vinteren. Å miste bladene om høsten ga mindre celleånding og fordamping." },
    { grad: 5, sp: "Hvor sikker er konklusjonen om at vraket er «Hauktind»? Finn det svakeste leddet, og foreslå én undersøkelse til som kunne gjort den sikrere.", svar: "For eksempel: Listen over forliste skip kan ha hull, eller et skip kan være ført opp på et annet sted. Kull kan dessuten være solgt videre fra skip til skip. Undersøkelser: finne skipsklokka eller et verftsskilt med navn eller nummer, sammenligne kjelen og maskinen med tegningene fra verftet, eller lete etter posten og stykkgodset i lastelisten." },
    { grad: 5, sp: "«Kullet på Svalbard viser at øya lå ved ekvator.» Skriv en rettelse på fire–fem setninger som er riktig, men som også sier hva som er sant i påstanden.", svar: "For eksempel: Kullet ved Longyearbyen er omtrent 60 millioner år gammelt, og da lå Svalbard rundt 75° nord. Skogen kunne vokse der fordi hele jorda var varmere. Men det er riktig at Svalbard en gang lå nær ekvator. Det var for rundt 360–390 millioner år siden, og det er blant annet rød sandstein som forteller om det. Siden har plata ført øya nordover med noen centimeter i året." }
  ] }
  ],
  sam: ["Skorpa og den øverste, stive delen av mantelen er delt i jordplater. De bærer både land og havbunn.", "Platene beveger seg noen centimeter i året. Varmen i jorda og tyngden av synkende havplater driver dem.", "Fra hverandre: ny havbunn. Hav mot land: dyphavsgrop og vulkaner. Land mot land: fjell. Forbi hverandre: jordskjelv.", "Kyster, fossiler og bergarter tydet på det. Havbunnskart, magnetiske striper, alder og GPS viste det.", "En hypotese blir til en teori når den forklarer mye og har tålt mange tester.", "1 cm i året er 10 km per million år.", "Fossiler forteller både om alder og om klimaet der de levde."]
}
]];
}
