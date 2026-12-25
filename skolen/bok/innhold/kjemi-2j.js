/* Kjemi 2, kapittel 10: Det du er laget av. Proteiner, karbohydrater, fett og DNA. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, VANN, RUST, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, seri2, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande, struk } = BOKER["kjemi-2"].v;
/* skiva: fra brødskiva til atomet */
const skive = () => { const ring = (x, f) => C(x, 122, 96, f, 3); const vei = t => [320 + 66 * Math.sin(2 * t + .5) * (.75 + .25 * Math.cos(5 * t)), 122 + 64 * Math.sin(3 * t) * (.8 + .2 * Math.sin(4 * t))], pts = seri2(30, i => vei(.12 + i * .2)), glatt = seri2(200, i => vei(.12 + i * .2 * 29 / 199)); return fig(640, 270, ring(106, "#f6ecd9") + ring(320, "#eef3f6") + ring(534, "#f7efe0") + P("M58 100C34 74 62 50 106 50S178 74 154 100V172H58Z", "#d9a860", 3) + P("M67 104C46 80 72 60 106 60S166 80 145 104V163H67Z", "#f3dfb4", 0) + seri(12, i => E(76 + (i * 29) % 62, 76 + (i * 19) % 80, 3.6, 2.6, "#e2c48c", 0)) + strek("M" + glatt.map(p => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L"), BLA, 5) + pts.map((p, i) => C(p[0], p[1], 6.5, [BLA, "#d8a02f", "#4d8b46", ROD][i % 4], 1.4)).join("") + struk([[492, 116, "C"], [492, 66, "O"], [540, 142, "N", { f: ROD }], [540, 188, "H"], [588, 116, "C"], [452, 142, ""], [612, 132, ""]], [[0, 1, 2], [0, 2], [2, 3], [2, 4], [0, 5]], { s: 25 }) + pil(204, 122, 222, 122, S, 3.4) + pil(418, 122, 436, 122, S, 3.4) + TX(106, 254, "brødskive", { s: 20 }) + TX(320, 254, "gluten, et protein", { s: 20 }) + TX(534, 254, "én binding", { s: 20 }), "Fra brødskive til protein til én amidbinding med et nitrogenatom", 640); };
/* aminosyren glysin i sur, nøytral og basisk løsning */
const zwitter = () => { const rad = (y, a, b, lad, t, f) => R(4, y, 632, 92, f, 6, 1.4, "#bcc6cc") + struk([[238, y + 54, a, { a: "end" }], [306, y + 54, "CH₂"], [374, y + 54, b, { a: "start" }]], [[0, 1], [1, 2]], { s: 25 }) + TX(18, y + 36, t, { s: 18.5, a: "start" }) + TX(622, y + 60, lad, { s: 19, a: "end" }); return fig(640, 300, rad(4, "H₃N⁺", "COOH", "ladning +1", "sur, pH 1", "#fbe9e2") + rad(104, "H₃N⁺", "COO⁻", "ladning 0", "pH 6", "#f3f6f7") + rad(204, "H₂N", "COO⁻", "ladning −1", "basisk, pH 12", "#e8eff8"), "Glysin har ladning pluss én i sur løsning, null rundt pH 6 og minus én i basisk løsning", 640); };
const sig = (t, m, b = 1.6) => 100 / (1 + Math.exp(-(t - m) / b));
const smelteDNA = () => diagram({ x: [50, 100, 10], y: [0, 100, 25], xn: "temperatur (°C)", yn: "skilt fra hverandre (%)", b: 600, h: 320, serier: [{ p: Array.from({ length: 51 }, (_, i) => [50 + i, sig(50 + i, 70)]), f: BLA }, { p: Array.from({ length: 51 }, (_, i) => [50 + i, sig(50 + i, 85)]), f: ROD }], ekstra: (X, Y) => strek(`M${X(50)} ${Y(50)}H${X(85)}V${Y(0)}M${X(70)} ${Y(50)}V${Y(0)}`, GRA, 2, 'stroke-dasharray="6 5"') + TX(X(66), Y(80), "30 % G–C", { s: 18, a: "end", f: BLA }) + TX(X(89), Y(74), "65 % G–C", { s: 18, a: "start", f: ROD }), alt: "Smeltekurver for to DNA-biter. Den med lite G og C er halvveis skilt ved 70 grader, den med mye ved 85 grader" });
const krefter = () => { const k = (y, a, b, n, midt, fa, fb) => R(4, y, 632, 70, "#f3f6f7", 6, 1.4, "#bcc6cc") + R(22, y + 15, 104, 40, fa, 20, 2) + TX(74, y + 42, a, { s: 20, f: MORK }) + midt + R(258, y + 15, 104, 40, fb, 20, 2) + TX(310, y + 42, b, { s: 20, f: MORK }) + TX(386, y + 42, n, { s: 19.5, a: "start" }); return fig(640, 316, k(4, "CH₃", "CH₃", "upolare samler seg", TX(192, 44, "~  ~  ~", { s: 22, f: GRA }), "#efe3bd", "#efe3bd") + k(82, "OH", "O=C", "hydrogenbinding", strek("M136 117H248", BLA, 4, 'stroke-dasharray="4 8"'), "#cfe3ef", "#cfe3ef") + k(160, "NH₃⁺", "COO⁻", "ionebinding", TX(192, 202, "+  −", { s: 24, f: ROD }), "#f1c0b3", "#cfd8ef") + k(238, "S", "S", "disulfid, kovalent", strek("M126 273H258", "#b98a16", 6), "#f3cf6a", "#f3cf6a"), "Fire krefter som holder et protein i form: upolare grupper samler seg, hydrogenbinding, ionebinding og disulfidbinding", 640); };
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 10 DET DU ER LAGET AV ==================== */
{ navn: "Det du er laget av", f: skive(),
  laer: ["bygge peptider av aminosyrer og forklare de fire nivåene i et protein", "forklare hva varme, pH, salt og løsemidler gjør med store molekyler", "sammenligne stivelse, cellulose og fett", "beskrive DNA og regne med basepar og smeltetemperatur", "fortelle hvordan forståelsen av DNA og proteiner er blitt til"],
  inn: [
    `En hveteplante tok opp nitrat fra et jorde under Rjukan. Den bygde det inn i proteiner i kornet. Kornet ble mel, og melet ble brød. Den som spiste brødet, brøt proteinene ned og bygde sine egne av bitene.

Omtrent 16 % av massen i et vanlig protein er nitrogen. Derfor kan vi regne ut hva tønna høyst kunne blitt til: 14 kg N : 0,16 = 88 kg protein. En voksen trenger rundt 60 gram om dagen. Det er nok til én person i fire år. Så mye ble det ikke, for bare en del av nitrogenet kom fram. Hvor mye det virkelig ble, regner vi på helt til slutt.

I dette kapitlet er alle molekylene store. De er likevel laget av få slags klosser, satt sammen med én eneste reaksjonstype: kondensasjon.`
  ],
  del: [
  { navn: "Kjeder som folder seg", ferd: ["kj2-proteiner"], km: "KM6217", antall: [1, 1, 1, 1, 1], inn: [
    `### Klossene

Et protein er bygd av **aminosyrer**. Kroppen bruker tjue slag. Alle har en aminogruppe, en karboksylgruppe og en **sidegruppe** på det samme karbonatomet. Bare sidegruppen er ulik. Den kan være upolar, polar, sur eller basisk, og den kan inneholde svovel.

En aminosyre er syre og base i samme molekyl. I vann ved pH rundt 6 har COOH gitt fra seg protonet sitt, og NH₂ har tatt opp ett. Molekylet har både pluss og minus og kalles et **zwitterion**. Den pH-verdien der ladningen til sammen er null, er det **isoelektriske punktet**, pI.`,
    { f: zwitter(), t: "Glysin ved tre pH-verdier. Under pI er ladningen positiv, over er den negativ." },
    `### Kjeden

To aminosyrer kobles ved kondensasjon. OH fra karboksylgruppen og H fra aminogruppen går ut som vann. Bindingen heter **peptidbinding** og er et amid, den samme bindingen som i nylon og urea.`,
    { f: F.bilde("peptidbinding", { navn: true, anim: false }), t: "To aminosyrer blir til et dipeptid og vann." },
    { eks: "Alanin har M = 89,09 g/mol og glysin 75,07 g/mol.\n\na) Hvor mange ulike dipeptider kan lages av én alanin og én glysin?\n\nb) Finn molar masse og masseprosent nitrogen i dipeptidet.", navn: "Rekkefølgen teller", los: ["**a)** To: Ala–Gly og Gly–Ala. Enden med fri aminogruppe skrives til venstre. De to er ulike stoffer (strukturisomerer).", "**b)** 89,09 + 75,07 − 18,02 = 146,14 g/mol. Vannet må trekkes fra.", "**Nitrogen:** To N er 28,02 g. 28,02 : 146,14 = 19,2 %.", "**Vurdering:** Det er mer enn de 16 % vi bruker for proteiner, fordi de to har små sidegrupper. Tallet 16 % er et gjennomsnitt."] },
    `### Fire nivåer

Et protein med 150 aminosyrer kan skrives på 20¹⁵⁰ måter. Rekkefølgen, **primærstrukturen**, er oppskriften. Hydrogenbindinger langs ryggraden gir spiraler og flak, **sekundærstruktur**. Så trekker sidegruppene hele kjeden sammen til en bestemt form, **tertiærstruktur**. Noen proteiner består av flere kjeder sammen, **kvartærstruktur**. Hemoglobin har fire.`,
    { f: F.bilde("proteinstruktur", { navn: true, anim: false }), t: "Fire nivåer. Det øverste bestemmer resten." },
    { f: krefter(), t: "Kreftene mellom sidegruppene. Bare den nederste er kovalent." },
    `### Ett bytte av 146

Hvor mye betyr én aminosyre? Hos mennesker med sigdcellesykdom er ett sted i to av de fire kjedene i hemoglobin endret. Der det skulle stått glutaminsyre, som er negativt ladet, står det valin, som er upolar. Kjeden er 146 aminosyrer lang, og bare den sjette er feil. Men nå har molekylet en upolar flekk på utsiden. Uten oksygen legger flekken seg inntil neste molekyl, og det dannes stive tråder som bøyer blodcellen til en sigd. Fra én sidegruppe til en alvorlig sykdom er det altså bare ett kjemisk skritt.

### Hva som ødelegger formen

Formen holdes oppe av svake krefter. Da skal det lite til for å velte den. Når formen ryker, men kjeden er hel, er proteinet **denaturert**.

- **Varme** får kjeden til å riste seg løs. De upolare gruppene kommer ut, finner hverandre på tvers av kjeder, og alt klumper seg. Det er et stekt egg.
- **pH** endrer ladningene. Sur løsning gjør COO⁻ til COOH, og ionebindingene forsvinner. Nær pI er ladningen null, molekylene frastøter ikke hverandre lenger, og proteinet felles ut. Melkeprotein (kasein) har pI 4,6. Det er derfor melk skiller seg når den blir sur.
- **Salt** i store mengder tar vannet fra proteinet, og det felles. Tunge metallioner som Pb²⁺ og Hg²⁺ binder seg til svovel og COO⁻ og ødelegger enzymer i svært små mengder.
- **Alkohol og såpe** løser opp det upolare innerst. Det er slik håndsprit virker på bakterier og på virus med fettkappe.`,
    { gjor: `**Kan gjøres hjemme.** Skill hviten fra ett egg, og bland den med like mye kaldt vann. Fordel på fem glass.

1. Sett ett glass i vann på omtrent 50 °C og ett i nesten kokende vann (la en voksen helle).
2. Ha en skje eddik i det tredje og en teskje salt i det fjerde.
3. La det femte stå urørt. Det er **kontrollen**.
4. Noter hva du ser etter 1, 5 og 20 minutter.

Skriv en forklaring på partikkelnivå for hvert glass. **Risiko:** Rå egg kan ha salmonella, og varmt vann skålder. Ikke smak. Vask hender og utstyr, og tøm glassene i vasken.`, navn: "Fem glass eggehvite" },
    { feil: "Når egget stekes, brytes proteinene ned til aminosyrer.", rett: "Peptidbindingene er hele. Bare *formen* er endret. For å dele kjeden må det settes inn vann, **hydrolyse**. Det skjer i magen med enzymer, eller ved koking i sterk syre i mange timer." }
  ], oppg: [
    { grad: 1, sp: "Hvilken kraft holder sammen?\na) to cystein\nb) en sidegruppe med NH₃⁺ og en med COO⁻\nc) to sidegrupper med bare CH₂ og CH₃\nd) svingene i en spiral", svar: "a) Disulfidbinding (kovalent). b) Ionebinding. c) Dispersjonskrefter (hydrofobe krefter). d) Hydrogenbindinger i ryggraden." },
    { grad: 2, sp: "Tegn eller skriv dipeptidet Gly–Ala. Sett ring rundt peptidbindingen, og marker enden med fri aminogruppe.", svar: "H₂N–CH₂–CO–NH–CH(CH₃)–COOH. Peptidbindingen er CO–NH. Fri aminogruppe er til venstre, på glysin." },
    { grad: 3, sp: "Kasein har pI 4,6.\na) Hvilken ladning har det i fersk melk (pH 6,7)?\nb) Hvorfor felles det når melkesyrebakterier senker pH til 4,6?\nc) Hva venter du ved pH 2?", svar: "a) Negativ. b) Ladningen blir null, molekylene frastøter ikke hverandre lenger og klumper seg. c) Positiv ladning. Molekylene frastøter hverandre igjen, og en del løser seg." },
    { grad: 3, sp: "Hår består av keratin med mange disulfidbindinger. Ved permanent brukes først et stoff som gjør S–S til to SH, så legges håret rundt spoler, og til slutt brukes hydrogenperoksid. Forklar hvert trinn med redoks.", svar: "Først reduseres S–S til 2 SH, og kjedene kan gli. Spolene gir ny form. Så oksiderer H₂O₂ SH-gruppene til nye S–S-bindinger på nye steder, og formen låses. (Peptidbindingene er urørt.)" },
    { grad: 4, sp: "Vaskemidler med enzymer virker ved 30 °C, men ikke ved 90 °C. Noen nye enzymer tåler 60 °C.\na) Forklar hvorfor det gamle svikter, på tre nivåer: det du ser, partiklene, bindingene.\nb) Hvilke endringer i sidegruppene kunne gjort et enzym mer varmebestandig?\nc) Hva er miljøgevinsten ved å vaske på 30 °C, og hva må til for at den ikke spises opp?", svar: "a) Flekken blir sittende. Enzymet har mistet formen, så substratet passer ikke. Hydrogenbindinger, ionebindinger og hydrofobe krefter er brutt. b) Flere disulfidbindinger, flere ionepar og en tettere upolar kjerne. c) Mindre strøm til oppvarming. Den spises opp hvis det vaskes oftere, eller hvis klærne må vaskes to ganger." },
    { grad: 5, sp: "En forsker denaturerer et enzym med en konsentrert løsning av urea og et stoff som bryter S–S-bindinger. All aktivitet forsvinner. Så fjernes begge stoffene sakte, og aktiviteten kommer tilbake.\na) Hva viser det om hvor «oppskriften» på formen ligger?\nb) Et egg blir ikke klart igjen når det avkjøles. Hvorfor er de to tilfellene ulike?\nc) Foreslå et kontrollforsøk som viser at det er formen og ikke noe annet som er kommet tilbake.", svar: "a) I rekkefølgen av aminosyrer, for noe annet var det ikke igjen. Det var slik Christian Anfinsen argumenterte. b) I egget er det mange ulike proteiner tett i tett. De utfoldede kjedene fester seg i hverandre og danner et nett før de rekker å folde seg. Forskeren har lav konsentrasjon og går sakte fram. c) For eksempel: Mål aktivitet i en prøve der urea er fjernet, men S–S-stoffet er der, og i en prøve som aldri ble utfoldet, og sammenlign lysspektre av den native og den nyfoldede formen." }
  ] },
  { navn: "Stivelse, tre og smør", ferd: ["kj2-karbohydrat"], km: "KM6217", antall: [1, 1, 1, 1, 1], inn: [
    `Hveteplanten la det meste av nitrogenet i kornet. Halmen inneholder nesten ikke noe. Begge deler er likevel mest karbohydrat, og begge er bygd av glukose. Kornet kan du leve av. Halmen kan du sove på.

### Ett karbonatom, to utfall

I vann lukker glukosemolekylet seg til en ring. Da dannes det en ny OH-gruppe på karbon 1. Den kan peke ned, **α**, eller opp, **β**. Så lenge glukosen er fri, går formene over i hverandre. Når den bindes i en kjede, blir formen låst.

Med α blir kjeden en spiral: **stivelse**. Med β må annenhver ring snus, og kjeden blir rett: **cellulose**. De rette kjedene legger seg side om side og holdes sammen av tusenvis av hydrogenbindinger. Slik kan en gran stå oppreist i hundre år.`,
    { f: F.bilde("karbohydrat", { navn: true, anim: false }), t: "Forskjellen på potet og papir er retningen på én binding." },
    `Enhetene kobles med **glykosidbinding**, en kondensasjon. Fordøyelsen er hydrolyse. Enzymet amylase i spyttet passer til α-bindingen. Det finnes ikke noe enzym i kroppen din som passer til β. Kyr har det heller ikke selv, men mikrobene i vomma har.`,
    { eks: "Hvor mye glukose får kroppen av 100 g ren stivelse? Hver enhet i kjeden er C₆H₁₀O₅ (162,14 g/mol).", navn: "Mer ut enn inn", los: ["**Enheter:** 100 g : 162,14 g/mol = 0,617 mol.", "**Hver enhet** blir til ett glukosemolekyl, C₆H₁₂O₆ (180,16 g/mol).", "**Masse:** 0,617 mol · 180,16 g/mol = 111 g.", "**Hvor kom 11 gram fra?** Vannet. Hver binding som brytes, tar opp ett vannmolekyl. Hydrolyse er å sette inn det som ble tatt ut. Det gjelder også for proteiner og fett, og derfor veier det du har fordøyd, alltid litt mer enn det du spiste."] },
    `### To prøver og én grense

**Jod** legger seg inni spiralen til stivelse og gir en blåsvart farge. Cellulose har ingen spiral og gir ikke fargen. Varmer du stivelsen, retter spiralen seg ut, og fargen blekner. Den kommer tilbake når det blir kaldt.

**Fehlings væske** blir rødbrun av sukkerarter der ringen kan åpne seg og vise en aldehydgruppe. Aldehydet oksideres, og Cu²⁺ reduseres til Cu₂O. Slike sukkerarter heter **reduserende**. Glukose og maltose er det. Sukrose er det ikke, for der er begge de to viktige karbonatomene brukt opp i bindingen mellom glukose og fruktose.

### Hva varme og vann gjør

Rå stivelse er små, harde korn. I varmt vann trenger vannet inn, hydrogenbindingene mellom kjedene brytes, og kornet sveller. Sausen tykner. Når brødet blir liggende, finner kjedene tilbake til hverandre og presser vannet ut. Da er brødet tørt, selv om det ligger i en tett pose. Rister du det, løsner kjedene igjen for en stund.

Kroppen lagrer selv glukose på nesten samme måte. **Glykogen** i lever og muskler er α-bundet som stivelse, men mye mer forgrenet. Enzymene kan bare ta en enhet fra en ende, og jo flere ender, desto fortere går det. En plante har god tid. Et dyr som må løpe, har det ikke. Formen på molekylet følger altså behovet.

Sterk syre klipper glykosidbindingene. Det er derfor gamle bøker av surt papir smuldrer.

### Fett

Fett er ikke en polymer. Det er en **ester** av glyserol og tre fettsyrer, et **triglyserid**. Egenskapene bestemmes av fettsyrene, slik du så i kapittel 8. Mettede er rette, pakker tett og er faste. Umettede har cis-knekk og er flytende.`,
    { f: F.bilde("fett", { navn: true, anim: false }), t: "Et triglyserid har tre esterbindinger. Lut bryter dem, og det blir såpe." },
    `Dobbeltbindingene er også svake punkter. Oksygenradikaler angriper ved siden av dem, kjeden brytes, og det dannes små, illeluktende aldehyder og syrer. Fettet er **harskt**. Lys, varme og metallioner øker farten. Derfor står olivenolje på mørk flaske, og derfor er det antioksidanter i mat.`,
    { tab: [["", "Stivelse", "Cellulose", "Fett"], ["byggekloss", "α-glukose", "β-glukose", "glyserol og fettsyrer"], ["binding", "glykosid", "glykosid", "ester"], ["form", "spiral", "rett", "tre haler"], ["i vann", "sveller", "sveller lite", "løses ikke"], ["fordøyes", "ja", "nei", "ja"]] },
    { feil: "Fiber er noe annet enn sukker.", rett: "Cellulose er bare glukose, men koblet slik at enzymene dine ikke får tak. Kjemisk er det slektninger. For kroppen er forskjellen stor: Fiberen gir lite energi, men er mat for bakteriene i tarmen." }
  ], oppg: [
    { grad: 1, sp: "Hva er byggeklossen, og hva heter bindingen?\na) cellulose\nb) protein\nc) triglyserid", svar: "a) β-glukose, glykosidbinding. b) Aminosyrer, peptidbinding. c) Glyserol og fettsyrer, esterbinding." },
    { grad: 2, sp: "Skriv likningen for hydrolysen av sukrose, C₁₂H₂₂O₁₁, og navn på produktene. Hvorfor gir løsningen utslag med Fehlings væske *etter* hydrolysen, men ikke før?", svar: "C₁₂H₂₂O₁₁ + H₂O → C₆H₁₂O₆ + C₆H₁₂O₆ (glukose og fruktose). Etterpå er ringene fri til å åpne seg, og det dannes reduserende grupper." },
    { grad: 3, sp: "Et triglyserid er laget av tre like fettsyrer med M = 282,5 g/mol (oljesyre). Glyserol har 92,1 g/mol.\na) Regn ut molar masse til fettet.\nb) Hvor mange mol H₂ trengs for å mette 1,00 kg av det? Hver fettsyre har én dobbeltbinding.", svar: "a) 92,1 + 3 · 282,5 − 3 · 18,02 = 885,5 g/mol. b) 1000 : 885,5 = 1,13 mol fett, tre dobbeltbindinger hver: 3,4 mol H₂ (ca. 6,8 g)." },
    { grad: 3, sp: "Tygg en bit loff lenge uten å svelge, og den blir søt. Et kjeks med samme mengde stivelse, men bakt med mye fett, blir ikke søtt like fort. Foreslå en forklaring, og lag et forsøk som kan prøve den.", svar: "Amylase deler stivelsen til maltose. Fettet kan legge seg rundt stivelseskornene, så enzymet ikke kommer til. Forsøk: Like masser stivelse med 0, 10 og 20 % olje, samme mengde amylaseløsning og samme temperatur. Ta ut dråper hvert minutt og test med jod. Mål tiden til blåfargen er borte." },
    { grad: 4, sp: "Papir og bomull er cellulose. Vått papir er mye svakere enn tørt papir. En våt bomullstråd er derimot litt sterkere enn en tørr.\na) Hva holder kjedene sammen, og hva gjør vann med det?\nb) Papir lages av korte fibrer, tråd av lange, tvinnede. Bruk det til å foreslå hvorfor de to oppfører seg ulikt.\nc) Hvor sikker er forklaringen din?", svar: "a) Hydrogenbindinger. Vannmolekyler tar plassen, og fibrene glir. b) I papir er det bare hydrogenbindinger mellom fibrene som holder, så arket faller fra hverandre. I tråden holder tvinningen fast, og vannet gjør at kjedene kan rette seg ut og dele på trekket. c) Den er en hypotese som passer. Den kunne prøves med tråd av korte fibrer." },
    { grad: 5, sp: "Bioetanol kan lages av hvetekorn eller av halm.\na) Skriv de to trinnene fra polysakkarid til etanol.\nb) Hvorfor er halm vanskeligere?\nc) Regn ut hvor mye etanol (46,07 g/mol) 1,00 kg stivelse høyst kan gi. (C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂.)\nd) Drøft: Hva taler for og mot å bruke korn til drivstoff?", svar: "a) Hydrolyse til glukose, så gjæring til etanol og CO₂. b) Cellulose er tett pakket og β-bundet, og ligger sammen med lignin. Den må forbehandles og trenger andre enzymer. c) 1000 : 162,14 = 6,17 mol glukose, 12,3 mol etanol = 568 g. d) For: fornybart karbon, kjent teknologi. Mot: bruker jord og kunstgjødsel som kunne gitt mat, og mye energi. Halm konkurrerer ikke med mat, men tar organisk stoff ut av jorda." }
  ] },
  { navn: "To tråder", ferd: ["kj2-dna"], km: "KM6217 KM6219", antall: [1, 1, 1, 1, 1], inn: [
    `DNA er også nitrogen fra jordet. Hvert basepar inneholder sju eller åtte nitrogenatomer. I hver celle med kjerne har du 6,4 milliarder basepar. Strukket ut er det over to meter, og likevel får alt plass i en kjerne du ikke kan se uten mikroskop.

### Ryggrad og trinn

DNA er en polymer av **nukleotider**. Hvert har tre deler: et sukker (deoksyribose), en fosfatgruppe og en base. Sukker og fosfat kobles med kovalente bindinger til en ryggrad. Fosfatgruppene har avgitt protoner, så hele ryggraden er negativ.

Basene peker innover og passer sammen to og to. **Adenin** og **tymin** har to hydrogenbindinger, **guanin** og **cytosin** har tre.`,
    { f: F.bilde("dnakjemi", { navn: true, anim: false }), t: "De to baseparene. En stor base møter alltid en liten, så bredden er den samme hele veien." },
    { eks: "En DNA-prøve inneholder 21 % guanin.\n\na) Finn andelen av de andre basene.\n\nb) En annen prøve har 21 % guanin og 26 % cytosin. Hva kan du si om den?", navn: "Chargaffs regnskap", los: ["**a)** G = C, så C er 21 %. A og T deler resten: (100 − 42) : 2 = 29 % hver.", "**b)** G og C er ulike, så basene er ikke paret. DNA-et må ha bare én tråd. Slik er det hos noen virus.", "**Merk:** Regelen gjelder for dobbelttrådet DNA. Et avvik er ikke en feil, men en opplysning."] },
    `### Hva som skiller trådene

De to trådene kan skilles uten at én eneste kovalent binding brytes. Vi sier at DNA **smelter**. Temperaturen der halvparten er skilt, er $T_m$.`,
    { f: smelteDNA(), t: "To DNA-biter med ulik sammensetning (modellkurver)." },
    `- **Mer G–C** gir høyere $T_m$. Paret har tre hydrogenbindinger, og det stabler seg tettere mot naboene.
- **Mer salt** gir høyere $T_m$. Na⁺ og Mg²⁺ legger seg rundt fosfatgruppene og demper frastøtingen mellom dem.
- **Svært høy pH** river protoner av basene, og hydrogenbindingene forsvinner. **Svært lav pH** setter protoner på.
- **Lengre biter** holder bedre sammen enn korte.

For korte biter, opptil rundt 20 basepar, finnes en tommelfingerregel: 2 °C for hvert A–T-par og 4 °C for hvert G–C-par.`,
    { eks: "En kort DNA-tråd på 20 baser har 12 G eller C og 8 A eller T. Finn $T_m$ omtrent. Hvorfor holder ikke tommelfingerregelen for en bit på 1000 basepar?", navn: "Når slipper den?", los: ["$T_m \\approx 2 \\cdot 8 + 4 \\cdot 12 = 64$ °C.", "**For 1000 basepar** ville regelen gitt flere tusen grader. Den bygger på at hvert nytt par gir like mye ekstra, men i en lang bit betyr det lite om det er 1000 eller 1001. $T_m$ flater ut, vanligvis under 100 °C.", "**Lærdom:** En tommelfingerregel har et gyldighetsområde, som en kalibreringskurve."] },
    `Dette brukes hver dag. I **PCR** varmes DNA til rundt 95 °C så trådene skilles, avkjøles til 50–65 °C så korte startbiter fester seg, og varmes til 72 °C så et enzym bygger nye tråder. Tretti runder gir i teorien 2³⁰, en milliard kopier av én bit.

### Hvem fant det ut?

Den vanlige fortellingen er kort: James Watson og Francis Crick fant dobbeltspiralen i 1953. Den lange er bedre kjemi.

Erwin Chargaff målte basene i mange arter og fant omkring 1950 at det alltid er like mye A som T, og like mye G som C. Han visste ikke hvorfor. Ved King's College i London tok Rosalind Franklin og Raymond Gosling skarpe røntgenbilder av DNA-fibrer, og Maurice Wilkins arbeidet med det samme. Franklin viste at fosfatgruppene måtte sitte ytterst. Watson og Crick i Cambridge gjorde nesten ingen målinger. De bygde modeller. Watson fikk se et av bildene fra London uten at Franklin visste det, og gruppen fikk tall fra en rapport hun hadde vært med på.

I april 1953 sto tre artikler etter hverandre i tidsskriftet *Nature*, én fra hver gruppe. Franklin døde i 1958, 37 år gammel. Nobelprisen kom i 1962 og gikk til Watson, Crick og Wilkins. Den deles ikke ut til døde. I 2023 gikk to forskere gjennom brev og utkast og mente at hun verken var et offer eller en hjelper, men en av fire likeverdige som løste gåten. Andre legger fortsatt mer vekt på at hun ikke ble spurt.`,
    { feil: "Hydrogenbindinger er svake, så DNA er lett å ødelegge.", rett: "Én hydrogenbinding er svak. Millioner på rad er det ikke. DNA er funnet igjen i dyr som døde for over hundre tusen år siden. Og det er nettopp blandingen som er lur: sterke bindinger *langs* tråden og svake *på tvers*, så den kan åpnes uten å gå i stykker." }
  ], oppg: [
    { grad: 1, sp: "Skriv den komplementære tråden til A T G C C G T A. Hvor mange hydrogenbindinger er det mellom trådene?", svar: "T A C G G C A T. Fire A–T-par (8) og fire G–C-par (12): 20." },
    { grad: 2, sp: "En celle har 32 % adenin i sitt DNA. Finn andelen av de tre andre.", svar: "T 32 %, G og C 18 % hver." },
    { grad: 3, sp: "To biter på 20 basepar har 5 og 14 G–C-par.\na) Regn ut $T_m$ med tommelfingerregelen.\nb) Hva skjer med tallene i svært rent vann uten salt?", svar: "a) 2 · 15 + 4 · 5 = 50 °C og 2 · 6 + 4 · 14 = 68 °C. b) De blir lavere, for fosfatgruppene frastøter hverandre uten positive ioner til å skjerme." },
    { grad: 3, sp: "Er DNA positivt eller negativt ladet, og hvorfor? Hvordan kan ladningen brukes til å skille lange og korte biter i en gel med strøm?", svar: "Fosfatgruppene er syrer som har avgitt protoner, så DNA er negativt. Bitene trekkes mot plusspolen. De korte kommer lettest gjennom nettet i gelen og går lengst." },
    { grad: 4, sp: "Bakterier i varme kilder kan leve ved 90 °C. En elev foreslår at de må ha svært mye G–C i DNA-et sitt. Målinger viser at mange av dem ikke har det.\na) Var forslaget dårlig?\nb) Foreslå to andre måter bakteriene kan holde trådene sammen på.\nc) Hvordan kunne ett av forslagene dine prøves?", svar: "a) Nei. Det var en god hypotese som bygde på kjent kjemi og kunne prøves. Den viste seg bare å være feil eller for enkel. b) Høy konsentrasjon av salt eller Mg²⁺ i cellen, positive proteiner som binder seg til ryggraden, eller at DNA-et er tvunnet på en annen måte. c) For eksempel: Rens DNA-et, mål $T_m$ uten proteiner, tilsett proteinene, og mål på nytt." },
    { grad: 5, sp: "Et læreverk skriver: «Watson og Crick oppdaget DNA i 1953.»\na) Finn to feil eller mangler.\nb) Lag en tidslinje med minst fire bidrag, og skriv for hvert av dem hva det gjorde mulig for de andre.\nc) Drøft: Var det samarbeid? Bruk eksemplet til å si noe om hvordan modeller utvikles.", svar: "a) DNA var kjent fra 1869. Det var *strukturen* som ble funnet i 1953, og den bygde på arbeidet til flere. b) Chargaff (ca. 1950): like mye A og T begrenset hvilke modeller som var mulige. Franklin og Gosling (1952): røntgenbilder ga mål og viste fosfatene ytterst. Wilkins: prøver og sammenligninger. Watson og Crick (1953): modellen som forklarte alt på en gang, og forslaget om kopiering. c) Delvis. Data gikk mellom gruppene, men ikke alltid med samtykke. En modell trenger både målinger og noen som setter dem sammen, og tillit til at kilder blir oppgitt." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6217 KM6219", antall: 0, inn: [
    `Store molekyler gir lange spørsmål. Men svaret har nesten alltid de samme tre leddene: Hvilken binding eller kraft gjelder det? Hva gjør påvirkningen med den? Hva får det å si for formen, og dermed for det stoffet kan?`,
    { tab: [["Påvirkning", "Protein", "DNA"], ["varme", "denatureres, klumper seg", "trådene skilles"], ["svært lav pH", "COO⁻ blir COOH", "basene får protoner"], ["svært høy pH", "NH₃⁺ blir NH₂", "basene mister protoner"], ["mye salt", "felles ut", "trådene holder bedre"], ["enzymer", "hydrolyse til aminosyrer", "hydrolyse til nukleotider"]] },
    { eks: "I 2008 ble det avslørt at melk i Kina var fortynnet med vann og tilsatt melamin, C₃H₆N₆ (126,12 g/mol). Proteinet ble målt ved å måle *nitrogen* og gange med 6,38.\n\na) Hvorfor virket juksen?\n\nb) En liter melk med 33 g protein blandes med en liter vann. Hvor mye melamin må til per liter for at testen skal vise 33 g/L igjen?", navn: "Nitrogen er ikke protein", los: ["**a)** Metoden (Kjeldahl, 1883) gjør alt nitrogen om til ammoniakk. Den spør ikke hvor det kom fra. Melamin er 67 % nitrogen: 6 · 14,01 : 126,12.", "**b)** Nitrogen i ekte melk: 33 : 6,38 = 5,17 g/L. I den fortynnede: 2,59 g/L. Det mangler 2,59 g.", "**Melamin:** 2,59 : 0,667 = 3,9 g per liter.", "**Følgen:** Melamin er ikke mat. Det danner krystaller i nyrene. Rundt 300 000 barn ble syke, og minst seks døde.", "**Lærdom:** En metode kan være både nøyaktig og presis og likevel måle feil ting. Med HPLC, som i kapittel 9, ville melamin fått sin egen topp."] },
    `### To svar på samme spørsmål

*«Hvorfor slutter et enzym å virke når pH senkes fra 7 til 2?»*`,
    { les: "Middels svar", tekst: `Enzymet blir denaturert fordi det blir for surt. Da passer ikke substratet i det aktive setet lenger.` },
    { les: "Godt svar", tekst: `Når pH senkes, tar sidegruppene opp protoner. COO⁻ blir til COOH og mister ladningen. Ionebindinger mellom COO⁻ og NH₃⁺ forsvinner, og en del hydrogenbindinger endres. Tertiærstrukturen, som holdes av disse kreftene, løsner. Det aktive setet får en annen form og kan i tillegg miste ladninger som trengtes i selve reaksjonen. Peptidbindingene er hele, så primærstrukturen er den samme. Noen enzymer, som pepsin i magen, er bygd for pH 2 og har få ionebindinger som ryker der. «For surt» gjelder altså hvert enzym for seg.` },
    `Det første svaret har riktig ord, men ordet «denaturert» forklarer ikke noe. Det andre går fra protonet til gruppen, fra gruppen til bindingen, fra bindingen til formen og fra formen til virkningen. Og det tar med et unntak som viser hvor langt forklaringen holder.

### Fire feller

- **Å blande denaturering og hydrolyse.** Den ene ødelegger formen, den andre kjeden.
- **Å glemme vannet** når molare masser legges sammen. *n* klosser gir *n* − 1 vannmolekyler.
- **Å si at α og β er ulike atomer.** De har samme atomer og samme rekkefølge. Bare retningen er ulik.
- **Å kalle fett en polymer.** Tre fettsyrer og én glyserol er alt.

### En oppgave, tatt sakte

*«1,50 g mel behandles etter Kjeldahl. Ammoniakken nøytraliserer 18,2 mL 0,100 mol/L HCl. Finn proteininnholdet når faktoren er 6,25.»*

**HCl:** 0,0182 L · 0,100 mol/L = 1,82 mmol. **Ammoniakk:** forholdet er 1 : 1, altså 1,82 mmol N. **Masse:** 1,82 · 14,01 = 25,5 mg. **Prosent N:** 25,5 : 1500 = 1,70 %. **Protein:** 1,70 · 6,25 = 10,6 %. **Rimelig?** Hvetemel har gjerne 9–12 %. Ja. **Hvor kommer 6,25 fra?** 100 : 16. Det er tallet fra begynnelsen av kapitlet, lest baklengs. For melk brukes 6,38, fordi melkeproteiner har litt mindre nitrogen.

### Fra rekkefølge til form

I femti år var dette kjemiens store uløste regnestykke: Gitt rekkefølgen av aminosyrer, hvordan ser proteinet ut? Christian Anfinsen viste rundt 1961 at svaret *ligger* i rekkefølgen. Et enzym som var foldet helt ut, foldet seg riktig igjen av seg selv. Men ingen klarte å regne det ut.

I 2020 klarte dataprogrammet AlphaFold det med god treffsikkerhet for mange proteiner. Det hadde lært av strukturer som forskere over hele verden hadde målt og lagt ut åpent gjennom flere tiår. Nobelprisen i kjemi for 2024 gikk til tre forskere bak slike metoder: David Baker, Demis Hassabis og John Jumper. Uten de mange tusen som aldri fikk noen pris, hadde det ikke vært noe å lære av. Programmet er likevel ikke en forklaring. Det sier *hvordan* kjeden ender, ikke *hvorfor*, og det er mindre til å stole på der det finnes få målinger fra før.

### Fraktbrevet

Tiende linje: høyst 88 kg protein, én person i fire år. Tallet er et tak. Nitrogenet i tønna endte som amidbindinger i brød og melk og muskler, og noe av det som trinn i en stige av DNA.

Vi har nå fulgt stoffet hele veien fra lufta til kroppen. Det som gjenstår, er regnskapet for *omgivelsene*: metallet i kablene, plasten i sekken, og strømmen. I neste kapittel står det 850 kilowattimer på et fraktbrev, og vi spør hva annet de kunne vært brukt til.`
  ], oppg: [
    { grad: 1, sp: "Sant eller usant? Rett de som er feil.\na) Cellulose og stivelse har ulik molekylformel for enheten.\nb) Alle proteiner inneholder nitrogen.\nc) A og T er bundet med tre hydrogenbindinger.\nd) Olje har flere dobbeltbindinger enn smør.", svar: "a) Usant: Enheten er C₆H₁₀O₅ i begge. b) Sant. c) Usant: to. d) Sant (i gjennomsnitt)." },
    { grad: 2, sp: "Et tripeptid er laget av tre glysin (75,07 g/mol). Finn molar masse.", svar: "3 · 75,07 − 2 · 18,02 = 189,17 g/mol." },
    { grad: 3, sp: "Et protein inneholder 0,34 % jern, og hvert molekyl har fire jernatomer. Regn ut molar masse. Hvilket protein kan det være?", svar: "4 · 55,85 g/mol : 0,0034 = 66 000 g/mol. Det passer med hemoglobin (ca. 64 500)." },
    { grad: 3, sp: "Ceviche er rå fisk som ligger i limesaft. Fisken blir hvit og fast uten varme.\na) Forklar.\nb) Hvorfor er den ikke like trygg som stekt fisk?", svar: "a) Sitronsyren senker pH. Sidegruppene mister ladning, proteinene denatureres og klumper seg, som ved varme. b) Syren dreper ikke alle bakterier og parasitter. Varme gjør det mye sikrere." },
    { grad: 4, sp: "Laktase er et enzym som deler melkesukker. Tabletter med laktase tas før et måltid.\na) Enzymet er et protein. Hvilke to farer møter det i magesekken?\nb) Hvorfor kan tabletten likevel hjelpe?\nc) Foreslå et forsøk som viser hvilken pH enzymet virker best ved.", svar: "a) Lav pH denaturerer det, og pepsin hydrolyserer det. b) Tabletten kan ha en kappe som først løses i tarmen, enzymet kan være valgt fra en organisme som tåler syre, eller maten kan heve pH og beskytte en stund. c) Samme mengde enzym og laktose i buffere med pH 3–9 ved 37 °C. Mål glukose etter fast tid. Kontroll uten enzym. Lag en graf over fart mot pH." },
    { grad: 5, sp: "Kunstig kjøtt, insekter og bønner blir foreslått som nye proteinkilder. En reklame sier: «Vårt produkt har 24 % protein, målt etter Kjeldahl.»\na) Hvilke spørsmål vil du stille om målingen?\nb) Hvilke spørsmål vil du stille om proteinets *kvalitet*?\nc) Skriv en vurdering på omtrent 100 ord til en venn som lurer på om det er lurt å bytte.", svar: "a) Hvilken faktor er brukt? Er det annet nitrogen i produktet (for eksempel kitin i insekter)? Er tallet av tørrvekt eller ferdig vare? Hvor mange målinger? b) Er alle de aminosyrene kroppen ikke lager selv, med i nok mengde? Hvor mye av det blir fordøyd? c) Et godt svar skiller mellom det målingen viser, og det reklamen vil du skal tro, og sammenligner både næring, pris og miljø, og sier hva du ikke vet." }
  ] }
  ],
  sam: [
    "Aminosyrer kobles med **peptidbindinger** og avgir vann. Rekkefølgen bestemmer formen, og formen bestemmer virkningen.",
    "**Denaturering** bryter svake krefter og ødelegger formen. **Hydrolyse** bryter kjeden.",
    "α-glukose gir **stivelse**, β-glukose gir **cellulose**. **Fett** er en ester av glyserol og tre fettsyrer.",
    "DNA har kovalente bindinger langs tråden og hydrogenbindinger på tvers: A–T to, G–C tre.",
    "Varme, pH og salt virker gjennom ladninger og hydrogenbindinger.",
    "Strukturen til DNA og metodene for å forutsi proteiner bygger på arbeidet til mange, også dem uten pris."
  ], samf: fraktbrev(10) }
]];
}
