/* Naturfag påbygging, kapittel 6: DNA og arv. Fyller inn f_l i Drakes likning (gjettet).
   Kilder: Murchison 28. september 1969 (96 aminosyrer, omtrent like mye av hver hånd); Bennu (NASA og Nature Astronomy, januar 2025: 14 av 20 aminosyrer, alle fem basene); Meselson og Stahl 1958; Nirenberg og Matthaei 27. mai 1961;
   Asbjørn Følling 1934 (Tidsskriftet, UiO); Helsedirektoratet om nyfødtscreeningen (prøve etter 48–72 timer, pilot 1967, hele landet 1976, 26 sykdommer, 50–60 barn i året); Moody m.fl. 2024 (felles opphav ca. 4,2 mrd. år);
   Kipping 2025 (13 mot 1). Programmene er kjørt i Python 3.13, og sannsynlighetene er regnet med skript. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, LILLA, HVIT, MORK, NATT, BRUN, SAND, HAV, FARGER, P, C, E, R, G, TX, strek, pil, fig, seri, terning, flytkort, diagram, soylediagram, likning } = BOKER["natur-pb"].v;
/* Alanin i to utgaver som er speilbilder av hverandre */
const speil = () => { const mol = (cx, sg) => { const pt = { cooh: [cx, 52, "COOH", "#f0a08c", 34], n: [cx - sg * 92, 196, "NH₂", "#9dbbee", 31], ch3: [cx + sg * 92, 196, "CH₃", "#c9d0d8", 31], h: [cx + sg * 14, 222, "H", "#ffffff", 20] }; return ["cooh", "n", "ch3"].map(k => strek(`M${cx} 134L${pt[k][0]} ${pt[k][1]}`, S, 6)).join("") + strek(`M${cx} 134L${pt.h[0]} ${pt.h[1]}`, S, 9) + ["cooh", "n", "ch3", "h"].map(k => C(pt[k][0], pt[k][1], pt[k][4], pt[k][3], 2.4) + TX(pt[k][0], pt[k][1] + 7, pt[k][2], { s: k === "h" ? 18 : 20 })).join("") + C(cx, 134, 23, "#5c6670", 2.4) + TX(cx, 141, "C", { s: 21, f: "#fff" }); }; return fig(640, 296, mol(158, 1) + mol(482, -1) + strek("M320 14V250", "#7f93a8", 3, 'stroke-dasharray="10 8"') + TX(158, 284, "venstrehendt", { s: 20 }) + TX(482, 284, "høyrehendt", { s: 20 }) + TX(320, 284, "speil", { s: 18, v: 500, f: "#5d7389" }), "To molekyler av aminosyren alanin, som er speilbilder av hverandre. Hydrogenatomet nederst peker ut mot leseren i begge. Den ene er venstrehendt og den andre høyrehendt", 580); };
/* Meselson og Stahl: bånd i rør. 0 = tungt (nederst), .5 = midt, 1 = lett (øverst) */
const ror = () => { const m = [["helt ny kopi", [[[0, 1]], [[0, .5], [1, .5]], [[0, .25], [1, .75]]]], ["alt blandes", [[[0, 1]], [[.5, 1]], [[.75, 1]]]], ["halv og halv", [[[0, 1]], [[.5, 1]], [[.5, .5], [1, .5]]]]]; let u = [["lett", 1], ["midt", .5], ["tungt", 0]].map(([t, v]) => TX(78, 158 - v * 84 + 6, t, { s: 18, a: "end", v: 500 })).join(""); m.forEach(([n, r], j) => { const x0 = 104 + j * 184; u += TX(x0 + 76, 24, n, { s: 20 }); r.forEach((b, i) => { const x = x0 + i * 54; u += P(`M${x} 44V170Q${x} 188 ${x + 21} 188T${x + 42} 170V44`, "#eef4fa", 2.4) + b.map(([v, w]) => R(x + 3, 158 - v * 84 - 8 * (.45 + w * .55), 36, rd(16 * (.45 + w * .55)), "#4b56a6", 2, 0)).join("") + TX(x + 21, 214, String(i), { s: 18, v: 500 }); }); }); return fig(640, 246, u + TX(372, 240, "antall delinger siden bakteriene fikk lett nitrogen", { s: 18, v: 500 }), "Tre hypoteser om hvordan DNA kopieres. Hver har tre rør, etter null, én og to delinger. Med helt ny kopi blir det et tungt og et lett bånd. Blandes alt, blir det ett bånd som flytter seg oppover. Med halv og halv blir det først ett bånd i midten og så to: ett i midten og ett lett", 620); };
const folling = () => { const boks = (x, y, w, t, f) => R(x, y, w, 54, f, 6, 2.2) + TX(x + w / 2, y + 34, t, { s: 20 }); return fig(640, 250, boks(8, 24, 176, "fenylalanin", FARGER.b) + pil(190, 51, 440, 51, S, 4) + boks(448, 24, 176, "tyrosin", FARGER.g) + TX(315, 36, "enzymet", { s: 19 }) + strek("M296 40L334 66M334 40L296 66", ROD, 6) + TX(315, 92, "mangler ved Føllings sykdom", { s: 18, f: ROD }) + pil(96, 82, 96, 164, S, 4) + boks(8, 170, 300, "hoper seg opp i blodet", FARGER.r) + pil(314, 197, 386, 197, S, 4) + boks(392, 170, 232, "skader hjernen", FARGER.r), "Et enzym gjør vanligvis fenylalanin om til tyrosin. Mangler enzymet, hoper fenylalaninet seg opp i blodet og skader hjernen", 600); };
const tidlig = () => { const X = v => 34 + (4.6 - v) / 4.6 * 572; return fig(640, 244, strek(`M${X(4.6)} 116H${X(0)}`, "#b9c4cf", 12) + strek(`M${X(4.2)} 116H${X(0)}`, GRONN, 12) + strek(`M${X(4.2)} 116H${X(3.5)}`, "#a9d3ae", 12) + [[4.54, "jorda blir til", 1, "start"], [4.2, "felles opphav,\nanslått", 0, "start"], [3.5, "eldste sikre\nspor av liv", 1, "start"], [.6, "de første\ndyrene", 0, "middle"], [0, "nå", 1, "end"]].map(([v, t, opp, a]) => { const l = t.split("\n").length; return strek(`M${rd(X(v))} ${opp ? 84 : 116}V${opp ? 116 : 148}`, S, 2.6) + C(X(v), 116, 8, HVIT, 2.6) + TX(X(v) - (a === "start" ? 10 : a === "end" ? -10 : 0), opp ? 74 - (l - 1) * 22 : 168, t, { s: 19, a }); }).join("") + [4, 3, 2, 1].map(v => TX(X(v), 236, String(v), { s: 18, v: 500 }) + strek(`M${rd(X(v))} 210V218`, "#8d99a5", 2)).join("") + strek(`M${X(4.6)} 210H${X(0)}`, "#8d99a5", 2) + TX(X(0) + 4, 236, "mrd. år siden", { s: 17, a: "end", v: 500 }), "Tidslinje over jordas historie. Jorda ble til for 4,54 milliarder år siden. Et felles opphav for alt liv er anslått til 4,2 milliarder år siden. De eldste sikre sporene er 3,5 milliarder år gamle. De første dyrene kom for 0,6 milliarder år siden", 620); };

BOKER["natur-pb"].mer = [...(BOKER["natur-pb"].mer || []), () => [
{ navn: "DNA og arv", f: speil(),
  laer: ["beskrive hvordan DNA er bygd, pakket og kopiert", "følge veien fra gen til protein og lese en bit mRNA", "si hva en mutasjon kan gjøre, og hvorfor de fleste ikke gjør noe", "sette opp krysningsskjemaer og tolke en slektstavle", "forklare hvorfor arv er en forutsetning for evolusjon"],
  inn: [
    `Søndag 28. september 1969 falt det stein over den lille byen Murchison i Australia. En av dem gikk gjennom taket på en låve. Folk som plukket dem opp, sa at de luktet rødsprit.

Lukten var viktig. Steinen inneholdt stoffer laget av karbon, og da kjemikerne fikk den i laboratoriet, fant de **aminosyrer**: byggesteinene i proteiner. Det er funnet over åtti ulike. Noen få av dem er blant de tjue kroppen bygger proteiner av.

Var det liv i steinen? Nei. Og det kan vi vite, for aminosyrer finnes i to utgaver som er speilbilder av hverandre, slik hendene dine er. I steinen er det omtrent like mange av hver. Alt liv på jorda bygger proteiner av bare den ene, den venstrehendte.

Naturen lager altså byggesteinene helt av seg selv, langt fra oss. Det den ikke lager av seg selv, så vidt vi har sett, er *orden*. Dette kapitlet handler om hvor den ordenen er skrevet ned, hvordan den leses, og hvordan den går i arv.`
  ],
  del: [
  { navn: "To meter i hver celle", ferd: ["nfp-dna"], antall: [1, 1, 1, 1, 1], inn: [
    `I nesten hver celle i kroppen din ligger det omtrent to meter **DNA**. Tråden er så tynn at to meter får plass i en cellekjerne som er noen tusendels millimeter bred. Legger du trådene fra alle cellene som har kjerne, etter hverandre, rekker de flere ganger ut til Pluto. Anslaget er grovt: Ingen vet nøyaktig hvor mange celler du har, og de røde blodcellene, som det er flest av, har verken kjerne eller DNA.

DNA er bygd som en vridd stige. Sidene er av sukker og fosfat. Trinnene er par av **baser**, og det finnes bare fire: adenin (A), tymin (T), guanin (G) og cytosin (C). Én bit med sukker, fosfat og base heter et **nukleotid**.`,
    { f: F.bilde("dnabit", { navn: true }), t: "En bit av stigen. Hydrogenbindingene i midten er svake, så de to sidene kan skilles uten å gå i stykker." },
    { regel: "**A parer seg med T, og G parer seg med C.** Alltid.\n\nKjenner du den ene siden av stigen, kan du skrive den andre.", navn: "Den ene regelen" },
    { f: F.dna("ATTGCAC"), t: "Sju basepar. Et menneske har omtrent 3,1 milliarder i ett sett." },
    `### Gener og kromosomer

Et **gen** er en strekning av DNA som er oppskriften på et protein eller et RNA-molekyl. *Rekkefølgen* av basene er informasjonen, slik bokstavene er det i en setning. Du har omtrent 20 000 gener for proteiner. Hele arvestoffet kalles **genomet**.

To mennesker kan ha litt ulik rekkefølge i det samme genet. Slike utgaver heter **alleler**.

DNA-tråden er viklet rundt proteiner som heter **histoner**, og det hele kalles **kromatin**. Når cellen skal dele seg, pakkes det tett sammen til **kromosomer**. Du har 46: 23 fra mor og 23 fra far. Det siste paret er kjønnskromosomene, vanligvis XX hos jenter og XY hos gutter.`,
    { f: F.bilde("kromosom", { navn: true }), t: "Tråd rundt sneller, sneller i spiraler. Slik får to meter plass." },
    `### Et vakkert eksperiment

Hvordan blir én stige til to? I 1953 foreslo James Watson og Francis Crick at stigen åpner seg, og at hver gamle side blir mal for en ny. Det var en god idé. Det var ikke bevist, og det fantes to andre forslag.

I 1958 prøvde Matthew Meselson og Franklin Stahl alle tre på én gang. De lot bakterier vokse med en tung utgave av nitrogen, så alt DNA ble tungt. Så flyttet de bakteriene over til vanlig, lett nitrogen og målte hvor tungt DNA-et var etter hver deling. I en sentrifuge legger det seg i bånd: det tunge nederst, det lette øverst.`,
    { f: ror(), t: "Hver hypotese gir sitt eget mønster. Etter én deling faller den første ut. Etter to står bare én igjen." },
    `Etter én deling var det *ett* bånd, i midten. Da var «helt ny kopi» ute. Etter to delinger var det *to*, ett i midten og ett lett. Da var «alt blandes» ute. Målingen passet med «halv og halv»: Hvert nytt molekyl har én gammel og én ny tråd.

Legg merke til hva som gjør det så elegant. Forsøket var laget slik at tre ideer måtte gi tre ulike svar. Det var ikke mulig å få et resultat som alle kunne leve med. Det er det beste et eksperiment kan gjøre.`,
    { f: F.bilde("replikasjon", { navn: true }), t: "Slik kopieres DNA. Du trenger å huske at stigen åpnes, og at hver side blir mal for en ny." },
    `En sjelden gang settes feil base inn, og feilen blir ikke rettet. Da har du fått en **mutasjon**.

### To slags deling

Kroppen vokser ved **mitose**, som gir to like celler med 46 kromosomer. Egg og sæd lages ved **meiose**, som gir celler med bare 23. Når de smelter sammen, blir det 46 igjen.`,
    { f: F.bilde("meiosefaser", { navn: true }), t: "Meiose. Fire kjønnsceller, og ingen av dem er like." },
    `Meiosen stokker kortene på to måter. Det er tilfeldig om en kjønnscelle får kromosomet fra mor eller far i hvert av de 23 parene. Og de to kromosomene i et par **bytter biter** med hverandre først. Derfor er søsken ulike, bortsett fra eneggede tvillinger. Ingen av oss er en kopi. Vi er en ny blanding hver gang.`,
    { eks: "Se bort fra at kromosomene bytter biter. Hvor mange ulike eggceller kan ett menneske lage?", navn: "Eksempel: hvor mange utgaver finnes det?", los: ["Hvert par gir to muligheter: kromosomet fra mor eller det fra far.", "Det er 23 par, så antallet er $2^{23}=8\\,388\\,608$.", "Den andre forelderen kan lage like mange. Et par kan altså få $2^{23}\\cdot 2^{23}\\approx 70\\,000$ milliarder ulike barn.", "**Svar:** Over åtte millioner, og med biter som byttes, langt flere. Søskenet ditt er ett av dem."] }
  ], oppg: [
    { grad: 1, sp: "Den ene siden av stigen er GATTACA. Skriv den andre.", svar: "CTAATGT. G parer seg med C, og A med T." },
    { grad: 2, sp: "I DNA-et fra en bakterie er 18 % av basene A. Hvor mange prosent er T, G og C?", svar: "T er alltid like mye som A: 18 %. Til sammen 36 %. Resten er 64 %, delt likt på G og C: 32 % hver." },
    { grad: 3, sp: "Meselson og Stahl lot forsøket gå videre. Hva så de etter tre delinger? Skriv hvor stor del av DNA-et som lå i hvert bånd.", svar: "Etter tre delinger er det åtte molekyler for hvert opprinnelige. To av dem har fortsatt en gammel, tung tråd, og de ligger i midten: $\\frac{2}{8}=25$ %. De andre seks er bare lette: 75 %.\nDet tunge båndet nederst kommer aldri tilbake." },
    { grad: 4, sp: "En celle i kroppen har 46 kromosomer.\na) Hvor mange har den like etter at DNA er kopiert, men før den har delt seg? Hvor mange tråder av DNA er det?\nb) En eggcelle fikk 24 kromosomer ved en feil. Hvor mange får barnet hvis sædcellen er vanlig?\nc) Hvorfor er det viktig at meiosen halverer antallet?", svar: "a) Fortsatt 46 kromosomer, men hvert består av to like kopier som henger sammen. Det er altså dobbelt så mye DNA, 92 molekyler.\nb) $24+23=47$. Er det ett ekstra av kromosom 21, gir det Downs syndrom.\nc) Uten halvering ville antallet doblet seg i hver generasjon: 46, 92, 184 og så videre." },
    { grad: 5, sp: "Kan du tenke deg et resultat som ville ha felt *alle* tre hypotesene om hvordan DNA kopieres? Beskriv det, og si hva Meselson og Stahl da burde gjort.", svar: "For eksempel at det etter én deling lå tre bånd, eller at alt fortsatt var tungt etter to delinger. Ingen av de tre ideene forutsier det.\nDa burde de først ha lett etter feil i forsøket: Hadde bakteriene egentlig delt seg? Var nitrogenet byttet? Virket sentrifugen på prøver de kjente fra før? Hvis alt stemte og det samme skjedde på nytt, måtte man lage en fjerde hypotese. At et forsøk kan gi et svar ingen har tenkt på, er en styrke." }
  ] },

  { navn: "Klokka tre om natta", ferd: ["nfp-protein"], antall: [1, 1, 1, 1, 1], inn: [
    `DNA gjør nesten ingenting selv. Det er **proteinene** som gjør jobben: De er enzymer, muskelfibre, hormoner og antistoffer. Et protein er en lang kjede av **aminosyrer**. Det finnes 20 ulike, og rekkefølgen bestemmer hvordan kjeden folder seg, og hva den kan gjøre.`,
    { f: flytkort([["DNA", FARGER.b], ["mRNA", FARGER.o], ["kjede", FARGER.g], ["protein", FARGER.l], ["egenskap", FARGER.y]], { h: 60, alt: "DNA blir til mRNA, som blir til en kjede av aminosyrer, som folder seg til et protein, som gir en egenskap" }), t: "Veien fra gen til egenskap." },
    `### Steg 1: Transkripsjon

DNA blir i cellekjernen, som originalen i et arkiv. Trenger cellen en oppskrift, lager den en arbeidskopi av akkurat det genet. Kopien heter **mRNA**. Reglene er som før, med ett unntak: RNA har **U** (uracil) der DNA har T.`,
    { f: F.bilde("transkripsjon", { navn: true }), t: "Den ene tråden leses, og mRNA bygges mot den." },
    `### Steg 2: Translasjon

mRNA går ut til et **ribosom**. Der leses basene *tre og tre*. Hver treer heter et **kodon** og betyr én aminosyre. Små molekyler som heter **tRNA**, kommer med riktig aminosyre, og ribosomet hekter dem sammen.`,
    { f: F.bilde("translasjon", { navn: true }), t: "Ribosomet leser og bygger på en gang." },
    `Hvorfor tre? Det er fire baser. Med to i hvert ord blir det bare $4^2=16$ ord, og det er for få til 20 aminosyrer. Med tre blir det $4^3=64$. Da er det plass til flere ord for samme aminosyre, og til tegn for start og stopp.

### Å lese en fremmed skrift

I 1960 visste alle at det fantes en kode. Ingen kunne ett eneste ord av den. Marshall Nirenberg og Heinrich Matthaei hadde en enkel idé: Lag en melding med bare én bokstav, og se hva som kommer ut.

De laget RNA av bare U og blandet det med innmaten fra knuste bakterier. Så delte de ut én merket aminosyre i hvert reagensrør, tjue rør i alt. Klokka tre natt til lørdag 27. mai 1961 satte Matthaei i gang det siste forsøket. Nitten rør ga ingenting. Det tjuende, med aminosyren fenylalanin, ga flere hundre ganger så mye som kontrollen.

UUU betyr fenylalanin. Det var det første ordet, og fem år senere var alle 64 kjent.`,
    { f: F.bilde("kodontabell", { merk: ["UUU", "AUG"] }), t: "Hele ordlista. Ordet fra den natta er merket, og det er startordet AUG også." },
    { eks: "Oversett dette til aminosyrer: AUGUUUGGAUGGAAAUAA", navn: "Eksempel: å lese mRNA", los: ["Del i treere: AUG UUU GGA UGG AAA UAA.", "Slå opp: AUG er Met (og start), UUU er Phe, GGA er Gly, UGG er Trp, AAA er Lys, og UAA er stopp.", "**Svar:** Met–Phe–Gly–Trp–Lys."] },
    { f: F.kode(["kode = {\"AUG\": \"Met\", \"UUU\": \"Phe\", \"GGA\": \"Gly\",", "        \"UGG\": \"Trp\", \"AAA\": \"Lys\", \"UAA\": \"stopp\"}", "mrna = \"AUGUUUGGAUGGAAAUAA\"", "for i in range(0, len(mrna), 3):", "    kodon = mrna[i:i + 3]", "    print(kodon, kode[kodon])"], { ut: ["AUG Met", "UUU Phe", "GGA Gly", "UGG Trp", "AAA Lys", "UAA stopp"] }), t: "En ordbok i Python virker som kodontabellen. range(0, len(mrna), 3) teller 0, 3, 6 … så vi leser tre bokstaver av gangen. Bare seks av de 64 ordene er lagt inn, så andre kodoner gir feilmelding." },
    `### Når en bokstav blir feil`,
    { sim: "proteinbygging", o: { endring: "borte" }, tid: 99, t: "Én base er borte. Alt etter den blir lest feil, helt til noe tilfeldigvis betyr stopp." },
    { tab: [["Mutasjon", "Hva skjer", "Følge"], ["punktmutasjon", "én base er byttet ut", "ingenting, eller én annen aminosyre"], ["stoppkodon", "et ord blir til «stopp»", "kjeden blir for kort"], ["rammeskifte", "én base er borte eller lagt til", "alt etterpå blir galt"]] },
    `De fleste mutasjoner merkes ikke. Mange aminosyrer har flere kodoner, og mye DNA er ikke gener. Noen skader. En sjelden gang blir det bedre.

### Av og på

En hudcelle og en nervecelle har det samme DNA-et. Forskjellen er hvilke gener som er i bruk. Gener **slås av og på** av signaler fra kroppen og fra miljøet. Derfor er de fleste egenskaper et resultat av både **arv og miljø**.

### Samme ordbok overalt

Forsøket ble gjort med innmat fra bakterier. Prøver du det samme med gjær, torsk, løvetann eller menneske, betyr UUU fremdeles fenylalanin. Noen få arter har byttet ut et ord eller to. Ellers er ordboka den samme.

Det kunne ha vært annerledes. Det er ingen kjemisk grunn til at akkurat UUU må bety akkurat det. Når alle har den samme ordboka, er den rimelige forklaringen at alle har **arvet** den. Alt liv vi kjenner, har ett felles opphav.

For den som leter etter liv, er det en skuffelse. Vi har undersøkt millioner av arter, og alt sammen er *ett* eksempel.`,
    { feil: "Vi har et gen for alt mulig, som et «fotballgen».", rett: "Et gen er oppskriften på et protein, ikke på en ferdighet. Det meste vi er opptatt av, bygger på hundrevis av gener og på det som skjer i livet. Overskrifter om «genet for» noe er nesten alltid for enkle." }
  ], oppg: [
    { grad: 1, sp: "Den tråden av DNA som leses, er TACAAACCT. Skriv mRNA-et, og oversett det med kodontabellen.", svar: "mRNA: AUGUUUGGA. Det blir Met–Phe–Gly." },
    { grad: 2, sp: "Et protein har 146 aminosyrer. Hvor mange baser må det minst være i den delen av mRNA-et som leses, når stoppkodonet er med?", svar: "$(146+1)\\cdot 3=441$ baser. (Den første aminosyren, Met, blir ofte klippet av etterpå, så det kan være tre til.)" },
    { grad: 3, sp: "Meldingen er AUG UUU GGA UGG AAA UAA. UUC betyr også Phe, og UGA betyr stopp. Hva skjer med proteinet?\na) UUU blir til UUC.\nb) UGG blir til UGA.\nc) Den første U-en i UUU forsvinner. Skriv de nye treerne.", svar: "a) Ingenting. Aminosyren er den samme.\nb) Kjeden stopper etter tre aminosyrer: Met–Phe–Gly. Den er for kort og virker trolig ikke.\nc) AUG UUG GAU GGA AAU AA. Alt etter AUG er nye ord, og stoppkodonet er borte. Det er et rammeskifte." },
    { grad: 4, sp: "Endre programmet slik at det stopper når det kommer til «stopp», og ikke skriver ut mer. Hva må du legge til, og hvor?", svar: "Legg en if-setning inn i løkka, før print:\nif kode[kodon] == \"stopp\":\nbreak\nLinja med break må ha ett innrykk til. break hopper ut av løkka. Test med en melding der det står noe etter UAA, og se at det ikke blir lest." },
    { grad: 5, sp: "Forskere har laget bakterier der noen av kodonene er byttet til å bety noe annet enn hos alt annet liv. De lever. Hva sier det om påstanden «koden kunne ha vært annerledes»? Og hva ville det betydd å finne en organisme i naturen med en *helt* annen ordbok?", svar: "Det viser at ordboka ikke er bestemt av kjemien alene. En celle kan leve med andre regler, så lenge hele cellen er enig om dem. Det styrker konklusjonen om at alle har den samme fordi de har arvet den.\nEn organisme med en helt annen ordbok kunne tyde på at livet har oppstått mer enn én gang. Fant vi det på jorda eller Mars, ville det bety at liv ikke er en ekstremt sjelden hendelse. Men man måtte først vise at den ikke stammer fra noe med den vanlige koden." }
  ] },

  { navn: "Moren som ikke ga seg", ferd: ["nfp-arv"], antall: [1, 1, 1, 1, 1], inn: [
    `Borgny Egeland hadde to barn som begge var friske da de ble født. Så stoppet utviklingen opp. Hun gikk fra lege til lege i flere år og spurte om det samme: Hvorfor lukter det så underlig av dem? Ingen visste det.

I januar 1934 kom familien til legen Asbjørn Følling i Oslo. Han var også kjemiker. Han dryppet jernklorid i urinen fra barna for å se etter noe helt annet, og den ble grønn. Det skulle den ikke bli. Etter mye arbeid hadde han stoffet: fenylpyrodruesyre, som ikke hører hjemme der. Så undersøkte han flere hundre andre pasienter på institusjoner. Hos noen få til ble prøven grønn. Blant dem var det søsken.

Sykdommen går altså i arv. Her er hva som skjer, med det du kan fra 6B: Genet for ett bestemt enzym er endret. Enzymet skulle ha gjort om aminosyren fenylalanin. Uten det hoper den seg opp og skader hjernen.`,
    { f: folling(), t: "Ett gen, ett enzym, én aminosyre: den samme som kom ut av røret klokka tre om natta." },
    `For søsknene kom svaret for sent. For dem som er født siden, gjør det ikke det. Får et barn med **Føllings sykdom** (PKU) en diett med svært lite fenylalanin fra de første dagene, vokser det opp friskt. Arven er den samme. Miljøet er endret.

### Ordene du trenger

Du har to utgaver av nesten hvert gen, én fra mor og én fra far.`,
    { regel: "Et **dominant** allel synes selv om du bare har ett. Det skrives med stor bokstav.\n\nEt **recessivt** allel synes bare når du har to. Det skrives med liten.\n\n**Genotypen** er allelene: FF, Ff eller ff. **Fenotypen** er det som vises.\n\nTo like alleler: **homozygot**. To ulike: **heterozygot**. Den som er Ff, er frisk **bærer**.", navn: "Dominant og recessiv" },
    { rad: [{ f: F.krysning("Ff", "Ff", { merk: ["ff"], kort: true, alt: "Krysningsskjema der begge foreldre er Ff. Barna kan bli FF, Ff, Ff eller ff" }), t: "Begge foreldrene er friske bærere." }] },
    `Rutene viser de mulige barna, og alle er like sannsynlige. Én av fire blir ff. Det gjelder **hvert barn**, uansett hvordan det gikk med de forrige. Terningen husker ikke.

Reglene ble funnet av munken Gregor Mendel, som krysset erteplanter på 1860-tallet. Han så at hvite blomster kunne bli helt borte i én generasjon og komme tilbake i den neste, hos én av fire. Egenskapen var ikke blandet ut. Den hadde bare vært skjult.`,
    { f: F.bilde("kryss", { navn: true }), t: "Mendels forsøk. De hvite kommer tilbake hos barnebarna." },
    { eks: "Omtrent 1 av 60 i Norge er bærer av Føllings sykdom. Hvor mange av de rundt 55 000 som fødes i året, kan vi vente har den?", navn: "Eksempel: fra bærere til barn", los: ["Begge foreldrene må være bærere: $\\frac{1}{60}\\cdot\\frac{1}{60}=\\frac{1}{3600}$.", "Så må barnet få det syke allelet fra begge: $\\frac{1}{3600}\\cdot\\frac{1}{4}=\\frac{1}{14\\,400}$.", "$55\\,000:14\\,400\\approx 3{,}8$", "**Svar:** Omtrent fire. Det stemmer med at tre til sju barn får diagnosen hvert år. Men 1 av 60 betyr at rundt 90 000 nordmenn er bærere, nesten alle uten å vite det."] },
    `### Tilfeldigheter i en familie

Betyr «én av fire» at en familie med fire barn får ett sykt? Nei. Vi lar maskinen trekke:`,
    { f: F.kode(["import random", "", "random.seed(1961)", "for familie in range(3):", "    syke = 0", "    for barn in range(4):", "        fra_mor = random.choice(\"Ff\")", "        fra_far = random.choice(\"Ff\")", "        if fra_mor + fra_far == \"ff\":", "            syke = syke + 1", "    print(syke)"], { ut: ["1", "1", "0"] }), t: "random.choice trekker én av bokstavene. seed gjør at du får de samme trekningene hver gang. Bytt tallet, så får du andre familier." },
    { f: soylediagram([["0", 31.6, "#8fb3d9"], ["1", 42.2, "#8fb3d9"], ["2", 21.1, "#8fb3d9"], ["3", 4.7, "#8fb3d9"], ["4", .4, "#8fb3d9"]], { yn: "prosent av familiene", xn: "barn med sykdommen, av fire", b: 540, h: 230, maks: 500, alt: "Søyler for familier med fire barn der begge foreldre er bærere: 31,6 prosent har ingen syke, 42,2 har én, 21,1 har to, 4,7 har tre og 0,4 har fire" }), t: "Regnet ut: Nesten en tredel av familiene der begge er bærere, får fire friske barn." },
    `### Når det ikke er så enkelt

**Blodtyper** har tre alleler. A og B er like sterke, og 0 er recessivt. En forelder med A og en med B kan få barn med alle fire blodtypene hvis begge har en skjult 0.

**Kjønnsbundet arv:** Noen gener ligger på X-kromosomet. Den som har XY, har bare ett X og ingen reserve. Derfor er rødgrønn fargeblindhet vanligere hos gutter (omtrent 8 %) enn hos jenter (under 1 %).`,
    { rad: [{ f: F.krysning("IAi", "IBi", { alt: "Krysningsskjema for blodtyper: foreldrene har A med skjult 0 og B med skjult 0. Barna kan få AB, A, B eller 0" }), t: "Blodtype A og B kan gi alle fire." }, { f: F.krysning("XHXh", "XHY", { merk: [3], alt: "Krysningsskjema for et gen på X-kromosomet. Moren er bærer. Halvparten av sønnene får egenskapen" }), t: "H er vanlig syn. Moren er bærer." }] },
    `**Mange gener:** De fleste egenskaper, som høyde, styres av mange gener og av miljøet. Da får vi ingen klare typer, men en jevn fordeling. Krysningsskjemaet passer bare for noen få egenskaper.

### Å lese en slektstavle

Firkant er mann, sirkel er kvinne, og en fylt figur har egenskapen.`,
    { f: F.slektstavle({ par: ["m+", "k+"], barn: ["k", { par: ["m+", "k+"], barn: ["k*", "m", "m*"] }, "m"] }, { nummer: true, merk: ["II-2", "II-3"], alt: "Slektstavle med tre generasjoner. Ingen i de to første har egenskapen. To av tre barn i den tredje har den" }), t: "En prikk betyr bærer. Foreldrene som er merket, er friske, men har fått to barn med egenskapen." },
    { regel: "Har to foreldre **uten** egenskapen fått et barn **med** den, er den **recessiv**, og begge er bærere.\n\nHar alle med egenskapen minst én forelder som også har den, er den trolig **dominant**.", navn: "To triks for slektstavler" },
    `### Hvorfor arv må til for at noe skal utvikle seg

Neste kapittel handler om evolusjon. Den trenger tre ting:

1. **Variasjon:** Individene er ulike, på grunn av mutasjoner og nye blandinger.
2. **Arv:** Forskjellene går videre til avkommet.
3. **Ulikt antall unger:** Noen varianter får flere etterkommere der de lever.

Ta bort den andre, og alt stopper. Har du trent deg sterk, er det en forskjell som teller i livet ditt. Barna dine får den ikke. Bare det som er skrevet i kjønnscellene, kan bli vanligere fra generasjon til generasjon.`
  ], oppg: [
    { grad: 1, sp: "En plante har genotypen Rr, der R gir røde blomster og er dominant.\na) Hvilken farge har blomstene?\nb) Er planten homozygot eller heterozygot?\nc) Hvor stor del av pollenet har allelet r?", svar: "a) Røde.\nb) Heterozygot.\nc) Halvparten." },
    { grad: 2, sp: "En med Føllings sykdom (ff) får barn med en som ikke er bærer (FF). Hvilke genotyper kan barna få? Får noen av dem sykdommen?", svar: "Alle blir Ff. Ingen får sykdommen, men alle er bærere." },
    { grad: 3, sp: "I slektstavlen over er person II-2 og II-3 merket. De venter et fjerde barn.\na) Hva er sannsynligheten for at det får egenskapen?\nb) De har alt fått to av tre barn med den. En slektning sier at «da må det neste bli friskt». Svar slektningen.", svar: "a) Begge er bærere, så sannsynligheten er $\\frac{1}{4}$.\nb) Hvert barn er en ny trekning, og den vet ingenting om de forrige. Sannsynligheten er fortsatt $\\frac{1}{4}$ for å få egenskapen og $\\frac{3}{4}$ for ikke å få den. Regelen «én av fire» gjelder i det lange løp, ikke som en kvote per familie." },
    { grad: 4, sp: "En frisk mann har en bror med Føllings sykdom. Foreldrene er friske.\na) Hva er sannsynligheten for at *mannen* er bærer? Husk at han er frisk, så én av de fire rutene er utelukket.\nb) Han får barn med en han ikke er i slekt med. Bruk at 1 av 60 er bærere. Hva er sannsynligheten for at barnet får sykdommen?\nc) Sammenlign med 1 av 14 400.", svar: "a) Foreldrene er Ff og Ff. De tre rutene som gir en frisk person, er FF, Ff og Ff. To av tre er bærere: $\\frac{2}{3}$.\nb) $\\frac{2}{3}\\cdot\\frac{1}{60}\\cdot\\frac{1}{4}=\\frac{1}{360}$.\nc) Det er 40 ganger så høyt som ellers, men likevel under 0,3 %. Begge tallene er sanne, og hvordan man sier det, betyr mye for den som spør." },
    { grad: 5, sp: "Alle foreldre i Norge får tilbud om en blodprøve av barnet to til tre døgn etter fødselen. Den leter etter 26 sjeldne sykdommer som kan behandles, og 50 til 60 barn i året får hjelp i tide. Noen vil lese *hele* genomet til alle nyfødte i stedet. Drøft hva som kan vinnes, og hva som kan gå galt.", svar: "For: Flere barn kan få behandling tidlig. Prøven tas uansett. Det kan gi kunnskap om sjeldne sykdommer.\nMot: Et helt genom sier mye om ting som ikke kan behandles, eller som først kommer i voksen alder. Barnet har rett til selv å bestemme om det vil vite. Mange funn er usikre og kan gi redsel uten grunn. Opplysningene må lagres trygt, og de sier også noe om slektningene.\nEt mulig skille er det dagens prøve bygger på: Let bare etter det som er alvorlig, som kan behandles, og der tida teller. Et godt svar sier hvor grensen bør gå, og hvorfor." }
  ] },

  { navn: "Test deg selv", km: "KM13967", inn: [
    `Oppgaver om DNA og arv kommer i tre størrelser: molekylet, cellen og familien. Finn ut hvor du er før du svarer.`,
    { tab: [["Størrelse", "Spørsmålet", "Verktøyet"], ["molekylet", "Hva står det, og hva blir det til?", "A–T, G–C, kodontabellen"], ["cellen", "Hvem får hvilke kromosomer?", "mitose og meiose"], ["familien", "Hva er sjansen, og hvem er bærer?", "krysningsskjema, slektstavle"], ["befolkningen", "Hva blir vanligere?", "variasjon, arv, antall unger"]], t: "Hold tungen rett i munnen når du flytter deg fra én linje til en annen." },
    { feil: "Dominante egenskaper er de vanligste.", rett: "Dominant betyr bare at ett allel er nok til at det synes. Å ha seks fingre kan være dominant, og det er sjelden. Hvor vanlig noe er, avhenger av hvor mange som har allelet." },
    { feil: "mRNA lages i ribosomet.", rett: "mRNA lages i cellekjernen (transkripsjon). I ribosomet blir det *lest* (translasjon). Husk rekkefølgen av bokstavene: k før l." },
    { eks: "«En egenskap finnes hos farmor, hos far og hos to av hans tre barn. Mor har den ikke. Er den dominant eller recessiv?»", navn: "Mønstersvar: et spørsmål med en felle", los: ["**Tegn slektstavlen.** Tre generasjoner, og egenskapen finnes i alle tre.", "**Prøv dominant:** Far er Aa og mor aa. Da får halvparten av barna den, og to av tre passer godt.", "**Prøv recessiv:** Far er aa. Mor må være Aa, altså bærer. Da får også halvparten den. Det går det også.", "**Svar:** Dominant er mest sannsynlig, for da trenger vi ikke anta at noen er skjult bærer. Men stavlen kan ikke avgjøre det.", "**Hva ville avgjort det?** Får to som begge *har* egenskapen, et barn uten den, er den dominant. Får to *uten* den et barn med den, er den recessiv.", "**Hvorfor dette er et godt svar:** Det prøver begge muligheter, sier hva som er mest rimelig, og sier hva som mangler."] },
    `### Hva vi egentlig ser etter

Hvis du skulle bygge en maskin som leter etter liv et annet sted, hva skulle den måle?

Aminosyrer holder ikke. De fantes i Murchison-steinen. I 2023 kom en kapsel hjem med støv fra asteroiden **Bennu**, tett lukket, så ingenting fra jorda skulle slippe til. Der er det 14 av de 20 aminosyrene livet bruker, og alle de fem basene i DNA og RNA. Alt er laget uten liv.

*Skjevhet* er bedre. Finner du aminosyrer der nesten alle er venstrehendte, eller nesten alle høyrehendte, har noe sortert dem. *Lange, ordnede molekyler* er enda bedre. I 2016 leste astronauten Kate Rubins DNA om bord på romstasjonen med en maskin på størrelse med en lommebok. Teknikken finnes altså. Den må bare fram.

### Hvor lang tid tok det?`,
    { f: tidlig(), t: "Lysegrønt er anslått ut fra gener. Mørkegrønt er støttet av spor i stein." },
    `Forskere har sammenlignet gener fra mange arter og regnet seg tilbake til det siste felles opphavet. De fikk omtrent 4,2 milliarder år, bare noen hundre millioner år etter at jorda ble til. Livet kom altså fort. Betyr det at det er lett?

En astronom regnet på det i 2025 og fant at sjansene er 13 mot 1 for at livet oppstår raskt på en planet som er *nøyaktig som den unge jorda*. Det høres mye ut. Han understreket selv hva som mangler: Hvor vanlige slike planeter er. Og det er en felle til. Livet *måtte* ha oppstått tidlig for at det skulle være noen her nå til å regne på det. Vi er ikke et tilfeldig utvalg.

### Loggen

At byggesteinene finnes i rommet, er **målt**. At alt liv på jorda har samme opphav, er **godt støttet**. Hvor ofte det skjer andre steder, vet ingen. Forskere som har satt hele uvissheten inn i regnestykket, får svar fra «nesten alltid» til «én gang i det synlige universet». Leddet $f_l$ er **gjettet**.

Ett funn ville endret alt. Var det liv på Mars med *en annen* ordbok, hadde livet oppstått to ganger i det samme solsystemet. Da kunne det ikke være sjeldent.`,
    { gjor: "Velg ditt $f_l$, andelen av beboelige planeter der det oppstår liv. Skriv begrunnelsen på én linje.\\n\\nPrøv så med to tall som ligger langt fra hverandre, for eksempel 1 og 0,000 001. Hva skjer med $N$? Dette ene leddet kan flytte svaret mer enn alle de andre til sammen, og det er det vi vet minst om.".replace(/\\n/g, "\n"), navn: "Din egen likning" }
  ], oppg: [
    { grad: 2, sp: "Sett navn på det som skjer:\na) mRNA lages av DNA.\nb) En eggcelle med 23 kromosomer lages.\nc) Aminosyrer hektes sammen etter oppskriften.\nd) DNA kopieres før en celle deler seg.", svar: "a) Transkripsjon.\nb) Meiose.\nc) Translasjon.\nd) Replikasjon." },
    { grad: 3, sp: "En mor har blodtype 0, og barnet har blodtype A. En mann med blodtype B blir pekt ut som far.\na) Kan han være faren? Begrunn med et krysningsskjema eller med ord.\nb) Hvorfor brukes ikke blodtyper til slike saker i dag?", svar: "a) Nei. Moren er ii og gir i. Barnet har blodtype A og må ha fått $I^A$ fra faren. En mann med blodtype B er $I^BI^B$ eller $I^Bi$ og har ikke noe $I^A$ å gi.\nb) Blodtyper kan bare utelukke noen. Svært mange menn har blodtype A. DNA-prøver sammenligner mange steder i genomet og gir et langt sikrere svar." },
    { grad: 4, sp: "Du får to prøver med aminosyrer. Prøve 1 har 50 % venstrehendte og 50 % høyrehendte. Prøve 2 har 97 % høyrehendte.\na) Hva tyder hver av dem på?\nb) Prøve 2 er tatt av en stein som er funnet på en åker i Norge. Prøve 1 er støv fra en asteroide. Hva er merkelig med prøve 2?\nc) Skriv to forklaringer på prøve 2 som *ikke* er fremmed liv.", svar: "a) Prøve 1 tyder på vanlig kjemi uten liv. Prøve 2 tyder på at noe har sortert, for eksempel liv.\nb) Liv på jorda bruker venstrehendte. Var steinen forurenset av jord, ville det vært flest venstrehendte, ikke høyrehendte.\nc) Prøvene kan være merket feil, eller måleapparatet kan være snudd (bytt om på en kjent prøve og se). Noen har laget stoffet i et laboratorium, for det er mulig å framstille høyrehendte aminosyrer. Det kan også være rester fra visse bakterier, som har noen høyrehendte aminosyrer i celleveggen." },
    { grad: 5, sp: "«Livet oppsto nesten med det samme på jorda. Derfor må det være liv overalt.» Vurder argumentet. Hva er riktig, hva er svakt, og hvilken måling ville hjulpet mest?", svar: "Riktig: Sporene er gamle, og anslagene fra gener peker på et tidlig opphav. Hadde liv vært svært usannsynlig, ville det vært litt overraskende at det kom så tidlig.\nSvakt: Vi har ett eksempel, og vi kan bare finne oss selv på en planet der det gikk. Intelligent liv tok over fire milliarder år her, så livet måtte starte tidlig for at noen skulle rekke å spørre. Dessuten sier farten på jorda ikke noe om hvor vanlige slike planeter er.\nBeste måling: Et annet eksempel som ikke er i slekt med oss, for eksempel på Mars eller i havet på en av månene til Jupiter eller Saturn. Da ville vi hatt to." }
  ] }
  ],
  sam: ["**DNA** er en vridd stige med baseparene A–T og G–C. Rekkefølgen er informasjonen.", "DNA er pakket i 46 **kromosomer**. Når det kopieres, får hvert nytt molekyl én gammel og én ny tråd.", "**Mitose** gir like celler med 46. **Meiose** gir ulike kjønnsceller med 23.", "DNA → **mRNA** (transkripsjon i kjernen) → aminosyrekjede (translasjon i ribosomet) → protein → egenskap.", "Tre baser er ett **kodon**. AUG er start. Alt kjent liv bruker nesten den samme koden.", "En **mutasjon** kan være uten følger, bytte én aminosyre, stoppe kjeden eller forskyve lesingen.", "**Dominant** synes med ett allel, **recessivt** bare med to. To bærere: én av fire, for hvert barn.", "Uten **variasjon** og **arv** blir det ingen evolusjon.", "Byggesteinene til liv finnes i rommet. Hvor ofte de blir til liv, er **gjettet**."],
  samf: likning(6, { stille: true }) }
]];
}
