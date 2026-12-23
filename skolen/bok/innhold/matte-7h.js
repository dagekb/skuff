/* Matte 7, kapittel 8: Økonomi. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, linjedia, soyledia, pilpar, forklart, MESS, MESSM, STAAL, BLEKK, PAPIR } = BOKER["matte-7"].h;
// Prislapp på en vare
const lapp = (x, y, navn, mengde, pris, f = "gul") => R(x, y, 132, 86, "#fff", { k: BLEKK, w: 2.4, r: 8 }) + R(x, y, 132, 26, f, { k: BLEKK, w: 2.4, r: 8, o: .8 }) + F.tx(x + 66, y + 18, navn, { s: 14, f: BLEKK, v: 800 }) + F.tx(x + 66, y + 52, pris, { s: 22, f: "#c8321f", v: 800 }) + F.tx(x + 66, y + 74, mengde, { s: 14, f: BLEKK });
// Gammelt bilag
const bilag = l => svg(460, 34 + l.length * 25, `<path d="M4 6H452L456 ${28 + l.length * 25}H8z" fill="${PAPIR}" stroke="${BLEKK}" stroke-width="2"/><path d="M4 6L30 6L4 30z" fill="#d9c9a0" stroke="${BLEKK}" stroke-width="1.6"/>` + l.map((r, i) => { const y = 34 + i * 25, [a, b, k] = r; return `<text x="38" y="${y}" font-size="15" font-family="Georgia, serif" font-weight="${k ? 700 : 400}" fill="#3a2c18">${a}</text>` + (b ? `<text x="430" y="${y}" font-size="15" font-family="Georgia, serif" font-weight="${k ? 700 : 400}" text-anchor="end" fill="#3a2c18">${b}</text>` : ""); }).join(""), "Et gammelt bilag fra 1976: " + l.map(r => r.join(" ")).join(". "), 480);
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Økonomi",
  f: svg(640, 262, `<rect width="640" height="262" rx="12" fill="#d9c7a3"/><rect y="196" width="640" height="66" fill="#8a6a43"/>` + [0, 1, 2, 3, 4, 5].map(i => R(24 + i * 34, 22, 28, 88, ["#6b4426", "#2f5b4f", "#7a2f2a", "#33456f", "#6b4426", "#5d4a7a"][i], { k: BLEKK, w: 2 }) + F.tx(38 + i * 34, 60, String(1972 + i), { s: 11, f: "#f6ecd2" })).join("") + R(14, 110, 226, 10, "#5b391f", { k: BLEKK, w: 2 }) + G(330, 132, 1, `<g transform="rotate(-5)">` + R(-70, -84, 160, 150, PAPIR, { k: BLEKK, w: 2.4 }) + F.tx(10, -56, "REGNSKAP 1976", { s: 15, f: BLEKK, v: 800 }) + [0, 1, 2, 3, 4].map(i => `<path d="M-54 ${-34 + i * 20}h${[78, 60, 88, 70, 40][i]}M62 ${-34 + i * 20}h18" stroke="#8a6f45" stroke-width="3"/>`).join("") + `</g>`) + G(500, 128, 1, `<g transform="rotate(4)">` + R(-52, -72, 104, 144, "#3a4152", { k: BLEKK, w: 3, r: 8 }) + R(-42, -62, 84, 30, "#cfe3c9", { k: BLEKK, w: 2, r: 4 }) + F.tx(36, -40, "8075", { s: 20, f: BLEKK, a: "end", v: 800 }) + [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => R(-42 + i * 22, -22 + j * 22, 17, 16, i === 3 ? "#e2b34c" : "#eef0f4", { k: BLEKK, w: 1.4, r: 3 })).join("")).join("") + `</g>`) + [[596, 214], [580, 206], [610, 200]].map(q => `<ellipse cx="${q[0]}" cy="${q[1]}" rx="17" ry="8" fill="${MESS}" stroke="${MESSM}" stroke-width="2.4"/>`).join(""), "Et arkiv med gamle permer. På bordet ligger et regnskap fra 1976, en kalkulator og noen mynter", 640),
  laer: ["Gjøre overslag som er trygge nok, og vurdere om en modell er god", "Sammenligne priser med kilopris og andre enhetspriser", "Sette opp budsjett og regnskap, også i regneark", "Regne med rente og valuta"],
  inn: [
`Kulda, pendelen og vinden er strøket. Igjen står et feil hjul, og at noen gjorde noe med vilje i 1976. Og så er det Anton, som sier at det ikke er noe i veien. Da må de finne ut hva som skjedde i jubileumsåret. Og den beste måten å finne ut hva folk har gjort, er å se hva de har **betalt** for.

I kjelleren på rådhuset ligger regnskapene. Terje låser opp og lar dem bla. Samtidig har han en sak han må ha hjelp til selv. Kommunestyret skal velge mellom to tilbud 29. oktober, og han vil ha noen til å regne over dem.`
  ],
  del: [
  { navn: "Overslag og modeller", ferd: ["m7-overslag"], km: "KM13295", antall: 1,
    inn: [
`Vetle skal kjøpe inn til vaffelsalget og har 400 kr. Han står med varene i handlekurven: egg til 47,90, mel til 32,50, melk til 43,80, smør til 68,90 og syltetøy til 39,90. Holder det?

Her trenger han ikke svaret på øret. Han trenger å vite at pengene **rekker**. Da runder han prisene **opp**: 50 + 35 + 45 + 70 + 40 = 240 kr. Det blir helt sikkert ikke mer, så han har minst 160 kr igjen.

### Rund av til den trygge siden

- **Utgifter** runder du opp. Da får du ingen ubehagelig overraskelse.
- **Inntekter** runder du ned. Da regner du ikke med penger som kanskje ikke kommer.
- Skal du bare vite **omtrent** hvor mye det blir, runder du til nærmeste. Da jevner feilene seg ut.

Runder du begge tallene opp i et gangestykke, kan feilen bli stor. 24 · 37 er 888. Med 30 · 40 får du 1200. Rund heller den ene opp og den andre ned: 25 · 36 = 900.`,
      { eks: "Trappa har 112 trinn, og de skal legge sklisikker tape på hvert trinn. Et trinn er 87 cm bredt. Tapen selges i ruller på 25 m. Hvor mange ruller trenger de, omtrent?", los: ["Vi må ha nok, så vi runder opp: 112 · 87 cm er mindre enn 115 · 90 cm.", "115 · 0,90 m = 103,5 m. Det er litt mer enn fire ruller, altså **fem ruller**.", "Nøyaktig: 112 · 0,87 = 97,44 m. Da holder det med fire ruller, men bare 2,5 m til overs. Klipper de feil tre ganger, er det slutt. Fem er et klokt valg."] },
`### En modell er en forenkling

Kommunen skal velge. Terje viser fram tallene:`,
      { tab: [["", "Elektrisk motor", "Beholde urverket"], ["Koster nå", "186 000 kr", "38 000 kr"], ["Koster hvert år", "4500 kr", "12 000 kr"]], t: "Det gamle urverket må trekkes opp for hånd og smøres. Derfor koster det mer i året." },
`Hva er billigst? Det kommer an på **hvor lenge** vi ser framover. Etter x år har motoren kostet 186 000 + 4500x, og urverket 38 000 + 12 000x. Slike uttrykk er **modeller**. De lar oss regne på framtida, men de vet bare det vi har puttet i dem.`,
      { f: linjedia(["0", "5", "10", "15", "20", "25", "30"], [[[0, 5, 10, 15, 20, 25, 30].map(x => 186 + 4.5 * x), "rod", "motor", 24], [[0, 5, 10, 15, 20, 25, 30].map(x => 38 + 12 * x), "bla", "urverk"]], { min: 0, max: 500, steg: 100, b: 520, h: 270, enhet: "tusen kr", alt: "To linjer. Motoren starter på 186 tusen og stiger svakt. Urverket starter på 38 tusen og stiger brattere. De krysser etter nesten 20 år" }), t: "Rød linje er motoren, og blå er urverket. Nederst står antall år. Linjene krysser etter nesten 20 år." },
      { eks: "Når har de to kostet like mye?", los: ["186 000 + 4500x = 38 000 + 12 000x", "148 000 = 7500x, så x = 148 000 : 7500 ≈ **19,7 år**.", "De første 19 årene er det billigst å beholde urverket. Etterpå er motoren billigst, **hvis** modellen stemmer."] },
`Stemmer den? Still spørsmål til modellen: Varer en elektrisk motor i 20 år, eller må den byttes? Stiger lønna til den som trekker opp uret? Og hva er et urverk fra 1876 **verdt**? Det siste står ikke i tabellen i det hele tatt. En god modell er ikke en som har rett i alt. Det er en der du vet hva som mangler.`,
      { feil: "«Modellen sier 19,7 år, altså må det bli akkurat 19,7 år.»", rett: "Svaret er aldri mer nøyaktig enn tallene du putter inn. Er 12 000 kr et anslag, er 19,7 år også et anslag. Si heller **omtrent 20 år**." }
    ],
    oppg: [
      O(1, "Gjør et overslag.\na) 49,90 + 128,50 + 19,90\nb) 6 · 98,50\nc) 1195 : 6", "a) omtrent 200 kr (198,30)   b) omtrent 600 kr (591)   c) omtrent 200 (199,17)"),
      O(2, "Skal du runde opp, ned eller til nærmeste?\na) Du skal finne ut om du har nok penger til handleturen.\nb) Du skal anslå hvor mye dere tjener på loddsalget.\nc) Du skal si omtrent hvor mange som bor i Norge.", "a) Opp   b) Ned   c) Til nærmeste"),
      O(2, "En bøtte maling dekker 40 m². De skal male 146 m² to ganger. Omtrent hvor mange bøtter trenger de? Vis overslaget.", "146 · 2 er litt under 300. 300 : 40 = 7,5. De trenger 8 bøtter. (Nøyaktig: 292 : 40 = 7,3.)"),
      O(3, "Omtrent hvor mange ganger slår hjertet ditt på ett år? Tell pulsen i ett minutt, og gjør et overslag. Skriv alle stegene.", "Med 80 slag i minuttet blir det litt under 5000 i timen og litt under 120 000 i døgnet. 120 000 · 400 er 48 millioner, så det er noe over 40 millioner i året. (80 · 60 · 24 · 365 er omtrent 42 millioner.)"),
      O(3, "Nadia lager et regneark for klassefesten. Hva er galt, og hvor mye bommer hun?", "Formelen legger bare sammen B2 og B3 og mangler B4. Den skal være =B2+B3+B4. Summen skal være 1335 kr, ikke 1055. Hun bommer med 280 kr.", { f: F.regneark([["Vare", "Kroner"], ["Pizza", "840"], ["Brus", "215"], ["Kopper og duker", "280"], ["Sum", "=B2+B3"]], { merk: ["B5"] }) }),
      O(3, "En avis skriver at det var 10 000 mennesker på torget. Torget er 40 m langt og 25 m bredt. Når folk står tett, er det plass til omtrent 4 per kvadratmeter. Kan avisa ha rett?", "Nei. Arealet er 1000 m², så det er plass til omtrent 4000."),
      O(4, "Terje oppdager at en elektrisk motor må byttes etter 15 år, og at det koster 60 000 kr. Hva har hvert av alternativene kostet etter 20 år nå?", "Motor: 186 000 + 60 000 + 20 · 4500 = 336 000 kr. Urverk: 38 000 + 20 · 12 000 = 278 000 kr."),
      O(5, "En familie bruker modellen «strøm koster 1200 kr i måneden, så det blir 14 400 kr i året». Hva er det modellen ikke tar hensyn til? Lag en bedre modell med egne tall, og vis hva den gir.", "For eksempel at det brukes mer strøm om vinteren, og at prisen varierer. En bedre modell kan ha 2000 kr i fem vintermåneder og 700 kr i sju: 5 · 2000 + 7 · 700 = 14 900 kr.", { linjer: 3 }),
      O(5, "Hvor mange pianostemmere er det i Oslo? Slike spørsmål kalles Fermi-oppgaver, etter fysikeren Enrico Fermi. Lag et overslag: Hvor mange husstander? Hvor mange av dem har piano? Hvor ofte stemmes et piano? Hvor mange rekker én stemmer i året?", "Flere svar. For eksempel: 350 000 husstander, piano i 1 av 20 gir 17 500. Stemmes det annethvert år, blir det 8750 i året. En stemmer rekker 4 om dagen i 200 dager, altså 800. Det gir omtrent 11 stemmere.", { linjer: 4 })
    ] },

  { navn: "Enhetspris: Hva er egentlig billigst?", ferd: ["m7-enhetspris"], km: "KM13295", antall: 1,
    inn: [
`Latifa skal ha sukker til bollene. Butikken har tre poser. Hvilken lønner seg?`,
      { f: svg(440, 104, lapp(8, 8, "LITEN", "500 g", "17,90", "turkis") + lapp(154, 8, "VANLIG", "1 kg", "29,90", "gul") + lapp(300, 8, "STOR", "2,5 kg", "79,50", "oransje"), "Tre prislapper. Liten: 500 g til 17,90. Vanlig: 1 kg til 29,90. Stor: 2,5 kg til 79,50", 460) },
`Prisene kan ikke sammenlignes slik de står, for posene er ulike store. Vi må finne prisen på **like mye** av hver. Da deler vi prisen på mengden og får en **enhetspris**. For matvarer er det vanligst med pris per kilo eller per liter.`,
      { tab: [["Pose", "Utregning", "Kilopris"], ["500 g", "17,90 : 0,5", "35,80 kr/kg"], ["1 kg", "29,90 : 1", "29,90 kr/kg"], ["2,5 kg", "79,50 : 2,5", "31,80 kr/kg"]], t: "Her er den vanlige posen billigst. Stor pakke er ikke alltid best." },
      { regel: "**Enhetspris = pris : mengde**\n\nMengden må være i samme enhet for alle varene. Gram må gjøres om til kilo, og desiliter til liter. I små mengder kan det være lettere å sammenligne prisen **per 100 g**.", navn: "Enhetspris" },
`Hvorfor deler vi prisen på mengden og ikke omvendt? Fordi vi vil vite hvor mange **kroner** hver kilo koster. Enheten sier det selv: kr/kg betyr kroner delt på kilo. Deler du andre veien, får du hvor mange kilo du får for én krone. Det går også an å sammenligne, men da er det **størst** tall som er best.`,
      { eks: "En pose nøtter på 175 g koster 41,90 kr. En boks på 400 g koster 89,00 kr. Hvilken er billigst per 100 g?", los: ["Posen: 175 g er 1,75 hundregram. 41,90 : 1,75 ≈ 23,94 kr per 100 g.", "Boksen: 89 : 4 = 22,25 kr per 100 g.", "**Boksen** er billigst. Forskjellen er 1,69 kr per 100 g."] },
`### Tilbud: 3 for 2

«3 for 2» betyr at du får tre og betaler for to. En tannkrem til 30 kr koster da 60 : 3 = 20 kr per stykk. Det er en rabatt på en tredel, altså omtrent 33 %. Men bare hvis du **trenger** tre. Kaster du den ene, har du betalt 60 kr for to, akkurat som før.`,
      { eks: "Butikk A har «3 for 2» på såpe til 36 kr. Butikk B selger den samme såpen til 36 kr med 30 % rabatt. Du trenger tre. Hvor bør du handle? Hva om du bare trenger én?", los: ["A: Tre såper koster 72 kr.", "B: Én såpe koster 36 · 0,70 = 25,20 kr. Tre koster 75,60 kr.", "Trenger du **tre**, er A billigst. Trenger du **én**, er B billigst: 25,20 kr mot 36 kr."] },
      { feil: "«Den store pakken har lavest kilopris, så den er alltid best å kjøpe.»", rett: "Bare hvis du bruker opp alt. Betaler du 40 kr for 2 kg og kaster halvparten, har du i virkeligheten betalt **40 kr per kilo** for det du spiste." },
      { gjor: "Finn tre pakninger av samme vare hjemme eller i butikken, for eksempel havregryn, sjampo eller yoghurt. Regn ut enhetsprisen for alle. Butikkene i Norge må vise enhetsprisen på hyllekanten for de fleste varer. Finner du den? Stemmer den med det du regnet?", navn: "I butikken" }
    ],
    oppg: [
      O(1, "Finn kiloprisen.\na) 2 kg poteter til 38 kr\nb) 500 g kjøttdeig til 64,90 kr\nc) 250 g ost til 42 kr", "a) 19 kr/kg   b) 129,80 kr/kg   c) 168 kr/kg"),
      O(1, "Finn literprisen.\na) 1,5 liter brus til 30 kr\nb) 0,5 liter brus til 22 kr\nc) 3 dl smoothie til 27 kr", "a) 20 kr/l   b) 44 kr/l   c) 90 kr/l"),
      O(2, "Hvilken er billigst per 100 g? Knekkebrød A: 250 g til 24,50 kr. Knekkebrød B: 520 g til 46,80 kr.", "B: 9,00 kr per 100 g. A: 9,80 kr per 100 g."),
      O(3, "Epler koster 32,90 kr/kg. Hva koster 1,4 kg? Rund av til hele øre.", "46,06 kr"),
      O(3, "Pasta: 500 g til 21,90 kr, eller «2 for 38 kr».\na) Hva er kiloprisen med og uten tilbudet?\nb) Hvor mange prosent sparer du på tilbudet?", "a) Uten: 43,80 kr/kg. Med: 38 kr/kg.   b) 5,80 : 43,80 ≈ 13,2 %"),
      O(3, "Hva er rabatten i prosent per stykk?\na) 3 for 2\nb) 4 for 3\nc) «Kjøp to, få den andre til halv pris»", "a) 33,3 %   b) 25 %   c) 25 %. Du betaler 1,5 for 2."),
      O(4, "En sekk ved på 40 liter koster 89 kr. En pall med 30 sekker koster 2190 kr, og levering koster 350 kr.\na) Hva blir prisen per sekk med levering?\nb) Hvor mange sekker må du minst trenge før pallen lønner seg?", "a) 2540 : 30 ≈ 84,67 kr   b) 2540 : 89 = 28,5 …, altså minst 29 sekker."),
      O(4, "En skriver koster 599 kr, og blekk til 200 sider koster 249 kr. En annen koster 1490 kr, og blekk til 1000 sider koster 349 kr. Hva koster det i alt å skrive ut 2000 sider med hver av dem, når det ikke følger med blekk?", "Den første: 599 + 10 · 249 = 3089 kr. Den andre: 1490 + 2 · 349 = 2188 kr."),
      O(5, "En sjokoladefabrikk krymper platen fra 200 g til 180 g, men prisen er fortsatt 45 kr. Hvor mange prosent har kiloprisen økt? Hvorfor er svaret ikke 10 %?", "Fra 225 til 250 kr/kg: 25 : 225 ≈ 11,1 %. Vekta går ned 10 %, men da deler vi på et mindre tall. 1 : 0,9 = 1,111 …")
    ] },

  { navn: "Budsjett, rente og valuta", ferd: ["m7-okonomi"], km: "KM13295", antall: 1,
    inn: [
`Et **budsjett** er en plan for penger du *skal* bruke. Et **regnskap** viser hva du *har* brukt. Begge har to sider: **inntekter**, det som kommer inn, og **utgifter**, det som går ut. Er inntektene størst, blir det **overskudd**. Er utgiftene størst, blir det **underskudd**.

Lørdag 10. oktober holdt de fire festdag ved tårnet. Her er budsjettet de laget først, og regnskapet de satte opp etterpå.`,
      { f: F.regneark([["", "Budsjett", "Regnskap", "Forskjell"], ["Kakesalg", "4000", "4650", "650"], ["Omvisninger", "3000", "2480", "−520"], ["**Inntekter**", "7000", "7130", "130"], ["Råvarer", "1200", "1340", "140"], ["Leie av telt", "1500", "1500", "0"], ["Plakater", "300", "415", "115"], ["**Utgifter**", "3000", "3255", "255"], ["**Overskudd**", "4000", "3875", "−125"]]), t: "Kolonne D er regnskap minus budsjett. Utgiftene ble høyere enn planlagt, og det spiste opp de ekstra inntektene." },
      { eks: "Hvilke formler står i B4, B8 og B9?", los: ["Inntektene er summen av radene over: **=B2+B3**. Du kan også skrive =SUMMER(B2:B3).", "Utgiftene: **=SUMMER(B5:B7)**. Kontroller at alle radene er med.", "Overskuddet: **=B4−B8**. Endrer du prisen på teltet, regnes alt ut på nytt."] },
`### Rente: prisen på å låne penger

Setter du penger i banken, låner banken dem av deg og betaler **rente**. Låner du av banken, er det du som betaler. Renten oppgis i prosent **per år**. 3 % rente på 8000 kr er 240 kr for et helt år. Står pengene bare i tre måneder, er det $\\frac{3}{12}$ av et år, og du får $\\frac{1}{4}$ av 240 = 60 kr.`,
      { eks: "Kommunen vurderer å låne 186 000 kr til motoren med 5 % rente per år. Hvor mye koster lånet i rente det første året, og hvor mye er det per måned?", los: ["5 % av 186 000: 10 % er 18 600, og halvparten er **9300 kr** på et år.", "Per måned: 9300 : 12 = **775 kr**.", "Dette stod ikke i modellen til Terje. Med renten blir motoren enda dyrere."] },
`### Valuta: andre lands penger

**Kursen** forteller hvor mange norske kroner du må betale for utenlandske penger. Ragnhild bestiller et lager fra et verksted i Tyskland. Det koster 145 euro. Den dagen er kursen 11,60, altså 11,60 kr for én euro.

145 · 11,60 = 1682 kr

Skal du den andre veien, fra kroner til euro, **deler** du: 500 kr er 500 : 11,60 ≈ 43,10 euro. Noen valutaer, som den svenske krona, oppgis for **100** enheter. Er kursen 104, koster 100 svenske kroner 104 norske, og én svensk koster 1,04.`,
      { regel: "- Til norske kroner: **gang** med kursen.\n- Fra norske kroner: **del** på kursen.\n- Er kursen oppgitt for 100 enheter, deler du den på 100 først.\n- Penger rundes av til to desimaler, for det er 100 øre i en krone.\n- Sjekk med fornuften: Én euro er mye mer enn én krone, så du skal få **færre** euro enn kroner.", navn: "Valuta" },
      { feil: "«450 kr med kurs 11,60 blir 450 · 11,60 = 5220 euro.»", rett: "Da hadde du blitt rik av å veksle! Du skal ha færre euro enn du har kroner: 450 : 11,60 ≈ **38,79 euro**." },
      { visste: "Banken tar litt betalt for å veksle. Den **selger** euro til deg til en høyere kurs enn den **kjøper** dem tilbake for. Veksler du fram og tilbake på samme dag, har du mindre enn du begynte med." }
    ],
    oppg: [
      O(1, "Overskudd eller underskudd? Hvor mye?\na) Inntekter 2400 kr, utgifter 1950 kr\nb) Inntekter 780 kr, utgifter 1020 kr", "a) Overskudd på 450 kr   b) Underskudd på 240 kr"),
      O(1, "Kursen på euro er 11,50. Hvor mange norske kroner er det?\na) 10 euro\nb) 4 euro\nc) 0,50 euro", "a) 115 kr   b) 46 kr   c) 5,75 kr"),
      O(2, "Hvor mye rente får du på ett år?\na) 5000 kr med 4 % rente\nb) 12 000 kr med 2,5 % rente\nc) 800 kr med 3 % rente", "a) 200 kr   b) 300 kr   c) 24 kr"),
      O(3, "Du setter inn 6000 kr med 4 % rente per år. Hvor mye rente får du?\na) på seks måneder\nb) på én måned\nc) på ni måneder", "a) 120 kr   b) 20 kr   c) 180 kr"),
      O(3, "Kursen på amerikanske dollar er 10,20.\na) En lue koster 25 dollar. Hvor mye er det i kroner?\nb) Du har 600 kr. Hvor mange dollar får du? Rund av til to desimaler.", "a) 255 kr   b) 58,82 dollar"),
      O(3, "Et klesplagg koster 349 svenske kroner i Sverige og 379 kr i Norge. Kursen for 100 svenske kroner er 104. Hvor er det billigst, og hvor mye skiller?", "I Sverige: 349 · 1,04 = 362,96 kr. Det er 16,04 kr billigere."),
      O(4, "Lag et budsjett for en klassetur for 20 elever. Bussen koster 5200 kr, inngang er 95 kr per elev, og lunsj er 60 kr per elev. Klassekassa har 2300 kr. Hvor mye må hver elev betale for at det skal gå i null?", "Utgifter: 5200 + 1900 + 1200 = 8300 kr. 8300 − 2300 = 6000 kr, og 6000 : 20 = 300 kr per elev."),
      O(4, "Forbrukslån: Du låner 10 000 kr med 20 % rente per år og betaler ingenting tilbake på to år. Renten legges til lånet. Hvor mye skylder du da? Sammenlign med et lån på 5 %.", "10 000 · 1,20 · 1,20 = 14 400 kr. Med 5 %: 10 000 · 1,05 · 1,05 = 11 025 kr."),
      O(5, "På flyplassen selger banken euro for 12,10 kr og kjøper dem tilbake for 10,90 kr. Du veksler 1000 kr til euro, bruker ingenting og veksler tilbake.\na) Hvor mye har du igjen?\nb) Hvor mange prosent har du tapt?", "a) 1000 : 12,10 ≈ 82,64 euro, og 82,64 · 10,90 ≈ 900,78 kr   b) Omtrent 9,9 %"),
      O(5, "Lag ditt eget budsjett for en måned: ukepenger eller lønn, sparing, faste utgifter og moro. Sett av minst 10 % til sparing. Hvor mye har du spart etter et år?", "Kontroller at inntektene minus utgiftene og sparingen blir null eller mer, og gang sparingen med 12.", { linjer: 5 })
    ] },

  { navn: "Loggboka: Hva betalte de for i 1976?", ferd: [], km: "KM13295",
    inn: [
`Festdagen varte helt til midnatt, for da skulle uret vise riktig for tredje gang. Det gjorde det. Det var stjerner, men ingen måne, og vannet sto så høyt at det skvulpet inn på kaia.\n\nMandag går de fire tilbake til arkivet. Etter to timer finner Nadia permen de leter etter. Øverst ligger regningen fra urmakeren.`,
      { f: bilag([["Regning til Ullersund kommune, juni 1976", "", 1], ["Rensing og smøring av urverket", "4200,–"], ["Ny forgylling av visere, to skiver", "1850,–"], ["Maling av to skiver", "960,–"], ["2 tannhjul i messing, særskilt bestilt", "740,–"], ["Montering", "325,–"], ["Til sammen", "8075,–", 1]]) },
`Så finner Birk regnskapet for kommunen samme år. «Tårnuret, til jubileet: 7335 kr.»

– De har betalt for lite, sier han.`,
      { eks: "Hvor mye mangler, og hva kan det være?", los: ["8075 − 7335 = **740 kr**.", "Det er nøyaktig prisen på de to tannhjulene. Kommunen har betalt for alt **unntatt** dem.", "Kontroll: 4200 + 1850 + 960 + 325 = 7335."] },
`Hvem betalte hjulene, da? Det tar enda en time. I en tynn, blå perm fra **Havnekassa** står det: «2 tannhjul til tårnuret, bestilt etter egen beregning: 740 kr. P. Skarvøy, havnefogd.»`,
      LOGG("Mandag 12. oktober", `**Dette vet vi:** I juni 1976 ble det laget to **nye** tannhjul til uret. De var «særskilt bestilt», altså ikke vanlige hjul fra lageret. Noen hadde **regnet ut** hvordan de skulle være.

**Hvem?** Havnefogden, Peder Skarvøy. Han hadde ansvaret for båtene, bryggene og havna. Hvorfor ville han betale for hjul i et ur?

**Forklaring 4 og 5 henger sammen:** Det finnes to hjul som ikke er fra 1876, og noen har bestilt dem med vilje. Men vi har telt alle hjulene vi kan se, og de er riktige. Da er det bare ett sted de kan være.

**Vi mener:** Vi må se inn i kassa. Men først må vi kunne si hva vi venter å finne.`)
    ],
    oppg: [
      O(1, "Hvor mye dyrere var den dyreste posten på regningen enn den billigste?", "4200 − 325 = 3875 kr"),
      O(2, "Hvor mange prosent av hele regningen på 8075 kr gjaldt tannhjulene? Rund av til én desimal.", "740 : 8075 ≈ 9,2 %"),
      O(3, "Regningen skulle vært betalt innen 1. juli 1976. For hver måned den var forsinket, la urmakeren til 1 % av beløpet. Kommunen betalte 7335 kr tre måneder for sent. Hvor mye måtte de betale ekstra?", "3 % av 7335 = 220,05 kr"),
      O(3, "Vi later som alt koster sju ganger så mye nå som i 1976.\na) Hva ville de to tannhjulene kostet nå?\nb) Hva ville hele regningen kommet på?", "a) 740 · 7 = 5180 kr   b) 8075 · 7 = 56 525 kr"),
      O(4, "Vi later som urmakeren tok 65 kr i timen i 1976.\na) Hvor mange timer tok monteringen til 325 kr?\nb) Av de 4200 kronene for rensing og smøring gikk 35 % til materialer. Hvor mange timer ble det igjen til?", "a) 325 : 65 = 5 timer   b) 65 % av 4200 er 2730 kr. 2730 : 65 = 42 timer."),
      O(3, "Hvorfor er det nyttig å sammenligne to regnskap som burde vise det samme? Finn et eksempel fra hverdagen.", "Er det en forskjell, har noe skjedd: en feil, noe som er glemt, eller noe som er betalt av andre. Et eksempel er å sammenligne kvitteringene med det banken viser."),
      O(4, "Målet for innsamlingen er 40 000 kr. Etter festdagen er det 25 875 kr i kassa. Hvor mange merker til 40 kr må de minst selge for å nå målet, når hvert merke koster 8 kr å lage?", "40 000 − 25 875 = 14 125 kr. Hvert merke gir 40 − 8 = 32 kr. 14 125 : 32 = 441,4 …, altså minst 442 merker."),
      O(5, "Skriv det du nå tror har skjedd i 1976, med minst to tall som støtter det. Hva ville få deg til å skifte mening?", "Flere svar. Pek på de 740 kronene og på at uret begynte å gå feil samme år. Fant vi to vanlige hjul i kassa, måtte vi begynne på nytt.", { linjer: 4 })
    ] }
  ],
  samf: `<div class="b-fig" style="width:100%;margin:0">${svg(470, 134, pilpar("kroner", "euro", "del på kursen", "gang med kursen"), "Fra kroner til euro: del på kursen. Fra euro til kroner: gang med kursen", 400)}${forklart([1, 2, 3])}</div>`,
  sam: ["Rund utgifter opp og inntekter ned når du må være sikker på at pengene holder.", "En modell er en forenkling. Spør alltid hva den ikke tar med.", "Enhetspris er pris delt på mengde. Sammenlign alltid i samme enhet.", "Budsjett er planen, og regnskap er det som skjedde. Overskudd er inntekter minus utgifter.", "Rente er i prosent per år. Til norske kroner ganger du med kursen, og fra norske kroner deler du.", "I 1976 bestilte havnefogden to nye tannhjul til uret, og Havnekassa betalte. Hjulene må sitte i kassa."] }
])];
}
