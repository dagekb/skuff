/* Kjemi 2, kapittel 2: Elektroner som arbeider. Fortsetter kjemi-2.js, der tegnesakene og kildene står. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, MORK, VANN, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flytkort, diagram, ion, trippel, sym, tonne, fraktbrev, lysbue, pk } = BOKER["kjemi-2"].v;
const trapp = () => { const l = [["−3", "NH₃", "NH₄⁺", "#cfe0f3"], ["0", "N₂", "", "#e4e8ec"], ["+1", "N₂O", "", "#fdf0c8"], ["+2", "NO", "", "#fbe3bd"], ["+3", "NO₂⁻", "", "#f8d2ad"], ["+4", "NO₂", "", "#efb79a"], ["+5", "NO₃⁻", "HNO₃", "#e59a83"]], b = 86;
  return fig(640, 330, l.map(([o, a, c, f], i) => { const x = 8 + i * (b + 3), h = 62 + (i ? (i + 2) : 0) * 23, y = 292 - h; return R(x, y, b, h, f, 3, 2) + TX(x + b / 2, 318, o, { s: 20, v: 700 }) + TX(x + b / 2, y + 28, a, { s: 20 }) + (c ? TX(x + b / 2, y + 51, c, { s: 18, v: 500 }) : ""); }).join("") + pil(52, 104, 52, 214, BLA, 3.4) + TX(12, 60, "tar opp elektroner:\nreduksjon", { s: 18, a: "start", f: BLA }) + pil(200, 120, 440, 50, ROD, 3.4) + TX(530, 34, "avgir elektroner: oksidasjon", { s: 18, a: "end", f: ROD }), "En trapp med nitrogenforbindelser etter oksidasjonstall: ammoniakk −3, nitrogen 0, lystgass +1, nitrogenmonoksid +2, nitritt +3, nitrogendioksid +4 og nitrat +5. Oppover er oksidasjon, nedover er reduksjon", 640); };
const kraftverk = () => fig(640, 300, R(0, 0, 640, 300, "#cfdde8", 6, 0) + P("M0 300V120L90 50L180 96L300 10L470 0H640V300Z", "#8fa3a4", 0) + P("M300 10L470 0H640V120L520 150L420 120Z", "#7c9193", 0) + seri(7, i => strek(`M${336 + i * 27} ${20 + i * 1.5}L${200 + i * 42} 176`, "#4b5563", 7) + strek(`M${336 + i * 27} ${20 + i * 1.5}L${200 + i * 42} 176`, "#8b96a0", 3)) + P("M0 252Q160 236 330 246T640 250V300H0Z", "#6d7f63", 0)
  + R(120, 176, 400, 84, "#e8dcc6", 0, 2.4) + R(110, 162, 420, 16, "#b9a98c", 0, 2.4) + R(270, 140, 100, 120, "#efe5d2", 0, 2.4) + R(262, 128, 116, 14, "#b9a98c", 0, 2.4) + seri(8, i => { const x = 132 + i * 35 + (i > 3 ? 110 : 0); return R(x, 190, 22, 56, "#5d7386", 2, 1.8) + strek(`M${x + 11} 190v56M${x} 210h22M${x} 228h22`, "#e8dcc6", 1.4); }) + R(306, 206, 28, 54, "#6b4a2c", 2, 2) + R(284, 156, 24, 34, "#5d7386", 2, 1.8) + R(332, 156, 24, 34, "#5d7386", 2, 1.8) + P("M120 262C200 280 300 268 380 290H640V300H0V270Z", "#7fb0c9", 0), "En kraftstasjon i stein ved foten av et fjell. Sju tykke rør går bratt ned fjellsiden bak den", 640);
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 2 ELEKTRONER SOM ARBEIDER ==================== */
{ navn: "Elektroner som arbeider", f: kraftverk(),
  laer: ["sette oksidasjonstall og se hvem som oksideres og reduseres", "balansere redokslikninger med halvreaksjoner, i sur og basisk løsning", "regne ut cellespenning og Gibbs-energi for en galvanisk celle", "regne fra strøm og tid til stoffmengde og masse, og til energi", "forklare hvordan batterier og brenselceller virker, og hvorfor jern ruster"],
  inn: [
    `Den 11. mai 1911 begynte Vemork kraftstasjon å levere strøm. Den hadde en effekt på 108 megawatt og var den største i verden. Nesten alt gikk til ett formål: å brenne luft. Nede på Rjukan sto ovner der strømmen gikk som en skive av ild på to meter, og der nitrogen og oksygen reagerte med hverandre.

Atomene i lufta hadde ligget sammen to og to som N₂ i millioner av år. For å bli til nitrat måtte hvert nitrogenatom gi fra seg fem elektroner. Elektroner er det egentlige temaet på Rjukan: hvem som har dem, hvem som vil ha dem, og hva det koster å flytte dem.`
  ],
  del: [
  { navn: "Regnskapet over elektronene", ferd: ["kj2-redoks"], km: "KM6214", antall: [1, 1, 1, 1, 1], inn: [
    `**Oksidasjon** er å avgi elektroner. **Reduksjon** er å ta dem opp. Det ene skjer aldri uten det andre, for elektroner forsvinner ikke. Reaksjonen heter derfor **redoks**.

Når sink løses i en kobberløsning, ser vi det på ladningene: Zn blir Zn²⁺, og Cu²⁺ blir Cu. Men i NO deler atomene på elektronene. Hvem har dem da? Her bruker kjemikere et regnskapstriks. Vi *later som* det mest elektronegative atomet får alle elektronene i bindingen. Ladningen atomet da ville hatt, kalles **oksidasjonstallet**.`,
    { regel: `Bruk reglene ovenfra. Er de uenige, vinner den øverste.

1. Grunnstoff i ren form: 0
2. Ion av ett atom: lik ladningen
3. Fluor: −1
4. Hydrogen: +1 (−1 i metallhydrider)
5. Oksygen: −2 (−1 i peroksider)

Summen av alle oksidasjonstallene er lik ladningen på partikkelen.`, navn: "Oksidasjonstall" },
    `Nitrogen har uvanlig mange trinn å gå på. Alle er i bruk, i lufta, i jorda eller i fabrikken.`,
    { f: trapp(), t: "Oksidasjonstallet til nitrogen. Høyden viser hvor mange elektroner atomet har gitt fra seg." },
    `På Rjukan gikk nitrogenet **opp** trappa: fra 0 i lufta til +2 i lysbuen, videre til +4 når gassen ble kjølt, og til +5 i syretårnene. Med Haber–Bosch går det **ned**, fra 0 til −3 i ammoniakk. Gjødsel kan lages fra begge ender.

Tønna inneholder 1000 mol nitrogenatomer, og hvert av dem har gitt fra seg fem elektroner. Det er 5000 mol. Oksygenet tok imot dem.`,
    { eks: "Ammoniumnitrat, NH₄NO₃, er et salt med to nitrogenatomer. Finn oksidasjonstallet til hvert av dem.", navn: "To atomer, to tall", los: ["**Del saltet i ioner** først: NH₄⁺ og NO₃⁻. Regner du på hele formelen under ett, får du bare gjennomsnittet.", "**NH₄⁺:** Kall tallet *x*. Fire H på +1 og ladning +1 gir $x + 4 \\cdot 1 = 1$, så $x = -3$.", "**NO₃⁻:** Tre O på −2 og ladning −1 gir $x + 3 \\cdot (-2) = -1$, så $x = +5$.", "**Vurdering:** Det ene atomet står øverst i trappa og det andre nederst. Stoffet har både et oksidasjonsmiddel og et reduksjonsmiddel i samme krystall. Derfor finnes det strenge regler for lagring."] },
    `### Middelet er den som gjør noe med de andre

**Oksidasjonsmiddelet** oksiderer det andre stoffet, og blir selv redusert. **Reduksjonsmiddelet** er omvendt. Ordene er laget som *vaskemiddel*: Det er ikke såpa som blir ren.

Av og til er det samme stoff som gjør begge deler. Da heter det **disproporsjonering**. Det skjedde i fabrikkens tårn av granitt, tjue meter høye, der gassen møtte vann:

$$\\text{3 NO₂(g) + H₂O(l) → 2 HNO₃(aq) + NO(g)}$$

Av tre nitrogenatomer på +4 går to opp til +5 og ett ned til +2. To elektroner avgitt, to tatt opp. NO-gassen steg videre til neste tårn, møtte mer oksygen og fikk prøve på nytt.

### Hvem kan bli hva?

Oksidasjonstallet sier også hva et stoff *kan* gjøre. Et atom som står **øverst** i sin trapp, har ikke flere elektroner å gi. Det kan bare reduseres, så stoffet er et oksidasjonsmiddel. Det gjelder nitrogen i nitrat (+5), mangan i permanganat (+7) og krom i dikromat (+6). Står atomet **nederst**, er det omvendt: Ammoniakk (−3) og sulfid (−2) kan bare oksideres.

I midten kan det gå begge veier. Nitritt står på +3. I kroppen kan det oksidere jernet i hemoglobin, så blodet mister evnen til å frakte oksygen. I jorda gjør bakterier det motsatte og oksiderer nitritt til nitrat. Samme ion, to roller, etter hvem det møter.

### Karbon skifter også trinn

I organisk kjemi er det mindre vanlig å sette tall på alt, men regnskapet virker der også. Tell for det karbonatomet som endrer seg: −1 for hver binding til hydrogen, +1 for hver binding til oksygen (en dobbeltbinding teller som to), og 0 for bindinger til andre karbonatomer.`,
    { tab: [["Stoff", "Karbon med O", "Oksidasjonstall"], ["etanol, CH₃CH₂OH", "2 H, 1 O", "−2 + 1 = −1"], ["etanal, CH₃CHO", "1 H, 2 O", "−1 + 2 = +1"], ["etansyre, CH₃COOH", "0 H, 3 O", "+3"]], t: "Hvert trinn avgir to elektroner. Slik blir vin til eddik." },
    { eks: "Brunstein, MnO₂, og saltsyre gir klorgass: MnO₂ + 4 HCl → MnCl₂ + Cl₂ + 2 H₂O. Hvem oksideres? Hvor mange av de fire HCl-molekylene er reduksjonsmiddel?", navn: "Fire molekyler, to jobber", los: ["**Mangan:** I MnO₂ er det +4 (to O på −2). I MnCl₂ er det +2. Mangan reduseres og tar opp 2 elektroner.", "**Klor:** I HCl er det −1. I Cl₂ er det 0. Klor oksideres.", "**Men ikke alt klor:** I MnCl₂ er klor fortsatt −1. Bare to av de fire kloratomene endrer seg, og hvert av dem avgir ett elektron. To avgitt, to tatt opp.", "**Svar:** To av HCl-molekylene er reduksjonsmiddel. De to andre gir bare fra seg H⁺ og blir med i saltet.", "**Vurdering:** Klorgass er giftig. Noe liknende skjer når rengjøringsmidler med hypokloritt blandes med sure midler. Derfor skal de aldri blandes."] },
    { feil: "Oksidasjonstallet +5 betyr at nitrogenatomet i nitrat har ladningen 5+.", rett: "Oksidasjonstallet er bokføring. Elektronene er delt, og den virkelige ladningen på nitrogenatomet er mye mindre. Derfor skrives oksidasjonstall med fortegnet først (+5), og ladning med fortegnet sist (Ca²⁺)." }
  ], oppg: [
    { grad: 1, sp: "Finn oksidasjonstallet til nitrogen.\na) N₂O\nb) NO₂⁻\nc) N₂H₄\nd) Mg₃N₂", svar: "a) +1. b) +3. c) −2. d) −3." },
    { grad: 1, sp: "I lysbuen: N₂ + O₂ → 2 NO. Hva oksideres, hva reduseres, og hva er oksidasjonsmiddelet?", svar: "Nitrogen oksideres fra 0 til +2. Oksygen reduseres fra 0 til −2. O₂ er oksidasjonsmiddelet." },
    { grad: 2, sp: "Er dette en redoksreaksjon? Begrunn med oksidasjonstall.\na) 2 NO + O₂ → 2 NO₂\nb) CaCO₃ + 2 HNO₃ → Ca(NO₃)₂ + CO₂ + H₂O\nc) 4 NH₃ + 5 O₂ → 4 NO + 6 H₂O", svar: "a) Ja, N fra +2 til +4 og O fra 0 til −2. b) Nei, ingen tall endres (Ca +2, C +4, N +5). c) Ja, N fra −3 til +2 og O fra 0 til −2." },
    { grad: 3, sp: "Hvilke av disse kan være både oksidasjonsmiddel og reduksjonsmiddel: NH₃, NO₂⁻, NO₃⁻, H₂O₂, SO₂, Cl⁻? Begrunn med trinnene.", svar: "NO₂⁻ (+3), H₂O₂ (O er −1) og SO₂ (+4), for de står midt i trappa. NH₃ og Cl⁻ står nederst og kan bare oksideres. I NO₃⁻ står nitrogenet øverst og kan bare reduseres." },
    { grad: 4, sp: "En influenser skriver: «Antioksidanter er bra fordi de tar opp de farlige elektronene i kroppen.» Hva er galt? Skriv en setning som er riktig.", svar: "En antioksidant er et reduksjonsmiddel: Den *gir* elektroner (eller hydrogenatomer) til oksiderende stoffer og blir selv oksidert. For eksempel: «Antioksidanter blir oksidert i stedet for noe annet.» Om et tilskudd er bra for helsa, er et annet spørsmål, og det må undersøkes for seg." },
    { grad: 5, sp: "I naturen går nitrogenet rundt i trappa hele tiden.\na) Tegn en runde fra N₂ til plantenæring, videre til et dyr og tilbake til N₂. Skriv oksidasjonstall ved hvert stopp.\nb) Bakterier i våt jord uten oksygen bruker nitrat som oksidasjonsmiddel. Hva får de ut av det, og hvor ender nitrogenet?", svar: "a) For eksempel: N₂ (0) → NH₃/NH₄⁺ (−3) → NO₃⁻ (+5) → protein i plante og dyr (−3) → NH₄⁺ (−3) → NO₃⁻ (+5) → N₂ (0). b) De oksiderer organisk stoff og får energi av det, slik vi gjør med oksygen. Nitratet tar imot elektronene. Det meste ender som N₂, og en liten del som N₂O." }
  ] },
  { navn: "Halve likninger", ferd: ["kj2-halvreaksjoner"], km: "KM6214 KM6221", antall: [1, 1, 1, 1, 1], inn: [
    `Kobber og salpetersyre gir en blå løsning og en brun gass. Å balansere likningen ved å prøve seg fram kan ta en ettermiddag. Det finnes en raskere og sikrere måte, og den bygger på én tanke: Å balansere redoks er å holde regnskap med elektroner.

Elektronene er lettest å telle når vi deler reaksjonen i to **halvreaksjoner**, én for hver part. Hver av dem balanseres for seg, i en bestemt rekkefølge.`,
    { regel: `1. **Stoffet:** Like mange av atomet som endrer oksidasjonstall.
2. **O:** Sett inn H₂O der det mangler oksygen.
3. **H:** Sett inn H⁺ der det mangler hydrogen.
4. **Ladning:** Sett inn e⁻ til ladningen er lik på begge sider.
5. **Legg sammen:** Gang så begge har like mange e⁻. Stryk det som står på begge sider.

I basisk løsning legger du til slutt like mange OH⁻ til på begge sider som det er H⁺. H⁺ og OH⁻ blir til H₂O.`, navn: "Balansere redoks" },
    `I halvreaksjoner skriver vi H⁺ for å få plass. I vann er det egentlig H₃O⁺.

Hvert steg har en grunn. Reaksjonen skjer i vann, så vannmolekyler og H⁺ finnes det nok av, og de kan brukes fritt til å få O og H til å gå opp. Elektronene kommer til sist, fordi de er det eneste som bare endrer ladningen. Til slutt kan du kontrollere med oksidasjonstall: Endringen skal være like stor som antallet elektroner.`,
    { eks: "Saltsyre biter ikke på kobber. Det gjør fortynnet salpetersyre, fordi *nitrationet* tar elektronene. Nitrat blir til NO. Balanser likningen.", navn: "Kobber i salpetersyre", los: ["**Oksidasjon:** Kobber går fra 0 til +2.\n\n$$\\text{Cu → Cu²⁺ + 2 e⁻}$$", "**Reduksjon:** Nitrogen går fra +5 til +2. Det mangler to O til høyre, så der settes 2 H₂O. Da trengs 4 H⁺ til venstre.\n\n$$\\text{NO₃⁻ + 4 H⁺ → NO + 2 H₂O}$$", "**Ladning:** Til venstre −1 + 4 = +3. Til høyre 0. Det må tre elektroner inn til venstre.\n\n$$\\text{NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O}$$", "**Like mange elektroner:** Gang kobber med 3 og nitrat med 2, så er det seks på hver side.\n\n$$\\text{3 Cu + 2 NO₃⁻ + 8 H⁺}$$ $$\\text{→ 3 Cu²⁺ + 2 NO + 4 H₂O}$$", "**Kontroll:** Ladning til venstre −2 + 8 = +6, og til høyre 3 · 2 = +6. O: 6 og 2 + 4 = 6. Det stemmer."] },
    `### Titrering der fargen teller elektroner

Permanganat, MnO₄⁻, er så fiolett at en dråpe synes i et beger. Når det blir redusert, blir det til Mn²⁺, som er nesten fargeløst. Drypper vi permanganat i en løsning med Fe²⁺, forsvinner fargen for hver dråpe, helt til jernet er brukt opp. Den neste dråpen gjør løsningen rosa. Stoffet er sin egen indikator.

$$\\text{MnO₄⁻ + 5 Fe²⁺ + 8 H⁺}$$ $$\\text{→ Mn²⁺ + 5 Fe³⁺ + 4 H₂O}$$`,
    { f: (() => fig(640, 214, seri(5, i => ion(74, 26 + i * 40, 18, "Fe²⁺", "#cfe3c4", { s: 15 }) + pil(98, 26 + i * 40, 252, 82 + i * 12, BLA, 2.4) + TX(150, (26 + i * 40) + [8, 3, -6, 26, 30][i] * .9 + 2, "", {})).replace(/<text[^>]*><\/text>/g, "") + ion(306, 106, 46, "MnO₄⁻", "#a55bb0", { s: 22, tf: "#fff" }) + pil(368, 106, 424, 106, S, 3) + ion(470, 106, 34, "Mn²⁺", "#f7e6ee", { s: 20 }) + seri(5, i => ion(600, 26 + i * 40, 18, "Fe³⁺", "#ecc27a", { s: 15 })) + TX(196, 28, "fem e⁻", { s: 19, f: BLA }), "Fem jern to-ioner gir hvert sitt elektron til ett permanganation, som blir til mangan to. Jernet blir til jern tre", 600))(), t: "Permanganat trenger fem elektroner. Hvert jernion har bare ett å gi." },
    { eks: "En jerntablett løses i svovelsyre og titreres med 0,0200 mol/L KMnO₄. Det går med 18,40 mL. Hvor mye jern er det i tabletten? På boksen står det 100 mg.", navn: "Jerntabletten", los: ["**Permanganat:** $n = 0{,}0200\\ \\text{mol/L} \\cdot 0{,}01840\\ \\text{L} = 3{,}68 \\cdot 10^{-4}$ mol.", "**Jern:** Fem ganger så mye: $5 \\cdot 3{,}68 \\cdot 10^{-4} = 1{,}84 \\cdot 10^{-3}$ mol.", "**Masse:** $1{,}84 \\cdot 10^{-3}\\ \\text{mol} \\cdot 55{,}85\\ \\text{g/mol} = 0{,}103$ g, altså 103 mg.", "**Vurdering:** 3 % over det som står på boksen. En systematisk feil som kan gi for mye: Du har titrert til tydelig fiolett og ikke til svakt rosa. En feil som gir for lite: Lufta har oksidert noe av Fe²⁺ før titreringen."] },
    `### Når løsningen er basisk

Du balanserer først som om løsningen var sur, og retter det opp til slutt. Permanganat i basisk løsning stopper på brunstein, MnO₂:

$$\\text{MnO₄⁻ + 4 H⁺ + 3 e⁻ → MnO₂ + 2 H₂O}$$

Legg til 4 OH⁻ på hver side. Til venstre blir 4 H⁺ og 4 OH⁻ til 4 H₂O. Stryk to vannmolekyler på hver side:

$$\\text{MnO₄⁻ + 2 H₂O + 3 e⁻}$$ $$\\text{→ MnO₂ + 4 OH⁻}$$

Kontroller ladningen til slutt: −4 på begge sider.

### Jod som mellommann

Noen oksidasjonsmidler er vanskelige å titrere direkte. Da går vi en omvei. Prøven får oksidere et overskudd av jodid til jod, og så titreres jodet med tiosulfat:

$$\\text{I₂ + 2 S₂O₃²⁻ → 2 I⁻ + S₄O₆²⁻}$$

Med litt stivelse er løsningen blåsvart så lenge det er jod igjen, og fargen blir borte i en enkelt dråpe. Metoden brukes til å måle hypokloritt i klorin. C-vitamin i juice kan måles motsatt vei: Du tilsetter en kjent mengde jod, C-vitaminet bruker opp noe av det, og tiosulfatet måler resten. I begge tilfellene er det tiosulfatet i byretten som teller elektronene for oss.`,
    { feil: "Når alle atomene stemmer, er redokslikningen balansert.", rett: "Ladningen må også stemme. Cu + Ag⁺ → Cu²⁺ + Ag har like mange atomer på begge sider, men ladningen er +1 til venstre og +2 til høyre. Et elektron er blitt borte i regnskapet." }
  ], oppg: [
    { grad: 1, sp: "Hvor mange elektroner må inn, og på hvilken side?\na) Cl₂ → 2 Cl⁻\nb) Sn²⁺ → Sn⁴⁺\nc) Al → Al³⁺", svar: "a) 2 til venstre. b) 2 til høyre. c) 3 til høyre." },
    { grad: 2, sp: "Balanser halvreaksjonene i sur løsning.\na) NO₃⁻ → NO₂\nb) H₂O₂ → H₂O\nc) Cr₂O₇²⁻ → Cr³⁺", svar: "a) NO₃⁻ + 2 H⁺ + e⁻ → NO₂ + H₂O. b) H₂O₂ + 2 H⁺ + 2 e⁻ → 2 H₂O. c) Cr₂O₇²⁻ + 14 H⁺ + 6 e⁻ → 2 Cr³⁺ + 7 H₂O." },
    { grad: 3, sp: "Balanser i sur løsning.\na) Zn + NO₃⁻ → Zn²⁺ + NH₄⁺\nb) SO₂ + Br₂ → SO₄²⁻ + Br⁻", svar: "a) 4 Zn + NO₃⁻ + 10 H⁺ → 4 Zn²⁺ + NH₄⁺ + 3 H₂O. b) SO₂ + Br₂ + 2 H₂O → SO₄²⁻ + 2 Br⁻ + 4 H⁺." },
    { grad: 3, sp: "0,134 g natriumoksalat, Na₂C₂O₄ (134,0 g/mol), løses i svovelsyre og titreres med en permanganatløsning av ukjent styrke. Det går med 20,00 mL. Reaksjonen er 2 MnO₄⁻ + 5 H₂C₂O₄ + 6 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O. Finn konsentrasjonen av permanganat.", svar: "n(oksalat) = 1,00 · 10⁻³ mol. n(MnO₄⁻) = 1,00 · 10⁻³ · 2 : 5 = 4,00 · 10⁻⁴ mol. c = 4,00 · 10⁻⁴ : 0,02000 = 0,0200 mol/L." },
    { grad: 4, sp: "En medelev har skrevet: MnO₄⁻ + Fe²⁺ + 8 H⁺ → Mn²⁺ + Fe³⁺ + 4 H₂O. «Alle atomene stemmer, så likningen er riktig.»\na) Vis at noe er galt uten å bruke halvreaksjoner.\nb) Hvor stor blir feilen hvis likningen brukes til å regne ut jern i en tablett?", svar: "a) Ladningen: til venstre −1 + 2 + 8 = +9, til høyre 2 + 3 = +5. Den må være lik på begge sider. b) Vi får bare en femtedel av det virkelige jerninnholdet." },
    { grad: 5, sp: "Nitrat i en jordprøve kan måles ved å gjøre det om til ammoniakk med aluminium i *basisk* løsning. Aluminium blir til Al(OH)₄⁻.\na) Skriv og balanser halvreaksjonene.\nb) Sett dem sammen.\nc) Hvorfor må nitratet gjøres om til ammoniakk før nitrogenet kan måles med en vanlig syre-base-titrering?", svar: "a) Al + 4 OH⁻ → Al(OH)₄⁻ + 3 e⁻ og NO₃⁻ + 6 H₂O + 8 e⁻ → NH₃ + 9 OH⁻. b) 8 Al + 3 NO₃⁻ + 5 OH⁻ + 18 H₂O → 8 Al(OH)₄⁻ + 3 NH₃. Ladning: −8 på begge sider. c) Nitrat er en så svak base at den ikke kan titreres. Ammoniakk er en base som kan kokes ut og fanges i en kjent mengde syre." }
  ] },
  { navn: "En reaksjon delt i to", ferd: ["kj2-galvanisk"], km: "KM6214", antall: [1, 1, 1, 1, 1], inn: [
    `Legg en sinkbit i en blå løsning av kobbersulfat. Etter et kvarter er sinken dekket av rødbrunt kobber, blåfargen har bleknet, og begeret er litt varmere. Elektronene har hoppet rett fra sink til kobberioner, og energien ble til varme. Det er litt bortkastet.

Legg heller sinken i ett beger og kobberet i et annet, og bind dem sammen med en ledning. Nå må elektronene gå gjennom ledningen for å komme fram. På veien kan de lyse, varme eller snurre på noe. Det er en **galvanisk celle**, og det er alt et batteri er.`,
    { f: F.bilde("galvanisk", { navn: true, anim: false }), t: "Daniell-cellen fra 1836. Elektronene går i ledningen, ionene i løsningen og saltbroen." },
    `**Anoden** er der oksidasjonen skjer. **Katoden** er der reduksjonen skjer. Det gjelder alltid, i alle celler. I en galvanisk celle er anoden den *negative* polen, for det er der elektronene blir til overs.

**Saltbroen** slutter kretsen. Ved anoden kommer det nye Zn²⁺-ioner ut i løsningen, og ved katoden forsvinner Cu²⁺. Uten broen ville det ene begeret blitt positivt og det andre negativt, og strømmen ville stoppet i løpet av et øyeblikk.

### Hvem trekker hardest?

Hvor sterkt en halvcelle trekker i elektroner, kan bare måles mot en annen halvcelle. Slik er det med høyder også: Fjelltopper måles fra havet. Her er havet en halvcelle med hydrogen, som har fått verdien 0 V. Tallet vi får, heter **standard reduksjonspotensial**, E°. Høyt tall betyr at stoffet til venstre i halvreaksjonen gjerne vil ha elektroner.`,
    { f: F.spenningsrekka({ tall: true, bare: ["Mg", "Al", "Zn", "Fe", "Ni", "Pb", "H", "Cu", "Ag", "Au"] }), t: "Metallene etter E°. Et metall lengre til venstre gir elektroner til ionet av et metall lengre til høyre." },
    { regel: `$$E^\\circ_{\\text{celle}} = E^\\circ_{\\text{katode}} - E^\\circ_{\\text{anode}}$$

- Halvcellen med **høyest** E° blir katode.
- Positiv cellespenning betyr at reaksjonen er spontan, altså at den kan gå av seg selv.
- Ikke gang E° når du ganger halvreaksjonen. Volt er energi *per* ladning.`, navn: "Cellespenning" },
    `### Fra volt til kilojoule

Én volt er én joule per coulomb. Et mol elektroner har ladningen 96 500 C, som kalles **Faradays konstant**, F. Når z mol elektroner går gjennom cellen, er det største arbeidet vi kan få ut:

$$\\Delta G^\\circ = -z \\cdot F \\cdot E^\\circ$$

ΔG° er **Gibbs-energien**. Den får et eget kapittel. Her holder det å vite at negativ ΔG° betyr det samme som positiv spenning: Reaksjonen går av seg selv.`,
    { eks: "En celle lages av sink i 1 mol/L Zn²⁺ og sølv i 1 mol/L Ag⁺. Finn cellereaksjonen, spenningen og ΔG°.", navn: "Sink og sølv", los: ["**Hvem er katode?** Sølv har E° = +0,80 V og sink −0,76 V. Sølv er høyest og blir katode.", "**Halvreaksjonene:** Ved anoden Zn → Zn²⁺ + 2 e⁻. Ved katoden Ag⁺ + e⁻ → Ag, som må ganges med 2.\n\n$$\\text{Zn + 2 Ag⁺ → Zn²⁺ + 2 Ag}$$", "**Spenningen:** $E^\\circ = 0{,}80 - (-0{,}76) = 1{,}56$ V. Vi ganger *ikke* 0,80 med 2.", "**Gibbs-energien:** To mol elektroner per likning.\n\n$$\\Delta G^\\circ = -2 \\cdot 96\\,500 \\cdot 1{,}56 = -301\\,000\\,\\text{J}$$ $$= -301\\,\\text{kJ}$$", "**Hva skjer med platene?** Sinkplaten blir tynnere, og sølvplaten blir tyngre."] },
    `### Forutsi uten å bygge

Du trenger ikke noen celle for å bruke tabellen. Vil sølv løse seg i en løsning med Fe³⁺? Ionet Fe³⁺ har E° = +0,77 V når det blir til Fe²⁺, og sølv har +0,80 V. Skulle det gå, måtte Fe³⁺ være katode: 0,77 − 0,80 = −0,03 V. Negativt, så nei. Men det er så nær null at litt andre konsentrasjoner kan snu det.

For det er et forbehold her. E° gjelder ved 1 mol/L, 1 bar og 25 °C. Når en celle er i bruk, brukes det ene ionet opp og det andre hoper seg opp. Spenningen synker sakte, og når reaksjonen har nådd likevekt, er den null. Da er batteriet flatt. **Et flatt batteri er et batteri i likevekt.**`,
    { tenk: "Hva veier mest når batteriet i en lommelykt er tomt: et nytt eller et brukt? (Batteriet er tett.)", svar: "De veier likt. Elektronene har gått ut av den ene polen og inn i den andre, og alle atomene er fortsatt inni. Batteriet er ikke tomt for elektroner, men for stoffer som vil bytte dem." },
    { gjor: `**På skolen med lærer.** Dere trenger metallbiter av sink, jern og kobber, filterpapir, kaliumnitratløsning til saltbro og et voltmeter. Løsningene er 0,1 mol/L ZnSO₄, FeSO₄ og CuSO₄.

1. Regn ut på forhånd hva hver av de tre kombinasjonene burde gi.
2. Bygg cellene, og mål. Skriv opp hvilken pol som er positiv.
3. Tegn målt spenning mot beregnet i et koordinatsystem. Ligger punktene på linja?
4. Ta ut saltbroen mens voltmeteret er på. Hva skjer, og hvorfor?

**Risiko:** Kobbersulfat er skadelig å svelge, gir alvorlig øyeskade og er svært giftig for liv i vann. Bruk briller, og samle alle løsningene i dunken for tungmetaller. **Feilkilde å drøfte:** Jernbiten har nesten alltid en hinne av rust. Hvilken vei drar det?`, navn: "Tre metaller, tre celler" }
  ], oppg: [
    { grad: 1, sp: "Fyll inn: I en galvanisk celle går elektronene i ledningen fra … til … . Oksidasjonen skjer ved …", svar: "Fra anoden til katoden. Oksidasjonen skjer ved anoden." },
    { grad: 2, sp: "Finn cellespenningen ved standardtilstand, og si hvilket metall som er katode.\na) Fe og Cu\nb) Mg og Ag\nc) Pb og Sn", svar: "a) 0,34 − (−0,45) = 0,79 V, kobber. b) 0,80 − (−2,37) = 3,17 V, sølv. c) −0,13 − (−0,14) = 0,01 V, bly." },
    { grad: 3, sp: "Regn ut ΔG° for cellen med jern (Fe²⁺) og kobber. Bruk E° = 0,79 V.", svar: "ΔG° = −2 · 96 500 · 0,79 = −152 000 J = −152 kJ." },
    { grad: 3, sp: "Kan jod, I₂, oksidere Fe²⁺ til Fe³⁺? Kan Fe³⁺ oksidere I⁻ til I₂? Regn ut spenningen for den som går. (E°: Fe³⁺/Fe²⁺ +0,77 V, I₂/I⁻ +0,54 V.)", svar: "Den første gir 0,54 − 0,77 = −0,23 V og går ikke. Den andre gir +0,23 V og går: 2 Fe³⁺ + 2 I⁻ → 2 Fe²⁺ + I₂." },
    { grad: 4, sp: "Julie måler 1,03 V på en celle der hun har regnet ut 1,10 V. Hun skriver: «Avviket er 6 % og skyldes unøyaktig måling.»\na) Kontroller 6 %.\nb) Gi to bedre forklaringer, og si hvilken vei hver av dem drar.", svar: "a) 0,07 : 1,10 = 6,4 %. b) For eksempel: Voltmeteret trekker litt strøm, og motstanden i saltbroen gjør at spenningen blir lavere enn den beregnede. Platene har et oksidlag, som også gir lavere spenning. Konsentrasjonene er ikke 1 mol/L; er begge like, betyr det nesten ingenting." },
    { grad: 5, sp: "Du kan velge fritt blant metallene i spenningsrekka.\na) Hvilke to gir høyest spenning av magnesium, aluminium, sink, kobber og sølv?\nb) Hvorfor lages ikke lommelyktbatterier av nettopp de to? Finn tre hensyn i tillegg til spenningen.\nc) Hvorfor kan ikke et batteri med litium ha vann i elektrolytten?", svar: "a) Mg og Ag, 3,17 V. b) For eksempel: Sølv er dyrt. Magnesium reagerer langsomt med vannet i elektrolytten. Det teller også hvor mange elektroner man får per gram, om stoffene er giftige, og hvor lenge batteriet kan ligge. c) Litium har E° = −3,04 V og reduserer vann til hydrogen. Batteriet ville utviklet gass og varme." }
  ] },
  { navn: "Strøm inn, stoff ut", ferd: ["kj2-elektrolyse"], km: "KM6214 KM6211", antall: [1, 1, 1, 1, 1], inn: [
    `I 1929 begynte Rjukan å lage gjødsel på en ny måte. Lysbuen brukte 61 000 kWh for hvert tonn nitrogen, og den tyske metoden, Haber–Bosch, klarte seg med en brøkdel. Den trengte nitrogen og *hydrogen*. I Tyskland fikk de hydrogenet fra kull. Rjukan hadde ikke kull. Rjukan hadde en foss.

Vann er brent hydrogen, og reaksjonen går av seg selv den ene veien. For å få hydrogenet tilbake må elektronene tvinges motsatt vei. Det kalles **elektrolyse**: en redoksreaksjon som drives av en strømkilde. Rett foran kraftstasjonen på Vemork bygde Hydro en hydrogenfabrikk. Den ble satt i drift våren 1929 og var i mange år verdens største anlegg for elektrolyse av vann.`,
    { f: F.bilde("vannelektrolyse", { navn: true, anim: false }), t: "To volumdeler hydrogen for hver del oksygen. På Vemork ble det brukt kaliumhydroksid i vannet, for rent vann leder nesten ikke strøm." },
    `Oksidasjonen skjer fortsatt ved anoden, og reduksjonen ved katoden. Det som er snudd, er fortegnet på polene. Nå er katoden negativ, for den er koblet til minuspolen på strømkilden, som dytter elektroner inn i den.`,
    { tab: [["", "Galvanisk celle", "Elektrolyse"], ["reaksjonen", "går av seg selv", "må drives"], ["energi", "gir strøm", "bruker strøm"], ["ΔG", "negativ", "positiv"], ["anode (oksidasjon)", "negativ pol", "positiv pol"], ["katode (reduksjon)", "positiv pol", "negativ pol"]] },
    `### Hva kommer ut?

I en smelte av et salt er det bare to ioner å velge mellom. I en løsning er vannet også med i konkurransen. Den som lettest tar opp elektroner, vinner ved katoden, og den som lettest avgir dem, vinner ved anoden.

- **Ved katoden:** Ioner av kobber, sølv, nikkel og sink kan bli til metall. Natrium, kalium, kalsium, magnesium og aluminium taper mot vannet, og det kommer H₂ i stedet. De må lages fra smelter.
- **Ved anoden:** Cl⁻, Br⁻ og I⁻ kan bli til Cl₂, Br₂ og I₂. Sulfat og nitrat er ferdig oksidert, så da er det vannet som gir O₂.

Regelen er grov. Hva som faktisk kommer, avhenger også av konsentrasjonen, av elektrodene og av hvor mye ekstra spenning hver gass krever.

### Å telle atomer med en klokke

Ladning er strøm ganger tid. Vet du ladningen, vet du antall elektroner, og da vet du hvor mye stoff som er dannet. Michael Faraday fant sammenhengen på 1830-tallet, lenge før noen visste hva et elektron var.`,
    { f: flytkort([["ladning\nQ = I · t", LYSGUL], ["elektroner\nn(e⁻) = Q : F", LYSBLA], ["stoff\nn = n(e⁻) : z", LYSGRONN], ["masse\nm = n · M", LYSROD]], { h: 76 }), t: "Følg pilene. Skal du finne tiden, går du dem baklengs. Tid i sekunder, strøm i ampere." },
    { eks: "Så mye hydrogen måtte til for nitrogenet i én tønne med den nye metoden: 1000 mol N gir 1000 mol NH₃, og det krever 1500 mol H₂. Hvor lang tid bruker en celle på 10 000 A?", navn: "Hydrogen til én tønne", los: ["**Halvreaksjonen** i basisk løsning:\n\n$$\\text{2 H₂O + 2 e⁻ → H₂ + 2 OH⁻}$$\n\nDet går to elektroner til hvert H₂.", "**Elektroner:** $2 \\cdot 1500 = 3000$ mol.", "**Ladning:** $Q = 3000\\ \\text{mol} \\cdot 96\\,500\\ \\text{C/mol} = 2{,}90 \\cdot 10^8$ C.", "**Tid:** $t = Q : I = 2{,}90 \\cdot 10^8 : 10\\,000 = 2{,}90 \\cdot 10^4$ s, altså 8,0 timer.", "**Vurdering:** Hydrogenet veier 1500 · 2,016 = 3024 g. En arbeidsdag og ti tusen ampere for tre kilo gass. Derfor sto det en hel hall full av slike celler på Vemork, koblet etter hverandre, så den samme strømmen ble brukt om igjen i hver av dem."] },
    `### Det spenningen koster

Strømmen bestemmer *hvor mye* du får. Spenningen bestemmer *hva det koster*. Energien er

$$E = U \\cdot Q$$

For å spalte vann trengs minst 1,23 V. Det er cellespenningen til hydrogen og oksygen, snudd. I praksis må det mer til, fordi gassene bruker litt ekstra på å dannes på overflatene, og fordi det er motstand i væsken. Cellene i dag bruker rundt 1,8–2,0 V.`,
    { f: diagram({ x: [1, 2.4, .2], y: [0, 70, 10], xn: "cellespenning (V)", yn: "kWh per kg hydrogen", b: 600, h: 320, serier: [{ p: [[1.23, 32.7], [2.4, 63.8]], f: BLA, glatt: false }], ekstra: (X, Y) => strek(`M${X(1.23)} ${Y(0)}V${Y(32.7)}H${X(1)}M${X(1.9)} ${Y(0)}V${Y(50.5)}H${X(1)}`, GRA, 2, 'stroke-dasharray="6 6"') + C(X(1.23), Y(32.7), 7, GRONN, 2) + C(X(1.9), Y(50.5), 7, ORANSJE, 2) + TX(X(1.25), Y(23), "minst mulig: 1,23 V", { s: 18, a: "start", f: GRONN }) + TX(X(1.92), Y(41), "vanlig: 1,9 V", { s: 18, a: "start", f: ORANSJE }), alt: "Energibruken stiger rett med spenningen, fra 32,7 kilowattimer per kilo hydrogen ved 1,23 volt til 50,5 ved 1,9 volt" }), t: "Halvparten mer energi enn teorien krever. Forskere kjemper om hver tidel av en volt." },
    { eks: "Kontroller punktet ved 1,9 V: Hvor mange kWh går det til 1,00 kg hydrogen?", navn: "Kilowattimer per kilo", los: ["**Stoffmengde:** 1000 : 2,016 = 496 mol H₂.", "**Elektroner:** 2 · 496 = 992 mol. **Ladning:** $992 \\cdot 96\\,500 = 9{,}57 \\cdot 10^7$ C.", "**Energi:** $E = 1{,}9\\ \\text{V} \\cdot 9{,}57 \\cdot 10^7\\ \\text{C} = 1{,}82 \\cdot 10^8$ J.", "**I kilowattimer:** 1 kWh = 3,6 · 10⁶ J, så $1{,}82 \\cdot 10^8 : 3{,}6 \\cdot 10^6 = 51$ kWh.", "**For tønna:** 3,02 kg hydrogen krever da omtrent 150 kWh. Lysbuen brukte 850 kWh på det samme nitrogenet. Slik ble en fabrikk på under tjue år umoderne."] },
    `### Tungtvann

Av 6400 hydrogenatomer i vann er ett **deuterium**, med et nøytron i kjernen. Deuterium slipper litt saktere ut som gass. Når vann blir elektrolysert lenge, blir det som er igjen, derfor stadig rikere på D₂O, **tungtvann**. Fra 1934 laget Hydro det på Vemork, og solgte det til forskere.

Under krigen ville tyske forskere ha det til en atomreaktor. Natt til 28. februar 1943 tok en gruppe norske soldater seg inn i kjelleren på Vemork og sprengte tungtvannscellene uten at noen ble drept. Et år senere ble fergen med de siste tønnene senket på Tinnsjøen. Atten mennesker døde, fjorten av dem sivile. Reaktoren ble aldri ferdig, og historikerne diskuterer fortsatt hvor nødvendig aksjonene var.`,
    { feil: "Anoden er alltid positiv.", rett: "Anoden er alltid der *oksidasjonen* skjer. I en elektrolyse er den positiv, i et batteri i bruk er den negativ. Lær deg reaksjonen, ikke fortegnet." }
  ], oppg: [
    { grad: 1, sp: "Hva dannes ved katoden og ved anoden når dette elektrolyseres?\na) smeltet NaCl\nb) en løsning av CuCl₂\nc) en løsning av Na₂SO₄", svar: "a) Na og Cl₂. b) Cu og Cl₂. c) H₂ og O₂, for natrium og sulfat taper mot vannet." },
    { grad: 2, sp: "En strøm på 5,0 A går i 2,0 timer gjennom en løsning med Cu²⁺. Hvor mye kobber får du?", svar: "Q = 5,0 · 7200 = 36 000 C. n(e⁻) = 0,373 mol. n(Cu) = 0,187 mol. m = 11,9 g, altså 12 g." },
    { grad: 3, sp: "En skje skal få 4,0 g sølv. Strømmen er 1,5 A. Hvor lang tid tar det?", svar: "n(Ag) = 4,0 : 107,87 = 0,0371 mol. Ett elektron per Ag⁺. Q = 3578 C. t = 3578 : 1,5 = 2390 s, altså 40 minutter." },
    { grad: 3, sp: "Klor lages ved elektrolyse av saltvann: 2 Cl⁻ → Cl₂ + 2 e⁻. Spenningen er 3,0 V. Hvor mange kWh går det til 1,00 kg klor (70,90 g/mol)?", svar: "n = 14,1 mol, elektroner 28,2 mol. Q = 2,72 · 10⁶ C. E = 3,0 · 2,72 · 10⁶ = 8,17 · 10⁶ J = 2,3 kWh." },
    { grad: 4, sp: "«Hvis vi dobler spenningen, får vi dobbelt så mye hydrogen.» Drøft påstanden. Hva bestemmer mengden, og hva bestemmer spenningen? Finnes det en måte påstanden kan være delvis riktig på?", svar: "Mengden følger av ladningen, altså strøm ganger tid. Spenningen bestemmer energien per ladning. Men høyere spenning driver gjerne en større strøm gjennom den samme cellen, og da øker mengden per time. Den dobles ikke nødvendigvis, for det første 1,23 V må til før noe skjer. Prisen per kilo øker." },
    { grad: 5, sp: "Et elektrolyseanlegg på 24 MW åpnet på Herøya i Porsgrunn i 2024.\na) Regn ut hvor mange kg hydrogen det kan lage i timen med 50,5 kWh per kg.\nb) Hvor mange tønner nitrogen (3,02 kg H₂ per tønne) svarer det til?\nc) Hvilke forutsetninger har du gjort, og hvilken vei drar de?", svar: "a) 24 000 : 50,5 = 475 kg. b) 475 : 3,02 = 157 tønner i timen. c) At all strømmen går til elektrolysen, at anlegget går for fullt, og at spenningen er 1,9 V. Pumper, kjøling og stans gjør at det virkelige tallet blir lavere." }
  ] },
  { navn: "Celler vi vil ha, og celler vi ikke vil ha", ferd: ["kj2-batterier"], km: "KM6214 KM6211", antall: [1, 1, 1, 1, 1], inn: [
    `Et batteri i en telefon og en rustflekk på en sykkel er samme kjemi. Den ene har noen betalt for. Den andre kommer gratis.

### Litiumionbatteriet

Litium er det letteste metallet og ligger lengst til venstre i spenningsrekka. Det gir høy spenning og lite vekt. Men rent litium er vanskelig å lade uten fare for kortslutning. Løsningen var å la litium være *ioner* hele tiden, og gi dem et sted å bo på begge sider: mellom lagene i grafitt på den ene, og mellom lagene i et metalloksid på den andre.`,
    { f: F.bilde("litiumbatteri", { navn: true, anim: false }), t: "I bruk: Litiumionene går gjennom separatoren fra grafitt til metalloksid. Elektronene må ta omveien gjennom telefonen." },
    `Når batteriet er i bruk, avgir grafitten elektroner, og litiumionene går over til metalloksidet. Når det lades, tvinges alt tilbake. Ingen av elektrodene løses opp. Ionene flytter bare fram og tilbake, og derfor kan det gjøres mange hundre ganger.

Vann i elektrolytten er utelukket, for litium reduserer vann. I stedet brukes et organisk løsemiddel, og det kan brenne. Stikkes det hull i batteriet, kan kortslutningen varme opp elektrolytten til den tar fyr, og en slik brann er vanskelig å slokke. Skadde batterier skal leveres inn, ikke ligge i en skuff.

Batterier merkes med **amperetimer**, Ah. Det er en ladning: 1 Ah = 3600 C. Ganger du med spenningen, får du energien.`,
    { eks: "Et bilbatteri rommer 75 kWh. Hver celle er på 3,7 V. Hvor mye litium må flytte seg fra den ene siden til den andre når hele batteriet brukes?", navn: "Litium på flyttefot", los: ["**Energien i joule:** $75 \\cdot 3{,}6 \\cdot 10^6 = 2{,}7 \\cdot 10^8$ J.", "**Ladningen:** $Q = E : U = 2{,}7 \\cdot 10^8 : 3{,}7 = 7{,}3 \\cdot 10^7$ C.", "**Elektroner:** $7{,}3 \\cdot 10^7 : 96\\,500 = 756$ mol. Hvert Li⁺ følges av ett elektron, så det er 756 mol litium.", "**Masse:** 756 mol · 6,94 g/mol = 5,2 kg.", "**Vurdering:** Fem kilo litium gir femti mil. Hele batteripakka veier flere hundre kilo. Resten er grafitt, metalloksid, folier, elektrolytt og kasse. Det er der forbedringene kan komme."] },
    `### Bly og hydrogen

**Blybatteriet** som starter en bensinbil, er mer enn 150 år gammelt. Både anoden (Pb) og katoden (PbO₂) blir til blysulfat, og svovelsyren i elektrolytten brukes opp.

$$\\text{Pb + PbO₂ + 4 H⁺ + 2 SO₄²⁻}$$ $$\\text{→ 2 PbSO₄ + 2 H₂O}$$

Her går bly fra 0 og fra +4, og begge ender på +2. Når batteriet lades, disproporsjonerer blyet: PbSO₄ blir til Pb og PbO₂ igjen. Bly er giftig, men det gir store strømmer og blir samlet inn nesten alt sammen.

En **brenselcelle** får påfyll underveis. Hydrogen avgir elektroner ved anoden. Protonene går gjennom en membran, elektronene går gjennom motoren, og ved katoden møtes de og oksygenet og blir til vann. Den er elektrolysen på Vemork baklengs.`,
    { f: F.bilde("brenselcelle", { navn: true, anim: false }), t: "Membranen slipper protoner gjennom, men ikke elektroner. Det er hele knepet." },
    `Går en brenselcelle på 0,65 V i stedet for 1,23 V, blir bare litt over halvparten av energien til strøm. Tar vi med de 1,9 V det kostet å lage hydrogenet, er det igjen 0,65 : 1,9 = 34 % av strømmen vi begynte med. Et batteri gir tilbake rundt 90 %. Derfor går biler mest på batteri, mens hydrogen helst brukes der stoffet selv trengs, som i ammoniakk.

### Rust er en celle uten bryter

Legg en vanndråpe på jern. Midt under dråpen er det lite oksygen. Der blir jernet anode og løser seg:

$$\\text{Fe → Fe²⁺ + 2 e⁻}$$

Elektronene går gjennom metallet ut til kanten av dråpen, der lufta slipper til. Der er katoden:

$$\\text{O₂ + 2 H₂O + 4 e⁻ → 4 OH⁻}$$

Fe²⁺ og OH⁻ møtes, blir oksidert videre og gir rust. Salt i vannet gjør det verre, for ionene slutter kretsen. Rust er porøs og slipper vann og luft videre inn. Aluminium oksiderer mye lettere, men får et tynt, tett lag av Al₂O₃ som stenger av for resten.`,
    { f: F.bilde("korrosjon", { navn: true, anim: false }), t: "Jernet blir borte ett sted, og rusten legger seg et annet." },
    `Det finnes tre måter å stoppe det på: stenge ute vann og luft med maling eller olje, bruke et metall som lager sin egen hinne, eller *ofre* et mer uedelt metall. På skrog og oljeplattformer henger det klumper av sink eller aluminium. De blir anode, og stålet blir katode og er i fred så lenge klumpen varer.`,
    { eks: "En offeranode av sink på 2,0 kg beskytter et skrog. Målt strøm er 0,10 A. Hvor lenge varer den?", navn: "Å bli spist på riktig sted", los: ["**Stoffmengde:** 2000 : 65,38 = 30,6 mol sink, som gir 61,2 mol elektroner.", "**Ladning:** 61,2 · 96 500 = 5,90 · 10⁶ C.", "**Tid:** 5,90 · 10⁶ : 0,10 = 5,90 · 10⁷ s. Et år er 3,16 · 10⁷ s, så det blir 1,9 år.", "**Vurdering:** I praksis byttes den når omtrent halvparten er borte, for den må ha god kontakt hele tiden. Da holder den knapt ett år."] }
  ], oppg: [
    { grad: 1, sp: "Hvilken vei går litiumionene i et litiumionbatteri?\na) når telefonen er i bruk\nb) når den lader", svar: "a) Fra grafitten til metalloksidet. b) Fra metalloksidet til grafitten." },
    { grad: 2, sp: "Hvorfor ruster en bil fortere ved kysten om vinteren enn i innlandet, der det er kaldt og tørt?", svar: "Saltet fra sjø og vei gir ioner i vannfilmen, og den leder strøm bedre. Det er også fuktigere. Kulde og tørr luft gjør reaksjonen langsom og gir lite vann." },
    { grad: 3, sp: "En hydrogenbil har 5,6 kg H₂ på tanken. Brenselcellen gir 0,65 V. Hvor mange kWh strøm gir en full tank?", svar: "n(H₂) = 2778 mol, elektroner 5556 mol. Q = 5,36 · 10⁸ C. E = 0,65 · Q = 3,48 · 10⁸ J = 97 kWh." },
    { grad: 3, sp: "Et kobberrør skrus rett på et jernrør i en fuktig kjeller. Hvilket rør blir ødelagt, hvor, og hvorfor?", svar: "Jernrøret, like ved skjøten. Jern har lavere E° enn kobber og blir anode. Kobberet blir katode, og elektronene går rett over i skjøten." },
    { grad: 4, sp: "En produsent skriver: «Batteriet vårt har dobbelt så mange amperetimer som konkurrentens.» Hva må du vite før du kan si at det rommer dobbelt så mye energi? Lag et talleksempel der det ikke stemmer.", svar: "Spenningen. Energi er spenning ganger ladning. 4,0 Ah ved 1,5 V er 6,0 Wh, mens 2,0 Ah ved 3,7 V er 7,4 Wh. Det første har dobbelt så mange amperetimer, men mindre energi." },
    { grad: 5, sp: "Planlegg et forsøk som viser om salt eller lufttilgang betyr mest for hvor fort en spiker ruster.\na) Hvor mange glass trenger du, og hva skal være i dem?\nb) Hvordan vil du måle «hvor fort»?\nc) Skriv en risikovurdering og én systematisk feilkilde.", svar: "a) Minst fire: med og uten salt, med og uten luft (kokt vann med et lag olje over). Gjerne tre av hver. b) Masse før og etter at rusten er fjernet, eller masse Fe²⁺/Fe³⁺ i løsningen målt med fotometer. Å se på fargen er for grovt. c) Lav risiko: knust glass og spisse spikre. Brukes det syre til å fjerne rusten, trengs briller og hansker. Systematisk: Oljen stenger ikke helt tett, så «uten luft» får litt luft, og forskjellen blir for liten." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6214", antall: 0, inn: [
    `Oppgavene om elektroner ser forskjellige ut, men det er få slag. Finn ut hvilket du har foran deg før du regner.`,
    { tab: [["Ser du …", "begynn med …"], ["en likning uten koeffisienter", "oksidasjonstall, så halvreaksjoner"], ["to halvceller", "høyest E° er katode"], ["«går reaksjonen?»", "regn ut E° for celle"], ["ampere og tid", "Q = I · t"], ["volt og masse", "energi: U · Q"], ["«hva dannes?»", "Er det vann til stede?"]] },
    { eks: "Kobber løses ikke av saltsyre, men løses av fortynnet salpetersyre. Forklar med E°. (Oppgitt: NO₃⁻ + 4 H⁺ + 3 e⁻ → NO + 2 H₂O, E° = +0,96 V.)", navn: "Samme pH, ulikt resultat", los: ["**Hva slags spørsmål?** «Går reaksjonen?» Da trengs cellespenningen for to mulige reaksjoner.", "**Saltsyre:** Det eneste som kan ta elektroner, er H⁺ med E° = 0. Kobber må være anode: $0 - 0{,}34 = -0{,}34$ V. Det går ikke.", "**Salpetersyre:** Nitrationet kan også ta elektroner: $0{,}96 - 0{,}34 = +0{,}62$ V. Det går.", "**Forklaringen i ord:** I salpetersyre er det nitratet, ikke syren, som oksiderer kobberet. Men H⁺ er med i halvreaksjonen, så syren trengs likevel.", "**Forbehold:** E° sier at reaksjonen *kan* gå, ikke hvor fort."] },
    `### To svar på samme spørsmål

*«Hvorfor kan vi ikke lage natrium ved elektrolyse av saltvann?»*`,
    { les: "Middels svar", tekst: `Fordi natrium er veldig reaktivt og reagerer med vannet med en gang, og da blir det hydrogen og lut i stedet.` },
    { les: "Godt svar", tekst: `Ved katoden er det to stoffer som kan ta opp elektroner: Na⁺ og H₂O. Na⁺ har E° på −2,71 V, og vann reduseres mye lettere enn det. Elektronene går derfor til vannet, og det dannes H₂ og OH⁻. Na⁺ blir igjen i løsningen, så det blir ikke laget natrium i det hele tatt. Skal vi ha natrium, må vi fjerne konkurrenten og bruke smeltet NaCl. Da er Na⁺ det eneste som kan reduseres. Det krever høy temperatur, og derfor er det dyrere.` },
    `Det første svaret har riktig sluttprodukt, men feil grunn: Det sier at natrium først blir laget og så ødelagt. Det andre ser at det er en konkurranse ved elektroden, bruker en tallverdi og sier hva som må endres for å få et annet utfall.

### Fire feller

- **Å gange E° med koeffisienten.** Masse og ladning ganges. Spenning ganges aldri.
- **Å glemme z.** Al³⁺ trenger tre elektroner. Mange av feilene i elektrolyse er her.
- **Å regne med minutter.** Ampere er coulomb per *sekund*.
- **Å tro at positiv E° betyr rask reaksjon.** Aluminium burde ha løst seg i regnvær. Hinnen stopper det.`,
`### En oppgave, tatt sakte

*«Halvparten av kobberet i en gammel mynt på 5,50 g skal hentes ut ved elektrolyse. Mynten er 75 % kobber og 25 % nikkel, og er løst i syre. Strømmen er 3,0 A. Hvor lang tid tar det?»*

Slike oppgaver er lange fordi de har opplysninger du skal bruke på ulike tidspunkter. Skriv opp det du vet, og stryk ut etter hvert.

1. **Hvor mye kobber?** 75 % av 5,50 g er 4,125 g. Halvparten er 2,06 g.
2. **Hvor mange mol?** 2,06 : 63,55 = 0,0325 mol.
3. **Hvor mange elektroner?** Cu²⁺ trenger to: 0,0649 mol.
4. **Hvilken ladning?** 0,0649 · 96 500 = 6264 C.
5. **Hvor lang tid?** 6264 : 3,0 = 2088 s, altså 35 minutter.

Nikkelet var der for å forstyrre? Ikke bare. Ni²⁺ har E° = −0,26 V og Cu²⁺ +0,34 V. Kobber tar elektronene først, så nikkelet blir igjen i løsningen. Når kobberet begynner å ta slutt, kan nikkel felles sammen med det. Derfor er det klokt å stoppe i tide. Skriv det, så viser du at du har forstått hvorfor oppgaven ba om halvparten.

Vei til slutt om svaret er rimelig. Tre ampere er en mobillader for full fart. At den kan flytte to gram kobber på en drøy halvtime, høres riktig ut. Hadde du fått to sekunder eller to år, ville det vært en enhet som var feil, og da er minutter og sekunder det første stedet å lete. Det andre er tierpotensene.

### Fraktbrevet

Andre linje kan fylles ut: fem elektroner per nitrogenatom. Nå vet du også at det finnes to veier til gjødsel. Den ene går opp trappa gjennom ild. Den andre går ned trappa med hydrogen, og den ble brukt på Rjukan fra 1929. Hvordan det gikk med den, kommer vi tilbake til. Først må vi finne ut hvorfor ovnene måtte være så varme, og hvorfor det likevel kom så lite ut.`
  ], oppg: [
    { grad: 1, sp: "Sett oksidasjonstall på svovel i H₂S, S₈, SO₂ og SO₄²⁻.", svar: "−2, 0, +4 og +6." },
    { grad: 2, sp: "En celle har E° = 0,46 V med kobber og sølv. Skriv cellereaksjonen. Hvilken plate blir lettere?", svar: "Cu + 2 Ag⁺ → Cu²⁺ + 2 Ag. Kobberplaten blir lettere." },
    { grad: 3, sp: "Hydrogenperoksid kan både oksidere og redusere. Balanser i sur løsning.\na) H₂O₂ + Fe²⁺ → H₂O + Fe³⁺\nb) MnO₄⁻ + H₂O₂ → Mn²⁺ + O₂\nc) Hvor er H₂O₂ oksidasjonsmiddel?", svar: "a) H₂O₂ + 2 Fe²⁺ + 2 H⁺ → 2 H₂O + 2 Fe³⁺. b) 2 MnO₄⁻ + 5 H₂O₂ + 6 H⁺ → 2 Mn²⁺ + 5 O₂ + 8 H₂O. c) I a. I b er det reduksjonsmiddel." },
    { grad: 3, sp: "To celler står i serie, så den samme strømmen går gjennom begge. I den ene er det Ag⁺, i den andre Cu²⁺. Det blir 2,16 g sølv. Hvor mye kobber blir det?", svar: "n(Ag) = 2,16 : 107,87 = 0,0200 mol = n(e⁻). n(Cu) = 0,0100 mol. m = 0,636 g." },
    { grad: 4, sp: "Anlegget på Rjukan ga oksygen i tillegg til hydrogen. Regn ut hvor mange kg oksygen som ble dannet for hver kg hydrogen. Mesteparten ble sluppet ut i lufta. Var det forurensning, sløsing eller ingen av delene? Drøft.", svar: "½ · 32,00 : 2,016 = 7,9 kg O₂ per kg H₂. Ikke forurensning, for oksygen er i lufta fra før. Det kan være sløsing hvis noen i nærheten kunne brukt det, for eksempel til sveising, sykehus eller fiskeoppdrett. Men å rense, trykksette og frakte gassen koster også energi." },
    { grad: 5, sp: "Lag en eksamensoppgave om elektrolyse med fire deloppgaver, a) til d), der a) er lett og d) er vanskelig. Skriv løsningsforslag. Bytt med en annen, og rett hverandres.", svar: "En god oppgave har én tydelig situasjon med alle tallene som trengs, en a) om hva som skjer ved elektrodene, en b) eller c) med utregning, og en d) som krever drøfting (for eksempel hvorfor målt masse er mindre enn beregnet). Løsningen viser enheter hele veien." }
  ] }
  ],
  sam: [
    "Oksidasjon er å avgi elektroner, og oksidasjonstallet øker. Reduksjon er å ta dem opp, og det minker.",
    "Balanser halvreaksjoner i rekkefølgen stoff, O, H, ladning. Gjør elektronene like mange, og legg sammen.",
    "**Anode** er oksidasjon, **katode** er reduksjon, i alle celler.",
    "Cellespenning: E°(katode) − E°(anode). Positiv betyr spontan, og $\\Delta G^\\circ = -zFE^\\circ$.",
    "Elektrolyse: $Q = I \\cdot t$, så $n(\\text{e}^-) = Q : F$, og del på z. Energien er $U \\cdot Q$.",
    "I vannløsning taper Na⁺, K⁺, Ca²⁺, Mg²⁺ og Al³⁺ mot vannet. De metallene lages fra smelter.",
    "Rust er en galvanisk celle. Den stoppes med dekke, tett hinne eller et offermetall."
  ], samf: fraktbrev(2) }
]];
}
