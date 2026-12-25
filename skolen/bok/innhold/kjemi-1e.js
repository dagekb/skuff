/* Kjemi 1, kapittel 5: På laben. Sikkerhetsdatablad, fare og risiko, usikkerhet og feilkilder.
   Kilder: sikkerhetsdatablad for kobber(II)sulfat pentahydrat fra ITW Reagents, versjon 13.05, 12.11.2024 (H302, H318, H410, LD50 481 mg/kg, LC50 fisk 96 t 0,15 mg/L, avsnitt 12 og 13), oversatt og forkortet.
   Ordlyden i H- og P-setningene er den offisielle norske. Grenser for natriumhydroksid: 5, 2 og 0,5 prosent (CLP, bilag VI). Saltsyre 0,1 mol/L: bare H290.
   Førstehjelp: Giftinformasjonen (22 59 13 00) og Helsenorge. Veiingene av vannet er laget for boka, og passer med tettheten til vann med omtrent 6 g løste salter per liter. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, etikett, beger } = BOKER["kjemi-1"].v;
const merke = (id, x, y, b) => inn(F.fare(id), x, y, b, b);
const benk = () => fig(640, 268, `<clipPath id="k5a"><rect width="640" height="268" rx="6"/></clipPath><g clip-path="url(#k5a)">` + R(0, 0, 640, 268, "#e2e9ec", 0, 0) + R(0, 212, 640, 58, "#37474f", 0, 0) + strek("M0 212H640", "#20292e", 3) + P("M226 90V210Q226 226 242 226H398Q414 226 414 210V90Q414 72 388 66V42H252V66Q226 72 226 90Z", "#eef4f7", 3, MORK) + P("M228 152H412V210Q412 224 398 224H242Q228 224 228 210Z", CUBLA, 0) + R(246, 16, 148, 30, "#c4402f", 4, 2.4, MORK) + R(238, 96, 164, 104, "#fff", 2, 2, MORK) + TX(320, 118, "Kobbersulfat", { s: 18, f: MORK }) + merke("etsende", 240, 126, 52) + merke("helsefare", 294, 126, 52) + merke("miljofare", 348, 126, 52) + TX(320, 194, "FARE", { s: 17, f: ROD })
  + P("M50 176Q50 146 84 146H128Q142 146 146 158Q150 146 164 146H176Q208 146 208 176Q208 202 180 202H166Q152 202 148 186H144Q140 202 126 202H82Q50 202 50 176Z", "#d5ecf4", 4, "#2b3a44", 'fill-opacity=".85"') + strek("M52 168L34 150M206 168L216 146", "#2b3a44", 5) + strek("M74 158L98 190M170 158L190 186", "#fff", 4, 'opacity=".8"') + P("M462 210V136Q462 126 471 126T480 136V122Q480 112 489 112T498 122V116Q498 106 507 106T516 116V124Q516 114 525 114T534 124V164L544 152Q552 144 560 150T560 166L534 200V210Z", "#5aa7c7", 3, "#214f63") + R(456, 200, 86, 20, "#4b93b2", 4, 3, "#214f63") + strek("M480 136V160M498 122V156M516 124V160", "#214f63", 2.4) + "</g>", "En benk med vernebriller, en flaske kobbersulfat med tre faremerker og ordet fare, og et par blå hansker", 640);
const hkode = () => fig(640, 176, TX(150, 74, "H", { s: 58, f: MORK, a: "middle" }) + TX(206, 74, "4", { s: 58, f: ROD }) + TX(262, 74, "10", { s: 58, f: "#5b6671" }) + strek("M150 88V112H108M206 88V112M268 88V112H320", GRA, 2) + TX(92, 134, "fare", { s: 18 }) + TX(206, 134, "slag", { s: 18, f: ROD }) + TX(330, 134, "hvilken", { s: 18, f: "#5b6671" }) + [["2", "fysisk, som brann"], ["3", "helse"], ["4", "miljø"]].map(([a, b], i) => C(424, 34 + i * 42, 15, ROD, 0) + TX(424, 40 + i * 42, a, { s: 18, f: "#fff" }) + TX(448, 40 + i * 42, b, { s: 18, a: "start", v: 500 })).join("") + TX(16, 170, "P-setninger begynner på P og sier hva du skal gjøre.", { s: 17, a: "start", v: 500 }), "Koden H410 delt opp. H betyr fare. Første siffer sier hvilket slag: 2 er fysisk, 3 er helse og 4 er miljø. Resten sier hvilken", 600);
const luta = () => { const X = p => 46 + (Math.log10(p) + 1.1) / 3.1 * 560, g = [[.08, .5, "#dcebd9", "ikke merket"], [.5, 2, "#ffe9a8", "irriterer"], [2, 5, "#f2b98e", "etser"], [5, 100, "#dd7a66", "etser fort"]]; return fig(640, 214, g.map(([a, b, f, t]) => R(X(a), 60, X(b) - X(a), 56, f, 0, 2) + TX((X(a) + X(b)) / 2, 94, t, { s: b === 5 ? 18 : 18, f: MORK })).join("") + [[.5, "0,5 %"], [2, "2 %"], [5, "5 %"]].map(([p, t]) => TX(X(p), 140, t, { s: 17, v: 500 })).join("") + [[.4, "0,10 mol/L\ntil titrering", 18], [3.85, "1,0 mol/L", 34], [99, "avløps-\nåpner", 18]].map(([p, t, y], i) => strek(`M${rd(X(p))} ${i === 1 ? 40 : 44}V58`, S, 2.2) + pil(X(p), 48, X(p), 59, S, 2.4) + TX(Math.min(X(p), 572), y, t, { s: 17, a: i === 0 ? "end" : "middle" })).join("") + TX(46, 178, "natriumhydroksid i prosent av massen", { s: 18, a: "start" }) + TX(46, 204, "(hvert trinn til høyre er mange ganger mer)", { s: 17, a: "start", v: 500 }), "Natriumhydroksid er ikke merket under 0,5 prosent, irriterer fra 0,5, etser fra 2 og etser raskt fra 5 prosent. Løsningen til titrering ligger på 0,4 prosent, 1,0 mol per liter på 3,9, og avløpsåpner nær 100", 620); };
const matrise = () => { const c = [["#dcebd9", "#ffe9a8", "#f2b98e"], ["#ffe9a8", "#f2b98e", "#dd7a66"], ["#f2b98e", "#dd7a66", "#c4402f"]], X = i => 176 + i * 150, Y = j => 8 + (2 - j) * 66; let u = ""; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) u += R(X(i), Y(j), 146, 62, c[j][i], 3, 1.6); return fig(640, 268, u + ["lite", "sårt, men går over", "varig skade"].map((t, i) => TX(X(i) + 73, 228, t, { s: 17, v: 500 })).join("") + ["sjelden", "kan skje", "skjer lett"].map((t, j) => TX(166, Y(j) + 38, t, { s: 18, a: "end", v: 500 })).join("") + TX(400, 260, "hvor alvorlig →", { s: 18 }) + C(X(1) + 40, Y(1) + 31, 14, "#fff", 2.2) + TX(X(1) + 40, Y(1) + 37, "1", { s: 17, f: MORK }) + C(X(0) + 108, Y(0) + 31, 14, "#fff", 2.2) + TX(X(0) + 108, Y(0) + 37, "2", { s: 17, f: MORK }) + strek(`M${X(1) + 22} ${Y(1) + 40}C${X(0) + 130} ${Y(1) + 52} ${X(0) + 118} ${Y(0) - 20} ${X(0) + 110} ${Y(0) + 10}`, S, 2.4) + pil(X(0) + 113, Y(0) - 4, X(0) + 109, Y(0) + 13, S, 2.4) + TX(166, 228, "hvor lett ↑", { s: 18, a: "end" }), "Et rutenett med hvor lett noe skjer loddrett og hvor alvorlig det er vannrett. Punkt 1 ligger midt i. Etter tiltak ligger punkt 2 nederst til venstre", 600); };
const trapp = () => fig(640, 246, [["bytt ut", "et mindre farlig stoff", "#8fc79b"], ["bruk mindre", "og tynnere løsninger", "#b9dab0"], ["steng inne", "avtrekk, lokk, plate", "#ffe9a8"], ["gjør det riktig", "orden og opplæring", "#f6cf9a"], ["vern deg", "briller, hansker, frakk", "#eda68b"]].map(([a, b, f], i) => R(4 + i * 20, 4 + i * 48, 632 - i * 40, 42, f, 4, 2) + TX(4 + i * 20 + 18, 32 + i * 48, i + 1 + ". " + a, { s: 19, a: "start", f: MORK }) + TX(632 - i * 20 - 14, 32 + i * 48, b, { s: 18, a: "end", f: MORK, v: 500 })).join(""), "Fem lag av tiltak, bredest øverst: bytt ut, bruk mindre, steng inne, gjør det riktig, vern deg", 600);
/* ---------- Skiver, veiinger, feil ---------- */
const skiver = () => { const sk = (x, y, d) => C(x, y, 58, "#f3f6f8", 2) + C(x, y, 38, "#cfe0f0", 1.6) + C(x, y, 17, "#e98f7c", 1.6) + d.map(([a, b]) => C(x + a, y + b, 4.6, MORK, 1.4, "#fff")).join(""); return fig(640, 178, sk(76, 62, [[-3, 4], [5, -5], [2, 7], [-6, -4], [6, 3]]) + sk(236, 62, [[30, -26], [36, -20], [26, -20], [33, -31], [39, -27]]) + sk(398, 62, [[-32, 10], [24, 28], [6, -38], [34, -14], [-28, -22]]) + sk(560, 62, [[-44, -30], [-10, -40], [-38, 6], [-14, -16], [-46, -8]]) + [["presist", "nøyaktig", 76], ["presist", "ikke nøyaktig", 236], ["ikke presist", "nøyaktig i snitt", 398], ["ikke presist", "ikke nøyaktig", 560]].map(([a, b, x]) => TX(x, 146, a, { s: 18 }) + TX(x, 170, b, { s: 18, v: 500 })).join(""), "Fire skiver med fem treff hver. Tett i midten er presist og nøyaktig. Tett utenfor midten er presist, men ikke nøyaktig. Spredt rundt midten er nøyaktig i snitt. Spredt til den ene siden er ingen av delene", 620); };
const veiinger = () => { const X = v => 60 + (v - 9.95) / .11 * 540, a = [9.98, 9.97, 9.99, 9.98, 9.97], b = [10.03, 10.04, 10.02, 10.03, 10.04], rad = (d, y, f, m) => { const n = {}; return R(X(m - .01), y - 34, X(m + .01) - X(m - .01), 44, f, 2, 0, S, 'opacity=".25"') + strek(`M${rd(X(m))} ${y - 40}V${y + 12}`, f, 3) + d.map(v => { n[v] = (n[v] || 0) + 1; return C(X(v), y + 4 - n[v] * 13 + 6, 6, f, 1.6); }).join(""); }; return fig(640, 226, TX(60, 24, "rent vann", { s: 19, a: "start", f: BLA }) + rad(a, 78, BLA, 9.978) + TX(620, 104, "vannet i flaska", { s: 19, a: "end", f: RUST }) + rad(b, 152, RUST, 10.032) + strek("M60 176H600", S, 2.2) + seri(12, i => strek(`M${rd(X(9.95 + i * .01))} 176v${i % 2 ? 5 : 8}`, S, 1.8) + (i % 2 ? "" : TX(X(9.95 + i * .01), 202, tall(Math.round((9.95 + i * .01) * 100) / 100).padEnd(i === 0 ? 4 : 4, "0"), { s: 16, v: 500 }))) + TX(600, 224, "massen av 10,00 mL (g)", { s: 17, a: "end" }), "Fem veiinger av 10 milliliter rent vann ligger mellom 9,97 og 9,99 gram, med snitt 9,978. Fem veiinger av vannet i flaska ligger mellom 10,02 og 10,04, med snitt 10,032. Feltene for usikkerhet overlapper ikke", 600); };
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 5 PÅ LABEN ==================== */
{ navn: "På laben", f: benk(),
  laer: ["finne det du trenger i et sikkerhetsdatablad, og bruke det til å bestemme hva du gjør", "skille mellom fare og risiko", "vite hva du gjør når noe går galt", "lese av riktig, og oppgi et måleresultat med usikkerhet", "skille tilfeldige og systematiske feil, og avgjøre om et resultat holder"],
  inn: [
    `Det står en kasse med gult avfallsmerke bakerst i kjemirommet, og flaska fra Skarbekken har fått plass ved siden av den. Birk lurer på hvorfor.

«Det er jo bare vann.»

«Det er vann med pH 2,5 og flere tusen ganger mer kobber enn en fisk tåler», sier Reidun. «Når vi er ferdige med det, går det ikke i vasken. Men det betyr ikke at det er farlig å ha det stående.»

Begge deler er sant, og å kunne holde dem fra hverandre er hele poenget med sikkerhet. Kjemikere er ikke folk som er modige. De er folk som har lest etiketten.

Den andre halvdelen av kapitlet handler om noe som ligner mer enn du tror: å vite hvor mye du kan stole på dine egne tall.`
  ],
  del: [
  { navn: "Fare og risiko", ferd: ["kj1-sikkerhet"], km: "KM6223", antall: [1, 1, 1, 1, 1], inn: [
    `### Merkene

Ni røde ruter er felles for det meste av verden. De forteller på et halvt sekund hva slags fare det er snakk om.`,
    { f: F.bilde("faremerker", { navn: true, anim: false }), t: "Utropstegnet betyr mindre alvorlig helsefare, som irritasjon. Mannen med stjerne på brystet betyr skade som kommer over tid." },
    `Ved siden av merkene står **H-setninger**, som beskriver faren, og **P-setninger**, som sier hva du skal gjøre. H kommer av *hazard* og P av *precaution*.`,
    { f: hkode(), t: "H410: «Meget giftig, med langtidsvirkning, for liv i vann.»" },
    `### Sikkerhetsdatabladet

Etiketten er et sammendrag. Hele saken står i **sikkerhetsdatabladet**. Alle som selger et farlig kjemikalie til bruk på en arbeidsplass, må levere et, og det har alltid de samme 16 avsnittene i samme rekkefølge. Du trenger ikke lese alt. Du trenger å vite hvor det står.`,
    { tab: [["Avsnitt", "Her finner du", "Når"], ["2 og 3", "farene og innholdet", "før du bestemmer deg"], ["4", "førstehjelp", "før du starter"], ["6", "hva du gjør med søl", "før du starter"], ["7 og 8", "håndtering, avtrekk, hansker", "når du planlegger"], ["9", "smeltepunkt, løselighet, utseende", "når du regner"], ["11 og 12", "virkning på folk og på natur", "når du vurderer"], ["13", "avfall", "når du rydder"]] },
    `Her er deler av et ekte datablad, for det blå saltet i skapet.`,
    { les: "Kobber(II)sulfat pentahydrat, CAS 7758-99-8", tekst: `**Avsnitt 2.** Varselord: Fare.

- H302 Farlig ved svelging.
- H318 Gir alvorlig øyeskade.
- H410 Meget giftig, med langtidsvirkning, for liv i vann.
- P280 Benytt vernebriller eller ansiktsskjerm.
- P305 + P351 + P338 VED KONTAKT MED ØYNENE: Skyll forsiktig med vann i flere minutter. Fjern eventuelle kontaktlinser dersom dette enkelt lar seg gjøre. Fortsett skyllingen.

**Avsnitt 11.** LD50, svelget: 481 mg per kg kroppsvekt.

**Avsnitt 12.** LC50, fisk, 96 timer: 0,15 mg per liter.

**Avsnitt 13.** Skal ikke i avløpet og ikke i husholdningsavfallet.`, av: "Etter sikkerhetsdatablad fra ITW Reagents, versjon 13.05, 12. november 2024. Oversatt og forkortet." },
    `**LD50** er dosen som dreper halvparten av forsøksdyrene, og **LC50** er konsentrasjonen i vannet eller lufta som gjør det samme. Jo lavere tall, jo giftigere.

Se på de to tallene. For et menneske på 60 kg svarer 481 mg/kg til nesten 30 gram, to spiseskjeer. For fisk holder det med 0,15 *milligram* i en liter vann. Samme stoff, og tallene er så ulike at man nesten tror det er en trykkfeil. Merk deg det. Det er samme gåte som på tavla.

### Fare er ikke risiko

**Fare** er en egenskap ved stoffet. Den er der når flasken står i skapet også. **Risiko** er hvor sannsynlig det er at noe går galt i det *du* skal gjøre, og hvor ille det blir. Du kan sjelden gjøre noe med faren. Risikoen kan du gjøre mye med.`,
    { f: matrise(), t: "Et forsøk før (1) og etter (2) at det er planlagt om. Stoffet er like farlig. Situasjonen er ikke det." },
    `Konsentrasjonen er ofte det viktigste. Natriumhydroksid er avløpsåpner når det er fast, og en ganske rolig løsning når det er 0,10 mol/L. Derfor skal du lese databladet for **den løsningen du bruker**, ikke bare for stoffet.`,
    { f: luta(), t: "Samme stoff, og faren avhenger av konsentrasjonen. Tallene er grensene i det felles europeiske regelverket." },
    `Når du skal senke risikoen, begynner du øverst i trappa, der tiltakene virker best. Arbeidsgivere i Norge har plikt til å vurdere det øverste trinnet: om et farlig stoff kan byttes ut.`,
    { f: trapp(), t: "Brillene er det siste laget. De hjelper når alt det andre har sviktet, og derfor skal de være på hele tiden." },
    { eks: "Dere skal felle kobberhydroksid: 5 mL kobbersulfat, 0,10 mol/L, og noen dråper natriumhydroksid, 0,10 mol/L. Vurder risikoen.", los: ["**Farene:** Kobbersulfat på 0,10 mol/L er omtrent 2,5 prosent. Det irriterer øynene og er giftig for liv i vann. Lut på 0,10 mol/L er så fortynnet at den ikke er merket som etsende eller irriterende.", "**Hva kan skje?** Sprut i øyet når noen rister glasset. Søl på benken. At noen tømmer det i vasken.", "**Tiltak:** små mengder, stativ i stedet for å holde glasset, briller på hele tiden, søl tørkes med papir som går i avfallsdunken.", "**Avfall:** Dunk for tungmetaller. Avsnitt 13 sier ikke i avløpet.", "**Konklusjon:** lav risiko. Den største er for elva, ikke for deg."] },
    `### Når noe går galt

Si fra med en gang. Det er mye bedre å ha avbrutt et forsøk for mye enn ett for lite.`,
    { regel: `**Øyne:** Skyll straks med rikelig lunkent, rennende vann. Er stoffet etsende, skyll i minst 30 minutter, og fortsett på vei til legevakt.

**Hud:** Ta av tilsølte klær og skyll. Etsende stoff: minst 30 minutter. Brannsår: lunkent vann i 20 minutter.

**Svelget:** Skyll munnen. Ikke framkall brekninger.

**Pustet inn:** Ut i frisk luft.

Giftinformasjonen svarer hele døgnet: **22 59 13 00**. Står det om livet: **113**. Ta med etiketten eller databladet.`, navn: "Førstehjelp" },
    `### De faste reglene

Noen vaner gjelder alltid, også når stoffene er ufarlige. Det er slik de blir vaner.

- Ingen mat eller drikke. Aldri smak på noe, og lukt ved å vifte lufta mot nesa.
- Hell syre i vann, og ikke omvendt. Blandingen blir varm, og vann oppå konsentrert syre kan koke og sprute.
- Merk alle beger med navn, konsentrasjon og dato, også vann.
- Bland aldri rester for å se hva som skjer, og bland aldri rengjøringsmidler hjemme. Klorholdige og sure midler gir sammen giftig klorgass.
- Hell aldri noe tilbake i flasken.`,
    { feil: "Forsøket er trygt, for vi har briller og hansker på.", rett: "Verneutstyr gjør ikke forsøket trygt. Det gjør uhellet mindre. Spør først om stoffet kan byttes, om mengden kan halveres, og om det kan gjøres i avtrekk." }
  ], oppg: [
    { grad: 1, sp: "Hva slags fare varsler setningen om, ut fra det første sifferet?\na) H225\nb) H314\nc) H411", svar: "a) Fysisk (meget brannfarlig væske og damp). b) Helse (gir alvorlige etseskader på hud og øyne). c) Miljø (giftig, med langtidsvirkning, for liv i vann)." },
    { grad: 1, sp: "Du får en dråpe saltsyre i øyet. Hva gjør du, i rekkefølge?", svar: "Skyller straks med lunkent, rennende vann og roper på læreren. Fortsetter i minst 30 minutter, tar ut eventuelle linser hvis det går lett, og drar til legevakt mens det fortsatt skylles. Ta med etiketten eller databladet." },
    { grad: 2, sp: "I hvilket avsnitt i databladet leter du etter:\na) hvilke hansker du skal bruke?\nb) hva du gjør med restene?\nc) om stoffet løser seg i vann?\nd) hva du gjør hvis noen svelger det?", svar: "a) 8. b) 13. c) 9. d) 4." },
    { grad: 2, sp: "Finn faren og risikoen i hver setning.\na) En kasse fyrverkeri i en låst container.\nb) En liter 7 prosent eddik på kjøkkenbenken.\nc) En gryte med stearin på en varm kokeplate, uten tilsyn.", svar: "a) Stor fare, lav risiko så lenge den er låst og tørr. b) Liten fare og lav risiko, men det svir i øynene. c) Faren er middels, risikoen høy: Den kan ta fyr, og ingen ser det. (Brennende stearin slokkes med lokk, aldri med vann.)" },
    { grad: 3, sp: "LC50 for fisk er 0,15 mg kobbersulfat per liter vann over fire døgn.\na) Hvor mye av dette er kobber? Kobber er 25,5 prosent av massen.\nb) Vannet i flaska har 68 mg kobber per liter. Hvor mange ganger over er det?\nc) Hvorfor er det likevel ikke riktig å si at grensen for trygt vann er 0,15 mg/L?", svar: "a) 0,038 mg/L, altså 38 µg/L. b) 68 : 0,038 = ca. 1800 ganger. c) LC50 er der halvparten dør på fire døgn. Det er langt fra trygt. Fisk kan ta skade, få mindre yngel eller sky vannet ved mye lavere nivåer, og andre arter kan tåle mindre." },
    { grad: 3, sp: "En lærer vil vise en reaksjon med 2 mL konsentrert salpetersyre og en kobbermynt, som gir giftig, brun gass.\na) Foreslå ett tiltak fra hvert av de fem trinnene i trappa.\nb) Hvilket av dem ville du valgt om du bare fikk ett?", svar: "a) Bytt ut: vis film, eller bruk spiker i kobbersulfat for å vise redoks. Bruk mindre: 0,5 mL og en kort kobbertråd. Steng inne: avtrekk med luka nede. Gjør det riktig: bare læreren utfører, og alle vet hvor nøddusjen er. Vern: briller, syrefaste hansker, frakk. b) Bytte ut eller film fjerner risikoen helt. Skal reaksjonen vises, er avtrekk det som betyr mest." },
    { grad: 4, sp: "En influencer viser et «naturlig» avløpstriks med natron, eddik og klorholdig rens, og skriver: «Bare naturlige ting, helt trygt!»\na) Hva kan dannes når klorrens blandes med eddik?\nb) Finn to feil i resonnementet «naturlig, altså trygt».\nc) Skriv en kommentar som er vennlig nok til å bli lest.", svar: "a) Giftig klorgass. Klorrens skal aldri blandes med noe surt. b) Klorrens er ikke naturlig. Og om noe er naturlig, sier ingenting om det er farlig: Fluesopp, blåsyre i aprikoskjerner og gruvevann er det alle. c) Egen tekst. Den bør si hva som skjer, hva man gjør i stedet (staking, sugekopp, varmt vann), og hvem man ringer hvis noen har pustet det inn: 22 59 13 00." },
    { grad: 5, sp: "Klassen skal hente en ny prøve i Skarbekken. Lag en risikovurdering på én side.\na) List opp farene. Ta med mer enn kjemien.\nb) Plasser hver av dem i rutenettet, før og etter tiltak.\nc) Hvem må dere spørre om lov?\nd) Hvilken fare vurderte du høyest, og hvorfor?", svar: "a) For eksempel: glatte steiner og kaldt vann, trafikk langs veien, surt vann i øyne eller sår, ras i gamle gruveområder og hull i bakken, vær. b) Vannet er sjelden farlig ved kort hudkontakt, men sprut i øynene er ubehagelig. Fall er mer sannsynlig og mer alvorlig. Tiltak: to og to, støvler, briller når prøven tas, hold dere til merkede veier. c) Grunneier eller den som har ansvar for området, og skolen. d) De fleste kommer til at fall eller gamle gruveåpninger er verst. Det er et poeng i seg selv: Den største risikoen er ikke alltid den det står på etiketten." }
  ] },
  { navn: "Hvor sikkert er tallet?", ferd: ["kj1-usikkerhet"], km: "KM6238 KM6237", antall: [1, 1, 1, 1, 1], inn: [
    `Yonas påstår at vannet i flaska er tyngre enn vanlig vann. Det er løst mye i det, så det høres rimelig ut. Birk løfter på flaska og sier at han ikke merker forskjell. Hvem har rett? Det avhenger av om forskjellen er større enn det de klarer å måle.

Alle måleresultater har en **usikkerhet**. Det er ikke en innrømmelse av at noe gikk galt. Det er en opplysning om hvor nøye tallet skal tas, og uten den er tallet halvferdig.

### Presis og nøyaktig

**Presisjon** er hvor godt gjentatte målinger stemmer med hverandre. **Nøyaktighet** er hvor nær de er den riktige verdien. Du kan ha det ene uten det andre.`,
    { f: skiver(), t: "Du ser spredningen i dine egne tall. Den andre feilen, at alt er forskjøvet, ser du ikke uten å vite hvor midten er." },
    `**Tilfeldige feil** slår ut til begge sider. Du leser av litt høyt én gang og litt lavt neste. De blir mindre når du tar flere målinger og regner ut snittet.

**Systematiske feil** drar alltid samme vei: en vekt som ikke er nullstilt, en løsning som er mer konsentrert enn det står på flasken, en avlesing som alltid gjøres skrått ovenfra. De blir ikke mindre av å gjenta. Hundre målinger gir deg bare et svært presist, galt svar. Slike feil finner du ved å måle noe du vet svaret på, en **kontrollprøve**.

### Les av riktig`,
    { f: F.bilde("avlesing", { navn: true, anim: false }), t: "Øyet i høyde med væsken, og les nederst på buen (menisken)." },
    `På utstyr med streker anslår du én plass finere enn strekene viser. En digital vekt har minst én enhet på siste siffer i usikkerhet. For glassutstyr står toleransen trykt på glasset. Velg utstyr etter hvor nøyaktig du trenger tallet, og ikke etter hva som står nærmest.`,
    { tab: [["Utstyr", "Volum", "Usikkerhet", "Prosent"], ["begerglass", "50 mL", "± 5 mL", "10 %"], ["målesylinder", "50 mL", "± 0,5 mL", "1 %"], ["byrette", "25,00 mL", "± 0,05 mL", "0,2 %"], ["pipette", "10,00 mL", "± 0,02 mL", "0,2 %"], ["målekolbe", "100,0 mL", "± 0,1 mL", "0,1 %"]], t: "Vanlige verdier. Strekene på et begerglass er mest til pynt." },
    `### Regne med usikkerhet

Usikkerheten i samme enhet som målingen kalles **absolutt**: 25,00 mL ± 0,05 mL. Delt på selve målingen blir den **relativ**, i prosent. Den relative sier mest, for 0,05 mL er lite av 25 mL (0,2 %) og mye av 1 mL (5 %).`,
    { regel: `- **Legger sammen eller trekker fra:** Legg sammen de *absolutte* usikkerhetene.
- **Ganger eller deler:** Legg sammen de *relative* usikkerhetene.
- **Flere paralleller:** Bruk snittet. Halve avstanden mellom største og minste måling er et greit anslag på usikkerheten.
- Oppgi usikkerheten med ett siffer, og rund av svaret til samme plass: 0,2002 ± 0,0006.

Dette gir det verste tilfellet. På universitetet lærer du metoder som gir litt mindre tall.`, navn: "Tommelfingerregler" },
    { eks: "Du veier 5,00 g ± 0,01 g CuSO₄ · 5 H₂O og løser det til 100,0 mL ± 0,1 mL. Hva er konsentrasjonen, med usikkerhet?", los: ["Stoffmengde: $\\dfrac{5{,}00 \\text{ g}}{249{,}71 \\text{ g/mol}} = 0{,}02002$ mol", "Konsentrasjon: $\\dfrac{0{,}02002 \\text{ mol}}{0{,}1000 \\text{ L}} = 0{,}2002$ mol/L", "Relativt: masse 0,01 : 5,00 = 0,2 %, volum 0,1 : 100,0 = 0,1 %. Sammen 0,3 %.", "Absolutt: 0,3 % av 0,2002 er 0,0006.", "**Svar:** 0,2002 ± 0,0006 mol/L. Massen er den største kilden, så det er vekta du bør bytte om du vil bli bedre."] },
    `### Er flaska tyngre?

Klassen måler ut 10,00 mL med den samme pipetten fem ganger, først av destillert vann og så av vannet i flaska, og veier hver gang.`,
    { f: veiinger(), t: "Hver prikk er én veiing. Fargefeltet er snittet ± usikkerheten." },
    `Destillert vann veide 9,978 ± 0,01 g, og vannet i flaska 10,032 ± 0,01 g. Forskjellen er 0,054 g. Legger vi sammen usikkerhetene, er den 0,02 g. Forskjellen er mer enn dobbelt så stor som usikkerheten, og ikke én eneste av de fem lave overlapper de høye. Yonas har rett. Birk har også rett: En halv prosent merkes ikke med hånda.

Legg merke til knepet. Rent vann ved 20 °C veier 0,998 g per mL, og da burde 10,00 mL veid 9,98 g. Det gjorde det, så pipetten og vekta er kontrollert. Og siden den *samme* pipetten ble brukt til begge, ville en feil i den ha truffet begge like mye. Å sammenligne to ting med samme utstyr er en av de beste måtene å bli kvitt en systematisk feil på.

### Et nytt spørsmål på tavla

I oktober kalibrerer Oda pH-meteret og måler på flaska en gang til. I august sto det 2,5 i journalen. Nå viser det 2,4. En tidel er ikke mye, og meteret kan ta feil med noen hundredeler, så hun gjør det fire ganger og kontrollerer med en løsning hun vet er 4,00. Forskjellen er ekte.

Ingen har hatt noe i flaska. Reidun skriver en linje til på tavla: *5. Hvorfor blir vannet surere av å stå?*

### Gyldig eller bare presist?

Et resultat er **gyldig** når det svarer på spørsmålet du stilte. Skal du finne ut hvor mye jern det er i bekken, og prøven har stått med korken av i en uke, kan målingen være presis på fjerde siffer. Den svarer likevel på et annet spørsmål: hvor mye jern det er igjen i en flaske etter en uke.

Når du vurderer et resultat, spør du:

1. Er avviket fra det ventede større enn usikkerheten? Hvis ikke, er det ikke noe avvik å forklare.
2. Hvis det er større: Hvilken systematisk feil trekker i **den retningen**? Et for lavt utbytte forklares ikke av at produktet var vått.
3. Hvor mye kan feilen utgjøre i tall? En feilkilde du ikke kan anslå, er bare en unnskyldning.`,
    { feil: "Feilkilder: menneskelig svikt, unøyaktig utstyr og at vi kan ha regnet feil.", rett: "Dette passer på alle forsøk som noen gang er gjort, og sier derfor ingenting. Regnefeil retter du. Skriv heller: «Bunnfallet ble ikke tørket til konstant masse. Er det igjen 0,02 g vann i 1,64 g, blir utbyttet 1,2 prosentpoeng for høyt.» Navn, retning og størrelse." },
    `### Planlegg et forsøk

Forsøk mislykkes sjelden på laben. De mislykkes i planen. Bestem deg for dette før du henter utstyr:

- **Spørsmålet**, formulert slik at det finnes en måling som kan svare.
- **Det du endrer** (uavhengig variabel), én ting om gangen.
- **Det du måler** (avhengig variabel), og hvor nøyaktig du trenger det.
- **Det du holder likt** (kontrollvariabler).
- **En kontroll** du kjenner svaret på, og minst tre **paralleller**.
- Hva du vil si om resultatet blir et annet enn du venter.

Loggen skrives underveis, med penn. Skriv ned det du ser, og ikke det du regnet med å se.`,
    { gjor: `Du trenger en kjøkkenvekt, et litermål, vann, salt og en flaske med smal hals.

1. Vei tom flaske. Fyll helt til kanten med kaldt vann og vei igjen. Gjør det fem ganger.
2. Regn ut snittet av vannets masse og halve avstanden mellom største og minste.
3. Løs 1 teskje salt i 1 liter vann. Fyll flasken med det og vei fem ganger til.
4. Er forskjellen større enn usikkerhetene til sammen? Prøv med 1 spiseskje hvis den ikke er det.
5. Hvor lite salt klarer du å oppdage med vekta di?`, navn: "Kan du veie saltet?" },
    `### Etiketten så langt`,
    { f: etikett(5), t: "Et tall og en usikkerhet. Nå er etiketten blitt ærlig." }
  ], oppg: [
    { grad: 1, sp: "Er feilen tilfeldig eller systematisk?\na) Vekta viser 0,12 g når den er tom.\nb) Du starter stoppeklokka litt for sent noen ganger og litt for tidlig andre.\nc) Løsningen har stått åpen, så noe av vannet har fordampet.", svar: "a) Systematisk. b) Tilfeldig. c) Systematisk: Konsentrasjonen er for høy hver gang." },
    { grad: 1, sp: "Hva er den relative usikkerheten?\na) 20,0 g ± 0,1 g\nb) 0,50 g ± 0,01 g", svar: "a) 0,5 %. b) 2 %." },
    { grad: 2, sp: "Fire målinger av samme volum ga 23,4 mL, 23,5 mL, 23,4 mL og 24,9 mL.\na) Hvilken måling ville du undersøkt nærmere?\nb) Hva må til for at du kan ta den ut?\nc) Oppgi resultatet av de tre andre.", svar: "a) 24,9 mL. b) En grunn: at du så at noe gikk galt, og det står i loggen. Bare at den er annerledes, er ikke nok. Da tar du en måling til. c) 23,4 mL ± 0,1 mL." },
    { grad: 2, sp: "Du skal måle opp 25 mL vann til et forsøk der vannet er i stort overskudd. Skal du bruke pipette, målesylinder eller begerglass? Begrunn.", svar: "Målesylinder holder, og begerglass kan også gå. Vannet er i overskudd, så volumet påvirker ikke svaret. Nøyaktig utstyr brukes der det teller." },
    { grad: 3, sp: "Et stykke metall veier 26,98 g ± 0,01 g og fortrenger 10,0 mL ± 0,2 mL vann.\na) Regn ut tettheten med usikkerhet.\nb) Kan det være aluminium (2,70 g/mL)? Kan det være magnesium (1,74 g/mL)?\nc) Hva bør forbedres først?", svar: "a) 2,70 g/mL. Relativt 0,04 % + 2 % = 2 %, altså ± 0,05 g/mL (0,06 om du runder oppover). b) Aluminium stemmer. Magnesium er langt utenfor. c) Volumet. Vekta er alt femti ganger bedre enn nødvendig." },
    { grad: 3, sp: "En gruppe får 95,0 kJ/mol ± 2 kJ/mol. Tabellen sier 99,4 kJ/mol.\na) Hvor stort er avviket i prosent?\nb) Forklarer usikkerheten avviket?\nc) Hva må gruppen gjøre nå?", svar: "a) 4,4 %. b) Nei, avviket er 4,4 kJ/mol og usikkerheten 2. c) Lete etter en systematisk feil som gjør svaret for lavt, for eksempel varmetap, og anslå hvor mye den kan utgjøre." },
    { grad: 4, sp: "To grupper måler nitrat i samme bekk. Gruppe A får 4,1, 4,0, 4,2 og 4,1 mg/L. Gruppe B får 3,2, 4,9, 3,9 og 4,8 mg/L.\na) Regn ut snittet for begge.\nb) Et laboratorium finner 4,2 mg/L. Oda sier at gruppe B er like god som A, for snittet er like nært. Vurder påstanden.\nc) Hva om de bare hadde tatt én måling hver?", svar: "a) A: 4,1. B: 4,2. b) Snittet til B er faktisk nærmest, men det er mer flaks enn metode. Med spredning fra 3,2 til 4,9 er usikkerheten nesten ± 1, mot ± 0,1 for A. Bare A kan si noe om en forskjell på et par tideler. c) Da kunne B ha havnet på 3,2 eller 4,9 uten å vite det. A ville vært omtrent like god." },
    { grad: 5, sp: "«Mineralvannet vårt har 30 prosent mer magnesium enn konkurrenten!» Du skal undersøke påstanden på skolen.\na) Skriv et spørsmål som kan måles.\nb) Lag en plan med paralleller, kontroll og kontrollvariabler. Du trenger ikke vite metoden for å måle magnesium. Kall den «metoden».\nc) Metoden har 10 prosent usikkerhet. Kan du avgjøre saken?\nd) Hva mer burde en kunde vite før tallet betyr noe?", svar: "a) For eksempel: «Hvor mange milligram magnesium er det per liter i merke X og merke Y?» b) Minst tre flasker av hvert merke fra ulike partier, tre paralleller av hver, en løsning med kjent innhold som kontroll, samme temperatur og samme metode. c) Så vidt. Med 10 prosent på hver er samlet usikkerhet rundt 20 prosent, mindre enn 30. Det er lite å gå på, og paralleller vil hjelpe. d) Hvor mye magnesium det er i alt. 30 prosent mer av nesten ingenting er fortsatt nesten ingenting sammenlignet med maten." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6223 KM6238", antall: 0, inn: [
`De to halvdelene av kapitlet har samme kjerne. I begge må du si *hvor mye*, og ikke bare *om*. «Det er farlig» og «det er usikkert» er halve setninger. Farlig for hvem, i hvilken mengde? Usikkert med hvor mye, og i hvilken retning? Får du et spørsmål om sikkerhet eller måling, så let etter tallet.`,
    { tab: [["Ser du …", "tenk på …"], ["H, P eller et faremerke", "Hvilken fare? Gjelder det *min* konsentrasjon?"], ["«er det trygt?»", "risiko: hvor sannsynlig, hvor alvorlig, hva kan byttes ut"], ["±, paralleller, snitt", "relativ usikkerhet, og hvilken måling som er verst"], ["et resultat som bommer", "Er avviket større enn usikkerheten? Hvilken vei går det?"], ["to verdier som skal sammenlignes", "Overlapper de når usikkerheten er med?"]] },
    { eks: "Et hvitt mineral veier 46,4 ± 0,1 g og fortrenger 20,0 ± 0,5 mL vann. Tabellen sier gips 2,32, kvarts 2,65 og kalkspat 2,71 g/mL. Hvilket er det? Kunne du skilt kvarts fra kalkspat med det samme utstyret?", navn: "Tall først, så en dråpe syre", los: ["**Tetthet:** $46{,}4 : 20{,}0 = 2{,}32$ g/mL", "**Usikkerhet:** massen 0,2 %, volumet 2,5 %, sammen 2,7 %. Det er 0,06 g/mL.", "**Svar:** 2,32 ± 0,06. Gips passer. Kvarts er 0,33 unna, over fem ganger usikkerheten.", "**Kvarts eller kalkspat?** De skiller 0,06 g/mL. Det er like mye som usikkerheten, så målingen kan ikke avgjøre det.", "**Gjør noe annet:** Kalkspat er CaCO₃ og bruser med syre. Kvarts gjør det ikke. Én dråpe 1 mol/L saltsyre holder.", "**Risiko:** Syren svir i øynene, så briller på. Med én dråpe er resten av risikoen nesten borte."] },
    `Det siste er et godt knep å ha med seg. Når en måling ikke er nøyaktig nok, er løsningen ofte en *annen* måling og ikke en dyrere vekt.

### To svar på samme spørsmål

*«Er kobbersulfat farlig?»*`,
    { les: "Middels svar", tekst: `Ja, det er giftig. Det har faremerker for både øyne og miljø. Man må bruke briller og hansker, og det skal ikke i vasken.` },
    { les: "Godt svar", tekst: `Det kommer an på for hvem, og hvor mye. Faren står i databladet: Det kan gi alvorlig øyeskade og er meget giftig for liv i vann. LD50 er 481 mg/kg, så et menneske må svelge mange gram. For fisk er LC50 bare 0,15 mg per liter. Med 5 mL 0,10 mol/L i et reagensrør er risikoen for meg lav så lenge jeg har briller på. Den største risikoen er at noen heller det i vasken. Derfor ville jeg først bestemt hvor avfallet skal, og så begynt.` },
    `Det første svaret har riktige fakta, og ingen kommer til skade av det. Men det er det samme svaret man kunne gitt om nesten alt i skapet. Det andre skiller fare fra risiko, bruker tallene og ender med noe man *gjør*.

### Loggen avgjør

Etter to uker er loggen det eneste som er igjen av forsøket. Skriv den slik at en annen kunne gjort det samme.`,
    { tab: [["Slik står det ofte", "Slik kan det brukes"], ["«litt syre»", "«2,0 mL 0,10 mol/L HCl»"], ["«det reagerte kraftig»", "«bruste i 40 sekunder, glasset ble varmt å ta på»"], ["«målingen var unøyaktig»", "«vekta sto ikke stille, siste siffer vekslet mellom 2 og 5»"], ["«dårlig utbytte»", "«71 prosent, filteret revnet, og noe blått rant gjennom»"], ["«vi kastet resten»", "«alt i dunken for tungmetaller»"]] },
    `Kolonnen til høyre er ikke penere språk. Den er målinger, og den til venstre er meninger.

### Arket på veggen

Reidun har funnet fram tre rapporter. Kobber i Folla tre kilometer nedenfor gruva: 12,7 mikrogram per liter i 2020, omtrent 20 i 2024 og 17,8 i 2025. Prøvene er tatt på ulike dager og med ulik vannføring, så de skal ikke være like. Men ingen av dem er i nærheten av tusen ganger mer.

Yonas tar pennen og stryker sitt eget forslag, *Noen har målt eller skrevet feil*. «Skulle det vært feil, måtte noen ha bommet like mye tre ganger.»

Oda har regnet på databladet i mellomtiden. LC50 for kobber er 38 mikrogram per liter. «Elva ligger på halvparten av det. Da skulle den vel gå fri?»

«LC50 er der *halvparten dør på fire døgn*», sier Birk. «Jeg ville ikke flyttet dit om det var ett kvarter unna heller.»`
  ], oppg: [
    { grad: 1, sp: "Finn feilen: «H319 betyr at stoffet er tre ganger så farlig som H119.»", svar: "Sifrene er ikke en skala. 3 betyr helsefare og 19 hvilken. H319 er alvorlig øyeirritasjon. Det finnes ingen H1-setninger, for slagene begynner på 2." },
    { grad: 1, sp: "Sett tiltakene i den rekkefølgen de bør vurderes:\na) vernebriller\nb) bruke varmeplate i stedet for gassflamme ved brennbar væske\nc) arbeide i avtrekk\nd) halvere mengden", svar: "b (bytter ut tennkilden), d, c, a." },
    { grad: 2, sp: "Du skal lage 250 mL 0,10 mol/L kobbersulfat til en felles prøve. Hvilke to avsnitt i databladet leser du først, hvilket utstyr bruker du til volumet, og hva skriver du på flasken?", svar: "For eksempel avsnitt 2 (farer) og 8 (verneutstyr), eller 13 om avfall. Målekolbe på 250 mL. Etikett: kobber(II)sulfat, 0,10 mol/L, dato, navn og faremerker." },
    { grad: 2, sp: "Tre paralleller av en analyse ga 0,402 g, 0,398 g og 0,403 g.\na) Oppgi snitt og usikkerhet.\nb) Den riktige verdien er 0,425 g. Hva slags feil er det snakk om, og hjelper det å gjøre tre til?", svar: "a) 0,401 ± 0,003 g (halve avstanden er 0,0025). b) Avviket, 0,024 g, er mange ganger større enn spredningen: systematisk feil. Flere paralleller hjelper ikke. Noe går tapt hver gang." },
    { grad: 3, sp: "Birk har målt pH i flaska to ganger med teststriper og fått 2 og 3. Yonas har brukt et kalibrert pH-meter og fått 2,49, 2,51 og 2,50. Skriv resultatet for hver med usikkerhet, og si hva hver av dem kan svare på.", svar: "Birk: 2,5 ± 0,5 (eller «mellom 2 og 3»). Yonas: 2,50 ± 0,01, men et vanlig skolemeter er sjelden riktig til mer enn ± 0,05 selv om det er presist. Birk kan si at vannet er surt. Bare Yonas kan oppdage om pH endrer seg med et par tideler." },
    { grad: 4, sp: "En elev skriver i loggen: «Vi blandet litt av den blå løsningen med lut. Det ble bunnfall. Vi helte det ut etterpå. Alt gikk fint, bortsett fra en liten søl.» Pek på fem ting som mangler eller er galt, og skriv loggen slik den burde vært.", svar: "For eksempel: Hvilken løsning og hvilken konsentrasjon? Hvor mye? Hvordan så bunnfallet ut? Hvor ble det helt ut? Kobber skal i avfallsdunken. Hvor var sølet, og hva ble gjort? En bedre logg: «5,0 mL 0,10 mol/L CuSO₄ og 2,0 mL 0,10 mol/L NaOH. Lyseblått, geléaktig bunnfall med en gang. Omtrent 1 mL søl på benken, tørket opp med papir. Alt i dunken for tungmetaller.»" },
    { grad: 5, sp: "Velg et av forsøkene i boka så langt.\na) Skriv en risikovurdering på fem linjer.\nb) Pek ut den målingen som gir størst relativ usikkerhet.\nc) Foreslå én endring som gjør forsøket både tryggere og mer nøyaktig. Finnes det alltid en slik?", svar: "For eksempel kobber og jern i 4D. a) Kobbersulfat gir øyeskade og er meget giftig for liv i vann, varme ved tørking, små mengder, briller, avfall i dunk. b) Massen av tørt kobber, 0,231 g på en vekt med ± 0,01 g: 4 prosent. c) En vekt med tre desimaler gjør det mulig å bruke mindre stoff uten å tape nøyaktighet. Ofte trekker de to hver sin vei: Større mengder gir mindre relativ usikkerhet, men større uhell." }
  ] }
  ],
  sam: [
"**Fare** er en egenskap ved stoffet. **Risiko** er sannsynlighet og konsekvens i det du skal gjøre.",
    "**Sikkerhetsdatabladet** har 16 faste avsnitt. Les 2, 4, 8 og 13 før du begynner.",
    "Bytt ut, bruk mindre, steng inne, gjør det riktig, og **vernebriller** til slutt og hele tiden.",
    "Etsende stoff i øyet eller på huden: skyll i minst **30 minutter**. Giftinformasjonen: **22 59 13 00**. Fare for livet: **113**.",
    "**Tilfeldige feil** blir mindre av flere målinger. **Systematiske feil** må avsløres med en kontroll.",
    "Pluss og minus: legg sammen **absolutte** usikkerheter. Gange og dele: legg sammen **relative**.",
    "En feilkilde har navn, retning og størrelse.",
    "Overlapper to resultater når usikkerheten er med, har du ikke vist noen forskjell."
  ],
  samf: fig(640, 276, R(2, 2, 312, 270, LYSROD, 8, 2) + R(326, 2, 312, 270, LYSBLA, 8, 2) + TX(158, 34, "stoffet", { s: 22, f: MORK }) + TX(482, 34, "tallet", { s: 22, f: MORK }) + [["fare", "egenskap ved stoffet"], ["risiko", "hvor lett og hvor ille"], ["datablad", "2, 4, 8, 12 og 13"], ["tiltak", "bytt ut først, vern sist"]].map(([a, b], i) => TX(18, 74 + i * 52, a, { s: 19, a: "start", f: MORK }) + TX(18, 97 + i * 52, b, { s: 18, a: "start", v: 500, f: MORK })).join("") + [["tilfeldig feil", "flere målinger hjelper"], ["systematisk feil", "kontrollprøve avslører"], ["gange og dele", "legg sammen prosentene"], ["feilkilde", "navn, retning, størrelse"]].map(([a, b], i) => TX(342, 74 + i * 52, a, { s: 19, a: "start", f: MORK }) + TX(342, 97 + i * 52, b, { s: 18, a: "start", v: 500, f: MORK })).join(""), "Oppsummering i to spalter. Stoffet: fare, risiko, datablad og tiltak. Tallet: tilfeldig feil, systematisk feil, regneregel og feilkilde")
}
]];
}
