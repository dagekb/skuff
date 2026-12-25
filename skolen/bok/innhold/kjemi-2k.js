/* Kjemi 2, kapittel 11: Det som blir igjen. Metaller, plast og grønn kjemi. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, VANN, RUST, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, seri2, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande, struk } = BOKER["kjemi-2"].v;
/* hva 850 kWh kan bli til */
const barre = (x, y) => P(`M${x} ${y}l12 -14h58l12 14v20h-82Z`, "#c9d1d6", 2.4) + strek(`M${x} ${y}h82M${x + 82} ${y}l-12 -14`, "#8b979e", 2);
const lyn = (x, y, s = 1) => P(`M${x} ${y}l${-26 * s} ${46 * s}h${20 * s}l${-14 * s} ${44 * s}l${42 * s} ${-58 * s}h${-20 * s}l${18 * s} ${-32 * s}Z`, "#f0b429", 3);
const lynkort = () => { const k = (x, y, f, inni, a, b) => R(x, y, 206, 196, f, 7, 1.6, "#bcc6cc") + inni + TX(x + 103, y + 150, a, { s: 19.5 }) + TX(x + 103, y + 176, b, { s: 18, v: 500 }); const boks = (x, y, f) => R(x, y, 24, 44, f, 4, 2) + strek(`M${x} ${y + 7}h24M${x} ${y + 37}h24`, S, 1.4); return fig(640, 330, R(4, 4, 632, 106, "#1f2d3d", 7, 0) + lyn(92, 14, .95) + TX(150, 52, "850 kWh fra Rjukanfossen", { s: 25, a: "start", f: "#fff" }) + TX(150, 84, "det lysbuen brukte til én tønne", { s: 19, a: "start", f: "#d7e2ea", v: 500 }) + k(4, 124, "#f8f1e6", tonne(107, 250, .62), "14 kg nitrogen", "med lysbue") + k(217, 124, "#eef3f6", barre(250, 226) + barre(300, 226) + barre(276, 190), "60 kg aluminium", "nytt, fra oksid") + k(430, 124, "#eaf3e8", [0, 1, 2, 3, 4].map(i => boks(462 + i * 30, 200 + (i % 2) * 6, ["#c9483a", "#3f86b8", "#c9d1d6", "#4d8b46", "#d8a02f"][i])).join("") + [0, 1, 2, 3].map(i => boks(477 + i * 30, 150 + (i % 2) * 5, ["#c9d1d6", "#4d8b46", "#c9483a", "#3f86b8"][i])).join(""), "1200 kg aluminium", "smeltet om"), "Med 850 kilowattimer kan man lage 14 kilo bundet nitrogen med lysbue, 60 kilo nytt aluminium, eller smelte om 1200 kilo", 640); };
const kjeder = () => { const bolge = (x, y, n, a, f) => strek(`M${x} ${y}` + seri2(n, i => `q15 ${i % 2 ? a : -a} 30 0`).join(""), f, 5); const felt = (x, t, u) => R(x, 4, 310, 238, "#f3f6f7", 7, 1.6, "#bcc6cc") + TX(x + 155, 34, t, { s: 20 }) + TX(x + 155, 228, u, { s: 18, v: 500 }); const tverr = (x, y) => strek(`M${x} ${y}v36`, ROD, 5) + C(x, y, 6, ROD, 1.4) + C(x, y + 36, 6, ROD, 1.4); return fig(640, 248, felt(4, "termoplast", "kan smeltes på nytt") + [70, 106, 142, 178].map((y, i) => bolge(26 + i * 6, y, 8, 16 + i * 3, [BLA, "#5b9bd0", BLA, "#5b9bd0"][i])).join("") + felt(326, "herdeplast", "forkuller, smelter ikke") + [70, 106, 142, 178].map((y, i) => bolge(350, y, 8, 14, [BLA, "#5b9bd0", BLA, "#5b9bd0"][i])).join("") + tverr(380, 70) + tverr(470, 70) + tverr(560, 70) + tverr(425, 106) + tverr(530, 106) + tverr(395, 142) + tverr(485, 142) + tverr(575, 142), "Termoplast har løse kjeder. Herdeplast har røde bindinger på tvers mellom kjedene", 640); };
const runder = r => Array.from({ length: 7 }, (_, n) => [n, 100 * r ** n]);
const rundefig = () => diagram({ x: [0, 6, 1], y: [0, 100, 20], xn: "antall runder", yn: "igjen av 100 kg", b: 600, h: 330, serier: [{ p: runder(.93), f: GRONN, glatt: false, punkt: true }, { p: runder(.35), f: ROD, glatt: false, punkt: true }], ekstra: (X, Y) => runder(.93).map(([a, b]) => C(X(a), Y(b), 5.5, GRONN, 1.6)).join("") + runder(.35).map(([a, b]) => C(X(a), Y(b), 5.5, ROD, 1.6)).join("") + TX(X(4.4), Y(82), "93 % samles inn", { s: 18.5, f: GRONN, halo: "#fff" }) + TX(X(2.6), Y(26), "35 % blir ny plast", { s: 18.5, a: "start", f: ROD, halo: "#fff" }), alt: "Av 100 kilo er 65 igjen etter seks runder med 93 prosent, og nesten ingenting etter fire runder med 35 prosent" });
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 11 DET SOM BLIR IGJEN ==================== */
{ navn: "Det som blir igjen", f: lynkort(),
  laer: ["forklare hvordan aluminium, jern og sink blir laget, brukt om igjen og deponert", "sammenligne addisjons- og kondensasjonspolymerer", "forklare hvorfor noe plast kan gjenvinnes og annet ikke", "bruke prinsippene for grønn kjemi og regne på E-faktor", "drøfte tiltak med tall og med forbehold"],
  inn: [
    `En reaksjonslikning stopper ved produktene. Verden gjør ikke det. Tønna måtte lages av tre, og trærne måtte felles. Strømmen måtte komme fra et sted, og den kunne vært brukt til noe annet. Da sekkene av jute tok over, og senere sekker av plast, ble det nye spørsmål om hva som skulle skje med dem etterpå.

Dette kapitlet handler om den delen av kjemien som ikke står i likningen: hva et stoff koster å lage, hvor lenge det varer, og hva som blir igjen. Metaller og plast er gode eksempler, for de er motsetninger. Et metall kan smeltes om i det uendelige, men er dyrt å få ut av fjellet. En plastkjede er billig å lage, men blir litt dårligere hver gang.

På bildet ser du hva energien i tønna kunne blitt til i stedet. Tallene er dagens. De regnes ut i kapitlet.`
  ],
  del: [
  { navn: "Å gi elektronene tilbake", ferd: ["kj2-metaller"], km: "KM6211 KM6214", antall: [1, 1, 1, 1, 1], inn: [
    `Nesten alle metaller ligger i jordskorpa som positive ioner, bundet til oksygen eller svovel. Å lage metall er å gi ionene elektronene tilbake. Det er en reduksjon, og spenningsrekka fra kapittel 2 forteller hvor vanskelig den er.

### Jern: karbon klarer jobben

Fe³⁺ holder ikke hardere på oksygenet enn at karbonmonoksid kan ta det. I masovnen brenner koks til CO, som reduserer malmen:

$$\\text{Fe₂O₃(s) + 3 CO(g) }$$ $$\\text{ → 2 Fe(l) + 3 CO₂(g)}$$

Per kilo jern blir det minst 1,2 kg CO₂. For hele stålverket blir det i praksis rundt 2 kg, for det trengs varme også. Nye verk prøver med hydrogen i stedet for CO. Da blir avfallet vann:

$$\\text{Fe₂O₃(s) + 3 H₂(g) }$$ $$\\text{ → 2 Fe(s) + 3 H₂O(g)}$$

### Aluminium: bare strøm duger

Al³⁺ ligger langt nede i rekka. Karbon er for svakt ved de temperaturene en vanlig ovn klarer, og i vann ville vannet blitt redusert først. Derfor løses oksidet i smeltet kryolitt ved omtrent 960 °C, og det sendes strøm gjennom.`,
    { f: F.bilde("aluminium", { navn: true, anim: false }), t: "Elektrolyse av aluminiumoksid. Anodene er av karbon og spises opp underveis." },
    `$$\\text{2 Al₂O₃(løst) + 3 C(s) }$$ $$\\text{ → 4 Al(l) + 3 CO₂(g)}$$

Karbonet i anoden er altså en reaktant. Det gir et utslipp som ikke forsvinner, selv om strømmen er ren.`,
    { eks: "Hvor mye strøm trengs til 1,00 kg aluminium ved 4,2 V, når 95 % av strømmen gjør nytte? Hvor mye CO₂ kommer fra anoden?", navn: "En kilo metall", los: ["**Stoffmengde:** 1000 g : 26,98 g/mol = 37,1 mol. Hvert ion trenger tre elektroner: 111 mol e⁻.", "**Ladning:** 111 mol · 96 500 C/mol = 1,07 · 10⁷ C.", "**Energi:** 1,07 · 10⁷ C · 4,2 V = 4,5 · 10⁷ J = 12,5 kWh.", "**Med 95 % utnytting:** 12,5 : 0,95 = 13,2 kWh. Verdens smelteverk bruker i snitt omtrent 14,1 kWh, og et pilotanlegg på Karmøy klarer 12,3.", "**CO₂:** 3 mol CO₂ per 4 mol Al: 37,1 · 0,75 · 44,01 g = 1,22 kg."] },
    `### Hvor strømmen kommer fra

Her ligger det meste av klimaregnskapet. Vannkraft gir omtrent 11 gram CO₂-ekvivalenter per kilowattime over hele livsløpet, kullkraft omtrent 1000. Fjorten kilowattimer blir 0,16 kg i det ene tilfellet og 14 kg i det andre. Samme metall, samme likning, nesten hundre ganger så store utslipp fra strømmen. I tillegg kommer anoden og framstillingen av oksidet. Hydro oppgir til sammen høyst 4 kg CO₂ per kilo for aluminium laget med vannkraft, omtrent en firedel av verdenssnittet.

Norge har sju aluminiumsverk. De ligger der de ligger av samme grunn som Rjukan gjorde.

### Sink: og alt det andre i steinen

I Odda lages sink. Malmen er sinksulfid. Den brennes til oksid, løses i svovelsyre, renses, og sinken skilles ut med elektrolyse. SO₂ fra brenningen blir til mer svovelsyre, så lite går til spille.

Men malmen inneholder også jern, kadmium, bly og kvikksølv. Jernet felles ut som et gult slam, jarositt, der litt av de andre metallene følger med. Fram til 1980-årene ble slikt avfall lagt i Sørfjorden. Siden 1986 har slammet gått inn i store haller sprengt ut i fjellet. Metallinnholdet i fjorden er mye lavere nå, men fortsatt forhøyet. Et grunnstoff kan nemlig ikke brytes ned. Kvikksølv er kvikksølv for alltid. Vi kan bare bestemme *hvor* det skal være, og i hvilken form.`,
    { regel: `- **Produksjon:** reduksjon av ioner. Karbon for jern, elektrolyse for aluminium og sink.
- **Gjenvinning:** smelte om. Ingen reduksjon, lite energi, men krever sortering.
- **Nedbryting:** korrosjon, altså oksidasjon tilbake til ioner.
- **Deponering:** gjøre det tungt løselig, holde det tørt og langt fra folk.`, navn: "Livet til et metall" },
    `### Å smelte om

Skrap er allerede metall. Elektronene er på plass. Å smelte aluminium krever bare omtrent 5 % av energien som trengs for å lage det nytt. Med 14,1 kWh per kilo er det 0,7 kWh.

Problemet er blanding. Skrap av ulike legeringer gir en ny legering som ingen har bedt om, og det som har havnet i aluminium av jern og kobber, er vanskelig å få ut igjen. Derfor er en pantet boks bedre råvare enn en boks fra restavfallet. I 2025 ble 93,1 % av boksene med pant levert i Norge.

I et batteri fra en elbil ligger litium, nikkel, kobolt, kobber og aluminium pakket i hverandre. På et anlegg i Fredrikstad blir pakkene tømt for strøm, knust og sortert. Det svarte pulveret som blir igjen, løses i syre, og metallene felles ut eller trekkes ut ett for ett. Det er kapittel 6 i stor skala. EU vedtok i 2023 at halvparten av litiumet i gamle batterier skal gjenvinnes innen utgangen av 2027, og 80 % innen utgangen av 2031. Norge arbeider med å ta inn de samme reglene.`,
    { feil: "Metaller som ruster, er borte.", rett: "Atomene er der fortsatt, som ioner. Men de er spredt tynt utover, og det er det som er problemet. Å samle dem igjen koster mye mer enn å smelte om en klump. Det er entropien fra kapittel 4: Spredning går av seg selv, samling gjør det ikke." }
  ], oppg: [
    { grad: 1, sp: "Hvilken metode brukes, og hvorfor?\na) jern\nb) aluminium\nc) sink\nd) gull", svar: "a) Reduksjon med karbon (CO). b) Elektrolyse av smelte, for Al³⁺ er for vanskelig å redusere. c) Elektrolyse av løsning. d) Finnes som metall og skilles ut, for det er så edelt." },
    { grad: 2, sp: "En malm inneholder 0,80 % kobber. Hvor mye malm må knuses for å få 1,0 kg kobber? Hva blir resten til?", svar: "1,0 kg : 0,0080 = 125 kg. Over 99 % blir avgang (finknust stein) som må deponeres." },
    { grad: 3, sp: "En brusboks veier 13 g. Regn med 14,1 kWh per kg for nytt aluminium og 5 % av det for omsmeltet.\na) Hvor mye energi spares per boks?\nb) Å lade en mobil krever ca. 15 Wh. Hvor mange ladinger tilsvarer det?", svar: "a) Nytt: 183 Wh. Omsmeltet: 9 Wh. Spart: 174 Wh. b) Omtrent 12." },
    { grad: 3, sp: "Regn ut hvor mye H₂ som trengs for å redusere Fe₂O₃ til 1,00 tonn jern, og hvor mye CO₂ som unngås sammenlignet med reaksjonen med CO.", svar: "1,00 · 10⁶ g : 55,85 = 17 900 mol Fe. H₂: 1,5 · 17 900 = 26 900 mol = 54 kg. CO₂: 26 900 mol · 44,01 = 1,18 tonn." },
    { grad: 4, sp: "«Aluminium fra Norge er grønt», står det i en reklame.\na) Hvilke to utslipp blir ikke borte med vannkraft?\nb) Et land eksporterer aluminium laget med vannkraft og kjøper kullkraft til husene sine. Hva har det å si?\nc) Skriv om setningen så den er riktig.", svar: "a) CO₂ fra anodene (minst 1,2 kg per kg) og utslipp fra å lage aluminiumoksid av bauxitt i utlandet og frakte det. b) Da er gevinsten delvis flyttet. Det avgjørende er hva kraften ellers ville vært brukt til. c) For eksempel: «Aluminium laget med norsk vannkraft har omtrent en firedel av klimautslippet til verdenssnittet.»" },
    { grad: 5, sp: "Et deponi skal ta imot slam med Zn²⁺, Cd²⁺ og Pb²⁺. En kjemiker foreslår å tilsette kalk før det legges inn.\na) Forklar med $K_{sp}$ hvorfor det hjelper.\nb) Hva skjer hvis det senere renner surt vann gjennom?\nc) Foreslå to andre tiltak, og ranger de tre etter hvor sikre de er på hundre års sikt. Begrunn.", svar: "a) Kalk hever pH. [OH⁻] øker, ioneproduktet passerer $K_{sp}$, og hydroksidene felles. Lite er igjen i vannet. b) H⁺ bruker opp OH⁻, og hydroksidene løses igjen. c) For eksempel: tett membran og drenering (kan sprekke), haller i tett fjell under grunnvannet (lite oksygen og langsom strøm), omdanning til tyngre løselige sulfider. Det tryggeste er å la være å lage avfallet, ved å ta ut metallene og selge dem. Rangeringen må begrunnes med hva som kan svikte, og om noen må passe på." }
  ] },
  { navn: "Lange kjeder", ferd: ["kj2-plast"], km: "KM6211", antall: [1, 1, 1, 1, 1], inn: [
    `I 2024 ble det laget 431 millioner tonn plast i verden, omtrent 50 kilo for hvert menneske. En tidel var av gjenbrukt eller fornybart materiale. Resten kom fra olje og gass. Plasten er blitt så vanlig av gode grunner: Den er lett, tett, billig og tåler nesten alt. Det siste er også problemet.

### To måter å lage en kjede på

I en **addisjonspolymer** åpnes dobbeltbindingen i monomeren, og den binder seg til neste. Ingen atomer går ut. Atomøkonomien er 100 %. Ryggraden er bare karbon, og den er svært vanskelig å bryte.`,
    { f: F.polymer("propen", { navn: true }), t: "Propen blir til polypropen. Gjenta enheten i klammen noen tusen ganger." },
    `I en **kondensasjonspolymer** har monomerene to reaktive grupper hver. For hver binding går et lite molekyl ut, oftest vann. PET er en polyester, og nylon er et polyamid. Slike kjeder har C–O eller C–N i ryggraden. De kan hydrolyseres, akkurat som estere og proteiner.`,
    { tab: [["Plast", "Type", "Brukes til"], ["PE", "addisjon", "poser, flasker, rør"], ["PP", "addisjon", "sekker, bokser, tau"], ["PVC", "addisjon", "rør, gulv, kabler"], ["PS", "addisjon", "isopor, kopper"], ["PET", "kondensasjon", "brusflasker, fleece"], ["nylon (PA)", "kondensasjon", "tau, klær, tannhjul"]], t: "Gjødsel selges i dag ofte i storsekker av PP. Tønner er det slutt på." },
    `### Hvorfor noe kan smeltes om

I **termoplast** ligger kjedene løst, holdt sammen av svake krefter. Varm den, og kjedene glir. I **herdeplast** er det kovalente bindinger på tvers. Den er ett eneste kjempemolekyl. Varmer du den nok til at noe løsner, er det ryggraden som ryker.`,
    { f: kjeder(), t: "Epoksy i en vindmøllevinge og bakelitt i et gammelt støpsel er herdeplast. Et yoghurtbeger er termoplast." },
    `**Mekanisk gjenvinning** er å sortere, vaske, kverne og smelte. Den er billig, men kjedene blir litt kortere hver gang, og det som er blandet, blir dårligere. **Kjemisk gjenvinning** bryter plasten til monomerer eller til en slags olje. Da kan den bli like god som ny, men det koster energi. For PET er det enkleste hydrolyse.`,
    { eks: "Den gjentatte enheten i PET er C₁₀H₈O₄ (192,17 g/mol). Hydrolysen gir tereftalsyre (166,13 g/mol) og etan-1,2-diol (62,07 g/mol). Hvor mye av hver får du av 1,00 kg PET, og hvor mye vann går med?", navn: "Flaske til råvare", los: ["**Enheter:** 1000 : 192,17 = 5,20 mol.", "**To esterbindinger** per enhet, altså 2 mol vann: 10,4 mol · 18,02 g/mol = 188 g.", "**Tereftalsyre:** 5,20 · 166,13 = 864 g. **Diol:** 5,20 · 62,07 = 323 g.", "**Kontroll:** 1000 + 188 = 1188 g, og 864 + 323 = 1187 g. Det stemmer med avrundingen."] },
    `### I Norge

Pant virker. I 2025 ble 93 % av flaskene og boksene med pant levert. Annen plastemballasje går dårligere: Bare 35 % ble til ny plast i 2025, mens kravet var 47 %. Resten blir for det meste brent. Brenning gir varme til boliger, men også CO₂: omtrent 3,1 kg for hvert kilo polyeten.`,
    { f: rundefig(), t: "Hvor mye av 100 kg er fortsatt i bruk? Etter seks runder skiller det mye mer enn etter én." },
    `### Når den havner ute

Sollys og oksygen angriper kjedene med radikaler. Plasten blir sprø og smuldrer til **mikroplast**. Kjedene er kortere, men det er fortsatt plast, og det tar svært lang tid før mikrober kan bruke dem. Ingen vet nøyaktig hvor lenge, for det eldste er bare rundt hundre år gammelt.

**Bioplast** er et ord som brukes om to forskjellige ting. *Biobasert* sier hva den er laget *av*. *Nedbrytbar* sier hva som skjer *etterpå*. Polyeten av sukkerrør er biobasert og like varig som vanlig polyeten. PLA av mais kan brytes ned, men trenger omtrent 60 °C og fukt i et komposteringsanlegg. I en kald fjord blir den liggende.

### Hva med det som er igjen?

Plast som verken blir samlet inn, brent eller gjenvunnet, må ligge et sted. Siden 2009 har det vært forbudt i Norge å legge avfall som kan brytes ned biologisk, på vanlig deponi, fordi det danner metan. Plast danner nesten ikke metan, men den ligger der den ligger. Tilsetningsstoffer som mykere og flammehemmere er sjelden bundet til kjedene. De kan sakte vandre ut i vannet som siver gjennom. Derfor samles sigevannet opp og renses. Et deponi er ikke et sted der avfall forsvinner. Det er et lager uten utløpsdato.`,
    { feil: "Nedbrytbar plast kan trygt kastes i naturen.", rett: "«Nedbrytbar» gjelder under bestemte forhold, og de står sjelden på pakken: temperatur, fukt, tid og mikrober. Den kan også ødelegge gjenvinningen hvis den blandes med PET. Et godt spørsmål er alltid: *Hvor, og hvor fort?*" }
  ], oppg: [
    { grad: 1, sp: "Addisjon eller kondensasjon? Tegn monomeren.\na) polyeten\nb) PVC\nc) nylon", svar: "a) Addisjon, CH₂=CH₂. b) Addisjon, CH₂=CHCl. c) Kondensasjon: en disyre, HOOC–R–COOH, og et diamin, H₂N–R–NH₂." },
    { grad: 2, sp: "Et plastrør mykner ved oppvarming og kan bøyes. Et komfyrhåndtak gjør det ikke. Hva slags plast er de to, og hvordan er kjedene bundet?", svar: "Røret er termoplast: svake krefter mellom kjedene. Håndtaket er herdeplast: kovalente tverrbindinger." },
    { grad: 3, sp: "Et anlegg brenner 2,0 tonn polyeten, (CH₂)ₙ.\na) Skriv likningen per CH₂-enhet.\nb) Hvor mye CO₂ dannes?\nc) Hvor mye CO₂ ville det blitt hvis plasten var laget av sukkerrør? Er det det samme for klimaet?", svar: "a) 2 CH₂ + 3 O₂ → 2 CO₂ + 2 H₂O. b) 2000 kg : 14,03 · 44,01 = 6,3 tonn. c) Like mye ut av pipa. Men karbonet ble tatt opp fra lufta noen år før, så nettoen er mindre. Dyrking, gjødsel og produksjon må regnes med." },
    { grad: 3, sp: "Hvor mange runder må til før halvparten av materialet er borte\na) når 93 % samles inn hver gang?\nb) når 35 % blir ny plast?", svar: "a) 0,93ⁿ = 0,5 gir n = log 0,5 : log 0,93 = 9,6, altså nesten ti runder. b) Allerede etter én runde er 65 % borte." },
    { grad: 4, sp: "En kommune kan velge mellom å (A) brenne all plast og bruke varmen til fjernvarme, eller (B) sende den til sortering og gjenvinne 40 %.\na) Hvilke tall trenger du for å sammenligne klimagassutslippene?\nb) Hva må du vite om hva varmen og den nye plasten *erstatter*?\nc) Finn en grunn til å velge B selv om tallene skulle bli like.", svar: "a) Utslipp fra brenning (ca. 3 kg CO₂ per kg), fra transport, sortering og smelting, og fra å lage ny plast. b) Erstatter varmen vannkraft eller gass? Erstatter den gjenvunne plasten ny plast av samme kvalitet, eller treplank? c) For eksempel mindre uttak av olje, arbeid med å utvikle bedre sortering, mindre avhengighet av import, eller at folk venner seg til å sortere." },
    { grad: 5, sp: "Du skal velge materiale til en flaske for solkrem: glass, aluminium, PET eller PLA.\na) Lag en tabell med minst fire kriterier.\nb) Velg ett, og skriv en begrunnelse der du bruker kjemi og ikke bare påstander.\nc) Hva er det svakeste punktet i begrunnelsen din?", svar: "a) For eksempel: tåler innholdet (fett, vann, lys), vekt og energi, hva som finnes av returordning, og hva som skjer hvis den havner på stranda. b) Et godt svar bruker bindinger og tall. PET: lett, tåler fett, kan hydrolyseres eller smeltes, men panteordningen gjelder bare drikke. Aluminium: tett og kan smeltes om, men krever mye energi første gang. c) Det bør være ærlig, for eksempel at du ikke vet hvor stor andel av slike flasker som faktisk blir samlet inn." }
  ] },
  { navn: "Tolv prinsipper og en målestokk", ferd: [], km: "KM6211", antall: 0, inn: [
    `Lenge var miljøvern i industrien det som skjedde ved enden av røret: et filter, et renseanlegg, et gjerde rundt deponiet. I 1998 samlet kjemikerne Paul Anastas og John Warner en annen tanke i tolv prinsipper. Det er bedre å la være å lage avfall enn å rydde det opp. De kalte det **grønn kjemi**.`,
    { f: F.bilde("gronnkjemi", { navn: true, anim: false }), t: "De tolv prinsippene. Du kan allerede kjemien bak de fleste." },
    `Du har møtt dem hele veien i denne boka uten at de har hatt navn:

- **Atomøkonomi:** bananesteren og addisjonspolymerene.
- **Katalysatorer:** platinanettet og enzymene.
- **Trygge produkter:** kanskje det vanskeligste, for det krever at du vet hva stoffet gjør når du er ferdig med det.
- **Brytes ned:** esteren som hydrolyseres, mot karbonkjeden som ikke gjør det.
- **Måling underveis:** ta en prøve til kromatografen *før* det går galt.

Prinsippene er ikke en sjekkliste der tolv av tolv er bestått. De står ofte i veien for hverandre. Et stoff som varer lenge, brytes ikke ned. En fornybar råvare kan kreve mye jord. Jobben er å se hva som veier tyngst i akkurat dette tilfellet.

### Å måle hvor grønt det er

**E-faktoren** er masse avfall delt på masse produkt. Jo mindre, desto bedre.

$$E = \\dfrac{m(\\text{avfall})}{m(\\text{produkt})}$$

Store industrikjemikalier ligger gjerne på 1–5. Legemidler ligger ofte på 25–100 og høyere, mest på grunn av løsemidler. Vann regnes som regel ikke med.`,
    { eks: "Legemiddelet ibuprofen (206,28 g/mol) ble først laget i seks trinn med reaktanter som til sammen har M = 515,0 g/mol. I 1990-årene kom en ny vei med tre trinn: 2-metylpropylbenzen (134,22), eddiksyreanhydrid (102,09), H₂ (2,02) og CO (28,01).\n\na) Regn ut atomøkonomien for begge.\n\nb) Hvor mye mindre avfall blir det per kilo hvis utbyttet er perfekt?", navn: "Samme pille, to veier", los: ["**a)** Gammel: 206,28 : 515,0 = 40 %. Ny: 206,28 : 266,34 = 77 %.", "**b)** Gammel: E = (515,0 − 206,28) : 206,28 = 1,50. Ny: (266,34 − 206,28) : 206,28 = 0,29. Det er 1,2 kg mindre avfall per kilo.", "**Biproduktet** i den nye veien er etansyre. Tas den vare på og selges, er nesten ingenting avfall.", "**Hvor kom gevinsten fra?** Færre trinn og katalysatorer i stedet for reaktanter som brukes opp. Begge deler er prinsipper."] },
    `### Per hva?

Tall kan bare sammenlignes når de gjelder den *samme jobben*. «En glassflaske veier mer enn en plastflaske» er sant, men sier ingenting før vi vet hvor mange ganger flasken blir fylt. Derfor velger man en **funksjonell enhet**: å frakte 1000 liter brus, å lyse opp et rom i ett år, å gi en åker 100 kg nitrogen.

Et regnestykke som følger et produkt fra råvare til avfall, heter **livsløpsvurdering**. To vurderinger av samme ting kan gi motsatt svar, og begge kan være riktig regnet. Da ligger forskjellen i hva som er tatt med. Se alltid etter tre ting: Hvor begynner og slutter regnestykket? Hva er enheten? Hvem betalte?`,
    { tab: [["850 kWh kan bli til …", "Regnestykke"], ["14 kg nitrogen med lysbue", "målt i 1920-årene"], ["60 kg nytt aluminium", "850 : 14,1"], ["1200 kg omsmeltet aluminium", "850 : 0,7"], ["ca. 4700 km med elbil", "850 : 0,18"]], t: "Strømmen til én tønne. Samme energi, svært ulike jobber." },
    `### Rjukan som eksempel

Hvordan ville den gamle fabrikken ha kommet ut hvis noen hadde målt den mot prinsippene? Råvarene var luft, vann og kalk. Ingenting var giftig å hente. Energien var fornybar. Det dannes ikke CO₂ i selve lysbuen. På de tre punktene slår den nesten alt som lages i dag.

Men energien var ufattelig dårlig brukt. 97–98 % ble til varme. Gassen som slapp ut av tårnene, var gulbrun av NO₂. Salpetersyren måtte ha kalkstein, som ga fra seg CO₂. Og kraften kunne vært brukt til noe annet. Lysbuen døde ikke fordi den var skitten. Den døde fordi den var sløsete.

Det er et nyttig eksempel, for det viser at «fornybar energi» og «grønn kjemi» ikke er det samme. Energi er alltid knapp, også når den er ren. En kilowattime kan bare brukes én gang.`,
    { feil: "Kjemikalier er farlige, og naturlige stoffer er trygge.", rett: "Alt er kjemikalier, også vann. Noen av de giftigste stoffene som finnes, lages av bakterier og sopp. Grønn kjemi spør ikke om stoffet er naturlig, men om hva det *gjør*, hvor mye det er av det, og hvor det ender." }
  ], oppg: [
    { grad: 1, sp: "Hvilket prinsipp er det?\na) bruke vann i stedet for diklormetan\nb) et enzym som virker ved 30 °C i stedet for koking i syre\nc) en syntese med to trinn i stedet for fem\nd) emballasje av tang", svar: "a) Trygge løsemidler. b) Katalysatorer og lite energi. c) Få trinn. d) Fornybar råvare (og at den kan brytes ned)." },
    { grad: 2, sp: "En fabrikk bruker 640 kg råstoffer og lager 160 kg produkt. Finn E-faktoren. Hva forteller den ikke?", svar: "480 : 160 = 3,0. Den sier ikke hvor *farlig* avfallet er, om noe er løsemiddel som brukes om igjen, eller hvor mye energi som gikk med." },
    { grad: 3, sp: "Etanol kan lages av eten og vann, eller ved gjæring: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂.\na) Regn ut atomøkonomien for begge.\nb) Hvilke prinsipper taler for gjæring likevel?", svar: "a) Eten: 100 %. Gjæring: 92,14 : 180,16 = 51 %. b) Fornybar råvare, lav temperatur og enzymer som katalysator. CO₂-et kom fra lufta." },
    { grad: 3, sp: "En flaske av glass veier 400 g og tåler 25 fyllinger. En av aluminium veier 13 g og brukes én gang før den smeltes om. Regn ut masse materiale per fylling, og diskuter hva som mangler i sammenligningen.", svar: "Glass: 16 g per fylling. Boks: 13 g per fylling (men det meste smeltes om). Tallene er nesten like. Det mangler: energi per gram, vasking av glasset, vekt under transport, hvor stor del som kommer tilbake, og hvor langt den kjøres." },
    { grad: 4, sp: "To rapporter om handleposer konkluderer motsatt. Rapport A regner med at en papirpose brukes én gang og en plastpose én gang. Rapport B regner med at plastposen også brukes som søppelpose.\na) Forklar hvordan begge kan være riktig regnet.\nb) Hvilken antakelse er mest rimelig? Hvordan ville du funnet det ut?\nc) Hva sier det om hvordan du bør lese slike rapporter?", svar: "a) I B slipper man å produsere en egen søppelpose, og den trekkes fra. b) Det kan undersøkes ved å spørre folk eller telle hva slags poser som ligger i avfallet. Det vil variere fra land til land. c) Les antakelsene før konklusjonen." },
    { grad: 5, sp: "Velg et produkt du bruker hver dag. Vurder det mot fem av de tolv prinsippene, gi karakteren god, middels eller dårlig på hvert, og foreslå *ett* tiltak som ville gjort størst forskjell. Forklar hva tiltaket ville kostet, og hvem som måtte betale.", svar: "Et godt svar har konkrete stoffer og reaksjoner (ikke bare «miljøvennlig»), minst ett prinsipp der produktet kommer godt ut, og et tiltak som kan gjennomføres. Det sier ærlig hva som ble dårligere: pris, holdbarhet, energi eller noe annet." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6211 KM6214", antall: 0, inn: [
    `Oppgaver om materialer og miljø er de letteste å svare langt på og de vanskeligste å svare godt på. Et godt svar har alltid minst én likning, ett tall med enhet og ett forbehold. Mangler ett av dem, er det et leserbrev og ikke et kjemisvar.`,
    { tab: [["Ordet i oppgaven", "Det sensor ser etter"], ["produksjon", "likning med tilstander, redoks"], ["gjenvinning", "hvilke bindinger som *ikke* brytes, energi"], ["nedbryting", "korrosjon eller hydrolyse, betingelser"], ["deponering", "løselighet, pH, tid"], ["drøft", "minst to sider, og hva som avgjør"]] },
    { eks: "En smartklokke har en kasse av 25 g aluminium. Produsenten sier: «100 % resirkulert aluminium sparer 0,33 kWh per klokke.» Kontroller tallet, og vurder om det betyr noe.", navn: "Etterregning av en reklame", los: ["**Nytt metall:** 0,025 kg · 14,1 kWh/kg = 0,35 kWh. **Omsmeltet:** 5 % av det: 0,018 kWh.", "**Spart:** 0,33 kWh. Tallet stemmer.", "**Betyr det noe?** Det tilsvarer omtrent 20 mobilladinger på 15 Wh. Resten av klokka, særlig skjermen og brikkene, krever langt mer energi å lage enn kassen.", "**Vurdering:** Påstanden er sann, men peker på det som er lett å måle, og ikke på det som er størst. Det viktigste for klokka er trolig hvor mange år den brukes."] },
    `### To svar på samme spørsmål

*«Drøft om vi bør erstatte vanlig plast med bioplast.»*`,
    { les: "Middels svar", tekst: `Bioplast er laget av planter og brytes ned i naturen. Derfor er det bedre for miljøet enn plast av olje. Ulempen er at den er dyrere, og at vi må bruke jord som kunne vært brukt til mat. Alt i alt bør vi gå over til bioplast.` },
    { les: "Godt svar", tekst: `Ordet dekker to egenskaper som ikke følges ad. Biobasert polyeten har samme C–C-ryggrad som vanlig polyeten og er like varig. Fordelen er at karbonet kommer fra lufta, så brenning gir mindre netto CO₂. PLA er en polyester og kan hydrolyseres, men det går fort bare rundt 60 °C og med fukt. I sjøen hjelper det lite. Blandes PLA med PET, ødelegger den en gjenvinning som virker. Om et bytte er lurt, avhenger derfor av hva plasten brukes til. Til poser for matavfall som skal komposteres, er nedbrytbar plast fornuftig. Til flasker er PET med pant bedre: 93 % kommer tilbake. Dyrkingen krever jord og nitrogengjødsel, og den har også et klimaregnskap. Jeg ville ikke byttet alt, men valgt etter bruk.` },
    `Det første svaret blander de to betydningene og har ingen kjemi. Det andre skiller dem i første setning, bruker bindingene til å forklare hvorfor de oppfører seg ulikt, tar med et tall og lander på et svar med betingelser.

### Fire feller

- **Å si at metall kan gjenvinnes «uendelig» uten forbehold.** Atomene tåler det. Legeringene og sorteringen gjør det ikke alltid.
- **Å glemme anoden.** Aluminium gir CO₂ også med ren strøm.
- **Å blande mekanisk og kjemisk gjenvinning.** Den første beholder kjedene, den andre deler dem.
- **Å regne prosent av feil ting.** 35 % av plasten *som ble satt på markedet*, er ikke 35 % av det som ble samlet inn.

### En oppgave, tatt sakte

*«Et smelteverk lager 200 000 tonn aluminium i året. Hvor stor del av Norges kraftproduksjon bruker det?»*

**Energi per tonn:** 14,1 kWh/kg er 14 100 kWh per tonn, altså 14,1 MWh. **Til sammen:** 200 000 · 14,1 MWh = 2,82 millioner MWh = 2,8 TWh. **Norges produksjon:** 162 TWh i 2025. **Andel:** 2,82 : 162 = 1,7 %. **Kontroll:** Landets sju verk til sammen lager mer enn en million tonn, og da havner vi rundt en tidel av all kraften. Det høres mye ut, og det er det også. Aluminium kalles av og til strøm i fast form, og det er en ganske god beskrivelse.

### Fraktbrevet

Ellevte linje: 850 kWh fra Rjukanfossen. Det er på ett vis det dyreste i hele tønna. Kalkstein, luft og vann kostet nesten ingenting.

Nå er bare én linje igjen: kontroll. Vi har brukt mange tall om tønna. Noen er fra arkivet, noen har vi regnet ut, og noen har vi trodd på fordi de sto trykt. I neste kapittel er det Julie og Ravn som må gjøre det skikkelig, med en egen undersøkelse der ingen har svaret på forhånd.`
  ], oppg: [
    { grad: 1, sp: "Sett riktig ord: *biobasert*, *nedbrytbar*, *begge* eller *ingen av delene*.\na) polyeten av olje\nb) polyeten av sukkerrør\nc) PLA av mais i et komposteringsanlegg\nd) PBAT, en polyester av olje som mikrober kan spise", svar: "a) Ingen av delene. b) Biobasert. c) Begge. d) Nedbrytbar." },
    { grad: 2, sp: "Skriv halvreaksjonene i en aluminiumsovn, og summer dem.", svar: "Katode: Al³⁺ + 3 e⁻ → Al (· 4). Anode: C + 2 O²⁻ → CO₂ + 4 e⁻ (· 3). Sum: 4 Al³⁺ + 6 O²⁻ + 3 C → 4 Al + 3 CO₂." },
    { grad: 3, sp: "Et sinkverk lager 1000 tonn sink. Malmen er ZnS. Hvor mye svovelsyre kan svovelet høyst gi? (Zn 65,38, H₂SO₄ 98,08 g/mol.)", svar: "Ett S per Zn: 1000 tonn · 98,08 : 65,38 = 1500 tonn." },
    { grad: 3, sp: "Et deponi inneholder PbSO₄ ($K_{sp}$ = 2,5 · 10⁻⁸). Regn ut [Pb²⁺] i rent vann, og i vann der [SO₄²⁻] = 0,010 mol/L fra gips. Hva betyr det for valget av materiale rundt?", svar: "Rent vann: √(2,5 · 10⁻⁸) = 1,6 · 10⁻⁴ mol/L. Med sulfat: 2,5 · 10⁻⁸ : 0,010 = 2,5 · 10⁻⁶ mol/L, omtrent 60 ganger lavere. Gips rundt avfallet holder blyet på plass (fellesion)." },
    { grad: 4, sp: "En politiker foreslår å forby all plastemballasje for mat.\na) Nevn to jobber emballasjen gjør, forklart med kjemi.\nb) Hvilke data trenger du for å vite om forbudet gir mindre eller mer klimagassutslipp?\nc) Foreslå et mer treffsikkert tiltak.", svar: "a) Den holder oksygen ute (fett harskner langsommere) og vann inne (brødet tørker ikke). b) Hvor mye mat som kastes med og uten emballasje, utslipp per kilo mat og per kilo emballasje, og hva som ville erstattet den. c) For eksempel krav om én plasttype per pakke så den kan sorteres, pant på flere ting, eller forbud mot emballasje som ikke gjør noen jobb." },
    { grad: 5, sp: "Et firma vil bygge et anlegg i Norge som gjenvinner vindmøllevinger av epoksy og glassfiber. Skriv et notat på 150–200 ord til kommunen. Ta med hvorfor vingene ikke kan smeltes, to mulige metoder, hva som kan gå galt, og hvilket spørsmål du ville stilt firmaet først.", svar: "Et godt notat forklarer tverrbindingene i epoksy (herdeplast), nevner for eksempel kverning til fyllstoff og kjemisk eller termisk spalting som frigjør fibrene, tar opp støv, løsemidler, energibruk og hva som skjer med restene, og spør først om noe konkret, for eksempel: Hvem kjøper det dere lager, og hva erstatter det?" }
  ] }
  ],
  sam: [
    "Metall fra malm er **reduksjon**: karbon for jern, elektrolyse for aluminium og sink. Omsmelting av aluminium krever ca. 5 % av energien.",
    "Et grunnstoff brytes aldri ned. Tungmetaller må gjøres tungt løselige og lagres trygt.",
    "**Addisjonspolymerer** har karbonryggrad og er seige å bryte ned. **Kondensasjonspolymerer** kan hydrolyseres.",
    "**Termoplast** kan smeltes om, **herdeplast** har bindinger på tvers.",
    "**Grønn kjemi**: unngå avfallet før det oppstår. Mål med atomøkonomi, E-faktor og energi per jobb.",
    "Sammenlign alltid samme funksjon, og se etter hva som er regnet med."
  ], samf: fraktbrev(11) }
]];
}
