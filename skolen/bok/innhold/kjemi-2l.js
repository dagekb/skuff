/* Kjemi 2, kapittel 12: Siste linje: kontroll. Egen undersøkelse, fra spørsmål til framlegg. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, VANN, RUST, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, seri2, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande, struk } = BOKER["kjemi-2"].v;
const sekk = (x, y) => P(`M${x - 62} ${y}q-14 -70 0 -142q62 -16 124 0q14 72 0 142q-62 12 -124 0Z`, "#e9eef1", 3) + strek(`M${x - 60} ${y - 128}q60 -14 120 0`, "#8fa2ad", 2.4) + strek(`M${x - 60} ${y - 12}q60 12 120 0`, "#8fa2ad", 2.4) + R(x - 44, y - 104, 88, 62, "#cfe3ef", 4, 1.6) + TX(x, y - 78, "KALK-", { s: 18, f: MORK }) + TX(x, y - 56, "SALPETER", { s: 16, f: MORK });
const toslag = () => fig(640, 268, R(4, 4, 632, 260, "#f3f0e8", 7, 0) + R(4, 206, 632, 58, "#cbb48d", 0, 0) + tonne(140, 216, .92) + sekk(500, 214) + TX(320, 118, "samme stoff?", { s: 27, f: ROD }) + strek("M222 136H418", ROD, 3) + P("M222 136l14 -8v16Z M418 136l-14 -8v16Z", ROD, 0) + TX(140, 246, "Rjukan, 1928", { s: 20 }) + TX(500, 246, "butikken, i dag", { s: 20 }), "En tretønne med norgesalpeter fra 1928 og en plastsekk med kalksalpeter fra i dag. Mellom dem står det: samme stoff?", 640);
const trakt = () => { const l = [["«Er gammel gjødsel bedre enn ny?»", 600, "#f1c0b3", "kan ikke måles"], ["«Er det det samme stoffet?»", 500, "#f6dfa4", "bedre, men hvordan?"], ["«Har dagens kalksalpeter like mye\nkalsium som ren Ca(NO₃)₂·2H₂O?»", 420, "#cfe5c5", "kan avgjøres på en dag"]]; let y = 6; return fig(640, 318, l.map(([a, b, f, u], i) => { const n = a.split("\n").length, h = 66 + (n - 1) * 22, Y = y; y += h + 26; return R(20, Y, 600, h, f, 9, 2) + TX(320, Y + 28, a, { s: 20, f: MORK }) + TX(320, Y + h - 12, u, { s: 17.5, v: 500, f: "#4a4438" }) + (i < 2 ? pil(320, Y + h + 3, 320, Y + h + 23, S, 3.4) : ""); }).join(""), "Et spørsmål som strammes inn i tre trinn til det kan måles", 640); };
const linje = () => { const X = v => 60 + (v - 16) * 104, m = (v, t, y, f) => strek(`M${X(v)} ${y + 8}V196`, f, 2.6, 'stroke-dasharray="6 5"') + C(X(v), 196, 7, f, 2) + TX(X(v), y, t, { s: 17.5, f }); return fig(640, 268, R(X(18.3), 34, X(18.7) - X(18.3), 162, "#cfe5c5", 0, 0) + strek(`M${X(16)} 196H${X(21.3)}`, S, 2.6) + seri(6, i => strek(`M${X(16 + i)} 196v10`, S, 2) + TX(X(16 + i), 226, String(16 + i), { s: 18, v: 500 })) + TX(X(18.6), 260, "prosent kalsium", { s: 19 }) + m(16.97, "med 4 H₂O", 142, GRA) + strek(`M${X(18.37)} 150V196`, ORANSJE, 2.6, 'stroke-dasharray="6 5"') + C(X(18.37), 196, 7, ORANSJE, 2) + TX(X(18.37) - 14, 118, "med 3 H₂O", { s: 17.5, f: "#b85f12", a: "end" }) + strek(`M${X(18.37) - 50} 124L${X(18.37)} 150`, ORANSJE, 2) + m(20.03, "med 2 H₂O", 142, BLA) + strek(`M${X(18.54)} 150V196`, LILLA, 2.6, 'stroke-dasharray="6 5"') + C(X(18.54), 196, 7, LILLA, 2) + TX(X(18.54) + 14, 88, "dobbeltsalt", { s: 17.5, f: LILLA, a: "start" }) + strek(`M${X(18.54) + 46} 94L${X(18.54)} 150`, LILLA, 2) + TX(X(18.5), 24, "målt: 18,5 ± 0,2", { s: 19.5, f: GRONN }), "Målt kalsiuminnhold 18,5 pluss minus 0,2 prosent sammenlignet med fire mulige stoffer: med fire vann 17,0, med tre vann 18,4, med to vann 20,0 og dobbeltsalt med ammoniumnitrat 18,5", 640); };
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 12 SISTE LINJE: KONTROLL ==================== */
{ navn: "Siste linje: kontroll", f: toslag(),
  laer: ["gjøre noe du lurer på om til en problemstilling som kan undersøkes", "planlegge metode, paralleller, kontroll og sikkerhet", "behandle data og oppgi usikkerhet", "drøfte hva funnene viser, og hva de ikke viser", "legge fram en undersøkelse kort og ærlig, og vurdere andres"],
  inn: [
    `Den siste linjen på fraktbrevet er tom. Der skulle det stått hvem som hadde kontrollert innholdet. Julie og Ravn har fulgt tønna i elleve kapitler, og de har stolt på det som sto trykt på den. Det er på tide å sjekke.

En ekte tønne har de ikke. Men i hagebutikken står det fortsatt sekker merket «kalksalpeter», laget av etterkommeren til det samme selskapet. Er det det samme stoffet?

Dette kapitlet er annerledes enn de andre. Det finnes ingen fasit bakerst for din egen undersøkelse. Først går vi gjennom hvordan du planlegger, og så følger vi Julie og Ravn hele veien, med bomturene.`
  ],
  del: [
  { navn: "Fra undring til plan", ferd: ["kj2-undersokelse"], km: "KM6210 KM6221 KM6222", antall: [1, 1, 1, 1, 1], inn: [
    `### Et spørsmål som kan besvares

De fleste undersøkelser strander på spørsmålet, ikke på laben. «Er sjokolade sunt?» kan ikke undersøkes. «Er plast farlig?» kan heller ikke det. En god problemstilling er så smal at du ser for deg tabellen den skal ende i.`,
    { f: trakt(), t: "Spørsmålet til Julie og Ravn på vei nedover i trakten." },
    `Tre spørsmål avslører om du er i mål: Hva skal jeg **endre** eller sammenligne? Hva skal jeg **måle**? Hvilket resultat ville fått meg til å **skifte mening**? Kan du ikke svare på det siste, har du ikke en undersøkelse. Du har en demonstrasjon.

**Hypotesen** er svaret du tror på, med en kjemisk begrunnelse. «Jeg tror C-vitaminet forsvinner» er en gjetning. «Jeg tror det forsvinner fortere jo varmere det er, fordi oksidasjon har en aktiveringsenergi» er en hypotese. Den kan slås i hjel, og det er det som gjør den nyttig.

Problemstillingen kan også være **teoretisk**. Da er dataene andres: artikler, tabeller, databaser. Kravene er de samme. Du må si hvordan du valgte kildene, og du må lete like hardt etter dem som sier deg imot.

### Tre slags variabler

- Den **uavhengige** variabelen endrer du med vilje.
- Den **avhengige** måler du.
- De **kontrollerte** holder du like, ellers vet du ikke hva som virket.

I tillegg trenger du en **kontroll**: en prøve der du vet svaret, eller der ingenting er gjort. Får du feil svar på den, er det metoden det er noe galt med.`,
    { tab: [["Du lurer på", "Kan gjøres til", "Metode"], ["Forsvinner C-vitamin når jus står åpen?", "mg C-vitamin i jus etter 0, 1, 3 og 7 dager", "titrering med jod"], ["Er kaffe sterkere enn te?", "mg koffein per dL etter 1, 3 og 5 minutter", "kromatografi"], ["Virker rustvern?", "masse Fe tapt med og uten sink etter 14 dager", "veiing, kontroll"], ["Er havredrikk bedre for klimaet?", "kg CO₂-ekv per gram protein i fem kilder", "teoretisk"]], t: "Noen steder å begynne. Lag helst din egen." },
    { eks: "«Hjelper det å koke brokkoli kort for å beholde C-vitaminet?» Gjør spørsmålet om til en plan med variabler, paralleller og kontroll.", navn: "Fra kjøkken til lab", los: ["**Problemstilling:** Hvordan avhenger innholdet av C-vitamin i brokkoli (mg per 100 g) av koketiden?", "**Uavhengig:** koketid 0, 2, 5 og 10 minutter. **Avhengig:** C-vitamin målt ved titrering med jod. **Kontrollert:** samme brokkoli, like store biter, like mye vann, samme temperatur.", "**Paralleller:** tre prøver av hver tid. Det gir tolv titreringer, og det er mulig på en dag.", "**Kontroll:** en løsning med kjent mengde C-vitamin titreres først og sist.", "**Det som er lett å glemme:** kokevannet. Er C-vitaminet brutt ned, eller bare flyttet? Titreres vannet også, kan to forklaringer skilles.", "**Resultat som ville endret meningen vår:** like mye C-vitamin etter 10 minutter som etter 0."] },
    `### Før du tar på frakken

Lag en **risikovurdering**: hvilke stoffer, hvilke faresetninger, hva som kan gå galt, hva du gjør da, og hvor avfallet skal. Læreren må godkjenne den før du begynner. Velg den minste mengden og den svakeste løsningen som gir svar.

Gjør et **forforsøk** med én prøve. Det tar en halvtime og sparer deg for en uke. Bruker titreringen 3 mL, får du stor usikkerhet, og bruker den 60 mL, må du fylle byretten på nytt. Da endrer du konsentrasjonen *før* den ordentlige runden.

Skriv alt i **labjournalen** med en gang, med dato, også det som gikk galt. Tall på løse lapper blir borte, og de du husker, er alltid litt penere enn de du målte.

### Kilder

Kjemi på nett er alt fra fagartikler til reklame. Spør hvem som har skrevet det, hvordan de vet det, og hvem som har noe å tjene. Et tall uten kilde er et rykte. Bruker du hjelp av kunstig intelligens, må du kontrollere det den sier, og skrive hva du brukte den til. Læreren din sier hva som er lov.`,
    { feil: "Forsøket mislyktes, for hypotesen stemte ikke.", rett: "Et forsøk mislykkes når det *ikke kan gi svar*, for eksempel fordi kontrollen var gal. Et klart nei til hypotesen er et resultat. Det er til og med ofte mer interessant enn et ja." }
  ], oppg: [
    { grad: 1, sp: "Hva er uavhengig og avhengig variabel?\na) Hvor mye gass utvikles når kalk får syre av ulik konsentrasjon?\nb) Hvordan påvirker temperaturen løseligheten til KNO₃?", svar: "a) Uavhengig: konsentrasjonen av syren. Avhengig: volum gass (per tid). b) Uavhengig: temperaturen. Avhengig: gram løst per 100 g vann." },
    { grad: 2, sp: "Stram inn spørsmålene slik at de kan undersøkes på to dager.\na) Er energidrikk skadelig?\nb) Hvilken såpe er best?", svar: "a) For eksempel: Hvor mange mg koffein er det per boks i tre merker, og stemmer det med etiketten? b) For eksempel: Hvor mye fett fjerner 1,0 g av tre såper fra en flekk på 0,50 g smør ved 40 °C?" },
    { grad: 3, sp: "En gruppe vil finne ut om sinkbelegg hindrer rust. De legger en galvanisert spiker i saltvann ved 20 °C og en vanlig i ferskvann ved 5 °C. Finn feilene, og lag en bedre plan med fire glass.", svar: "To ting er endret i tillegg til sinken: salt og temperatur. Bedre: galvanisert og vanlig spiker i saltvann, og galvanisert og vanlig i ferskvann, alle ved 20 °C og med like mye vann. Ta minst tre paralleller, og vei før og etter." },
    { grad: 3, sp: "Hvilken metode ville du valgt, og hvorfor?\na) mengden klorid i sjøvann\nb) om en krem inneholder paraben\nc) hvor mye jern det er i en jerntablett", svar: "a) Felling og titrering med AgNO₃ (eller ledningsevne). b) Kromatografi (HPLC eller TLC) mot et kjent stoff. c) Redokstitrering med permanganat, eller fotometri med et fargestoff." },
    { grad: 4, sp: "En elev vil undersøke om te med melk har mindre antioksidanter enn te uten. Hen finner tre artikler: én sier ja, én nei og én «det kommer an på». \na) Hvordan bør artiklene brukes i innledningen?\nb) Hva kan forklare at de spriker?\nc) Foreslå en egen måling som bidrar med noe nytt, og ikke bare en fjerde stemme.", svar: "a) Alle tre må nevnes, med hva de gjorde. Å velge den som passer, er juks. b) Ulik te, trekketid, melkemengde, målemetode og hva de kaller antioksidant. c) For eksempel: varier *bare* melkemengden i seks trinn med samme te og metode, og se om det er en sammenheng, i stedet for å måle med og uten." },
    { grad: 5, sp: "Skriv en plan på én side for en undersøkelse du faktisk kunne gjort på skolen. Den skal ha problemstilling, hypotese med kjemisk begrunnelse, variabler, metode med mengder, paralleller, kontroll, risiko og avfall, og en tom tabell for resultatene. Avslutt med hvilket resultat som ville fått deg til å skifte mening.", svar: "Bruk sjekklisten i kapitlet. Den vanligste mangelen er at hypotesen ikke har noen begrunnelse, og at det ikke er sagt *hvor mye* av noe som skal brukes. Bytt plan med en medelev og prøv å utføre den andres på papiret uten å spørre. Alt du må spørre om, mangler." }
  ] },
  { navn: "Er det det samme stoffet?", ferd: [], km: "KM6210 KM6221 KM6222", antall: 0, inn: [
    `Her er undersøkelsen til Julie og Ravn, fra begynnelse til slutt. Måletallene er laget for denne boka, men de passer med det som står på varedeklarasjonen til slik gjødsel i dag.

### Problemstillingen

*Er kalksalpeter fra butikken det samme stoffet som det som lå i tønna fra Rjukan?*

På tønna sto det 14 % nitrogen. I kapittel 1 regnet vi ut at det passer med kalsiumnitrat med to krystallvann, $\\text{Ca(NO}_3)_2 \\cdot 2\\,\\text{H}_2\\text{O}$. Det stoffet inneholder 20,0 % kalsium. **Hypotesen** er at butikkvaren har det samme. Måler de 20,0 %, er hypotesen styrket. Måler de noe annet, er den felt.

Ravn foreslo å måle nitrogenet direkte. Julie fant ut at det krevde et apparat de ikke hadde. Kalsium kan titreres.

### Metoden

Stoffet **EDTA** griper om Ca²⁺ i forholdet 1 : 1 og holder så hardt at det tar kalsiumet fra indikatoren. Da skifter fargen fra vinrød til blå. Ved pH over 12 er eventuelt magnesium felt som Mg(OH)₂ og forstyrrer ikke.`,
    { gjor: `**På skolen med lærer.** Kalsium i gjødsel.

1. Vei nøyaktig inn omtrent 2,0 g gjødsel. Løs i vann, fyll målekolben til 250 mL.
2. Pipetter ut 25,00 mL. Tilsett 25 mL vann og NaOH-løsning til pH er over 12. Læreren har kontrollert konsentrasjonen.
3. Tilsett en liten spatelspiss indikator for kalsium.
4. Titrer *straks* med 0,0500 mol/L EDTA til blått.
5. Tre uttak av hver løsning, og tre innveiinger.

**Risiko:** NaOH er etsende: briller og hansker. Får du det på huden eller i øynene, skyll straks og lenge, minst 30 minutter for øyne, og ring 113 eller Giftinformasjonen (22 59 13 00). Gjødselen kan skade øynene og må holdes unna alt som brenner. **Avfall:** Løsningene samles og nøytraliseres. De skal ikke i en bekk.`, navn: "Titrering med EDTA" },
    { tab: [["Innveid", "EDTA, tre uttak (mL)", "Snitt", "Ca"], ["2,004 g", "18,50 · 18,55 · 18,50", "18,52", "18,5 %"], ["1,987 g", "18,35 · 18,30 · 18,35", "18,33", "18,5 %"], ["2,011 g", "18,60 · 18,55 · 18,60", "18,58", "18,5 %"]], t: "Resultatene. Kontrollen, en løsning med kjent kalsium, ga riktig svar innen 0,3 %." },
    { eks: "Regn ut kalsiuminnholdet i den første prøven, og anslå usikkerheten.", navn: "Fra byrette til prosent", los: ["**EDTA:** 18,52 mL · 0,0500 mol/L = 0,926 mmol. Forholdet er 1 : 1, så det er 0,926 mmol Ca²⁺ i uttaket.", "**Hele kolben** er ti ganger så stor: 9,26 mmol.", "**Masse:** 9,26 mmol · 40,08 g/mol = 371 mg. **Andel:** 0,371 : 2,004 = 18,5 %.", "**Usikkerhet:** byrette 0,05 av 18,5 mL (0,3 %), EDTA-løsningen 0,4 %, pipette, kolbe og vekt omtrent 0,1 % hver. Legger vi dem sammen, blir det omtrent 1 %, altså 0,2 prosentpoeng.", "**Svar:** 18,5 ± 0,2 %."] },
    `### Den første drøftingen, og hvorfor den ikke holdt

20,0 ligger langt utenfor 18,5 ± 0,2. Hypotesen er felt. Ravn var fornøyd og ville skrive: «Dagens gjødsel er kalsiumnitrat med tre krystallvann, for da blir det 18,4 %.»

Julie var ikke like sikker. Hun regnet på et stoff til. På varedeklarasjonen sto det at litt av nitrogenet var *ammonium*. Et dobbeltsalt av fem Ca(NO₃)₂, ett NH₄NO₃ og ti vann gir 18,5 % kalsium. Begge stoffene ligger innenfor det de har målt.`,
    { f: linje(), t: "Målingen (grønt felt) sammenlignet med fire mulige stoffer. To av dem passer." },
    `Én måling kan altså ikke avgjøre det. De trengte en ny metode som svikter på en *annen* måte. Ammonium er lett å avsløre: Med en sterk base blir det til ammoniakk, og den løfter fuktig rødt lakmuspapir til blått.

$$\\text{NH₄⁺(aq) + OH⁻(aq) }$$ $$\\text{ → NH₃(g) + H₂O(l)}$$

Læreren løste en liten prøve i vann, tilsatte NaOH og varmet forsiktig i avtrekk. Papiret over ble blått. Et kontrollrør med rent kalsiumnitrat ga ingenting. Da de tenkte seg om, skjønte de også hvorfor det hadde luktet svakt av salmiakk under titreringen.`,
    `### Konklusjonen

*Nei. Kalksalpeter fra butikken er ikke det samme stoffet som i tønna. Den inneholder 18,5 ± 0,2 % kalsium, mot 20,0 % i kalsiumnitrat med to krystallvann, og den inneholder ammonium. Resultatene passer med et dobbeltsalt med ammoniumnitrat. Vi har ikke målt nitrogenet, og vi har bare undersøkt én sekk.*

Legg merke til ordene *passer med*. De har ikke bevist formelen. Og de har ikke undersøkt tønna. At det ikke var ammonium i den, slutter de av måten den ble laget på: I lysbuen finnes det ingen vei til ammonium.`,
    { les: "Middels drøfting", tekst: `Resultatet ble 18,5 %, og det skulle vært 20,0 %. Det kan skyldes feilkilder, for eksempel at vi leste av feil på byretten, eller at vekten ikke var nøyaktig. Hvis vi hadde gjort det mer nøyaktig, hadde vi kanskje fått 20,0 %. Vi fant også ammonium. Alt i alt gikk forsøket bra.` },
    { les: "God drøfting", tekst: `Avviket fra 20,0 % er 1,5 prosentpoeng, sju ganger så stort som usikkerheten vår. Avlesning og vekt kan ikke forklare det. En mulig systematisk feil er at gjødselen har trukket til seg vann etter at sekken ble åpnet. Det måtte i så fall vært 8 gram per 100 gram, og da ville pulveret vært vått. Vi mener derfor at stoffet er et annet. Ca-målingen alene kan ikke skille mellom tre krystallvann og et dobbeltsalt, men den blå fargen på lakmuspapiret taler for det siste. Et neste skritt ville vært å varme en innveid prøve til den er tørr, og måle vannet for seg.` },
    `Den middels drøftingen bruker «feilkilder» som en unnskyldning. Den spør ikke om de er *store nok*. Den gode regner på det, foreslår en konkret systematisk feil og viser hvorfor den ikke holder. Den sier også hva målingen ikke kan avgjøre.`
  ], oppg: [
    { grad: 1, sp: "Hvorfor tok Julie og Ravn tre innveiinger og ikke bare tre titreringer av samme løsning?", svar: "Tre titreringer viser bare hvor jevnt de titrerer. Feil i veiing og fortynning ville vært like i alle tre. Med nye innveiinger blir også de med i spredningen." },
    { grad: 2, sp: "Regn ut kalsiuminnholdet i Ca(NO₃)₂ · 4H₂O (236,2 g/mol). Hvor mange mL EDTA ville de brukt med 2,000 g?", svar: "40,08 : 236,2 = 17,0 %. 2,000 g : 10 · 0,170 = 33,9 mg = 0,847 mmol. 0,847 : 0,0500 = 16,9 mL." },
    { grad: 3, sp: "I noen oppskrifter brukes en bufferløsning av ammoniakk og ammoniumklorid til å holde pH 10 ved EDTA-titrering.\na) Hva ville det ødelagt i denne undersøkelsen?\nb) Hva må du alltid gjøre med en prøve på et stoff før du sier at det er i gjødselen?", svar: "a) Prøven på ammonium ville alltid blitt positiv hvis den ble gjort på den titrerte løsningen. b) Ta en frisk prøve, og lag en blindprøve med de samme kjemikaliene uten gjødsel." },
    { grad: 3, sp: "Dobbeltsaltet er 5 Ca(NO₃)₂ · NH₄NO₃ · 10 H₂O, M = 1080,7 g/mol.\na) Regn ut masseprosent nitrogen.\nb) Hvor stor del av nitrogenet er ammonium?\nc) Sammenlign med tønna. Hvor mye mer nitrogen er det i 100 kg?", svar: "a) 12 N: 12 · 14,01 : 1080,7 = 15,6 %. b) Én av tolv: 8,3 % (1,3 % av massen). c) 15,6 kg mot 14 kg: 1,6 kg mer." },
    { grad: 4, sp: "Julie foreslår å varme gjødselen til 200 °C for å måle krystallvannet. Læreren sier nei.\na) Hva inneholder prøven som gjør dette til en dårlig idé?\nb) Foreslå en tryggere måte å finne vanninnholdet på, eventuelt ved å regne.\nc) Hvorfor er det en styrke, og ikke en svakhet, at planen måtte endres?", svar: "a) Ammoniumnitrat, som er et oksidasjonsmiddel og kan spaltes farlig når det varmes. b) Tørking ved lav temperatur i tørkeskap eller over tørkemiddel til konstant masse, eller å måle Ca, NH₄⁺ og NO₃⁻ og regne vannet som resten. c) Risikovurderingen gjorde jobben sin før noen kom til skade." },
    { grad: 5, sp: "Du får bruke én dag til for å gjøre konklusjonen sterkere. Velg mellom:\n(1) ti titreringer til av samme sekk,\n(2) tre titreringer av hver av tre andre sekker, og\n(3) en ny metode som måler nitrat.\nRanger dem, og begrunn med hva hver av dem kan og ikke kan fortelle.", svar: "Et mulig svar: (3) først, for den prøver hypotesen om dobbeltsalt på en uavhengig måte (nitrat- og ammoniumandelen). Så (2), for den sier om funnet gjelder mer enn én sekk. (1) sist, for den gjør en tilfeldig usikkerhet som alt er liten, enda mindre, og oppdager ingen systematiske feil. En annen rekkefølge kan også forsvares hvis problemstillingen er «gjelder det alle merker?»." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6210 KM6221 KM6222", antall: 0, inn: [
    `En undersøkelse er ikke ferdig før noen andre har forstått den. På muntlig-praktisk eksamen, i standpunktsamtaler og i arbeidslivet er det framlegget folk møter, ikke de seks timene på laben.

### Fem minutter

De fleste legger fram i den rekkefølgen de gjorde ting. Det er den kjedeligste rekkefølgen som finnes. Prøv denne:`,
    { tab: [["Minutt", "Hva", "Til Julie og Ravn"], ["0–1", "spørsmålet og svaret", "Nei, det er et annet stoff."], ["1–2", "metoden, kort", "EDTA griper Ca²⁺ én til én."], ["2–3", "én god figur", "tallinjen med det grønne feltet"], ["3–4", "hvor sikre er vi?", "± 0,2, to metoder, én sekk"], ["4–5", "kjemien bak, og neste skritt", "ammonium, og hvor det kommer fra"]] },
    `Med svaret først vet tilhørerne hva de skal se etter. En figur skal ha navn og enhet på aksene, og den skal kunne leses fra bakerste rad. Tabellen med alle tallene ligger klar hvis noen spør. Øv høyt med klokke. De som går over tiden, er nesten alltid de som begynte med teorien.

### Å svare på spørsmål

Det kommer spørsmål du ikke vet svaret på. «Det har vi ikke undersøkt, men vi kunne ha gjort det slik …» er et sterkt svar. «Det er sikkert på grunn av feilkilder» er et svakt.`,
    { eks: "En gruppe legger fram: «Vi undersøkte om dyrt vaskemiddel er bedre enn billig. Vi vasket en T-skjorte med hvert. Den dyre ble renere. Derfor er dyrt vaskemiddel bedre.» Vurder undersøkelsen med tre innvendinger, og foreslå én endring som hjelper mest.", navn: "Å lese andres forsøk", los: ["**Ingen paralleller:** Én skjorte av hver. Flekkene kan ha vært ulike.", "**Avhengig variabel er ikke målt:** «Renere» er en mening. Det trengs et tall, for eksempel lysheten på et bilde tatt under samme lys, eller masse fett igjen.", "**Ingen kontroll:** En skjorte vasket i bare vann ville vist hvor mye vaskemiddelet i det hele tatt betyr.", "**Konklusjonen er for vid:** To produkter kan ikke si noe om *alle* dyre og billige.", "**Viktigste endring:** Standard flekk (samme masse smør på like stoffbiter), fem biter per middel og fem i rent vann, og veiing før og etter. Da blir de andre innvendingene også mindre."] },
    `### To svar på samme spørsmål

*«Hvor sikker er dere på resultatet?»*`,
    { les: "Middels svar", tekst: `Vi er ganske sikre, for vi gjorde det tre ganger og fikk nesten likt hver gang. Men det kan selvfølgelig være feilkilder.` },
    { les: "Godt svar", tekst: `De tre innveiingene ga det samme innenfor 0,03 prosentpoeng, så presisjonen er god. Det sier ikke at svaret er riktig. Derfor titrerte vi også en løsning med kjent kalsium, og den traff innen 0,3 %. Den største enkeltfeilen vi kjenner, er konsentrasjonen av EDTA. Vi regner med 0,2 prosentpoeng til sammen. Vi er sikre på at det ikke er 20 %. Vi er mindre sikre på *hvilket* stoff det er, for to forklaringer passer med kalsiumtallet, og det er bare ammoniumprøven som skiller dem.` },
    `Det første svaret blander presisjon og nøyaktighet. Tre like svar kan være tre like gale. Det andre skiller mellom de to, viser til en kontroll og sier hva de er sikre på og hva de ikke er sikre på. Slik snakker folk som kan faget.

### Fire feller

- **Å rydde i dataene.** Et punkt som ikke passer, skal være med, og det skal sies hva du tror.
- **Å bruke for mange siffer.** 18,5167 % er ikke mer nøyaktig enn 18,5. Det er bare lengre.
- **Å si «bevist».** Målinger støtter, svekker eller feller.
- **Å skrive om feilkilder uten retning.** Si om feilen gjør svaret *for høyt* eller *for lavt*, og omtrent hvor mye.

### En oppgave, tatt sakte

*«Fire paralleller gir 4,12, 4,15, 4,13 og 4,61 mg/L. Hva er resultatet?»*

**Se først:** Tre er like, én er langt unna. **Ikke stryk den ennå.** Let i journalen. Står det at den prøven ble sølt, kan den tas ut, og grunnen skal skrives. **Finner du ingen grunn:** Mål en femte og en sjette. **Kan du ikke det:** Oppgi alle fire, og bruk medianen, 4,14 mg/L, som er lite følsom for ett rart tall. Skriv at én måling avvek, og at du ikke vet hvorfor. **Det du aldri gjør:** later som om det bare var tre.

### Fraktbrevet

Tolvte linje: undersøkt av Julie og Ravn. Fraktbrevet er fullt.

Men undersøkelsen deres etterlot et nytt spørsmål. Tønna fra 1928 skal etter alt å dømme ikke ha inneholdt ammonium, for lysbuen lager ikke ammoniakk. Dagens sekk gjør det. Et sted på veien har altså noe skiftet, ikke bare emballasjen. Nitrogenet i sekken er ikke kommet inn i den samme veien. Hvilken vei det var, og hva den koster, er det siste som gjenstår.`
  ], oppg: [
    { grad: 1, sp: "Er det en systematisk eller en tilfeldig feil, og gjør den svaret for høyt eller for lavt?\na) Målekolben ble fylt litt over merket.\nb) Byretten hadde en luftboble i tuten som forsvant under titreringen.", svar: "a) Systematisk for den kolben: Løsningen blir tynnere, uttaket inneholder mindre, og svaret blir for lavt. b) Avlest volum blir større enn det som kom i kolben: for høyt." },
    { grad: 2, sp: "Skriv om til riktig antall siffer: (12,3456 ± 0,1) %, og (0,048213 ± 0,002) mol/L.", svar: "(12,3 ± 0,1) % og (0,048 ± 0,002) mol/L." },
    { grad: 3, sp: "En plakat har en graf uten enheter, der y-aksen begynner på 95 og går til 100. Søylene viser 96, 97 og 99. Overskriften er «Enorm forskjell!». Hva er galt, og hvordan ville du tegnet den?", svar: "Aksen er kuttet, så små forskjeller ser store ut, og enhet mangler. Forskjellen er tre av hundre. Tegn fra null, eller bruk punkter med usikkerhet og si tydelig at aksen er kuttet. Uten usikkerhet kan vi ikke vite om forskjellen er større enn spredningen." },
    { grad: 3, sp: "Lag et sammendrag på høyst 60 ord av undersøkelsen til Julie og Ravn. Det skal ha spørsmål, metode, tall med usikkerhet og konklusjon.", svar: "For eksempel: «Vi undersøkte om kalksalpeter fra butikken er samme stoff som norgesalpeter fra Rjukan. Titrering med EDTA ga 18,5 ± 0,2 % kalsium, mot 20,0 % i kalsiumnitrat med to krystallvann. En prøve med base viste ammonium. Dagens gjødsel er altså et annet stoff, og resultatet passer med et dobbeltsalt med ammoniumnitrat. Bare én sekk ble undersøkt.»" },
    { grad: 4, sp: "En kosttilskuddsfirma viser til «en klinisk studie» der 12 personer følte seg bedre etter fire uker.\na) Hvilke fire spørsmål ville du stilt?\nb) Hva er forskjellen på at to ting skjer samtidig, og at den ene er årsak til den andre?\nc) Hva slags studie ville overbevist deg mer?", svar: "a) Var det en gruppe som fikk narretabletter? Visste deltakerne hva de fikk? Hvordan ble «bedre» målt? Hvem betalte? b) De tolv kan ha blitt bedre av seg selv, av årstiden eller av forventning. c) Mange deltakere, tilfeldig fordelt i to grupper, der verken de eller forskerne vet hvem som får hva, og der resultatet er gjentatt av andre." },
    { grad: 5, sp: "Du er medelev og skal vurdere undersøkelsen til Julie og Ravn. Skriv en tilbakemelding på omtrent 120 ord med to ting som er godt gjort, to som kunne vært bedre, og ett spørsmål de ikke har svart på.", svar: "Godt: kontroll med kjent løsning, to uavhengige metoder, ærlig konklusjon. Kan bli bedre: bare én sekk, ammonium er bare påvist og ikke målt, nitrogenet er ikke målt, og sammenligningen med tønna bygger på regning og ikke på en prøve. Et ubesvart spørsmål: Hvor mye vann er det egentlig i gjødselen? Tilbakemeldingen skal være så konkret at de vet hva de kan gjøre i morgen." }
  ] }
  ],
  sam: [
    "En **problemstilling** er god når du kan se for deg tabellen, og vet hvilket resultat som ville fått deg til å skifte mening.",
    "Endre én ting, hold resten likt, og ha alltid en **kontroll** og **paralleller**.",
    "Presisjon er at målingene ligner hverandre. Nøyaktighet er at de er riktige. Bare en kontroll avslører det siste.",
    "Når to forklaringer passer, trengs en ny metode, ikke flere målinger av den gamle.",
    "En feilkilde skal ha retning og størrelse.",
    "Legg fram svaret først, vis én god figur, og si hva du ikke vet."
  ], samf: fraktbrev(12) }
]];
}
