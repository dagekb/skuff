/* Naturfag 9, kapittel 6: kroppen. Dag 24–26 (20.–22. mai 2026) og dagene etterpå.
   Onsdag kveld kommer forklaringen på stillheten: Mandag kl. 21.20 fikk Amir føling (blodsukker 2,8). I uroen ble batteriet liggende på pulken i 27 minusgrader, og et frosset batteri nekter å lade.
   Dag 24: 35 km, sum 483, −15. Dag 25: 38 km, sum 521, −9. Dag 26, fredag 22. mai: 33 km, sum 554, −3, framme. Brensel igjen: 1,5 L.
   Spørsmålsboksen i del 4 er funnet på. Rådene følger Helsenorge, FHI og ung.no (2025–2026). */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram } = BOKER["natur-9"].v;

/* ---------- Kapittelbildet: teltet om natta, og batteriet som ligger ute ---------- */
const natta = () => { const r = terning(5); return fig(640, 320, `<defs><linearGradient id="na9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3f63"/><stop offset="1" stop-color="#d9a487"/></linearGradient><radialGradient id="nl9" cx=".5" cy=".7" r=".7"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#e8973a"/></radialGradient></defs>` + `<rect width="640" height="320" rx="6" fill="url(#na9)"/>` + P("M0 214C160 196 420 204 640 210V314Q640 320 634 320H6Q0 320 0 314Z", "#c9d8e6", 0) + seri(26, () => { const x = r() * 640, y = 232 + r() * 80; return strek(`M${rd(x)} ${rd(y)}h${rd(12 + r() * 26)}`, "#a9bfd3", 2); }) + P("M60 252C70 120 150 66 226 66C302 66 382 120 392 252Z", "url(#nl9)", 3, KULL) + strek("M226 66C190 110 168 180 164 252M226 66C262 110 284 180 288 252", "#a55f1c", 2)
  + P("M176 250C172 214 182 190 200 186C190 178 190 154 208 152C226 152 228 176 218 186C232 190 238 206 246 214L262 208L266 218L240 232C238 244 236 250 236 250Z", "#6b3f22", 0) + P("M330 250C334 212 324 190 308 184C318 174 316 152 298 151C282 152 280 176 290 185C276 190 272 204 266 208L254 202L250 212L270 226C268 240 270 250 270 250Z", "#6b3f22", 0) + R(248, 198, 13, 18, "#fff3c4", 2, 1.6, "#6b3f22")
  + P("M446 262Q440 286 466 288H590Q612 284 606 258Z", "#c4402f", 2.6, KULL) + P("M456 258Q520 236 600 256L598 266H454Z", "#e8b44a", 2.4, KULL) + R(500, 224, 58, 28, "#23262d", 4, 2.2, "#0e1013") + C(546, 238, 4, "#ff5a4a", 0) + R(508, 232, 26, 5, "#5a6070", 1, 0) + R(508, 241, 20, 5, "#5a6070", 1, 0) + strek("M446 268C420 262 408 262 396 258", KULL, 2.2), "Et opplyst telt om natta. To skygger sitter tett sammen, og den ene rekker den andre noe å drikke. Utenfor ligger et batteri igjen oppå en pulk", 620); };

/* ---------- Nerver: Loewis to hjerter ---------- */
const loewi = () => { const kar = (x, t) => P(`M${x - 74} 60V188Q${x - 74} 206 ${x - 56} 206H${x + 56}Q${x + 74} 206 ${x + 74} 188V60`, "#e7f2f8", 0) + R(x - 74, 84, 148, 0, "none", 0, 2, "#7fb0cf") + strek(`M${x - 74} 56V188Q${x - 74} 206 ${x - 56} 206H${x + 56}Q${x + 74} 206 ${x + 74} 188V56`, S, 2.6) + P(`M${x} 176C${x - 46} 148 ${x - 40} 104 ${x - 14} 106C${x - 4} 107 ${x} 116 ${x} 122C${x} 116 ${x + 4} 107 ${x + 14} 106C${x + 40} 104 ${x + 46} 148 ${x} 176Z`, "#d8675a", 2.6, KULL) + TX(x, 236, t, { s: 17 }); return fig(600, 264, kar(130, "1. Nerven irriteres.\nHjertet slår saktere.") + kar(470, "2. Bare væska flyttes.\nDette bremser også.") + strek("M130 106C130 70 116 40 92 20", "#e0a019", 5) + TX(80, 18, "nerve", { s: 17, a: "end" }) + strek("M214 130H372", BLA, 3, 'stroke-dasharray="8 7"') + pil(360, 130, 388, 130, BLA, 3) + TX(300, 116, "væske", { s: 17, f: BLA }), "To glass med hvert sitt froskehjerte. Det ene har nerve. Væska fra det første glasset flyttes over i det andre", 580); };

/* ---------- Blodsukkeret til Amir mandag kveld ---------- */
const kurve = () => diagram({ x: [18, 24, 1], y: [0, 10, 2], xn: "klokkeslett mandag kveld", yn: "blodsukker (mmol/L)", b: 540, h: 310, L: 40, serier: [{ p: [[18, 7.8], [18.5, 7.2], [19, 6.4], [19.5, 5.8], [20, 5.1], [20.5, 4.5], [21, 3.7], [21.33, 3.1], [21.67, 2.8], [22, 4.2], [22.5, 6], [23, 6.8], [24, 6.6]], f: BLA }], ekstra: (X, Y) => `<rect x="${rd(X(18))}" y="${rd(Y(4))}" width="${rd(X(24) - X(18))}" height="${rd(Y(0) - Y(4))}" fill="${ROD}" opacity=".12"/>` + TX(X(18) + 8, Y(.5), "for lavt", { s: 17, f: ROD, a: "start" }) + strek(`M${rd(X(21.67))} ${rd(Y(8.3))}V${rd(Y(3.4))}`, GRONN, 2.4, 'stroke-dasharray="6 6"') + TX(X(21.67), Y(8.7), "druesukker og saft", { s: 17, f: GRONN }), alt: "Kurve for blodsukkeret. Det synker jevnt fra 7,8 klokka 18 til 2,8 klokka 21.40, og stiger så til over 6 etter en time", maks: 540 });
const koffein = () => diagram({ x: [0, 20, 5], y: [0, 100, 25], xn: "timer etter koppen", yn: "koffein igjen (mg)", b: 500, h: 290, serier: [{ p: Array.from({ length: 21 }, (_, i) => [i, 80 * Math.pow(.5, i / 5)]), f: BLA, punkt: false }], ekstra: (X, Y) => [0, 5, 10, 15, 20].map(t => C(X(t), Y(80 * Math.pow(.5, t / 5)), 5.5, ROD, 1.8)).join(""), alt: "Kurve som halveres hver femte time: 80, 40, 20, 10 og 5 milligram", maks: 500 });

/* ---------- Fem prognoser og fem svar ---------- */
const fasit = () => { const l = [["1  framme", 25, 29, 26, "dag 26"], ["3  batteriet tomt", 21, 24, 22, "dag 22"], ["4  livstegn", 23, 24, 23, "dag 23"], ["5  framme", 25, 28, 26, "dag 26"]], X = d => 190 + (d - 21) * 42; return fig(600, 250, seri(10, i => strek(`M${X(21 + i)} 34V206`, S, 1, 'opacity=".18"') + TX(X(21 + i), 228, 21 + i, { s: 16, v: 500 })) + l.map(([n, a, b, t], i) => { const y = 56 + i * 42; return TX(0, y + 6, n, { s: 17, a: "start" }) + R(X(a), y - 11, X(b) - X(a), 22, ISBLA, 11, 1.8) + C(X(t), y, 8, ROD, 2); }).join("") + TX(X(25.5), 249, "dag på turen", { s: 16 }) + R(190, 4, 34, 18, ISBLA, 9, 1.6) + TX(232, 19, "prognose", { s: 16, a: "start" }) + C(344, 13, 7, ROD, 2) + TX(358, 19, "det som skjedde", { s: 16, a: "start" }), "Fire liggende søyler viser intervallene i prognosene. Et rødt punkt viser det som skjedde. Alle punktene ligger inne i søylene", 580); };

/* ---------- Oppsummering: fra sender til virkning, med tilbakekobling ---------- */
const kjeden = () => { const X = [0, 160, 320, 480], boks = (x, y, t, f, b = 2) => R(x, y, 148, 50, f, 6, b) + TX(x + 74, y + (t.includes("\n") ? 21 : 31), t, { s: 17 }), rad = (y, f, l) => l.map((t, i) => boks(X[i], y, t, f)).join("") + [0, 1, 2].map(i => pil(X[i] + 149, y + 25, X[i + 1] - 1, y + 25, S, 1.8)).join("");
  return fig(628, 288, ["sender", "signal", "mottaker", "virkning"].map((t, i) => TX(X[i] + 74, 18, t, { s: 18, v: 700 })).join("") + rad(32, "#dbe7f3", ["nervecelle", "signalstoff\ni spalten", "neste celle", "du trekker til\ndeg hånda"]) + rad(100, "#f7e3b8", ["bukspytt-\nkjertelen", "insulin\ni blodet", "muskler, fett\nog lever", "blodsukkeret\nsynker"])
    + strek("M554 152V186H74V160", GRONN, 2.6) + pil(74, 170, 74, 152, GRONN, 2.6) + TX(314, 208, "negativ tilbakekobling: Da sendes det mindre insulin", { s: 17, f: GRONN })
    + strek("M160 238V230H468V238", ROD, 2.4) + TX(314, 262, "Her griper rusmidler, legemidler,\ndoping og miljøgifter inn", { s: 17, f: ROD }), "To kjeder med fire ledd: sender, signal, mottaker og virkning. Den ene er en refleks, den andre er insulin som senker blodsukkeret. En pil går tilbake fra virkningen til senderen. Rusmidler, legemidler, doping og miljøgifter griper inn i signalet og mottakeren", 600); };

BOKER["natur-9"].mer = [...(BOKER["natur-9"].mer || []), () => [

/* ==================== 6 KROPPEN ==================== */
{ navn: "Kroppen styrer seg selv", f: natta(),
  laer: ["forklare hvordan et nervesignal går fra celle til celle, og hva en refleks er", "sammenligne nervesystemet og hormonsystemet", "beskrive hvordan rusmidler, legemidler, miljøgifter og doping påvirker signalene i kroppen", "gjøre rede for syklus, befruktning, prevensjon og smitte", "drøfte spørsmål om seksuell og reproduktiv helse, og vite hvor du får hjelp"],
  inn: [
    `Onsdag kveld har de igjen strøm til å skrive. De har gått 35 kilometer på dagen, og det er bare 15 kuldegrader. Klokka 21 kommer meldingen Grete har ventet på i et døgn.`,
    { les: "Melding fra isen", av: "onsdag 20. mai kl. 21.00", tekst: "Mandag, rett etter at jeg skrev til deg: Amir lette etter votten sin. Den hadde han på. Vi lo.\n\nSå svarte han på et annet spørsmål enn det jeg stilte. Hendene skalv så han ikke fikk opp glidelåsen. Hedda spurte om blodsukkeret, og han ble sint. Amir blir aldri sint. Hun målte 2,8.\n\nHan fikk druesukker og saft, og etter et kvarter var han seg selv. Vi var så lettet at ingen spurte hvor batteriet var. Det lå på pulken.\n\nAlt vel nå. Sum 483. R." },
    `Et glemt batteri. Det var hele gåten. Men bak det ligger en kjede av signaler som gikk skeivt i én kropp i løpet av en halvtime: muskler som ikke lystret, ord som kom feil, et humør som slo om. For å forstå den natta må vi vite hvordan kroppen snakker med seg selv.

Den har to systemer. Det ene er raskt og går i ledninger. Det andre er tregere og går med blodet.`
  ],
  del: [
  { navn: "Det raske nettet", ferd: ["nf9-nervesystem"], antall: [1, 1, 2, 1, 0], inn: [
    `Hjernen veier omtrent to prosent av kroppen, men bruker rundt en femdel av energien. Den har nesten ikke lager. Alt må komme med blodet, minutt for minutt, og det meste er **glukose**, altså druesukker. Når det blir for lite, svikter ikke hjernen på én gang. Det mest krevende går først: å planlegge, vurdere og finne ord. Pusten holder ut lengst.

Det forklarer noe viktig: Amir kunne ikke merke det selv. Organet som skulle oppdage feilen, var det som hadde fått den.

### Kommandosentral og ledninger

Hjernen og ryggmargen er **sentralnervesystemet**. Nervene ut til resten av kroppen er det **perifere** nervesystemet.`,
    { f: F.bilde("nervesystem", { navn: true, anim: false, maks: 380 }), t: "Hjernen og ryggmargen styrer. Nervene går ut og inn." },
    `En nerve er en bunt av tråder, og hver tråd hører til én **nervecelle**. Cellen tar imot signaler med korte utløpere, **dendrittene**, og sender videre gjennom en lang utløper, **aksonet**. De lengste aksonene dine går fra ryggen til tærne.`,
    { f: F.bilde("nervecelle", { navn: true, anim: false, maks: 620 }), t: "En nervecelle. Signalet går fra dendrittene, gjennom aksonet, til endeknoppene." },
    `Signalet er elektrisk, men det er ikke elektroner som strømmer, slik som i en ledning. Det er **ioner**. Cellen pumper natriumioner ut, så innsiden er litt negativ. Når cellen blir irritert nok, åpnes små porter, og natriumionene styrter inn. Det åpner portene ved siden av, og så de neste. En bølge løper langs aksonet, omtrent som drønnet i snøen.

Rundt mange aksoner ligger et lag av fett, **myelin**. Da kan signalet hoppe fra åpning til åpning, og farten kan bli rundt 100 meter i sekundet. Uten myelin er den ofte bare 1.`,
    { eks: "Du tråkker på en legokloss. Hvor lang tid bruker signalet på 1,6 meter opp til hjernen i en rask nerve (100 m/s)? Og i en treg smertenerve (1 m/s)?", los: ["Rask: $t=\\frac{s}{v}=\\frac{1,6}{100}=0,016$ s.", "Treg: $t=\\frac{1,6}{1}=1,6$ s.", "Derfor kjenner du først *at* du har tråkket på noe, og så, et lite sekund etterpå, kommer smerten. Du har to slags ledninger."] },
    `### Spalten der alt avgjøres

Nervecellene ligger ikke helt inntil hverandre. Mellom dem er det en bitte liten spalte, og der kan ikke bølgen hoppe over. I **synapsen** slipper den første cellen ut et **signalstoff**. Det driver over spalten og fester seg til **mottakere** på den neste. Så blir stoffet ryddet bort, og alt er klart til neste gang.`,
    { f: F.bilde("synapse", { navn: true, anim: false, maks: 620 }), t: "Synapsen. Inne i cellen er signalet elektrisk. I spalten er det kjemisk." },
    `Hvordan vet vi det? I 1888 hevdet en ung nordmann i doktoravhandlingen sin at nerveceller er atskilte enheter, og ikke ett sammenhengende nett, slik mange trodde. Fire dager etter at han forsvarte den, reiste han for å gå på ski over Grønland. Han het Fridtjof Nansen.

Men hvordan kommer beskjeden over fra den ene til den andre? Otto Loewi, som var født i Tyskland og arbeidet i Østerrike, sa at forsøket kom til ham i drømme i 1921. Han la to froskehjerter i hvert sitt glass med saltvann. Han irriterte nerven til det første, og det slo saktere. Så flyttet han *bare væska* over til det andre. Det slo også saktere, enda nerven dets ikke var rørt. Det måtte være et stoff.`,
    { f: loewi(), t: "Loewis forsøk. Beskjeden lå i væska." },
    `### Når kroppen ikke venter på deg

Tar du på en varm kjele, er hånda borte før det gjør vondt. Det er en **refleks**. Signalet går inn til ryggmargen, over til en bevegelsesnerve og rett ut til muskelen. Hjernen får vite det etterpå.`,
    { f: F.bilde("refleks", { navn: true, anim: false, maks: 620 }), t: "Refleksbuen. Snarveien går gjennom ryggmargen." },
    `En stor del av nervesystemet arbeider uten at du tenker på det. Den har to motspillere. Den **sympatiske** delen gjør deg klar når noe er farlig: Pulsen stiger, og fordøyelsen må vente. Den **parasympatiske** gjør det motsatte når du hviler. Rolig pust, der du puster lenger ut enn inn, er en av få måter å skru på dette selv.

Hjernen forandrer seg hele livet. Når du øver, blir koblingene mellom cellene som arbeider sammen, sterkere. Når du sover, blir de sortert. Området helt foran, som planlegger og bremser, er ikke ferdig utviklet før i midten av tjueårene.`,
    { feil: "«Vi bruker bare ti prosent av hjernen.»", rett: "Alle deler er i bruk i løpet av en dag, og det meste er i gang samtidig. En skade nesten hvor som helst merkes. Et organ som bruker en femdel av energien, ville aldri overlevd utvalget hvis ni tideler var pynt." },
    { gjor: "**Du trenger:** en linjal på 30 cm og en medhjelper.\n\n1. Hold tommelen og pekefingeren åpne ved 0. Medhjelperen holder linjalen og slipper uten varsel.\n2. Grip så fort du kan. Les av hvor mange centimeter den falt. Gjør det ti ganger.\n3. Finn gjennomsnittet, og les reaksjonstiden i tabellen: 5 cm = 0,10 s, 10 cm = 0,14 s, 15 cm = 0,18 s, 20 cm = 0,20 s, 25 cm = 0,23 s.\n4. Gjenta med lukkede øyne, der medhjelperen sier «nå» idet linjalen slippes. Er øret raskere enn øyet?\n5. Gjenta mens du regner i sjutabellen høyt.\n\n**Vurder:** Hvor stor er spredningen? Hvorfor er dette *ikke* en refleks? Hva sier det siste forsøket om mobilbruk i trafikken?", navn: "Forsøk: Hvor rask er du?" }
  ], oppg: [
    { grad: 1, sp: "Skriv leddene i riktig rekkefølge når du fanger en ball: muskel, sanseorgan, bevegelsesnerve, hjerne, sansenerve.", svar: "Sanseorgan, sansenerve, hjerne, bevegelsesnerve, muskel." },
    { grad: 2, sp: "Hvilken del av hjernen er viktigst?\n\na) holde balansen på ski\n\nb) puste mens du sover\n\nc) velge klær etter været", svar: "a) lillehjernen, b) hjernestammen, c) storehjernen (pannelappen)" },
    { grad: 3, sp: "En bilist kjører i 80 km/t (22 m/s). Reaksjonstiden er 1 sekund når føreren følger med, og 2 sekunder ved et blikk på mobilen. Hvor langt går bilen før føreren begynner å bremse i hvert tilfelle?", svar: "22 m og 44 m. Forskjellen er 22 meter, omtrent fem billengder." },
    { grad: 4, sp: "Ved sykdommen MS angriper kroppens eget immunforsvar myelinet. Forklar hvorfor det kan gi så ulike plager hos ulike mennesker, for eksempel nummen fot hos én og dårlig syn hos en annen.", svar: "Uten myelin går signalet saktere eller stopper helt. Hvilke plager det gir, kommer an på hvilke nerver som er rammet. Er det synsnerven, blir synet dårligere. Er det nerver i ryggmargen, kan det gå ut over følelse eller bevegelse i beina." },
    { grad: 5, sp: "Loewi gjorde forsøket med to hjerter. Hvorfor var det ikke nok å bruke bare ett? Hvilke to andre forklaringer måtte han utelukke, og hvordan ville du testet dem?", svar: "Med ett hjerte kunne forklaringen vært at det elektriske signalet gikk direkte inn i muskelen. Det andre hjertet har ingen irritert nerve, så beskjeden må ha kommet med væska. Han måtte utelukke at væska i seg selv bremser, for eksempel fordi den var kaldere: Flytt væske fra et hjerte der nerven *ikke* ble irritert. Og at hjerte nummer to ville sakket av uansett fordi det ble slitent: La et tredje hjerte stå uten å få noe. Slike sammenligninger heter kontroller." }
  ] },

  { navn: "Beskjeder med blodet", ferd: ["nf9-hormoner"], antall: [1, 0, 2, 0, 0], inn: [
    `Amir har **diabetes type 1**. På overarmen har han en liten sensor som måler sukkeret hele døgnet. Torsdag, når de har strøm igjen, sender han kurven til Grete. «Du liker jo grafer», skriver han.`,
    { f: kurve(), t: "Blodsukkeret til Amir mandag kveld. De fleste ligger mellom 4 og 8 mmol/L det meste av dagen." },
    { eks: "Les kurven. Når gikk Amir under 4, og hvor lang tid tok det fra han fikk sukker til han var trygg?", los: ["Kurven krysser 4 omtrent klokka **20.50**. Det var *før* Ragnhild sendte meldingen kl. 21.", "Det laveste punktet er 2,8 klokka 21.40. Da fikk han druesukker og saft.", "Klokka 22 er han over 4 igjen, altså etter rundt **20 minutter**.", "Sensoren hadde varslet. Han slo av alarmen og sa at han skulle ta det etterpå. En hjerne med lite sukker er en dårlig dommer."] },
    `### Nøkler som reiser rundt

Et **hormon** er et signalstoff som lages i en **kjertel**, slippes ut i blodet og når hele kroppen. Men det virker bare på celler som har riktig **mottaker**. Tenk på en nøkkel som sendes til alle dørene i en by. Den åpner bare dem med riktig lås.`,
    { f: F.bilde("hormoner", { navn: true, anim: false, maks: 390 }), t: "Kjertlene som lager hormoner." },
    `**Insulin** lages i bukspyttkjertelen. Når du har spist, stiger sukkeret i blodet. Insulinet får celler i muskler og fett til å slippe det inn, og leveren til å lagre det. Blir det for lite sukker, kommer et annet hormon, **glukagon**, og ber leveren slippe noe ut igjen. To hormoner drar i hver sin retning, og resultatet er jevnt.

### Termostaten

Prinsippet heter **negativ tilbakekobling**: Når noe kommer ut av stilling, setter kroppen i gang det som drar det tilbake. Slik styres også temperaturen. Området **hypothalamus** i hjernen måler blodet. Er det for varmt, svetter du. Er det for kaldt, trekker blodårene i huden seg sammen, og du skjelver.`,
    { f: F.bilde("regulering", { navn: true, anim: false, maks: 360 }), t: "Negativ tilbakekobling. For varm og for kald fører begge tilbake til 37 °C." },
    `### Hva gikk galt mandag?

Ved diabetes type 1 har immunforsvaret ødelagt cellene som lager insulin. Det er **ingens skyld**, og det skyldes ikke noe man har spist. Amir må selv gjøre jobben til bukspyttkjertelen: måle, regne og tilføre insulin.

Mandag gikk de 31 kilometer. Muskler som arbeider hardt, tar opp sukker også *uten* insulin, og de fortsetter i mange timer etterpå for å fylle lagrene. Insulinet han hadde tatt, var beregnet på en vanligere dag. Hos en frisk person ville kroppen skrudd ned insulinet av seg selv. Insulin som er satt med sprøyte, kan ikke skrus ned.

Skjelvingen, svetten og sinnet var et nytt signal. Når sukkeret blir farlig lavt, slår kroppen alarm med **adrenalin** fra binyrene. Det er det samme hormonet som kommer når du blir skremt. Diabetikere kaller det **føling**.`,
    { regel: "- **Våken, men skjelven, svett eller forvirret:** Gi sukker som virker fort, for eksempel saft, juice eller druesukker (15–20 gram). Mål hvis det går. Gi så mat, og bli hos personen.\n- **Usikker?** Gi sukker likevel. Gi aldri insulin.\n- **Bevisstløs:** Ikke gi noe i munnen. Legg personen på siden, ring **113**, og følg med på pusten.", navn: "Når noen med diabetes har lavt blodsukker" },
    { sim: "blodsukker", o: { k: 60, v: "uten" }, tid: 10, t: "Uten insulin blir sukkeret værende i blodet etter et måltid." },
    `Før 1922 døde nesten alle barn med type 1. Da fikk fjorten år gamle Leonard Thompson i Toronto insulin, tatt fra bukspyttkjertelen til storfe. Den første sprøyta var for uren til å hjelpe. Tolv dager senere prøvde de igjen, og blodsukkeret falt. I dag lages insulin av gjær og bakterier som har fått det menneskelige genet. Fordi alt liv bruker den samme koden, forstår de oppskriften.

**Diabetes type 2** er noe annet. Der lages det insulin, men det virker dårligere. Arv, alder og livsstil spiller sammen.

### To systemer, side om side`,
    { tab: [["", "Nerver", "Hormoner"], ["Signal", "elektrisk, og stoff i synapsen", "stoff i blodet"], ["Fart", "tusendeler av et sekund", "sekunder til dager"], ["Når fram til", "bestemte celler", "alle celler med riktig mottaker"], ["Varer", "kort", "lenge"], ["Eksempel", "trekke til seg hånda", "vokse i puberteten"]], t: "Nervesystemet og hormonsystemet. De samarbeider: Hypothalamus er del av hjernen, og den styrer hypofysen." },
    `Begge bruker stoffer som passer i mottakere. Det er en likhet som blir viktig i neste del.

### Lys natt og lang ungdomstid

De tre har sluttet å sove godt. Sola er borte bare i noen få timer, og det blir aldri helt mørkt. Lyset treffer øyet, hjernen demper hormonet **melatonin**, og kroppen tror det er dag. De har begynt å legge en lue over øynene.

Hos tenåringer kommer melatoninet senere på kvelden enn hos barn og voksne. Det er en av grunnene til at det er vanskelig å sovne klokka ti og enda vanskeligere å stå opp klokka sju. Tenåringer trenger 8–10 timer. Sterkt lys sent om kvelden skyver klokka enda lenger ut, mens dagslys om morgenen stiller den tilbake.

I puberteten begynner hypofysen å sende hormoner til eggstokkene eller testiklene. De lager mer **østrogen** og **testosteron**, og kroppen forandrer seg. Det starter til svært ulik tid, oftest mellom 8 og 14 år. Alle har begge hormonene, men i ulike mengder.`,
    { feil: "«Man får diabetes av å spise for mye sukker.»", rett: "Type 1 kommer av at immunforsvaret angriper cellene som lager insulin. Kosten har ikke skylden. Type 2 har mange årsaker, og arv er en av de viktigste. Skyld hører ikke hjemme i noen av dem." },
    { gjor: "**Du trenger:** en klokke og et sted å gå i trapper.\n\n1. Sitt rolig i fem minutter. Finn pulsen på håndleddet, tell i 30 sekunder og gang med to.\n2. Gå fort i trapper i to minutter.\n3. Mål pulsen med en gang, og så hvert minutt til den er tilbake.\n4. Tegn kurven. Merk av hvor nervesystemet setter i gang, og hvor kroppen roer seg.\n\n**Vurder:** Hva er reguleringen her? Hva måler kroppen, og hva justerer den? Hvorfor er kurven bratt først og slak til slutt?\n\n**Sikkerhet:** Stopp hvis du blir svimmel eller får vondt i brystet. Har du en sykdom som gjør at du ikke bør anstrenge deg, kan du være den som måler.", navn: "Forsøk: Veien tilbake til hvile" }
  ], oppg: [
    { grad: 1, sp: "Koble hormon og virkning.\n\nHormoner: insulin, adrenalin, melatonin, glukagon.\n\nVirkninger: gjør deg trøtt, senker blodsukkeret, hever blodsukkeret, gjør deg klar til å løpe.", svar: "Insulin senker blodsukkeret. Adrenalin gjør deg klar til å løpe. Melatonin gjør deg trøtt. Glukagon hever blodsukkeret." },
    { grad: 2, sp: "Hva gjør kroppen når du blir for varm, og hva gjør den når du blir for kald? Nevn to ting for hver.", svar: "For varm: Du svetter, og blodårene i huden utvider seg. For kald: Du skjelver, og blodårene i huden trekker seg sammen." },
    { grad: 3, sp: "Et hjerte pumper omtrent 5 liter blod i minuttet i hvile, og kroppen har omtrent 5 liter. Hvor lang tid bruker et hormon på å komme rundt? Sammenlign med et nervesignal på 100 m/s som skal 1,5 meter.", svar: "Hormonet: omtrent ett minutt. Nervesignalet: 1,5 : 100 = 0,015 s. Nerven er rundt 4000 ganger raskere." },
    { grad: 4, sp: "En termostat i et hus og blodsukkeret i kroppen styres etter det samme prinsippet. Hva svarer til termometeret, ovnen og den innstilte temperaturen? Hvor bryter sammenligningen sammen?", svar: "Termometeret: cellene i bukspyttkjertelen som måler sukkeret. Ovnen: leveren som slipper ut sukker. Innstilt temperatur: omtrent 5 mmol/L. Sammenligningen bryter sammen fordi kroppen kan dra i begge retninger (insulin og glukagon), mens en ovn bare kan varme. Kroppen kan også endre målet, for eksempel når du får feber." },
    { grad: 4, sp: "I klassen sier en gutt med type 1 at han må ta en pause i prøven for å spise. En annen sier at det er urettferdig. Skriv hva du ville svart, og bruk det du vet om hjernen.", svar: "For eksempel: Hjernen hans går på sukker fra blodet, og kroppen hans kan ikke regulere det alene. Blir det lavt, klarer han ikke å tenke klart, uansett hvor godt han kan stoffet. Pausen gir ham ikke en fordel. Den gir ham den samme hjernen som du har hele tiden. Hvis han ikke får den, kan det i tillegg bli farlig." },
    { grad: 5, sp: "Skriv hendelsen mandag kveld som en kjede med minst seks ledd, fra en lang skidag til et frosset batteri. Hvor i kjeden kunne den vært brutt? Foreslå én rutine som ikke er avhengig av at noen *husker* den.", svar: "For eksempel: 31 km → musklene tar opp mye sukker → for mye insulin i forhold til behovet → blodsukkeret synker → hjernen vurderer dårlig, og alarmen blir slått av → føling → alle er opptatt av Amir → batteriet blir liggende → det fryser. Kjeden kunne vært brutt ved å spise mer etter en lang dag, la en annen få alarmen også, eller ha en fast plass til batteriet. En rutine som ikke krever hukommelse: Batteriet henger i en snor rundt halsen, så det ikke går an å gå inn i teltet uten det." }
  ] },

  { navn: "Når noe utenfra blander seg inn", ferd: ["nf9-rus"], antall: [1, 1, 2, 0, 1], inn: [
    `Medisinkofferten til Hedda veier 1,4 kilo. Hun har en liste over alt i den: smertestillende, antibiotika, øyesalve, insulin i to termoser hos to ulike personer. Alle stoffene i den har én ting felles. De blander seg inn i signalene i kroppen, med vilje.

Det er også en liste over det de *ikke* har med. Øverst står alkohol. Det gjorde det hos Nansen også. I 1888 var brennevin på ekspedisjoner helt vanlig, men han nektet. Du får ingenting i dette livet uten å betale for det, mente han, og stimulerende stoffer må betales tilbake.

### Fire måter å tulle med et signal

Synapsen har mange steder der et fremmed stoff kan gripe inn. Det kan *ligne* på signalstoffet og feste seg i mottakeren. Det kan *stenge* mottakeren uten å gi signal. Det kan få cellen til å *slippe ut mer*. Eller det kan *hindre oppryddingen*.`,
    { f: F.bilde("synapserus", { navn: true, anim: false, maks: 400 }), t: "Et rusmiddel som tetter pumpen. Signalstoffet blir liggende i spalten og virker mye lenger." },
    { tab: [["Stoff", "Hva det gjør i synapsen"], ["Koffein", "stenger mottakeren for stoffet som gjør deg trøtt"], ["Nikotin", "ligner et av kroppens signalstoffer og slår på mottakeren"], ["Alkohol", "styrker signalene som bremser"], ["Kokain", "tetter pumpen som rydder bort dopamin"], ["Cannabis", "ligner stoffer hjernen selv bruker til å dempe signaler"], ["Morfin, heroin", "ligner kroppens egne smertedempere"]], t: "Rusmidler lager ikke noe nytt i hjernen. De bruker låser som allerede er der." },
    `### Hvorfor det kan være vanskelig å slutte

Hjernen har et **belønningssystem**. Når du spiser, får til noe eller ler med noen, slippes signalstoffet **dopamin** ut, og hjernen lærer: Gjør dette igjen. Mange rusmidler gir et mye kraftigere signal enn noe annet.

Hjernen svarer med tilbakekobling, akkurat som med temperaturen. Den demper seg og fjerner mottakere. Da trengs det mer for å få den samme virkningen (**toleranse**). Uten stoffet blir alt flatt, eller man blir urolig og syk (**abstinens**). Slik kan **avhengighet** oppstå. Det er en sykdom i et system som egentlig er laget for å lære, ikke et tegn på svak vilje. Det finnes god hjelp, og mange blir kvitt den.`,
    { f: F.flyt(["mye dopamin", "hjernen demper seg", "alt annet føles flatt", "suget øker"], { ring: true }), t: "Ringen som kan bli til avhengighet." },
    `Hos unge er belønningssystemet i full gang, mens området som bremser, fortsatt er under bygging. Hjernen lærer fort, også dette. Derfor synker risikoen for hvert år man venter. De fleste venter også: I Ungdata fra 2025 svarte rundt 85 av 100 på ungdomsskolen at de ikke hadde vært beruset det siste året.

### Alkohol, røyk og kulde

**Alkohol** bremser hjernen ovenfra og ned: først vurderingen, så språk og balanse, og i store mengder også pusten. Da er det livsfarlig. I kulda lurer den på en egen måte. Blodårene i huden utvider seg, og du *føler* deg varm. Men varmen kommer fra innsiden og forsvinner ut. Slik kan en beruset person fryse i hjel og føle seg varm.

**Nikotin** i røyk, snus og vape er blant de mest avhengighetsskapende stoffene som finnes. Røyk har i tillegg tjære, som skader lungene, og karbonmonoksid, som du husker fra teltet.

### Legemidler: samme låser, kjent dose

Et **legemiddel** er også et stoff utenfra, men det er testet, og mengden er kjent. Ibuprofen hindrer kroppen i å lage et stoff som gjør nerver mer følsomme for smerte. Insulin erstatter et hormon som mangler. Men stoffet går med blodet overalt, og derfor finnes det **bivirkninger**. Ta aldri medisin som er skrevet ut til noen andre.

Kroppen bryter ned stoffene i sin egen takt. **Halveringstiden** er tiden det tar før halvparten er igjen. Det er det samme prinsippet som med uranklokka, bare litt raskere.`,
    { eks: "En kopp kaffe klokka 16 har 80 mg koffein. Halveringstiden er omtrent 5 timer hos mange. Hvor mye er igjen klokka 02?", los: ["Fra 16 til 02 er det 10 timer, altså **to** halveringer.", "$80\\to 40\\to 20$ mg. En firedel er igjen midt på natta.", "Trøttheten er ikke borte mens koffeinet virker. Det er bare *beskjeden* om den som er stengt ute."] },
    { f: koffein(), t: "Koffein i kroppen. Halveringstiden varierer mye fra person til person." },
    `### Doping

**Doping** er å tilføre stoffer for å prestere bedre eller se annerledes ut. Anabole steroider ligner testosteron. Hypothalamus måler at det er «nok», og kroppen slutter å lage sitt eget. Tilbakekoblingen blir lurt. Hos unge kan veksten i høyden stoppe for godt. Hjerte, lever og humør kan også ta skade. EPO er et hormon som gir flere røde blodceller, men blodet blir tykkere, og faren for blodpropp øker.

### Miljøgifter: signaler ingen har bestilt

Noen stoffer brytes så sakte ned at de samler seg opp i levende vesener. De kalles **miljøgifter**. For hvert ledd i næringskjeden blir konsentrasjonen høyere.

Få steder merkes det bedre enn her. Det finnes nesten ingen fabrikker på Grønland, men vind og hav frakter stoffene nordover, og isbjørnen står øverst i en lang, fet næringskjede. **Kvikksølv** kan skade nerveceller. **PCB**, som ble brukt i maling og elektrisk utstyr, kan forstyrre hormoner, blant annet ved å ta plassen deres på stoffene som frakter dem i blodet.

Det finnes en god nyhet: PCB er forbudt, og målinger av isbjørn på Svalbard viser at mengden har gått ned siden 1990-tallet. Det tok tid, for stoffet forsvinner sakte. Men internasjonale avtaler virket. For folk flest er sjømat fortsatt sunn mat, og Mattilsynet sier fra om de få stedene og fiskeslagene der man bør være forsiktig.`,
    { f: F.bilde("miljogift", { navn: true, anim: false, maks: 440 }), t: "Fra plankton til sel. Dyret på toppen får i seg alt de andre har samlet." },
    { regel: "- **Får du ikke kontakt, eller er pusten langsom eller rar:** Ring **113** med en gang. Legg personen på siden hvis hen puster selv. Bli der. Si hva som er tatt, hvis du vet det. Helsepersonell er der for å hjelpe, ikke for å straffe.\n- **Usikker på om noe er giftig:** Giftinformasjonen **22 59 13 00**, hele døgnet.\n- **Vil du snakke med noen?** RUSinfo **915 08 588**, helsesykepleier eller ung.no.\n- **Drikker eller ruser noen hjemme seg?** Det er aldri din skyld eller ditt ansvar. Alarmtelefonen for barn og unge er **116 111**.", navn: "Når det trengs hjelp" },
    { les: "Melding fra isen", av: "fredag 22. mai kl. 20.10", tekst: "Fast grunn under skiene. Stein. 33 km i dag, sum 554. −3 i morges, pluss nå.\n\nDet lukter tang. Vi hadde glemt at ting kan lukte. Brensel igjen: 1,5 liter. Batteri: 9.\n\nVi er framme, Grete. R, A og H." },
    { les: "Basens bok", av: "Florø, fredag 22. mai", tekst: "Dag 26.\n\nSvarte: «Mottatt.» Så satt jeg litt. Så skrev jeg: «Bra.»\n\nTok ned lappen fra kjøleskapet." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene?\n\na) avhengighet\n\nb) abstinens\n\nc) bivirkning", svar: "a) Du klarer ikke å la være, enda du vil eller vet at det skader deg. b) Ubehag eller sykdom når stoffet blir borte. c) En virkning av et legemiddel som du ikke ønsker." },
    { grad: 2, sp: "En tablett gir 400 mg virkestoff i kroppen. Halveringstiden er 2 timer. Hvor mye er igjen etter 6 timer?", svar: "Tre halveringer: 400 → 200 → 100 → 50 mg." },
    { grad: 3, sp: "I en sjø har vannet svært lite kvikksølv. Småfisk har 0,05 mg per kilo, og hver gjedde har 10 ganger så mye. Hvorfor har gjedda mer, enda de lever i det samme vannet?", svar: "Gjedda har 0,5 mg per kilo. Den spiser mange småfisk gjennom livet, og kvikksølvet blir værende i kroppen fordi det brytes sakte ned og skilles sakte ut. Alt de små har samlet, samles i den store." },
    { grad: 4, sp: "En venn sier: «Snus er jo ikke farlig. Det er bare røyk som gir kreft.» Hva er riktig, hva mangler, og hvordan ville du svart uten å moralisere?", svar: "For eksempel: Det er riktig at røyk er mye verre for lungene fordi den har tjære og karbonmonoksid. Men snus inneholder nikotin, som er svært avhengighetsskapende, særlig for en hjerne som fortsatt utvikler seg, og den inneholder også stoffer som kan gi sykdom. Å være mindre farlig enn røyk er ikke det samme som å være trygt. Et godt svar spør gjerne hva vennen selv tenker, og hjelper hvis hen vil slutte." },
    { grad: 4, sp: "Hvorfor testes nye medisiner mot en liksommedisin (placebo), og hvorfor bør verken pasienten eller legen vite hvem som får hva?", svar: "Mange blir litt bedre bare fordi de venter det, eller fordi sykdommen går over av seg selv. Uten sammenligning tror vi at medisinen gjorde det. Vet pasienten hva hen får, påvirker det opplevelsen. Vet legen det, kan legen komme til å tolke resultatene i den retningen. Vi legger lettest merke til det vi venter å se." },
    { grad: 5, sp: "Drøft: Skal det være 18-årsgrense på energidrikker med mye koffein? Bruk det du vet om synapser, søvn og hjernen til unge, og ta med minst ett godt argument mot.", svar: "For: Koffein stenger signalet om trøtthet, kan gi dårligere søvn, og unge trenger søvn til læring. De veier ofte mindre, så dosen per kilo blir større, og store mengder kan gi hjertebank. Mot: Kaffe og te har også koffein og er lov. Forbud kan gjøre drikken mer spennende, og foreldre kan mene at de bør bestemme. En aldersgrense krever at butikker kontrollerer. Et mellomstandpunkt kan være 16 år, tydelig merking eller grenser for boksstørrelsen. Det viktige er at du skiller fakta (hva koffein gjør) fra verdier (hvem som skal bestemme)." }
  ] },

  { navn: "Skoesken på biblioteket", ferd: ["nf9-seksuellhelse"], km: "KM13872", antall: [1, 1, 1, 1, 0], inn: [
    `De tre er i Isortoq, en liten bygd ved kysten. Det er pinse, og helikopteret går ikke før tirsdag. De har strøm i veggen, varm suppe og god tid.

På biblioteket i Florø har det stått en skoeske siden april. «Spør ekspedisjonen», står det på lokket. De første lappene handlet om isbjørner og do i minus tretti. («Fort», svarte Hedda på det siste.) Så oppdaget noen at hun er sykepleier, og at ingen trengte å skrive navn. Etter det handlet lappene om noe annet.

Grete har tatt bilde av alle. Hedda bruker pinsehelga på å svare.

### «Hvorfor gjør mens så vondt, og er det farlig?»

**Livmoren** er en muskel på størrelse med en liten pære. Hver måned bygger den opp en slimhinne som et egg kan feste seg i. Kommer det ikke noe, slippes den, og livmoren trekker seg sammen for å få den ut. Det kan gjøre vondt, særlig de første årene. Varme, bevegelse og smertestillende hjelper mange.

Hele syklusen styres av hormonene fra forrige del. **Østrogen** bygger opp slimhinnen, en topp av hormonet LH løser ut egget, og **progesteron** holder slimhinnen klar. 21 til 35 dager er vanlig, og hos unge varierer det mer. Får du så vondt at du må være hjemme fra skolen, skal du få hjelp. Det er ikke noe du bare må tåle.`,
    { f: F.bilde("menssyklus", { navn: true, anim: false, maks: 620 }), t: "Hormonene og slimhinnen gjennom 28 dager. Få har en syklus som følger tegningen nøyaktig." },
    `### «Kan man bli gravid den første gangen?»

Ja. Kroppen teller ikke. Omtrent midt i syklusen slipper en **eggstokk** et egg, og det lever i rundt ett døgn. Men sædceller kan leve i opptil fem døgn og vente på det. Møtes de i **egglederen**, smelter én sædcelle sammen med egget, og det er **befruktet**. Etter omtrent en uke fester klumpen av celler seg i livmoren.`,
    { f: F.bilde("livmor", { navn: true, anim: false, maks: 520 }), t: "Livmoren, egglederne og eggstokkene, sett forfra." },
    { eks: "Hvor mange dager i en syklus kan samleie føre til graviditet? Bruk tallene over, og en eggløsning på dag 14.", los: ["Sædceller kan leve i fem døgn: Dag 9 til 14 kan de vente på egget.", "Egget lever i omtrent ett døgn etter eggløsningen: til dag 15.", "Det blir **rundt seks dager**. Men ingen kan se på forhånd når eggløsningen kommer, og hos unge flytter den på seg.", "Derfor er det å telle dager en dårlig form for prevensjon, selv om regnestykket er riktig."] },
    `### «Hva er sikrest?»

Det finnes to slags **prevensjon**. Noen stopper eggløsningen eller gjør det vanskelig for sædcellene, oftest med hormoner. Andre stenger veien. Tallene under viser hvor mange av 100 par som blir gravide i løpet av ett år, når de bruker metoden slik folk flest gjør, altså med glemte piller og alt.`,
    { f: soylediagram([["uten", 85, "#c4402f"], ["kondom", 13, "#2d6db3"], ["p-pille", 7, "#2d6db3"], ["stav, spiral", 1, "#3f8a57"]], { xn: "metode", yn: "gravide av 100 i løpet av ett år", b: 520, h: 290, alt: "Søyler for graviditeter per 100 par i ett år: uten prevensjon 85, kondom 13, p-pille 7, p-stav eller spiral omtrent 1" }), t: "Prevensjon slik den virker i hverdagen (amerikanske tall)." },
    { f: F.bilde("prevensjon", { navn: true, anim: false, maks: 620 }), t: "Noen vanlige midler. Bare ett av dem beskytter også mot smitte." },
    `Bare **kondom** beskytter mot **seksuelt overførbare infeksjoner**. Den vanligste er klamydia. I 2025 ble det funnet rundt 22 300 tilfeller i Norge, og to av tre var under 25 år. De fleste merker ingenting, men infeksjonen kan gjøre det vanskelig å få barn senere. Testen er enkel, og behandlingen er en kur med antibiotika. Mange bruker derfor to ting: noe mot graviditet, og kondom mot smitte.

Går noe galt, finnes **nødprevensjon** på apoteket, uten resept og uten aldersgrense. Den virker best så fort som mulig, og senest innen tre eller fem døgn, avhengig av typen. **HPV-vaksinen**, som alle får tilbud om på 7. trinn, beskytter mot virus som kan gi kreft.

### «Hvordan vet jeg om den andre faktisk vil?»

Du spør. Det er ikke flaut, og svaret er mye mer verdt enn en gjetning. **Samtykke** er et ja som er tydelig, frivillig og kan trekkes tilbake når som helst, også midt i. Taushet er ikke et ja. Et ja etter mas er heller ikke det. En som sover eller er sterkt beruset, kan ikke samtykke.

Siden 1. juli 2025 sier loven det rett ut: Å ha sex med noen som ikke har samtykket i ord eller handling, er voldtekt. Den seksuelle lavalderen er 16 år, og den er der for å beskytte dem som er yngre.

Tenk på det som et system med sender og mottaker. Er signalet uklart, runder du ikke av til 1. Du ber om å få det en gang til.

### «Alle andre har gjort det.»

Nei. De fleste på 9. trinn har ikke det, og ingen har dårlig tid. Noen blir forelsket i det andre kjønnet, noen i sitt eget, noen i flere og noen ikke i noen. Noen kjenner at kjønnet de fikk ved fødselen, ikke stemmer. Du trenger ikke å vite det nå, og ingen andre har rett til å bestemme det for deg eller fortelle det videre.

### «Noen har et bilde av meg.»

Den som deler et privat bilde uten lov, bryter loven. Du som er på det, har *ikke* gjort noe galt, uansett hvordan bildet ble til. Ta vare på bevis, si fra til en voksen du stoler på, og ta kontakt med **slettmeg.no** eller politiet. Nakenbilder av noen under 18 er det forbudt å dele, også for andre ungdommer.

### «Hva mener du om abort?»

«Det er ikke jeg som skal bestemme hva du mener», skriver Hedda. «Men jeg kan vise deg hvordan du finner ut av det.»`,
    { regel: "**Fakta:** I Norge kan den gravide selv bestemme å avslutte et svangerskap til og med uke 18 (loven fra 1. juni 2025). Etter det avgjør en nemnd. Under 16 år bestemmer hun også selv, men foreldrene skal som hovedregel få vite det.\n\n**Hvorfor noen er for:** Et svangerskap skjer i kroppen til én person, og hun må kunne bestemme over den. Der abort er forbudt, skjer den likevel, men farligere.\n\n**Hvorfor noen er mot:** Et foster er begynnelsen på et menneske og har en verdi som må beskyttes, uansett hvordan det ble til.\n\n**Det vanskelige:** Naturfaget kan fortelle hvordan et foster utvikler seg uke for uke. Det kan ikke si hvor mye det er verdt. Det spørsmålet må etikk, politikk og for mange også tro svare på.", navn: "Slik drøfter du reproduktiv helse" },
    `**Reproduktiv helse** er mer enn abort. Det handler om å kunne velge om og når man vil ha barn, om trygge fødsler og om å få hjelp når man ikke blir gravid. I 2023 døde det i verden rundt 700 kvinner hver dag av årsaker knyttet til svangerskap og fødsel, ifølge Verdens helseorganisasjon. De fleste dødsfallene kunne vært hindret.`,
    { regel: "- **Helsesykepleieren** og **helsestasjon for ungdom:** gratis, og de har taushetsplikt.\n- **ung.no:** spør uten navn, og få svar fra fagfolk.\n- **Alarmtelefonen 116 111:** hele døgnet, for alle under 18.\n- **Vold og overgrep-linjen 116 006:** hele døgnet, for alle som har opplevd overgrep.\n\nHar noen gått over grensene dine, er det **aldri din skyld**, uansett hva du gjorde, sa eller hadde på deg. Det er aldri for sent å fortelle det.", navn: "Her får du hjelp" }
  ], oppg: [
    { grad: 1, sp: "Hvor skjer det?\n\na) Egget modnes.\n\nb) Sædcellen møter egget.\n\nc) Det befruktede egget fester seg.", svar: "a) i eggstokken, b) i egglederen, c) i livmoren" },
    { grad: 2, sp: "Hvilken metode beskytter både mot graviditet og mot smitte? Hvorfor velger noen likevel å bruke to midler samtidig?", svar: "Kondom. Det kan sprekke eller sitte feil, så mange bruker for eksempel p-pille, p-stav eller spiral mot graviditet og kondom mot smitte." },
    { grad: 3, sp: "Hvilke av disse er samtykke? Begrunn.\n\na) «Ja, det vil jeg.»\n\nb) Personen sier ingenting og ligger stille.\n\nc) «Greit, da», etter å ha sagt nei fem ganger.\n\nd) Ja i går, men nei i dag.", svar: "Bare a. I b mangler det et tydelig ja, og taushet kan være redsel. I c er det mas og ikke frivillig. I d gjelder det som blir sagt nå, for et ja kan trekkes tilbake." },
    { grad: 3, sp: "En nettside skriver: «Metoden er 99 prosent sikker!» Under står det med liten skrift: «Ved perfekt bruk». Hvorfor er tallet for vanlig bruk mer nyttig? Hvordan kan begge tallene være riktige?", svar: "Perfekt bruk er når alt gjøres riktig hver gang. Vanlig bruk tar med glemte piller og kondom som settes på for sent. Begge er målt, men på ulike måter. Folk flest er ikke perfekte, så tallet for vanlig bruk sier mer om hva man kan vente. Metoder man ikke trenger å huske på, som p-stav og spiral, har nesten like tall." },
    { grad: 4, sp: "Drøft: Bør prevensjon være gratis for alle under 25 år? Finn to argumenter for og to mot, og skill fakta fra verdier.", svar: "For eksempel. For: Det kan gi færre uønskede svangerskap og mindre smitte (fakta som kan undersøkes). Alle får samme mulighet uansett hva foreldrene tjener (verdi). Mot: Det koster penger som kunne gått til andre helsetilbud (fakta om kostnad, verdi om hva som er viktigst). Noen mener at voksne bør betale selv for egne valg (verdi). Et godt svar sier også hva som ville avgjort det, for eksempel tall fra kommuner eller land som har prøvd." },
    { grad: 5, sp: "En av lappene i esken lyder: «En venn ble presset til noe på en fest og sier at det var egen skyld fordi hen hadde drukket.» Skriv svaret til Hedda. Det skal være støttende, riktig og praktisk.", svar: "For eksempel: Si til vennen din at det ikke er hens skyld. Den som er sterkt beruset, kan ikke samtykke, og ansvaret ligger alltid hos den som gikk over grensen. Lytt uten å presse fram detaljer, og spør hva hen trenger nå. Fortell at det finnes hjelp: Vold og overgrep-linjen 116 006 er åpen hele døgnet, og overgrepsmottak kan hjelpe både med undersøkelse og med å sikre spor, helst de første dagene. Dere kan også gå til helsesykepleier eller en voksen dere stoler på. Bli gjerne med. Du trenger ikke løse det alene, og det skal ikke vennen din heller." }
  ] },

  { navn: "Test deg selv", km: "KM13872 KM13873", inn: [
    `Kroppen er full av kjeder: Noe skjer, et signal går, noe svarer. Når du skal forklare en virkning, følger du signalet fra start til slutt og spør på hvert ledd: Hvor lages det? Hvordan kommer det fram? Hva passer det i? Hva skrur det av?`,
    { tab: [["Kjede", "Signalet", "Bryteren"], ["Trekke til seg hånda", "nervesignal via ryggmargen", "muskelen svarer"], ["Senke blodsukkeret", "insulin i blodet", "mindre insulin når det synker"], ["Våkne om morgenen", "lys → mindre melatonin", "mørket om kvelden"], ["Eggløsning", "en topp av LH", "progesteron etterpå"]], t: "Fire kjeder på samme form." },
    { eks: "Forklar hvorfor en som bruker anabole steroider, kan slutte å lage eget testosteron.", navn: "Mønstersvar: følg tilbakekoblingen", los: ["**Vanlig:** Hypothalamus og hypofysen måler hormonet i blodet og bestiller mer når det er lite.", "**Forstyrrelsen:** Steroidene ligner testosteron. Målingen viser «nok», selv om stoffet kommer utenfra.", "**Svaret:** Bestillingen stopper, og testiklene lager mindre.", "**Følgen:** Når personen slutter, er det for lite av begge. Det kan ta lang tid før kroppen kommer i gang igjen."] },
    `### Alle prognosene på ett ark

Tirsdag 26. mai løfter helikopteret fra Isortoq. Grete sitter ved bordet med alle fem prognosene foran seg. To av dem handlet om det samme, ankomsten, og hun legger dem under hverandre.`,
    { f: fasit(), t: "Fire av prognosene mot det som skjedde." },
    `**Den andre prognosen** gjaldt brenselet: Det skulle rekke, med en halv liter til overs. Det ble halvannen. De brukte en halv liter om dagen, som avtalt, men turen fra stormen til kysten tok 13 dager og ikke 15.

Den første og den femte peker på omtrent samme dag. Men den siste hadde et smalere intervall og et mye bedre grunnlag. Det er forskjellen på en gjetning som treffer, og en modell som forstår.

Og legg merke til at ingen av dem sa noe om det viktigste som skjedde. Ingen graf viste at Amir kom til å lete etter en vott han hadde på. Prognosen om batteriet bommet bare med noen timer, men av en annen grunn enn den Grete hadde regnet med. Hadde hun stolt blindt på den, kunne hun tenkt at alt var bra også hvis det *ikke* var det.

Det er derfor regelen på første side var så god. Den spurte ikke hva hun trodde.`,
    { les: "Basens bok", av: "Florø, tirsdag 26. mai", tekst: "Siste side.\n\nI 1888 brukte nyheten om at Nansen var framme, fem uker på å komme til Norge. Den gikk med kajakk og dampskip. Hans var også en melding på noen få ord.\n\nVår brukte to sekunder. Jeg vet ikke om jeg var mindre redd.\n\nDette har jeg lært av en måned med tall: En prognose er ikke et svar. Den er noe å gjøre noe med. Den sier når du skal begynne å lytte ekstra godt.\n\nRagnhild ringte fra flyplassen. Hun spør om jeg vil være base neste gang også. Jeg sa at jeg måtte tenke på det.\n\nHar kjøpt ny bok." },
    `### Din egen prognose

Den siste er din. Velg noe i ditt eget liv som du kan måle hver dag i tre uker: hvor mye du sover, hvor lang tid du bruker til skolen, temperaturen ute klokka åtte, hvor mange sider du leser. Skriv de fem første tallene. Lag en prognose med fire ledd for dag 21. Legg den i en konvolutt, og skriv datoen utenpå.`
  ], oppg: [
    { grad: 1, sp: "Nerver eller hormoner?\n\na) Du vokser fem centimeter på et halvt år.\n\nb) Du blunker når noe kommer mot øyet.\n\nc) Signalet går med blodet.", svar: "a) hormoner, b) nerver, c) hormoner" },
    { grad: 2, sp: "Et stoff har halveringstid på 3 timer. Du får 240 mg klokka 9. Hvor mye er igjen klokka 18?", svar: "9 timer er tre halveringer: 240 → 120 → 60 → 30 mg." },
    { grad: 3, sp: "Finn fire feil, og rett dem: «Når Amir får føling, har han for mye sukker i blodet. Da skal han ta insulin. Er han bevisstløs, bør vi helle saft i munnen hans. Han fikk sykdommen fordi han spiste for mye sukker som barn.»", svar: "1) Føling kommer av for *lite* sukker. 2) Han skal ha sukker, aldri insulin. 3) En bevisstløs skal ikke ha noe i munnen. Legg ham på siden og ring 113. 4) Type 1 skyldes at immunforsvaret har ødelagt cellene som lager insulin, ikke det han har spist." },
    { grad: 4, sp: "Sammenlign Amirs sporsender og et nervesignal. Hva er sender, signal, kode og mottaker i hver av dem? Nevn én viktig forskjell.", svar: "Sporsenderen: Senderen er apparatet, signalet er radiobølger, koden er bit, mottakeren er satellitten. Nerven: Senderen er en nervecelle, signalet er ioner som strømmer, og så signalstoff i synapsen. Koden er hvor tett signalene kommer, og mottakeren er neste celle. En forskjell: Radio går med lysets hastighet gjennom tomt rom, mens nervesignalet må lages på nytt hele veien og går 100 m/s." },
    { grad: 5, sp: "Hvorfor finnes det mottakere i hjernen for et stoff fra en opiumsvalmue, enda mennesket ikke har utviklet seg sammen med den? Bruk både evolusjon og synapser i svaret.", svar: "Mottakerne finnes fordi kroppen lager sine egne smertedempere (endorfiner), og det har vært en fordel å kunne dempe smerte i en farlig situasjon. Morfin ligner tilfeldigvis nok på dem til å passe i den samme mottakeren. Planten lager trolig stoffet som et forsvar mot dyr som spiser den. Mottakeren er altså ikke laget for morfin. Den er en lås som en fremmed nøkkel også åpner." },
    { grad: 5, sp: "«En god prognose er en som treffer.» Drøft påstanden med minst to eksempler fra boka.", svar: "Det er ikke nok å treffe. Batteriprognosen bommet bare med timer, men batteriet stanset også fordi det ble glemt i kulda. Prognosen om ankomst traff, og der økte farten slik modellen sa. En prognose som bommer, kan være god hvis den oppga usikkerhet og viser hvilke forutsetninger som sviktet. Den skal hjelpe deg å handle riktig." }
  ] }
  ],
  samf: kjeden(),
  sam: ["Nervesignalet er elektrisk i cellen og kjemisk i synapsen. Reflekser går via ryggmargen.", "Hormoner lages i kjertler, går med blodet og virker på celler med riktig mottaker.", "Negativ tilbakekobling holder blodsukker og temperatur jevnt.", "Lavt blodsukker: sukker til den som er våken. Bevisstløs: sideleie og 113, ikke noe i munnen.", "Rusmidler, legemidler, doping og miljøgifter griper inn i signaler kroppen allerede har.", "Avhengighet er en sykdom i hjernens tilbakekobling, og det finnes hjelp.", "Bare kondom beskytter både mot graviditet og smitte.", "Samtykke er et ja som er tydelig, frivillig og kan trekkes tilbake.", "Alarmtelefonen for barn og unge: 116 111. Giftinformasjonen: 22 59 13 00. Livsfare: 113."]
}
]];
}
