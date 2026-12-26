/* Mat og helse 9, kapittel 2: Fra idé til måltid. Rammen og fasiten står i mathelse-9.js */
{
const B9 = BOKER["mathelse-9"], { S, ROD, BLA, GRONN, GUL, ORANSJE, BRUN, GRA, PAPIR, BLEKK, LYS, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, tegn, tavla, ruter } = B9.v;
/* Poeng fra smakspanelet: [[navn, [poeng…]], …], én prikk per smaker, strek for snittet */
const panel = (l, alt, spm = "poeng 1–6") => {
  const X = p => 214 + (p - 1) * 78, u = seri(6, i => strek(`M${X(i + 1)} 34V${34 + l.length * 66}`, S, 1, 'opacity=".18"') + TX(X(i + 1), 24, i + 1, { s: 18 }));
  return fig(640, 48 + l.length * 66, TX(4, 24, spm, { s: 17, a: "start", v: 500 }) + u + l.map(([n, p], i) => { const y = 68 + i * 66, m = p.reduce((a, b) => a + b, 0) / p.length, sett = {}; return TX(4, y + 6, n, { s: 18, a: "start" }) + strek(`M${X(1)} ${y}H${X(6)}`, S, 1.4, 'opacity=".45"') + p.map(q => { const k = sett[q] = (sett[q] || 0) + 1; return C(X(q) + (k - 1) * 17 - (p.filter(z => z === q).length - 1) * 8.5, y, 8, BLA, 1.8, "#fff"); }).join("") + P(`M${X(m) - 9} ${y - 30}h18l-9 13Z`, ROD, 0) + strek(`M${X(m)} ${y - 18}V${y + 16}`, ROD, 2.4) + TX(X(m) + 14, y - 18, rd(m).toString().replace(".", ","), { s: 17, a: "start", v: 700, f: ROD }); }).join(""), alt, 640);
};
/* Tidsplan: l = [[navn, start, slutt, farge, tekst]], minutter før servering */
const tidsplan = (l, fra, alt, steg = 10) => { const X = m => 640 - 14 - m / fra * 470, H = 34 + l.length * 40; let u = ""; for (let m = 0; m <= fra; m += steg) u += strek(`M${rd(X(m))} 30V${H}`, S, 1, 'opacity=".22"') + TX(X(m), 22, m ? `−${m}` : "0", { s: 16, v: 500 }); return fig(640, H + 6, TX(4, 22, "min før", { s: 16, a: "start", v: 500 }) + u + l.map(([n, a, b, f, t], i) => TX(4, 60 + i * 40, n, { s: 18, a: "start" }) + R(X(a), 40 + i * 40, X(b) - X(a), 28, f, 5, 1.6) + (t ? TX((X(a) + X(b)) / 2, 60 + i * 40, t, { s: 16, f: "#1d1a2f" }) : "")).join(""), alt, 640); };
Object.assign(B9.v, { panel, tidsplan });

B9.mer = [...(B9.mer || []), () => [
{ navn: "Fra idé til måltid",
  laer: ["forbedre en oppskrift systematisk, med mål, logg og én endring om gangen", "forklare hvilken jobb hver råvare gjør, og finne gode bytter", "gjennomføre en smaksprøve som ikke lurer deg", "sette sammen en meny som varierer farge, tekstur, råvare og metode", "lage en tidsplan bakover fra måltidet, og regne ut prisen per person"],
  inn: [
    `Torsdag 12. februar 2026 får Torsdagsklubben smake for første gang. Det klirrer i kopper, og fem gamle mennesker ser ned i hver sin bolle. Ris, linser og potetbåter. Rød saus. Kikerter. Løk på toppen.

Odd Arne spiser opp. Unni sier «hm». Rigmor legger fra seg skjea.

«Det er godt», sier hun. «Men det er ikke den.»

«Hva er feil?» spør Milan.

«Det vet jeg jo ikke. Hadde jeg visst det, hadde jeg vel laget den selv.»

Klassen vet omtrent *hva* som skal i gryta. Nå gjelder det andre spørsmålet på tavla: *Hvor mye av hver?* Det kan ikke kjemien svare på. Da må man gjøre det kokker, bakere og matfabrikker gjør: lage den samme retten mange ganger, endre den litt, og holde orden på hva som skjer.

Rigmor har tatt med sin egen kaffekopp. Den er tykk og hvit, med et blått tau malt rundt kanten. «Fra Dampen», sier hun. «Kokken hadde en likedan, uten hank. Han brukte den til alt mulig.» Thuy fyller den med vann til streken og heller vannet over i et litermål. En og en halv desiliter. Hun skriver det i loggen, uten helt å vite hvorfor.`
  ],
  del: [
  { navn: "Fra god til bedre", ferd: ["mh9-utvikle"], antall: [1, 1, 1, 1, 1], inn: [
    `En oppskrift er ikke en lov. Den er det siste noen kom fram til. Før den ble skrevet ned, ble retten laget mange ganger, og hver gang var det noe som kunne vært bedre. Du kan gjøre det samme hjemme. Trikset er å gjøre det **systematisk**.`,
    { f: F.flyt(["Bestem målet", "Endre én ting", "Lag og smak", "Skriv logg"], { ring: true }), t: "Hver runde begynner der den forrige sluttet." },
    `### Et mål du kan undersøke

«Bedre» sier ingenting. *Saftigere*, *grovere*, *mindre søt*, *uten melk* eller *ferdig på 20 minutter* er mål du kan prøve ut og svare på. Rigmors mål er vanskeligere: *slik den smakte på Dampen*. Da er det hun som er måleinstrumentet.

### Hva gjør råvaren egentlig?

For å endre klokt må du vite hvilken **jobb** hver råvare har. Sukker er ikke bare søtt. Det gir farge og holder på fuktighet. Kutter du en firedel av sukkeret i en muffins, merkes det ofte lite. Kutter du alt, får du en blek og tørr kake som smaker mel.`,
    { tab: [["Råvare", "Jobben i kaka"], ["Mel", "bygger veggene rundt lufta"], ["Egg", "binder og gir luft"], ["Fett", "gjør kaka mør og saftig"], ["Sukker", "sødme, farge og saftighet"], ["Bakepulver", "lager gass som hever"], ["Melk", "løser opp og gir damp"], ["Salt", "løfter fram de andre smakene"]] },
    `Når du vet hvilken jobb som må gjøres, kan du finne en **erstatning**, en annen råvare som gjør den samme jobben:

- **Melk** kan nesten alltid byttes med usøtet havre- eller soyadrikk.
- **Ett egg i muffins** kan byttes med en moden banan eller 3 ss eplemos. Men i en sukkerbrødbunn er det bare egget som holder lufta, og da går det ikke.
- **Hvetemel** kan ikke uten videre byttes med maismel eller rismel, for de mangler gluten. Bruk en glutenfri melblanding.
- **Smør** kan ofte byttes med rapsolje. 100 g smør er omtrent 1 dl olje, litt mindre fordi smør også inneholder vann.

### Én ting om gangen

Etter den første smakingen er Milan utålmodig. Han lager retten om igjen samme kveld, endrer det han tror er galt, og går innom Rigmor med en boks.`,
    { tab: [["", "Runde 1", "Runde 2"], ["Ris", "3 dl", "2 dl"], ["Tomatsausen", "kokt i 10 min", "kokt i 25 min"], ["Krydder", "ingen", "2 ts karri"], ["Rigmors poeng (1–6)", "3", "2"]], t: "Tre endringer på en gang. Hvilken av dem gjorde retten dårligere?" },
    `Det er umulig å vite. Kanskje karrien ødela mer enn sausen forbedret. Kanskje begge deler var bra, men risen for lite. Tre endringer på en gang gir ett resultat og tre mulige forklaringer.

I forsøk kaller vi det du endrer, en **variabel**. Endre én variabel, og hold alt annet likt. Det kjennes tregt, men det er raskere enn å gjette.`,
    { regel: "Endre **én** ting. Hold alt annet likt. Skriv ned hva du gjorde *før* du smaker.", navn: "Kokkens forsøksregel" },
    { les: "Loggbok, 9B", av: "Torsdag 26. februar, runde 3", tekst: "**Mål:** den røde skal smake mer.\n\n**Endret:** tomatsausen er kokt inn til halvparten (25 min i stedet for 10).\n\n**Likt som i runde 1:** 3 dl ris, 1 dl linser, samme løk, ingen karri, samme boller, samme temperatur.\n\n**Resultat:** Rigmor 4, opp fra 3. «Nå begynner det å ligne.» Odd Arne merket ingen forskjell.\n\n**Neste gang:** mengden ris og linser." },
    `Skriv **logg** mens du lager maten, ikke etterpå. Hukommelsen lurer oss, særlig når retten er spist. En god logg svarer på fire ting: hva du endret, hva som var likt, hvordan det ble, og hva du vil prøve neste gang.

### Når passer det å jukse?

En fordel med å kjenne jobbene er at du ser hva du kan ta snarveier med. Hermetiske tomater er like gode som ferske til saus, og hermetiske kikerter sparer deg for en time. Men tiden på papiret for den sprø løken, eller hviletiden for en deig, er en del av kjemien. Den kan du ikke kutte.`,
    { f: F.oppskrift({ tittel: "Eplemuffins, versjon 2", porsjoner: 12, enhet: "muffins", tid: "35 min", ovn: "180 grader", bilde: F.rett("muffins", { alt: "Muffins på et fat" }), ting: [[2, "dl", "hvetemel"], [2, "dl", "sammalt hvetemel, fin"], [3, "ts", "bakepulver"], [1, "ts", "kanel"], [1, "dl", "sukker"], [2, "", "egg"], [2.5, "dl", "melk"], [1, "dl", "rapsolje"], [1, "", "eple"]], utstyr: ["to boller", "muffinsform med papir", "sleiv"], steg: ["Skru ovnen på 180 grader. Skjær eplet i små terninger, med skall.", "Bland alt det tørre i en bolle.", "Visp sammen egg, melk og olje i den andre.", "Hell det våte i det tørre. Rør bare til melet er borte. Klumper gjør ingenting.", "Vend inn eplet, og fordel røra i formene.", "Stek midt i ovnen i 18–20 minutter. En tannpirker i midten skal komme tørr ut."], tips: "Rører du lenge, lages det gluten, og muffinsene blir seige med store hull." }), t: "I versjon 1 var alt melet vanlig hvetemel. Nå er halvparten sammalt. Det er den ene endringen." },
    `**Slik vet du at den er ferdig:** Toppen spretter tilbake når du trykker lett på den. **Varier:** Lag oppskriften som den står. Velg så *én* ting du vil endre, skriv den i loggen og lag den igjen. Pære i stedet for eple er én endring. Pære, mindre sukker og ti grader varmere ovn er tre.`,
    { gjor: "Velg en enkel rett du kan, for eksempel pannekaker (3 dl hvetemel, 6 dl melk, 3 egg, ½ ts salt).\n\n1. Bestem et mål som kan undersøkes.\n2. Halver oppskriften, og lag to utgaver: originalen og en med én endring.\n3. Skriv logg med de fire punktene.\n4. Planlegg runde 2 ut fra det du fant.", navn: "Kjøkkenprosjekt: To runder" }
  ], oppg: [
    { grad: 1, sp: "Skriv om til et mål som kan undersøkes: «Jeg vil lage bedre brød.» Gi tre forslag.", svar: "For eksempel: grovere brød, brød med sprøere skorpe, brød som holder seg mykt i to dager, brød med mindre salt." },
    { grad: 2, sp: "Hvilken jobb blir ikke gjort hvis du glemmer\n\na) bakepulveret i muffinsene\n\nb) saltet i brødet\n\nc) fettet i smuldrepaien?", svar: "a) Hevingen. Muffinsene blir flate og kompakte. b) Å løfte fram smaken (saltet gjør også deigen fastere). c) Å gjøre smuldret mørt og sprøtt. Det blir tørt og melete." },
    { grad: 3, sp: "Se på runde 1 og 2 i tabellen til Milan. Foreslå fire nye runder som til sammen ville vist hva hver av de tre endringene gjorde.", svar: "Lag runde 1 på nytt som kontroll. Lag så én utgave med bare 2 dl ris, én med bare innkokt saus og én med bare karri. Alt annet skal være som i runde 1." },
    { grad: 4, sp: "En fabrikk vil ha 25 prosent mindre salt i en suppe uten at folk merker det. De senker saltet med 5 prosent hvert halvår. Forklar tanken bak, og regn ut omtrent hvor lenge det tar.", svar: "Små endringer er vanskelige å merke, og smaken vår venner seg til litt mindre salt hver gang. 25 : 5 = 5 halvår, altså to og et halvt år (regnet av den opprinnelige mengden)." },
    { grad: 4, sp: "Lag en egg- og melkefri utgave av eplemuffinsene. Skriv hva du bytter ut, og hvilken jobb hver erstatning må gjøre.", svar: "For eksempel: melk byttes med usøtet havredrikk (løse opp og gi damp), og hvert egg med en liten, moden banan eller 3 ss eplemos (binde og holde på fuktighet). Banan løfter dårligere enn egg, så litt ekstra bakepulver kan hjelpe. Sukkeret kan da ofte senkes litt." },
    { grad: 5, sp: "Rigmor er den eneste som gir poeng i runde 1 til 3. Hva er problemet med å la én person være måleinstrumentet, og hvorfor kan det likevel være riktig her?", svar: "Én person kan være trøtt, forkjølet eller påvirket av forventninger, og vi vet ikke om hun ville gitt samme poeng to ganger. Men målet er å treffe det hun husker, så andres smak kan ikke erstatte hennes. Løsningen er å la henne smake samme utgave flere ganger uten å vite det." }
  ] },
  { navn: "En smaksprøve som tåler kritikk", km: "KM13636", inn: [
    `Ine har en teori om at V betyr «skru ned». Milan er sikker på at to deler ris til én del linser er best. Unni husker byggryn. Alle har de noe til felles: De *vil* ha rett. Da er det lett å smake det man håper på.

Derfor smaker vi **blindt**. Ingen av dem som smaker, vet hvilken utgave de får. Aller helst vet heller ikke den som serverer det. Da kan ingen røpe svaret med et blikk.

### Fire regler

1. **Kod prøvene** med tilfeldige tall, for eksempel 417 og 268. Bruk ikke A og B eller 1 og 2, for mange tror automatisk at den første er best.
2. **Like forhold:** samme mengde, samme temperatur, samme slags bolle.
3. **Tilfeldig rekkefølge** for hver person, med vann og litt brød imellom. Den første prøven får ofte ekstra gode poeng, bare fordi folk er sultne.
4. **Spør om det du undersøker.** «Hvor salt er den, fra 1 til 6?» gir et brukbart svar. «Liker du den?» forteller mest om den som smaker.

### Test 1: Betyr tegnene noe?

Klassen lager to gryter. I den ene følger de Ines teori slavisk: V på linsene og risen betyr laveste varme, også når linsene skal koke. I den andre følger de bare teksten. Merker noen forskjell?

Til det finnes det en metode som heter **trekanttest**. Hver smaker får tre små boller. To er like, én er annerledes. Oppgaven er å peke ut den ulike.`,
    { f: fig(640, 200, [["417", 0], ["268", 0], ["935", 1]].map(([k, u], i) => { const x = 20 + i * 104; return E(x + 40, 140, 44, 9, "#e9dcc3", 0) + P(`M${x} 96C${x + 2} 126 ${x + 18} 140 ${x + 40} 140C${x + 62} 140 ${x + 78} 126 ${x + 80} 96Z`, "#fff", 2.4) + E(x + 40, 96, 40, 10, u ? "#c98b5c" : "#a8542f", 2.4) + TX(x + 40, 178, k, { s: 19, v: 700 }); }).join("") + TX(60, 30, "Hvilken er\nannerledes?", { s: 20, a: "start" }) + R(350, 20, 286, 160, "#fbf8f1", 8, 1.8, "#c9bda4") + TX(368, 52, "Bare gjetning:", { s: 18, a: "start", v: 700 }) + TX(368, 80, "1 av 3 treffer riktig", { s: 18, a: "start", v: 500 }) + TX(368, 118, "Fem smakere som gjetter:", { s: 18, a: "start", v: 700 }) + TX(368, 146, "1 eller 2 treffer, bare\nved flaks", { s: 18, a: "start", v: 500 }), "Tre små boller merket 417, 268 og 935. To er like og én er annerledes. Ved siden av står det at en av tre treffer riktig ved ren gjetning"), t: "Trekanttesten. Ren flaks gir også riktige svar, og det må du regne med." },
    { eks: "To av fem i Torsdagsklubben peker ut riktig bolle. Kan klassen si at teorien om tegnene gir en annen smak?", los: ["Uten å merke noe som helst vil hver smaker treffe riktig i ett av tre forsøk. Fem smakere gir i snitt $5\\cdot\\frac{1}{3}\\approx 1,7$ riktige.", "To riktige er altså akkurat det flaksen pleier å gi.", "Først når fire av fem treffer, er det så sjelden ved flaks (omtrent 5 av 100 ganger) at det er rimelig å tro på en forskjell.", "Konklusjon: Testen viser ingen forskjell. Den beviser ikke at teorien er feil, men teorien har heller ikke fått støtte."] },
    `«Den kan fortsatt være riktig», sier Ine.

«Ja», sier Kristin. «Og det kan være nisser på loftet.»

### Test 2: Hvor mye ris og hvor mye linser?

Nå gjelder det forholdet mellom den hvite og den brune. Klassen lager tre gryter til fire personer. Alt er likt bortsett fra forholdet: 3 dl ris og 1 dl linser, 2 dl av hver, og 1 dl ris og 3 dl linser. De fem i klubben smaker blindt og gir poeng på spørsmålet *Hvor likt er dette det du husker?*`,
    { f: panel([["3 ris : 1 linser", [2, 3, 2, 3, 1]], ["2 ris : 2 linser", [5, 4, 5, 4, 5]], ["1 ris : 3 linser", [3, 4, 3, 2, 3]]], "Poengene fra fem smakere for tre blandinger. Tre deler ris til en del linser fikk 2,2 i snitt, like mye av hver fikk 4,6, og en del ris til tre deler linser fikk 3", "Hvor likt? 1–6"), t: "Hver blå prikk er én smaker. Den røde pilen er gjennomsnittet." },
    { eks: "Regn ut snittet for blandingen 2 : 2. Er den tydelig bedre enn 1 : 3?", los: ["Poengene er 5, 4, 5, 4 og 5. Summen er 23, og $23:5=4,6$.", "Blandingen 1 : 3 fikk 3, 4, 3, 2 og 3, som er 15 til sammen og 3,0 i snitt.", "Forskjellen er 1,6 poeng. Se også på prikkene: Den laveste poengsummen for 2 : 2 (4) er like høy som den høyeste for 1 : 3 (4).", "Gruppene ligger nesten helt hver for seg. Da er det rimelig sikkert at forskjellen er ekte."] },
    `Hadde snittene vært 4,1, 4,2 og 4,0, ville saken vært en annen. Med fem smakere kan én person på en dårlig dag snu rekkefølgen. Da skriver man ikke «4,2 vant», men «ingen tydelig forskjell», og velger den billigste eller enkleste.

**Like mye ris og linser.** Det går rett på tavla. Thuy ser på tegnene ved siden av den brune og den hvite. De er helt like, begge to. Hun setter en liten ring rundt dem, og sier det ikke høyt. En teori til får vente på et belegg.`,
    { f: F.oppskrift({ tittel: "Ris og linser i samme gryte", porsjoner: 4, tid: "45 min", bilde: F.mat("linser", { alt: "Linser" }), ting: [[2, "dl", "brune eller grønne linser"], [2, "dl", "langkornet ris"], [4, "dl", "vann til risen"], [1, "ss", "olje"], [.5, "ts", "salt"], [1, "ts", "spisskummen, malt"]], utstyr: ["gryte med tett lokk", "dørslag"], steg: ["Spre linsene på et fat, og se etter steiner. Skyll dem.", "Kok linsene i rikelig vann uten salt i ca. 15 minutter. De skal være nesten møre, med litt motstand.", "Hell av vannet. Ha linsene tilbake i gryta med ris, olje, salt, spisskummen og 4 dl nytt vann.", "Kok opp. Legg på lokket, og skru ned til svakeste varme.", "La gryta stå i ca. 20 minutter. Ikke løft på lokket, og ikke rør.", "Ta gryta av plata, og la den hvile i fem minutter. Luft med en gaffel."], tips: "Løfter du på lokket, slipper dampen ut, og risen øverst blir hard. Rører du, gnir du stivelsen av kornene, og det blir grøt." }), t: "«Oppi den brune. Lokk. Ikke rør.»" },
    `**Slik vet du at den er ferdig:** Alt vannet er borte, og risen har små hull i overflaten der dampen har gått opp. Er risen hard, har du i en halv desiliter kokende vann og lar den stå i fem minutter til. Med stekt løk og yoghurt ved siden av er dette en hel middag. Rester kjøles ned med en gang og settes i kjøleskapet, for ris som står lunkent, kan gi matforgiftning.`,
    { tenk: "Klassen brukte det samme panelet i alle testene. Hva kan bli bedre og hva kan bli dårligere av at de samme fem smaker hver torsdag?", svar: "Bedre: De får trening og bruker skalaen likt fra gang til gang, så rundene kan sammenlignes. Dårligere: De kan bli påvirket av hverandre og av de forrige rundene, og det de husker, kan sakte bli til det de smakte forrige uke." }
  ], oppg: [
    { grad: 1, sp: "Hva er galt med hvert av disse spørsmålene i en smaksprøve?\n\na) «Smaker du at denne er sunnere?»\n\nb) «Visst er den god?»", svar: "a) Det røper hva de skal smake, og «sunnere» er ikke en smak. b) Det legger svaret i munnen på folk. Spør heller nøytralt, som «Hvor salt er den, fra 1 til 6?»" },
    { grad: 2, sp: "Fem smakere gir poengene 4, 5, 3, 4 og 6 til én chili, og 4, 4, 4, 5 og 4 til en annen. Regn ut snittene. Hva er forskjellen på de to gruppene med svar?", svar: "22 : 5 = 4,4 og 21 : 5 = 4,2. Snittene er nesten like, men for den første spriker svarene fra 3 til 6. Noen er begeistret og andre ikke, mens alle er ganske enige om den andre." },
    { grad: 3, sp: "Lag et skjema for en smaksprøve av tre slags tomatsaus. Det skal ha koder, minst tre egenskaper å vurdere og plass til en kommentar.", svar: "For eksempel én rad per prøve (som 512, 847, 196) og kolonnene surt, søtt og tykt, hver fra 1 til 6, og kommentar. Skriv også rekkefølgen prøvene ble smakt i." },
    { grad: 3, sp: "Ni personer tar en trekanttest. Hvor mange vil i snitt treffe riktig ved ren gjetning? Hva vil du si hvis åtte treffer?", svar: "9 · ⅓ = 3. Åtte av ni er langt over det flaksen gir, så de merker nesten helt sikkert en forskjell." },
    { grad: 4, sp: "En yoghurtprodusent skriver: «7 av 10 foretrekker vår!» Skriv fire spørsmål du må få svar på før du vet om det betyr noe.", svar: "For eksempel: Hvor mange ble spurt, ti eller tusen? Var det en blindtest? Hva ble den sammenlignet med? Hvem betalte for og gjennomførte testen? Ble prøvene gitt i tilfeldig rekkefølge?" },
    { grad: 5, sp: "Bevis med regning at fire eller fem riktige av fem er sjeldent ved ren flaks. Sjansen for å treffe er $\\frac{1}{3}$ for hver, og det er fem ulike måter å få akkurat fire riktige på.", svar: "Alle fem riktige: (1/3)⁵ = 1/243. Akkurat fire: 5 · (1/3)⁴ · (2/3) = 10/243. Til sammen 11/243 ≈ 0,045, altså omtrent 4,5 av 100 ganger." }
  ] },
  { navn: "Sett sammen en meny", ferd: ["mh9-meny"], antall: [1, 1, 1, 1, 1], inn: [
    `En strek alene er ikke en bursdag. Rigmor skal ha et måltid, med en begynnelse, en midte og en slutt. Hva kan stå foran og etter en bolle med ris, linser og rød saus?

Se først på et forslag Milan har skrevet for en annen anledning. Hver av rettene er god alene. Hva er likevel galt?`,
    { tab: [["Rett", "Meny 1"], ["Forrett", "Blomkålsuppe med fløte"], ["Hovedrett", "Kokt torsk i hvit saus med poteter"], ["Dessert", "Riskrem"]] },
    `Alt er hvitt, mykt og kremet, og alle tre har melk eller fløte. Etter noen skjeer riskrem smaker det ingenting, enda oppskriften er fin. Sansene våre blir fort vant til det samme og slutter å melde fra. En god meny **varierer fire ting:**`,
    { regel: "- **Farge:** ikke tre hvite retter.\n- **Tekstur:** noe sprøtt, noe mykt, noe saftig.\n- **Råvare:** ikke tomat, melk eller potet i alt.\n- **Metode:** noe rått, noe kokt, noe stekt.", navn: "De fire variasjonene" },
    { tab: [["Rett", "Meny 2"], ["Forrett", "Sprø salat med eple og sennepsdressing"], ["Hovedrett", "Torsk i hvit saus med poteter"], ["Dessert", "Syrlige bær med havresmuldr"]], t: "Torsken er den samme. Nå er den det kremete midtpunktet i stedet for tre like retter på rad." },
    `### Rekkefølgen

Begynn lett og friskt. Noe surt eller sprøtt vekker appetitten, mens en tung forrett tar den. Hovedretten metter. Avslutt med en **kontrast**, noe som er tydelig annerledes: Etter en tung gryte er bær bedre enn sjokoladekake, og etter en lett fiskerett er det plass til kake.

Den samme tanken gjelder på én tallerken. Den sprø løken og den sure sausen på side 41 er ikke pynt. Uten dem er retten en bolle myk, mild mat.

### Gjestene

Spør i god tid om noen har allergi, cøliaki eller mat de ikke spiser. Lag helst *én* meny som passer for alle, i stedet for en egen tallerken til én person. Da er alle med på det samme måltidet, og du slipper å holde styr på to gryter.`,
    { tab: [["Gjesten", "Tenk på"], ["har cøliaki", "helt uten hvete, rug og bygg, også i saus og buljong"], ["spiser halal", "ikke svin eller alkohol i maten"], ["er veganer", "ikke egg, melk, fisk eller kjøtt"], ["har allergi", "les ingredienslista hver eneste gang"]], t: "Et ja på «er det i orden?» holder ikke. Spør hva personen kan spise." },
    `Oldebarnet til Rigmor har **cøliaki**, en sykdom der gluten skader tarmen. Klassen går gjennom side 41 på nytt. Ris, linser, kikerter, potet og tomat har ikke gluten. Melet på løken må byttes med maismel, og løken må stekes i ren olje. Så lenge tavla stemmer, er retten trygg. Thuy skriver «så lenge» med store bokstaver.

### Sesongen

Grønnsaker i sesong er ofte billigst og smaker mest. I mai finnes det norsk asparges, rabarbra, salat og reddik. Rotgrønnsaker og epler kommer fra lager.`,
    { f: F.bilde("sesong", { navn: true }), t: "Norske råvarer gjennom året. Fra lager varer mange av dem langt utenfor sesongen." },
    `### Regn bakover

Start med klokkeslettet dere skal spise. Trekk fra steketid, koketid og arbeid for hver rett. Det som tåler å vente, starter først: saus, gryter og mye av desserten. Det som ikke tåler å vente, kommer til slutt: fisk, sprø løk og dressing på salaten. Har du én ovn, kan ikke to retter trenge ulik temperatur samtidig.`,
    { f: tidsplan([["tomatsaus", 70, 30, "#e7a196", "koker inn"], ["linser", 60, 45, "#d6b48e", "kok"], ["ris og linser", 45, 20, "#f0ddb0", "lokk"], ["sprø løk", 55, 25, "#e8c56d", "stek"], ["hvile", 20, 5, "#e6e9ec", "ferdig"], ["salat", 20, 10, "#b9d7a8", "kutt"], ["servere", 5, 0, "#cfe0f0", ""]], 80, "En tidsplan med minutter før servering. Tomatsausen starter 70 minutter før, linsene 60 minutter før, løken stekes fra 55 til 25 minutter før, ris og linser fra 45 til 20, og salaten lages de siste 20 minuttene"), t: "Middag klokka 17.00 betyr at tomatsausen starter 15.50." },
    { eks: "Kyllinglår skal stekes i 50 minutter og hvile i 5. Du trenger 10 minutter på å gjøre dem klare, og ovnen bruker 15 minutter på å bli varm. Når må du skru på ovnen, og når må du begynne med kyllingen, hvis dere spiser klokka 18.00?", los: ["Regn bakover: Kyllingen må ut av ovnen 17.55 og inn 17.05.", "Da må den være klar 17.05, så du begynner å gjøre den klar 16.55.", "Ovnen må være varm 17.05. Den skrus på 16.50.", "Rekkefølge: ovn 16.50, kylling 16.55, inn i ovnen 17.05, ut 17.55, spise 18.00."] },
    `### Pengene

Lag en liste over alt som trengs, se hva du har, og regn ut prisen per person. Hovedretten koster som regel mest, så det er der det er mest å hente. Prisene her er tenkte.`,
    { tab: [["Rett", "Pris per person"], ["Linsesuppe", "14 kr"], ["Kyllinggryte", "32 kr"], ["Laks med poteter", "48 kr"], ["Fruktsalat", "16 kr"], ["Smuldrepai", "12 kr"]] },
    { eks: "Dere er åtte og har 400 kroner. Har dere råd til laks og fruktsalat? Hva med kyllinggryte og smuldrepai?", los: ["Laks og fruktsalat: $48+16=64$ kr per person, og $64\\cdot 8=512$ kr. Det er 112 kr for mye.", "Kyllinggryte og smuldrepai: $32+12=44$ kr per person, og $44\\cdot 8=352$ kr.", "Da er det 48 kr igjen, 6 kr per person, til en salat eller godt brød."] },
    { f: F.oppskrift({ tittel: "Smuldrepai med eple", porsjoner: 4, tid: "35 min", ovn: "200 grader", bilde: F.mat("eple", { alt: "Et eple" }), ting: [[4, "", "epler"], [1, "ts", "kanel"], [2, "dl", "havregryn"], [1, "dl", "hvetemel"], [.75, "dl", "sukker"], [75, "g", "smør, kaldt"]], utstyr: ["ildfast form", "bolle"], steg: ["Skru ovnen på 200 grader. Vask eplene, og skjær dem i båter uten kjernehus.", "Legg eplene i formen, og strø kanelen over.", "Bland havregryn, mel og sukker i en bolle. Smuldre smøret inn med fingertuppene, til det ligner grov sand.", "Fordel smuldret over eplene.", "Stek midt i ovnen i ca. 25 minutter, til toppen er gyllen og eplene er møre."], tips: "Uten gluten: Bruk glutenfrie havregryn og en glutenfri melblanding. Uten melk: Bruk en plantemargarin." }), t: "Trygg i en travel meny: Den kan stå klar og stekes mens dere spiser hovedretten." },
    { feil: "Mange tror at en fin meny må ha mange retter og dyre råvarer.", rett: "Tre enkle retter som er ulike, og som blir ferdige i tide, er bedre enn fem som ligner på hverandre. Kontrast koster ingenting." }
  ], oppg: [
    { grad: 1, sp: "Hvilken av de fire variasjonene mangler mest?\n\na) Tomatsuppe, spagetti med tomatsaus, eplekake.\n\nb) Potetmos, mild karri med ris, vaniljepudding.", svar: "a) Råvare (tomat to ganger på rad). b) Tekstur, for alt er mykt. Fargen er også ganske lik." },
    { grad: 2, sp: "Poteter koker i 20 minutter fra vannet koker, og vannet bruker 10 minutter på å koke opp. Laks i ovn tar 15 minutter. Dere spiser 17.30. Når setter du over potetene, og når går laksen inn?", svar: "Potetene settes over senest 17.00 (30 minutter før). Laksen går inn 17.15." },
    { grad: 3, sp: "Lag en meny med tre retter for noen i februar, med minst to norske råvarer i sesong eller fra lager. Skriv én linje om farge, tekstur, råvare og metode.", svar: "For eksempel: råkost av gulrot og eple, fiskesuppe med skrei og purre, og smuldrepai. Farger: oransje, hvit og grønn, gyllen. Tekstur: sprøtt, saftig, smuldrete. Metoder: rått, kokt, stekt." },
    { grad: 4, sp: "Åtte gjester kommer. Én er veganer, og én har cøliaki. Forklar hvorfor vegetarlasagne og couscous med grønnsaker ikke passer, og foreslå en hovedrett som passer for alle.", svar: "Lasagnen har hvete i platene og melk i sausen og osten. Couscous er laget av hvete. En gryte med kikerter, tomat og kokosmelk med ris passer, så lenge buljong og krydder er uten gluten og melk." },
    { grad: 4, sp: "Menyen din koster 60 kr per person, men dere har 45 kr. Du vil beholde desserten til 12 kr. Hvor mye kan forrett og hovedrett koste til sammen, og hvilke av rettene i pristabellen kan da være hovedrett?", svar: "45 − 12 = 33 kr. Linsesuppe til 14 kr går fint og gir 19 kr til en forrett. Kyllinggryte til 32 kr går akkurat, med 1 kr igjen til forrett. Laks er for dyr." },
    { grad: 5, sp: "Lag en meny rundt retten på side 41 slik du kjenner den nå. Forretten og desserten skal ikke gjenta en eneste råvare fra hovedretten, og alle tre må være uten gluten. Begrunn valgene med fagord.", svar: "For eksempel: agurk- og reddiksalat med sitron og urter (friskt, sprøtt, rått) og rabarbra- og jordbærkompott med yoghurt (syrlig, kaldt). Hovedretten har ris, linser, potet, kikerter, tomat, løk og eddik eller sitron, så salaten må da ha en annen syre enn hovedretten hvis kravet skal følges helt." }
  ] },

  { navn: "Test deg selv", inn: [
    `Å planlegge et måltid er å gjøre mange små valg i riktig rekkefølge: først menneskene, så maten, så pengene og til slutt klokka. Begynner du med klokka, får du en plan for feil middag. Her er en hel planlegging fra start til slutt.`,
    { eks: "Fire venner skal spise sammen klokka 18.00. Én tåler ikke melk. Dere har 45 kr per person, én ovn og to plater. Lag en meny med to retter, og vis at pengene og tiden går opp.", navn: "Mønstersvar: middag for fire", los: ["**Menneskene.** Melk må ut av alt, også smør i desserten og melkeprotein i buljongen. Det er enklere å lage alt uten melk enn å lage to utgaver.", "**Maten.** Hovedrett: bønnechili med ris (umami, syre, krydder, noe mykt). Dessert: smuldrepai med plantemargarin (sprøtt, søtt, varmt). På toppen av chilien kommer rå paprika og litt limesaft, så det også er noe friskt og sprøtt.", "**Pengene.** Chili og ris koster omtrent 22 kr per person og paien 12 kr, i tenkte priser. Det blir 34 kr, og 11 kr er til overs. Til sammen: $34\\cdot 4=136$ av 180 kr.", "**Klokka.** Paien trenger 25 minutter i ovnen og kan stekes mens dere spiser. Risen tar 25 minutter med oppkok, chilien 35. Chilien starter 17.15, risen 17.30, og paien settes sammen mens chilien småkoker. Den går i ovnen 17.55 og er ferdig 18.20.", "**Kontrollen.** Hva kan gå galt? Risen kan koke tørr mens du lager pai. Sett på et minuttur."] },
    `Legg merke til siste punkt. En plan er ikke ferdig før du har spurt hva som kan svikte. Kokker kaller det å ha *mise en place* (uttales «mis ang plas»): alt vasket, kuttet og målt opp *før* plata skrus på. Det er kjedelig i ti minutter og gjør resten rolig.

### Det som glapp unna gaffelen

Torsdag 5. mars er siste runde før våren. Klassen har gode belegg for tre ting nå: Like mye ris og linser. Tomatsausen kokt til halvparten. Løk for fire i en porsjon for tre, for noen stjeler. Bare potetbåtene vil ikke gå opp. Ine prøver med store, små, skrelte og uskrelte. Ingen av dem får mer enn 3,2 i snitt.`,
    { f: panel([["store båter", [3, 3, 2, 4, 3]], ["små båter", [3, 4, 2, 4, 3]], ["uten potet", [3, 4, 3, 3, 4]]], "Poeng for tre utgaver. Store potetbåter fikk 3 i snitt, små fikk 3,2, og utgaven helt uten potet fikk 3,4", "Hvor likt? 1–6"), t: "Runde 6. Utgaven helt uten potet fikk mest." },
    `«Når det blir bedre uten, er det kanskje fordi det er feil ting», sier Thuy.

Rigmor tygger og ser ut av vinduet mot verftet.

«Det var noe som glapp unna gaffelen», sier hun til slutt. «Det irriterte meg. Jeg måtte bruke skje til den retten.»

Potet glapper ikke. Den lar seg dele i to og spidde. Det Rigmor husker, må ha vært glatt og ganske lite, og det må ha dukket opp mange ganger i den samme bollen. Kristin visker ut «potetbåter?» og lar det stå tomt. Så ser hun på klokka. «Neste uke snur vi på det. Vi har spurt hva kokken gjorde med maten. Nå skal vi spørre hva maten gjorde med dem som spiste den.»`,
    tavla([["den sprø", "løk, mye", "lyden, ettervarmen"], ["den brune", "linser, like mye som ris", "4,6 i blindtest"], ["den hvite", "ris", "4,6 i blindtest"], ["den krokete", "?", "stivelse, glapp unna gaffelen"], ["den runde", "kikerter", "form, bløtlegging"], ["den røde", "tomat, kokt til halvparten", "4 mot 3 fra Rigmor"], ["den sure", "?", "rå, svir"], ["tegnene", "?", "ingen forskjell i trekanttest"]], "Tavla i mars. Én linje har gått fra tvilsom til tom. Det er også framgang.")
  ], oppg: [
    { grad: 1, sp: "Skriv ordet som passer.\n\na) Tre prøver, der to er like.\n\nb) Hvordan maten kjennes i munnen.\n\nc) Det du endrer i et forsøk.\n\nd) Notater om hva du gjorde og hvordan det ble.", svar: "a) Trekanttest. b) Tekstur (eller konsistens). c) Variabel. d) Logg." },
    { grad: 2, sp: "En oppskrift på 12 muffins bruker 1 dl sukker. Du vil kutte en firedel. Hvor mye bruker du? Hvor mye blir det per muffins i gram, når 1 dl sukker veier 90 g?", svar: "¾ dl, som er 67,5 g. 67,5 : 12 ≈ 5,6 g per muffins (før var det 7,5 g)." },
    { grad: 3, sp: "Skriv en tidsplan bakover fra klokka 17.30 for: ovnsbakte rotgrønnsaker (15 min arbeid, 40 min i ovnen), kokt byggryn (30 min) og en yoghurtsaus (5 min). Ovnen bruker 15 min på å bli varm.", svar: "Ovn på 16.35, grønnsaker kuttes 16.35, inn i ovnen 16.50, byggryn settes på 17.00 (litt før om vannet må koke opp), saus 17.20, spise 17.30." },
    { grad: 3, sp: "Hva er den største svakheten i denne konklusjonen? «Vi endret steketiden og mengden mel, og kaka ble tørr. Altså var det for mye mel.»", svar: "To variabler er endret samtidig. Den lengre steketiden kan like gjerne ha gjort kaka tørr. De må endre én ting om gangen." },
    { grad: 4, sp: "Se på resultatet i runde 6 (figuren over). Kan klassen si at retten er best helt uten den krokete? Bruk tallene og notatboka.", svar: "Nei. Snittene er 3,0, 3,2 og 3,4, så forskjellene er små, og prikkene overlapper. Notatboka sier dessuten at det skal være en krokete ingrediens. Det tallene tyder på, er at potet ikke er den." },
    { grad: 4, sp: "Finn alt som kan bli et problem med denne menyen for en gjest med cøliaki: *brokkolisuppe jevnet med hvetemel, laks med soyasaus og couscous, eplekake med havresmuldr.* Foreslå én endring i hver rett.", svar: "Suppa: jevn med maisenna, og sjekk buljongen. Laksen: vanlig soyasaus inneholder ofte hvete, så bruk en glutenfri, og bytt couscous med ris. Kaka: bruk havregryn merket glutenfri og glutenfritt mel." },
    { grad: 5, sp: "Rigmors nye minne («det glapp unna gaffelen») kom etter seks runder med smaking. Er det et bedre eller dårligere belegg enn det hun sa i januar? Gi ett argument for hver side.", svar: "Bedre: Smaking og lukt kan vekke minner som et spørsmål ikke får fram, og hun peker på noe konkret som kan prøves. Dårligere: Minnet kan være påvirket av alt hun har smakt og hørt de siste ukene. Derfor må det testes og ikke bare tros." },
    { grad: 5, sp: "Lag din egen oppskriftsutvikling på papir: Velg en rett, sett et mål, og planlegg tre runder der hver runde bygger på det mulige resultatet av den forrige.", svar: "Et godt svar har et mål som kan måles, én variabel per runde, noe som holdes likt, en måte å smake på (helst blindt), og to mulige veier videre etter runde 1, avhengig av hva den viser." }
  ] }
  ],
  sam: ["Et godt mål kan undersøkes. Endre én variabel om gangen, og skriv logg mens du lager maten.", "Hver råvare har en jobb. En god erstatning gjør den samme jobben.", "Smak blindt, med koder, i tilfeldig rekkefølge og med et tydelig spørsmål. Regn med at flaks også gir riktige svar.", "Se både på gjennomsnittet og på hvor mye poengene spriker.", "En meny bør variere farge, tekstur, råvare og metode.", "Spør gjestene i god tid, og lag helst én meny som passer for alle.", "Regn bakover fra klokkeslettet dere skal spise. Det som tåler å vente, lages først."] }
]];
}
