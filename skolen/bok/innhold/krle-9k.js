/* KRLE 9, kapittel 11: Rettferdighet, med lån nr. 12. Løsningen på gåten står BARE i 11D (og kan nevnes i teksten i 11E), aldri i kapittelnavn, ordliste, bakside, figurer før 11D eller i fasit.
   Tall: Verdensbanken (oktober 2026), SSB (vedvarende lavinntekt 2022–2024), Our World in Data (CO2 per person 2024), Høyesterett HR-2021-1975-S og avtalene om Fosen. T-skjorta, skolen, nybygget og alle på Haugmyr er diktet opp. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, TING, seddel, notat, tidslinje, stolper, lys, mork } = v;
const TOMT = () => E(0, -4, 62, 9, "#d9cca9") + [[-40, -6], [-22, -2], [-6, -8], [12, -3], [28, -7], [44, -2], [-30, -5], [2, -1], [36, -5]].map(([x, y]) => C(x, y, 2, "#b9a981")).join("") + TX(0, -52, "?", { s: 62, v: 500, f: "#c0b08a", h: SERIF });
// Uvitenhetens slør
const slor = () => { const p = (x, h, f) => C(x, 150 - h, 17, f) + P(`M${x - 28} 204V${184 - h + 6}Q${x - 28} ${172 - h} ${x} ${172 - h}Q${x + 28} ${172 - h} ${x + 28} ${184 - h + 6}V204Z`, f); return fig(640, 232, R(210, 8, 426, 198, "#e9e4da", 8) + [[262, 8, "#8a8274"], [336, 22, "#746c60"], [412, 0, "#8a8274"], [488, 18, "#746c60"], [566, 5, "#8a8274"]].map(a => p(...a)).join("") + `<g opacity=".72">` + P("M210 8H636V206H210Z", "#d8dfe2") + "</g>" + [240, 290, 340, 390, 440, 490, 540, 590].map(x => L(`M${x} 8Q${x + 14} 100 ${x} 206`, "#b4c0c5", 2.2)).join("") + [["Rik?", 250, 38], ["Syk?", 350, 38], ["Fattig?", 455, 38], ["Gammel?", 572, 38], ["Rask til å lære?", 318, 78], ["Ny i landet?", 530, 78]].map(([t, x, y]) => TX(x, y, t, { s: 19, v: 800, f: S })).join("") + p(96, 18, FA.sjo) + TX(96, 140, "?", { s: 24, v: 800, f: "#fff" }) + TX(96, 92, "Du", { s: 21, v: 800 }) + TX(423, 226, "Du skal bli en av dem. Du vet ikke hvem.", { s: 18, v: 600, f: SVAK }), { maks: 600, alt: "Uvitenhetens slør: Du står foran et forheng. Bak det ser du bare skygger av mennesker. Rik? Syk? Fattig? Ny i landet? Rask til å lære? Gammel? Du skal bli en av dem, men vet ikke hvem." }); };
// Rettighetene som et gulv
const gulv = () => fig(640, 236, R(4, 4, 632, 86, lys(FA.oker, .82), 8, 2, FA.oker) + TX(320, 34, "Her kan vi være uenige", { s: 20, v: 800 }) + TX(320, 66, "lønn · skatt · premier · karakterer · feriemål", { s: 18, v: 500 }) + ["mat", "bolig", "helsehjelp", "skole", "sikkerhet"].map((t, i) => R(4 + i * 127, 102, 124, 54, FA.sjo, 3, 2, mork(FA.sjo, .6)) + TX(66 + i * 127, 136, t, { s: 19, v: 800, f: "#fff" })).join("") + R(4, 168, 632, 60, "#ece7de", 8) + TX(320, 205, "Hit skal ingen falle. Staten har ansvaret.", { s: 19, v: 700, f: FA.rust }), { maks: 600, alt: "Menneskerettighetene som et gulv av fem planker: mat, bolig, helsehjelp, skole og sikkerhet. Over gulvet kan vi være uenige om lønn, skatt, premier, karakterer og feriemål. Under gulvet skal ingen falle, og staten har ansvaret." });
// Treet (bare i 11D)
const eple = (x, y, r = 8) => C(x, y, r, "#c5402f", 1.6, "#7a2318") + L(`M${x} ${y - r}q1 -5 5 -7`, "#5d4326", 2) + C(x - r * .3, y - r * .3, r * .24, "#ec9a86");
const tre = () => fig(640, 372, R(0, 0, 640, 372, "#eef0ea", 10) + P("M0 318Q160 300 320 312T640 306V362Q640 372 630 372H10Q0 372 0 362Z", "#a9b98b") + R(0, 104, 118, 208, "#c9b8a0") + [130, 190, 250].map(y => R(18, y, 34, 40, "#7f97a3", 2, 3, "#fffdf8") + R(68, y, 34, 40, "#7f97a3", 2, 3, "#fffdf8")).join("") + P("M300 322C306 270 300 240 286 206C268 188 240 178 222 160L230 152C252 168 280 172 296 186C296 160 286 138 278 116L290 112C304 136 312 156 314 184C330 160 356 152 378 128L388 136C368 164 338 178 330 208C326 246 330 284 342 322Z", "#7b5f45", 2.4, "#4d3a29") + L("M314 210C312 250 314 280 318 312M304 214C308 240 306 262 304 288", "#5f4833", 2) + [[212, 138, 52], [262, 92, 58], [330, 70, 60], [394, 104, 54], [424, 152, 42], [312, 128, 50], [180, 172, 32], [366, 164, 34]].map(([x, y, r]) => C(x, y, r, "#6f8f4f")).join("") + [[200, 122, 32], [252, 74, 36], [324, 50, 34], [388, 84, 32], [296, 112, 30], [422, 138, 22]].map(([x, y, r]) => C(x, y, r, "#86a561")).join("") + [[190, 156], [226, 112], [254, 136], [276, 74], [306, 98], [342, 54], [352, 106], [388, 128], [412, 92], [436, 162], [320, 148], [214, 168], [370, 74]].map(([x, y]) => eple(x, y)).join("") + eple(250, 330, 7) + eple(392, 336, 7) + L("M420 332L388 118M462 330L416 112", "#a5793f", 7) + [1, 2, 3, 4, 5, 6].map(i => L(`M${420 - i * 4.8 + 1} ${332 - i * 31}L${462 - i * 7 + 1} ${330 - i * 31}`, "#a5793f", 5)).join("") + P("M490 336L496 300H556L562 336Q526 346 490 336Z", "#b88a55", 2.2, "#6b4b28") + L("M500 304Q526 262 552 304M494 314H558M492 326H560", "#6b4b28", 2.6) + [[508, 298], [524, 294], [540, 298], [516, 288], [533, 287]].map(([x, y]) => eple(x, y)).join(""), { maks: 560, alt: "Et stort, gammelt epletre foran en skolebygning. En stige står mot treet, og ved siden av står en kurv med røde epler." });
const plan = () => fig(640, 292, R(4, 4, 632, 284, "#e6ead9", 8) + R(24, 20, 410, 84, "#cbb9a0", 4, 2.4, "#8a765a") + TX(229, 56, "Nybygget", { s: 21, v: 800 }) + R(196, 92, 66, 14, "#fffdf8", 0, 2, "#8a765a") + TX(229, 88, "hoveddør", { s: 17, v: 600 }) + R(434, 34, 34, 56, "#fffdf8", 0, 2, "#8a765a") + TL(482, 54, ["bakdør, forbi", "søppelrommet"], { a: "start", s: 17, v: 600, lh: 22 }) + P("M210 106H248V178H560V216H210Z", "#f6f1e4", 2.4, "#8a8274") + L("M229 112V197H552", "#b5533f", 3, `stroke-dasharray="8 7"`) + TX(472, 170, "rampa", { s: 18, v: 800, f: FA.rust }) + C(346, 196, 54, "#7f9f5c", 2.4, "#4f6a36") + C(334, 186, 32, "#97b674") + C(346, 196, 7, "#5d4326") + TX(346, 230, "nr. 12", { s: 19, v: 800, f: "#22311a" }) + TX(620, 274, "skolegård og busstopp", { a: "end", s: 17.5, v: 600, f: SVAK }), { maks: 580, alt: "Skisse av skolegården sett ovenfra. Nybygget har hoveddør. Den eneste rampa går fra busstoppet og opp til hoveddøra, og nr. 12 står midt i den. På siden av bygget er det en bakdør forbi søppelrommet." });
const poding = () => { const kvist = (x, y) => P(`M${x - 6} ${y - 92}H${x + 6}V${y}L${x - 6} ${y - 26}Z`, "#8a6a49", 2, "#4d3a29") + [[7, -78, 1], [-7, -58, -1], [7, -40, 1]].map(([a, b, s]) => P(`M${x + a} ${y + b + 8}Q${x + a + s * 11} ${y + b + 2} ${x + a + s * 5} ${y + b - 10}Q${x + a - s * 1} ${y + b - 4} ${x + a} ${y + b + 8}Z`, "#b98a5c", 1.6, "#4d3a29")).join(""), rot = (x, y) => P(`M${x - 6} ${y - 26}L${x + 6} ${y}V${y + 62}H${x - 6}Z`, "#6d5a45", 2, "#3d3024") + L(`M${x} ${y + 60}Q${x - 6} ${y + 78} ${x - 24} ${y + 86}M${x} ${y + 60}Q${x + 4} ${y + 80} ${x + 22} ${y + 88}M${x} ${y + 60}V${y + 92}`, "#6d5a45", 4); const jord = x => P(`M${x - 74} 184Q${x} 172 ${x + 74} 184V232H${x - 74}Z`, "#b69a78"); return fig(640, 300, [[110, 1], [320, 2], [530, 3]].map(([x, n]) => R(x - 102, 4, 204, 292, "#fffdf8", 8, 2, "#c9bc9c") + C(x - 82, 24, 14, FA.sjo) + TX(x - 82, 30, String(n), { s: 17.5, v: 800, f: "#fff" })).join("") + jord(320) + jord(530) + G(110, 164, 1.2, kvist(0, 0)) + rot(320, 140) + kvist(530, 140) + rot(530, 140) + [0, 1, 2, 3, 4].map(i => L(`M521 ${112 + i * 7}L539 ${116 + i * 7}`, "#e8d9a8", 5)).join("") + TL(110, 260, ["En kvist fra nr. 12,", "skåret i dvalen"], { s: 17, v: 600, lh: 22 }) + TL(320, 260, ["En ung rot med", "samme skrå snitt"], { s: 17, v: 600, lh: 22 }) + TL(530, 260, ["Bundet tett sammen.", "Så må man vente."], { s: 17, v: 600, lh: 22 }), { maks: 600, alt: "Poding i tre steg. 1: En kvist med tre knopper, skåret skrått i dvalen. 2: En ung rot med samme skrå snitt. 3: De to er bundet tett sammen. Så må man vente." }); };
return [
{ navn: "Rettferdighet", f: seddel(12, TOMT, { av: "dem som kommer etter", dato: "7. mai 2001", naar: "–––––––––", alt: "Låneseddel nummer 12. Lånt av: dem som kommer etter. Dato: 7. mai 2001. Under Skal leveres tilbake står det bare en strek. Rommet er tomt." }),
  laer: ["å bruke tre prinsipper for hva som er en rettferdig fordeling", "å forklare hva menneskerettighetene krever når noen er fattige", "å drøfte klima og bærekraft: Hvem skylder hvem noe?", "å bruke alt du har lært i år, på en sak uten et enkelt svar"],
  inn: [
    { les: "Frids liste, fredag 2. oktober", av: "Rom 23. Til stede: alle tre, og rektor en stund", tekst: `1. **Elleve av tolv.** Vi er ferdige med hyllene. Rom 12 er fortsatt bare støv.

2. **Lappen.** Magne har lagt 300 kroner i en konvolutt. Han har skrevet «Fredag» på den.

3. **Nyheten.** Rektor sier at skolen har spart på at vi har ryddet selv. Vi får **3000 kroner** til deling. «Dere finner sikkert ut av det», sa hun, og gikk.

4. **Vi fant ikke ut av det.**

5. **Torsdag klokka elleve** skal vi treffe henne.` },
    `Før du får vite hvordan det gikk på torsdagen, trenger du tre ting: noen måter å dele på, et gulv ingen skal falle under, og et par tanker om dem som ennå ikke er født. De tre i rom 23 fikk bruk for alt sammen, og de hadde seks dager på seg.`
  ],
  del: [
  { navn: "Tre tusen kroner", km: "KM14621", inn: [
    `Kacper syntes det var enkelt. «Tusen på hver.»

    «Jeg har jobbet 45 timer», sa Frid. «Det står i listene. Du har jobbet 30.»

    Ronja sa ingenting. Hun hadde jobbet 25.

    Det finnes minst tre måter å dele noe rettferdig på, og alle er gode.`,
    { tab: [["Prinsipp", "Kacper, 30 timer", "Frid, 45 timer", "Ronja, 25 timer"], ["**Likhet:** alle får like mye", "1000 kr", "1000 kr", "1000 kr"], ["**Innsats:** den som har gjort mest, får mest", "900 kr", "1350 kr", "750 kr"], ["**Behov:** den som trenger mest, får mest", "?", "?", "?"]], t: "Tre prinsipper gir tre svar. Etter innsats blir det 30 kroner for hver time." },
    `Den siste raden var tom fordi ingen hadde spurt. Så la Frid merke til noe hun burde ha sett før. Lista for klasseturen hang på døra. 23 av 24 hadde skrevet seg på. Turen kostet 125 kroner.

    Hun sa ikke noe om det. Hun bare sluttet å snakke om timene sine.

    ### Hvilket prinsipp når?
    Stemmerett gis etter *likhet*. Sykehjelp gis etter *behov*. Medaljer gis etter *innsats* og resultat. Ingen vil at legen skal behandle den raskeste løperen først. De fleste krangler om rettferdighet handler ikke om at noen er slemme, men om at to stykker bruker hvert sitt prinsipp uten å si det høyt.

    To ord til er lette å blande. **Likebehandling** er at alle får det samme. **Likeverdig behandling** er at alle får den samme *muligheten*. Skal hele klassen kunne lese det som står på tavla, må noen ha briller. Det er ikke forskjellsbehandling i ond mening. Uten briller er det bare noen som får undervisning.

    ### Bak sløret
    «Tenk om vi ikke visste hvem av oss vi var», sa Ronja plutselig. «Hva hadde vi bestemt da?»

    Hun visste det ikke, men hun hadde nettopp funnet opp det kjente tankeeksperimentet til den amerikanske filosofen **John Rawls** en gang til. I 1971 skrev han at vi bør tenke oss reglene for et samfunn bak et **uvitenhetens slør**.`,
    { f: slor(), t: "Rawls' tankeeksperiment. Hvilke regler ville du laget?" },
    `Rawls mente at vi bak sløret ville gjort to ting. Vi ville sikret de samme frihetene til alle. Og vi ville bare godtatt forskjeller hvis de også var til fordel for dem som har minst. Det kunne jo være deg.

    En annen amerikansk filosof, **Robert Nozick**, var uenig. I 1974 skrev han at det ikke er *mønsteret* som avgjør om en fordeling er rettferdig, men *måten* folk har fått tingene på. Har du skaffet deg noe ærlig, eller fått det av noen som ga det frivillig, er det ditt. Ingen kan ta det fra deg for å få et penere mønster. Hos Nozick ville Frid hatt en god sak.

    Du må ikke velge den ene for alltid. Rawls hjelper deg med å se dem som har minst. Nozick minner deg om at penger ikke faller fra himmelen, noen har laget dem.`,
    { eks: "Hva gjorde de med de 3000 kronene?", los: ["**Forslag fra Frid:** Vi betaler klasseturen for hele 9B. 24 elever ganger 125 kroner er akkurat 3000.", "**Behov:** Den som ikke hadde råd, kan bli med, uten at noen må si hvem det er.", "**Likhet:** Alle får det samme, en gratis tur.", "**Nozick:** Pengene var deres, og de ga dem bort frivillig. Det er helt i orden.", "**Innvending:** Frid gikk fra 1350 kroner til 125. Rettferdig ble det bare fordi hun selv var med på det."] },
    `«Lista på døra er full nå», skrev Frid den første mandagen etter høstferien. Hun skrev ikke noe mer.`
  ], oppg: [
    { grad: 1, sp: "Hvilket prinsipp er dette: likhet, behov eller innsats? a) Alle får én stemme. b) Den som selger flest lodd, vinner en sykkel. c) Den som er sykest, kommer først inn til legen.", svar: "a) likhet b) innsats c) behov" },
    { grad: 2, sp: "Regn ut: Anna, Bilal og Chris får 2400 kroner for en ryddejobb. Anna har jobbet 6 timer, Bilal 10 og Chris 8. Hvor mye får hver a) etter likhet b) etter innsats?", svar: "a) 2400 : 3 = 800 kroner til hver b) 24 timer til sammen gir 100 kroner timen: Anna 600, Bilal 1000 og Chris 800 kroner" },
    { grad: 3, sp: "Hvorfor sa ikke Frid høyt hva hun hadde sett på lista på døra? Var det riktig?", svar: "Hun ville ikke gjøre noen til et problem alle andre skulle løse. Den det gjaldt, hadde ikke bedt om noe. Ved å gjøre turen gratis for alle slapp noen å spørre og noen å takke. Man kan innvende at hun gjettet, og at det kunne vært en annen grunn." },
    { grad: 4, sp: "Hva ville Rawls og Nozick sagt om at de rikeste betaler høyere skatt enn andre? Skriv to setninger for hver.", svar: "Rawls: Det kan være rettferdig, for bak sløret ville vi sikret oss mot å bli den som har minst. Forskjeller er i orden bare hvis de også hjelper dem nederst. Nozick: Har folk tjent pengene ærlig, er det galt å ta dem med tvang for å gi til andre. De rike kan gi, men det må være frivillig." },
    { grad: 5, sp: "Du er bak uvitenhetens slør. Lag fem regler for skolen din uten å vite om du blir elev, renholder, rektor, en som sliter med å lese, eller en som synes alt er lett. Hvilken av reglene mangler på skolen i dag?", svar: "Gode regler er slike du kan leve med uansett hvem du blir, for eksempel: Ingen kan vaskes etter i friminuttet uten å bli hilst på. Alle prøver finnes også med opplesing. Den som er ferdig, får noe vanskeligere og ikke mer av det samme. Svaret bør si hvem hver regel verner." }
  ] },

  { navn: "Gulvet", km: "KM14621", inn: [
    `Noen spørsmål om fordeling kan vi være uenige om resten av livet. Andre er avgjort. **Menneskerettighetene** setter et gulv. FNs erklæring fra 1948 sier at alle er født frie og med samme menneskeverd, og at alle blant annet har rett til mat, bolig, helsehjelp og utdanning. **Barnekonvensjonen** fra 1989 gjelder alle under 18 år og sier blant annet at barn har rett til å bli hørt og til vern mot skadelig arbeid.`,
    { f: gulv(), t: "Rettighetene er ikke et mål for hvor bra noen skal få det. De er en grense for hvor ille det kan bli." },
    `En rettighet er noe annet enn en gave. **Veldedighet** er noe man gir av godhet, og som man kan slutte med. En **rettighet** er noe den andre har *krav på*. Den som får en gave, må takke. Den som får det hen har rett til, trenger ikke det. Begge deler hjelper, men de sier ulike ting om hvem som har makten.

    ### Under gulvet
    **Ekstrem fattigdom** er å leve for mindre enn tre dollar om dagen, omtrent 30 kroner. Beløpet er regnet om etter hva ting koster i hvert land. Ifølge Verdensbanken gjelder det rundt 811 millioner mennesker, én av ti (oktober 2026). Omtrent 70 prosent av dem bor i Afrika sør for Sahara.

    I Norge måler vi mot det som er vanlig her, og snakker om **relativ fattigdom**. I årene 2022–2024 vokste 98 700 barn opp i familier med **vedvarende lav inntekt**. Det er omtrent hvert tiende barn, to eller tre i en vanlig klasse (SSB). De har som regel mat og et sted å bo. Men de kan mangle det som gjør at man hører til: utstyr, turer, en bursdag å be til. Mange bruker mye krefter på å skjule det.`,
    { feil: "Fattigdom er at noen har vært uheldige eller late.", rett: "Noen er uheldige. Men fattigdom handler også om lønninger, sykdom, krig, skoler og regler andre har laget. **Utbytting** er å tjene på andre uten å gi dem en rimelig del." },
    { f: stolper([["Butikken", 118, FA.sjo, "118 kr"], ["Stoff, frakt og avgifter", 52, FA.salvie, "52 kr"], ["Merket", 24, FA.oker, "24 kr"], ["De som sydde den", 6, FA.rust, "6 kr"]], { venstre: 226, topp: "En oppdiktet T-skjorte til 200 kroner" }), t: "Hvor pengene ble av. Hva skjer med prisen hvis den nederste stolpen blir dobbelt så lang?" },
    `Svaret på spørsmålet under figuren er 206 kroner. Så hvorfor skjer det ikke? Fordi merket kan flytte til en fabrikk som tar 5. **Solidaritet** er å stå sammen med dem det gjelder, så ingen kan spilles ut mot hverandre. Det kan være en fagforening i Bangladesh, eller kunder i Norge som spør hvem som har sydd. Siden 2022 har du loven på din side: **Åpenhetsloven** sier at større firmaer må undersøke om noen i produksjonen får rettighetene sine krenket, og svare når folk spør.

    ### Hva sier tradisjonene?
    Plikten til å dele er eldre enn FN. Ordene er ulike, og de legger vekt på forskjellige ting:`,
    { tab: [["Tradisjon", "Ord", "Tanken"], ["Islam", "zakat", "En fast del av formuen *tilhører* de fattige."], ["Jødedom", "tsedaka", "Ordet er i slekt med *rettferdighet*, ikke med gave."], ["Kristendom", "nestekjærlighet", "Det du gjør mot en av de minste, gjør du mot Jesus."], ["Buddhisme", "dana", "Å gi øver deg i å slippe taket."], ["Humanisme", "menneskeverd", "Alle er like mye verdt, og det er vi som må ordne opp."]], t: "Fem begrunnelser for å dele" },
    `Legg merke til hvem som eier pengene i den øverste raden. Slik mange muslimer forklarer det, får den fattige ikke noe som er ditt. Hen får noe som var hens hele tiden, og som du bare tok vare på. Ronja hadde lest den raden to ganger. «Da er zakat også et lån», sa hun.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på *ekstrem* og *relativ* fattigdom?", svar: "Ekstrem fattigdom er å leve for mindre enn tre dollar om dagen, så man ofte mangler mat, rent vann eller helsehjelp. Relativ fattigdom måles mot det som er vanlig der man bor. Man har som regel mat og bolig, men ikke råd til å delta som andre." },
    { grad: 2, sp: "Veldedighet eller rettighet? a) En butikk gir bort usolgt brød. b) En syk får hjelp på legevakta uten å vise lommeboka. c) En klasse samler inn penger til en skole. d) Alle barn får gratis grunnskole.", svar: "a) veldedighet b) rettighet c) veldedighet d) rettighet" },
    { grad: 3, sp: "En klasse vil samle inn klær til «fattige elever på skolen» og dele dem ut i kantina. Hva er godt tenkt, og hva er dårlig tenkt? Foreslå noe bedre.", svar: "Det er godt tenkt å ville dele. Men utdelingen viser alle hvem som trenger hjelp, og ingen har spurt dem. Et byttestativ som *alle* bruker, utstyr til utlån på biblioteket eller gratis turer når flere uten å stille noen ut." },
    { grad: 4, sp: "«Hvis folk slutter å kjøpe billige klær, mister de som syr, jobben.» Bruk Mill og solidaritet til å svare. Hva er en bedre handling enn å slutte å kjøpe?", svar: "Mill: Man må regne med følgene for alle, også dem som mister inntekten. Derfor er ikke det å slutte å kjøpe alltid best. Solidaritet: Man kan støtte dem som krever bedre lønn, spørre merkene hvor klærne er sydd, og kreve lover som gjelder for alle, så ingen taper på å være anstendig." },
    { grad: 5, sp: "Bør Norge bruke mer på fattige i andre land eller på dem med lav inntekt her? Skriv to korte innlegg som er uenige. Bruk tall fra teksten og minst to av ordene *upartiskhet*, *rettighet* og *solidaritet*.", svar: "Ett innlegg kan bygge på upartiskhet: Alle teller likt, og pengene hjelper mest der folk lever for under tre dollar om dagen. Det andre kan bygge på at staten har et særlig ansvar for rettighetene til dem som bor her, og at 98 700 barn ikke kan vente. Et godt svar gir begge en ærlig sjanse, og kan peke på at det ene ikke alltid utelukker det andre." }
  ] },

  { navn: "Regningen", ferd: ["kr9-rettferd"], antall: [2, 2, 2, 1, 0], km: "KM14621", inn: [
    `Tenk deg et bord der noen spiste for lenge siden og gikk. Så kommer regningen, og den blir lagt foran dem som nettopp har satt seg. Omtrent slik er klimaspørsmålet, bortsett fra at noen av de første gjestene fortsatt spiser.`,
    { f: stolper([["USA", 14.2, FA.rust, "14,2"], ["Kina", 8.7, FA.rust, "8,7"], ["Norge", 6.6, FA.sjo, "6,6"], ["Hele verden", 4.7, FA.brun, "4,7"], ["India", 2.2, FA.oker, "2,2"], ["Pakistan", .8, FA.oker, "0,8"], ["Bangladesh", .6, FA.oker, "0,6"], ["Somalia", .07, FA.oker, "0,07"]], { venstre: 140, rad: 33, topp: "Tonn CO₂ per person i 2024, uten varer kjøpt fra andre land" }), t: "Kilde: Our World in Data. Olja og gassen Norge selger, teller der den blir brent." },
    `**Klimarettferdighet** handler om at de som har sluppet ut minst, ofte rammes hardest, av flom, tørke og hete. Da møtes flere spørsmål:

    - Hvem har *skapt* problemet? Da må de rike landene betale mest.
    - Hvem har *råd* til å løse det? Da blir svaret omtrent det samme.
    - Hvem slipper ut mest *nå*? Da må også Kina og India med.

    **Bærekraft** er å dekke behovene våre uten å ødelegge for dem som kommer etter oss. I 2015 ble landene i FN enige om 17 **bærekraftsmål** for 2030. Det første er å utrydde fattigdom. Mye av dette er lett å være enig i. Men de som kommer etter, har ingen stemmerett, ingen advokat og ingen telefon. Hvem skal snakke for dem?

    ### Har fjellet verdi uten oss?
    De fleste begrunner naturvern med mennesker: Vi trenger ren luft, mat og steder å gå tur. Den norske filosofen og klatreren **Arne Næss** (1912–2009) mente at det ikke var nok.`,
    { f: F.filosof("naess"), t: "Arne Næss. Han bodde i mange år på en hytte høyt oppe under Hallingskarvet." },
    `Naturen har **egenverdi**, skrev han. En art, en elv og et fjell har verdi i seg selv, også om ingen mennesker får noe ut av dem. Han kalte det **dypøkologi**. Tenk tilbake på elva Whanganui, som er blitt en juridisk person. Det var maorienes tanke lenge før det var noen filosofs. I kristendom, jødedom og islam finnes tanken om **forvalteransvar**: Jorda tilhører Gud, og mennesket har den til låns.

    ### Når to gode ting kræsjer
    På Fosen i Trøndelag ble det bygd store vindkraftverk i et område der samiske familier har reinbeite om vinteren. Strømmen er fornybar og trengs for å få ned utslippene. 11. oktober 2021 slo Høyesterett enstemmig fast at tillatelsene var ugyldige. Reindriften er en del av den samiske kulturen, og den har vern i FNs regler om rettighetene til minoriteter. Turbinene var bygd og gikk rundt likevel.

    Det ble store demonstrasjoner, og i 2023 og 2024 kom det avtaler med de to *sijtene*, gruppene som driver med reinen der. (Ordet er sørsamisk. På nordsamisk heter det *siida*.) Turbinene får stå, og familiene får blant annet nytt beiteland og penger. For Sør-Fosen står det i avtalen at reineierne kan si nei til å forlenge driften etter 2045.`,
    { tab: [["Hvem", "Kan si", "Bygger på"], ["Reineier", "Vi har brukt dette landet før det fantes strøm.", "Rettigheter"], ["Klimaaktivist", "Uten ny kraft klarer vi ikke målene.", "Følger"], ["Naturverner", "Fjellet er ikke tomt selv om du ikke ser noen der.", "Egenverdi"], ["Annen reineier", "Vi er slitne og vil ha arbeidsro. Avtalen er god nok.", "Følger og verdighet"]], t: "Oppdiktede stemmer om en ekte sak. Legg merke til at ikke alle reineiere sier det samme." },
    { regel: "**Hvem får fordelene? Hvem får ulempene? Hvem fikk være med å bestemme? Og hvem er ikke til stede, fordi de er langt borte, ikke er født eller ikke er mennesker?**", navn: "Fire spørsmål til en vanskelig sak" },
    { les: "Frids liste, torsdag 8. oktober, klokka 10.40", av: "Bak den gamle fløyen. Til stede: alle tre", tekst: `**Har med:** varme klær, nøkkelen, låneboka, Buddha i en pose.

**Vet:** at hun lever. At hun er åtti. At hun synes vi er trege.

**Vet ikke:** hva som skal leveres tilbake om fire dager. Og hvem man skal levere det til når de ikke har kommet ennå.

**Værmelding:** opphold. **Kacper:** har kjemmet seg.` }
  ], oppg: [
    { grad: 3, sp: "Et rikt land sier: «Vi slipper ut lite. Det er fabrikkene i Asia som er problemet.» Hva mangler i regnestykket?", svar: "Mange av fabrikkene lager ting som blir brukt i de rike landene, og figuren teller ikke varer kjøpt fra andre land. Det sier heller ikke noe om utslipp gjennom historien. Man kan også regne per person i stedet for per land, og da ser det annerledes ut." },
    { grad: 4, sp: "Finn argumentet som er bygget på *rettigheter*, og det som er bygget på *følger*, i Fosen-saken. Hvorfor er det så vanskelig å veie dem mot hverandre?", svar: "Rettigheter: Reindriften er vernet, og staten kan ikke ta bort grunnlaget for kulturen. Følger: Strømmen gir lavere utslipp til fordel for mange. De er vanskelige å veie fordi en rettighet skal verne nettopp når det lønner seg for flertallet å bryte den, mens følgene av klimaendringer også rammer folks rettigheter." },
    { grad: 5, sp: "Noen foreslår et eget «ombud for framtida» som skal si imot Stortinget på vegne av dem som ikke er født. Hvordan skulle ombudet vite hva de vil? Skriv for, imot og din egen konklusjon.", svar: "For: De som rammes, kan ikke stemme, og noen må minne om dem. Ombudet trenger ikke vite alt, bare at de vil trenge mat, trygghet og natur. Imot: Ombudet er ikke valgt, og kan komme til å bruke de ufødte til å si det det selv mener. En konklusjon kan være at ombudet bør få uttale seg, men ikke bestemme." },
    { grad: 5, sp: "Tre land skal dele en klimaregning på 100 kroner. **A** har sluppet ut mye i over hundre år og er rikt. **B** slipper ut mest i dag, men har løftet mange millioner ut av fattigdom på femti år. **C** har nesten ikke sluppet ut noe og blir hardest rammet. Lag to ulike fordelinger. Si hvilket prinsipp hver av dem bygger på, og hva landet som taper, ville svart.", svar: "Etter *hvem som skapte problemet*: A 70, B 30, C 0. B svarer at de også må få bygge landet sitt. A svarer at ingen visste om skaden i starten. Etter *hvem som slipper ut mest nå*: A 35, B 65, C 0. B vil si at A slipper unna gammel gjeld. Tallene kan være andre. Det viktige er at de følger av prinsippet, og at innvendingen er ekte." }
  ] },

  { navn: "Rom 12", km: "KM14621", inn: [
    `Hun satt på en omvendt bærkasse med ryggen mot veggen og kaffe i et lokk. Hun var mindre enn de hadde tenkt seg. Lua var knallrød.

    «Dere har spurt alle de andre først», sa Aud Tveiten. «Det er riktig rekkefølge.»

    Ingen av dem kom på noe å si. Det sto en stige ved siden av henne. Magnes stige. Den sto mot et tre de hadde gått forbi hver dag i over ett år.

    «Nr. 12», sa hun.`,
    { f: tre(), t: "Lån nr. 12, torsdag 8. oktober" },
    `Hun hadde plantet det 7. mai 2001 sammen med en tiendeklasse. Det var 1,40 meter høyt og måtte ha støtte. Hver oktober siden hadde hun kommet i høstferien, plukket, veid og skrevet opp kiloene. Et epletre bærer ofte mye det ene året og lite det neste. Så hadde Magne låst opp skapet, og hun hadde gitt vekk posene. Én til Månestein. Én til Magne. En stor en til lærerværelset uten lapp. Rektor hadde trodd at de kom fra kommunen.

    «Hvem har du *lånt* det av?» spurte Frid. Hun hadde blyanten klar.

    «Av dem som skal gå her når jeg er borte. Man planter ikke et epletre for seg selv når man er 55. Jeg har bare passet på det imens. Trodde dere jeg var død?»

    «Rektor sa …», begynte Kacper.

    «*Nok*», sa rektor. Hun hadde kommet rundt hjørnet med en rull tegninger under armen. «Jeg sa *nok*.»

    ### Streken på tegningen
    Så rullet hun ut tegningen på bærkassa, og da ble det stille på en annen måte.`,
    { f: plan(), t: "Nybygget sett ovenfra. Terrenget er bratt på de andre sidene." },
    `Bakken faller mye. Rampa er den eneste veien til hoveddøra for den som ikke kan gå i trapper, og den må være lang for ikke å bli for bratt. Den går tvers gjennom nr. 12. Det går an å tegne om. Det koster 1,4 millioner kroner og tar åtte måneder. Så lenge må noen elever bruke bakdøra, forbi søppelrommet, mens alle de andre går inn foran.

    «Da tegner vi om», sa Kacper. «Det er 25 år gammelt!»

    «Så noen skal komme inn på skolen bakfra i åtte måneder for et *tre*?» sa Ronja. «Hadde du sagt det om det var deg?»

    De så på Aud.

    «Ikke se på meg», sa hun. «Det er ikke mitt. Det står jo i boka.»

    *Hvem har vi glemt å spørre?* Frid skrev det først og leste det etterpå. De som kommer etter. Noen av dem var jo født. De gikk på barneskolen rett over veien.

    ### Teo, 12
    Teo gikk i sjuende klasse og skulle begynne på Haugmyr neste høst. Han brukte rullestol og hadde en jakke med for mange lommer. De spurte ham fordi han kom til å bruke døra, og fordi moren hans sa ja. Frid sa med en gang at han ikke trengte å svare for alle andre i rullestol. «Fint», sa Teo. «Jeg kjenner ikke alle.»

    De forklarte det to ganger. Han så fra den ene til den andre.

    «Er det et lurespørsmål?»

    «Nei.»

    «Jeg vil inn hoveddøra», sa Teo. «Med de andre. Og jeg vil ha epler.» Han tenkte seg om. «Kan man ikke bare ta det med?»

    «Man kan ikke flytte et så gammelt tre», sa Kacper.

    Aud hadde satt ned kaffen.

    «Ikke *treet*», sa hun langsomt.`,
    { f: poding(), t: "Poding. Slik er epletrær blitt flyttet fra hage til hage i over to tusen år." },
    { les: "Kvittering nr. 12", av: "Skrevet i låneboka, den siste linja 15. juni 2027", tekst: `**9. februar.** Treet er felt. Det sov. Vi skar 40 kvister først og la dem i kjøleskapet på skolekjøkkenet, i fuktig avispapir, merket «Ikke pålegg». Magne saget. Aud sto med lua i hånda. Kacper sa at det var støv i lufta.

**5. mai.** Vi har podet tolv, for man vet aldri hvor mange som klarer seg. Vi har tatt vare på en skive av stammen også. Ronja teller 27 ringer. Aud sier at det var ett år da hun kjøpte det.

**15. juni.** Vi har telt. Ni av tolv har slått ut. De er til Nila, Hanh, Unni, Grete, Jeanette, Kristoffer, Øyvind og Mikael, og Risten, som sier at Karasjok ikke er noe epleland, men at det skal få prøve seg i en bøtte på trappa. Det niende står i skolegården, ved siden av rampa. Det er 38 centimeter høyt. Aud ville ikke ha noe. «Gi det til noen som rekker å se det», sa hun.

**Skal leveres tilbake:** –––––––––

**Mottatt av:** ______________

*Hen som skal skrive under, er ikke født ennå.*` }
  ], oppg: [
    { grad: 2, sp: "Bla tilbake til side 12 i låneboka i kapittel 1, og finn tre linjer som får en ny mening nå. Hvilken av dem kunne du ha skjønt?", svar: "For eksempel «Trenger støtte», «Tålte ikke frosten så godt» og «Stor i år. Da blir det lite neste år». Den siste er kanskje det beste sporet: Hva er det som veksler slik fra år til år? Se også på teorien du skrev ned den gangen." },
    { grad: 3, sp: "«Det er ikke mitt. Det står jo i boka.» Hva mener Aud? Bruk ordet *forvalteransvar* eller *bærekraft*.", svar: "Hun har passet på noe på vegne av dem som kommer etter, og derfor kan hun ikke bestemme over det alene. Det ligner tanken om forvalteransvar: Man har noe til låns og skal levere det videre i god stand. Bærekraft er den samme tanken for hele jorda." },
    { grad: 4, sp: "Kacper og Ronja hadde begge gode grunner. Skriv det beste argumentet for hver av dem. Bruk Kant, Mill eller Rawls minst én gang.", svar: "Kacper: Noe som er plantet for framtida, bør ikke ødelegges fordi noen har tegnet for fort, og 1,4 millioner er lite for noe som kunne stått i hundre år. Ronja: Bak uvitenhetens slør ville ingen gått med på å måtte bruke bakdøra. Med Kant kan man si at noens verdighet ikke kan veies mot penger eller pene omgivelser." },
    { grad: 4, sp: "Er det *det samme* som står i skolegården nå? Bruk flammen fra kapittel 2 i svaret, og finn ett argument for hver side.", svar: "For: Det nye kommer direkte fra det gamle og vil gi det samme igjen, slik én flamme tennes fra en annen. Imot: De 25 årene i skolegården kan ikke flyttes med. Mange buddhister ville sagt at verken «det samme» eller «noe helt annet» er riktig." },
    { grad: 5, sp: "Hva hadde de gjort hvis Teo *ikke* hadde fått ideen? Velg en løsning, si hvem som taper på den, og skriv hva du ville sagt til dem ansikt til ansikt.", svar: "Et godt svar later ikke som om alle vinner. Velger man rampa, taper de som ville beholdt det som sto der, og man kan si at noen ellers måtte ha gått inn bakfra hver dag. Velger man omtegning, må man kunne se Teo i øynene og forklare hvorfor det er verdt åtte måneder forbi søppelrommet." }
  ] },

  { navn: "Test deg selv", inn: [
    `Det var ikke noe løst ark igjen. Men da de skulle gi Aud låneboka tilbake, ristet hun på hodet. Det var plass til én innførsel til, sa hun, på side 13.`,
    { les: "Løst ark 11, nå limt inn på side 13", av: "Auds håndskrift, 8. oktober 2026", tekst: `**Lån nr. 13:** Én lånebok, grønn, litt kaffe på omslaget.

**Lånt av:** Aud Tveiten

**Lånt til:** Frid, Kacper og Ronja

**Skal leveres tilbake:** *når dere har funnet noen som spør*

PS: Magne betalte meg i dag. Jeg sa at det var torsdag. «Da er jeg tidlig ute», sa han.

PPS: Den Buddhaen. Jeg ble så sint da jeg så den i butikken at jeg kjøpte den. Så visste jeg ikke hvem jeg skulle si det til. Nå har dere sagt det for meg. Jeg skal ringe Hanh Tran.` },
    `### Hele året på én side
    Skal du repetere en hel bok, hjelper det lite å lese den om igjen fra begynnelsen. Bruk heller tingene. Dekk til kolonnen til høyre, og si høyt hva du kan om hver av dem. Der det blir stille, slår du opp. Gjør det igjen etter tre dager, og en gang til etter en uke. Det du klarer å si uten å se, kan du.`,
    { tab: [["Nr.", "Tingen", "Hva kan du si om dette?"], ["1", "Lampen", "Guder og puja, samsara, karma og dharma"], ["2", "Trefisken", "De fire sannhetene, den åttedelte veien, retninger"], ["3", "Lupen", "Humanisme, ateisme, agnostisisme, seremonier"], ["4", "Krystallen", "Alternative bevegelser, kritikk og sjekk av påstander"], ["5 og 6", "Steinen og kula", "Sieidi, noaidi, tromme, fornorsking"], ["7", "Fangeren", "Urfolk, hellige steder, tilbakeføring"], ["8", "Ringen", "Kjønn og samliv, tre måter å lese på"], ["9", "Telysholderen", "Allusjon, stereotypi, vinkling, algoritmer"], ["10", "Saltet", "Ikkevold, den gylne regel, person, handling og idé"], ["11", "Ballen", "Kant, Mill og dyd"], ["12", "Det som sto ute", "Fordeling, rettigheter, bærekraft"]], t: "Tolv ting og det de kan minne deg om" },
    `Tolv ting lå i et skap og hadde ikke noe med hverandre å gjøre. Likevel kom det samme spørsmålet igjen på nesten alle kvitteringene. Se tilbake på svarene. I kapittel 1 var det moren til Nila. I kapittel 6 var det damen på fabrikken. I kapittel 8 var det hun som skrev boka, og til slutt var det noen som ennå ikke fantes. Det er en god arbeidsmåte i dette faget: Når du er ferdig med å skrive om en gruppe, se etter hvem i den du ikke har hørt. Det er ofte barna, de som er uenige med lederne, eller de som har flyttet ut.

    ### En siste ting om å drøfte
    I år har du møtt mange som var uenige: buddhister om en telyslykt, en kristen og en humanist om en ring, Rawls og Nozick, Kacper og Ronja. Noen ganger fant de en tredje vei, slik de gjorde med ringen og løftet. Ofte gjorde de ikke det. Å drøfte er ikke å bli enige. Det er å gjøre uenigheten *mer nøyaktig*, så dere vet hva dere faktisk er uenige om. Det er sjelden det dere trodde.

    Neste år skal du bruke alt dette på større spørsmål: hvordan religioner har forandret historien og er blitt forandret av den, hva det vil si å leve et godt liv, og hvordan du selv skal finne ut hva du mener. Ta med deg spørsmålet fra kvitteringene. Det virker der også.`
  ], oppg: [
    { grad: 1, sp: "Hva hører sammen? *Rawls*, *Næss*, *Nozick*, *zakat* og a) egenverdi b) uvitenhetens slør c) en fast del til de fattige d) måten du har fått noe på.", svar: "Rawls b, Næss a, Nozick d, zakat c" },
    { grad: 2, sp: "Forklar forskjellen: a) likebehandling og likeverdig behandling b) veldedighet og rettighet c) stereotypi og karikatur", svar: "a) at alle får det samme, og at alle får den samme muligheten b) noe man gir av godhet, og noe den andre har krav på c) et fast og for enkelt bilde av en gruppe, og en tegning som overdriver for å få fram noe" },
    { grad: 3, sp: "Velg to av tingene i skapet fra to ulike religioner eller livssyn. Hva har de til felles, og hva skiller dem? Bruk minst fire fagord.", svar: "For eksempel lampen og trefisken: Begge brukes til å samle oppmerksomheten i et ritual. Lampen hører til puja og er rettet mot en gud. Trefisken holder rytmen når mahayanabuddhister resiterer, og minner om å være våken. Bygg svaret opp med ett spørsmål til begge, slik du lærte i kapittel 9." },
    { grad: 4, sp: "Hvilken av de tolv tingene burde *ikke* ha blitt levert tilbake, eller burde ha gått til noen andre? Begrunn med noe fra boka.", svar: "Her finnes det flere gode svar. Noen vil si at ringen burde vært på skolen som minne, andre at ballen burde stått i en monter med historien om barna i Sialkot. Et godt svar sier hvem som har rett til å bestemme, og hva de selv ville sagt." },
    { grad: 4, sp: "«Man bør ikke mene noe om en religion man ikke tilhører.» Drøft påstanden med to eksempler fra boka, ett for og ett imot.", svar: "For: Bildet av sjamanen i spillet viser hvor galt det kan gå når noen lager noe om en gruppe uten å spørre. Imot: Når noen bestemmer for mye over medlemmene sine, trengs det folk utenfor som sier fra. En konklusjon kan være at man kan mene noe, men at man først må vite noe og ha hørt på dem det gjelder." },
    { grad: 5, sp: "Lag din egen side i en lånebok. Velg noe *du* har lånt av dem som kommer etter, eller av noen før deg. Skriv: lånt av, dato, skal leveres tilbake når, og en kvittering på 80–120 ord med minst ett etisk dilemma.", svar: "Det kan være en ting, et sted, et språk, en oppskrift eller et yrke. Et godt svar har en betingelse som sier noe viktig, og et ekte dilemma der begge valg koster noe. Den siste linja i kvitteringen kan være den vanskeligste: Hvem har du glemt å spørre?" }
  ] }
  ],
  sam: ["Tre prinsipper for fordeling: **likhet**, **behov** og **innsats**. Mange krangler handler om at folk bruker hvert sitt.", "**Likeverdig behandling** gir alle den samme muligheten, ikke alltid det samme.", "**Rawls**: Lag reglene bak **uvitenhetens slør**. **Nozick**: Det avgjørende er om du har fått det på en ærlig måte.", "**Menneskerettighetene** er et gulv. En **rettighet** er noe du har krav på, mens **veldedighet** er noe man gir.", "**Ekstrem fattigdom** er under tre dollar om dagen. **Relativ fattigdom** måles mot det som er vanlig der du bor.", "**Klimarettferdighet**: De som har sluppet ut minst, rammes ofte hardest. **Bærekraft** tar hensyn til dem som kommer etter.", "**Arne Næss** mente at naturen har **egenverdi**. Mange religioner snakker om **forvalteransvar**.", "Spør hvem som får fordelene, hvem som får ulempene, hvem som bestemte, og hvem som ikke er til stede."] }
]; }];
}
