/* Matte 7, kapittel 6: Ulikheter. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, ulinje, taarn, kl, linjedia, MESS, STAAL, BLEKK, STEIN } = BOKER["matte-7"].h;
// Rundt eller firkantet skilt
const skilt = (x, y, l, { r = 46, k = "#d8432a", s = 20 } = {}) => C(x, y, r, "#fff", { k, w: 7 }) + l.map((t, i) => F.tx(x, y + (i - (l.length - 1) / 2) * (s + 3) + s * .36, t, { s, v: 800, f: "#1d1a2f" })).join("");
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Ulikheter",
  f: svg(640, 262, `<defs><linearGradient id="m7sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6b85"/><stop offset="1" stop-color="#b9c6d6"/></linearGradient></defs><rect width="640" height="262" rx="12" fill="url(#m7sky)"/>` + [[90, 50, 1.3], [250, 36, 1], [560, 54, 1.4]].map(q => G(...q, `<path d="M-46 12a18 18 0 0 1 8 -33a26 26 0 0 1 48 -6a20 20 0 0 1 30 39z" fill="#e6ebf2"/>`)).join("") + [[40, 96, 130], [190, 122, 90], [30, 150, 100], [470, 110, 120], [540, 146, 80], [450, 172, 110]].map(([x, y, w]) => `<path d="M${x} ${y}h${w}q16 0 16 -12a10 10 0 0 0 -19 -4" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/>`).join("") + `<path d="M0 214q20 -18 40 0t40 0t40 0t40 0t40 0t40 0V262H0z" fill="#3c4f86"/><path d="M0 234q20 -14 40 0t40 0t40 0t40 0t40 0t40 0" stroke="#dfe8f5" stroke-width="3" fill="none"/>` + R(236, 216, 404, 50, "#8d8375", { k: BLEKK, w: 2.4 }) + taarn(330, 224, .43, kl(10, 10)) + L(470, 224, 470, 120, { b: 4 }) + `<path d="M470 122l62 10v12l-62 14z" fill="#d8432a" stroke="${BLEKK}" stroke-width="2.4"/><path d="M490 125v27M511 129v17" stroke="#fff" stroke-width="8"/>` + skilt(590, 186, ["høyst", "150 kg"], { r: 36, s: 14 }), "Uvær ved tårnet. Vindposen står rett ut, og bølgene slår mot kaia. Et skilt sier høyst 150 kg", 640),
  laer: ["Lese og skrive ulikheter med tegnene <, >, ≤ og ≥", "Vise løsningene på en tallinje med hul eller fylt prikk", "Løse ulikheter, og kontrollere dem ved å prøve tall", "Bruke ulikheter til å sammenligne tilbud og sette grenser"],
  inn: [
`Mandag 28. september blåser det opp. Vindposen på kaia står rett ut, og Rolf fra bussen kommer innom med regn i skjegget. – Nå skal dere se, sier han. – Nå blåser viserne bakover!

De skal heise verktøy opp i tårnet før uværet kommer. På taljen, heisen med tau og krok, henger et skilt: «Høyst 150 kg». Et lodd veier 47 kg, verktøykassa 18 kg og kassa med hjul 71 kg. Kan alt gå opp på én gang? 47 + 18 + 71 = 136. Ja. Det skulle vært plass til 14 kg til.

Skiltet sier ikke at det **skal** henge 150 kg i taljen. Det setter en **grense**, og alt opp til grensen er lov. Slike påstander kalles **ulikheter**, og du møter dem hver dag: aldersgrenser, fartsgrenser, minstehøyder og sparemål.`
  ],
  del: [
  { navn: "Ulikheter på tallinja", ferd: ["m7-ulikhet-linje"], km: "KM13296", antall: 1,
    inn: [
`En likning har som regel én løsning. En **ulikhet** har mange. La v være vekta som henger i taljen, i kilo. Skiltet på 150 kg betyr

$v \\le 150$

Vi leser «v er mindre enn eller lik 150». 136 passer, 80 passer, og 150 passer akkurat. 151 passer ikke.`,
      { tab: [["Tegn", "Leses", "Ord som ofte betyr det samme"], ["<", "mindre enn", "under, færre enn, før"], [">", "større enn", "over, mer enn, etter"], ["≤", "mindre enn eller lik", "høyst, maks, til og med, ikke mer enn"], ["≥", "større enn eller lik", "minst, fra og med, ikke mindre enn"]], t: "Spissen peker alltid mot det minste. Streken under betyr «eller lik»." },
`### Tegn løsningen

Løsningene er så mange at vi ikke kan skrive dem opp. Men vi kan **tegne** dem på tallinja. Spørsmålet er hva vi gjør med selve grensen:

- **Fylt prikk** når grensen er med (≤ og ≥).
- **Hul prikk** når grensen ikke er med (< og >).`,
      { rad: [{ f: ulinje({ fra: 0, til: 8, om: [[3, null, false, false, "bla"]], b: 280, alt: "Tallinje med fylt prikk på 3 og pil mot høyre" }), t: "x ≥ 3. Tallet 3 er med." }, { f: ulinje({ fra: 0, til: 8, om: [[null, 5, false, true, "rod"]], b: 280, alt: "Tallinje med hul prikk på 5 og pil mot venstre" }), t: "x < 5. Tallet 5 er ikke med." }] },
      { eks: "«Aldersgrensen på kinoen er 12 år.» Skriv som ulikhet og tegn den. Kan en på 11,9 år gå inn?", f: ulinje({ fra: 8, til: 16, om: [[12, null, false, false, "gronn"]], b: 360, alt: "Tallinje fra 8 til 16 med fylt prikk på 12 og pil mot høyre" }), los: ["Du må ha fylt 12. Den som er akkurat 12, slipper inn, så grensen er med: **a ≥ 12**.", "Fylt prikk på 12, og pil mot høyre.", "11,9 er mindre enn 12. **Nei**, ikke før på bursdagen."] },
`### Mellom to tall

Noen ganger er det en grense på begge sider. Hermetikken i kjelleren skal stå i minst 4 grader og høyst 12 grader. Det skriver vi i ett:

$4 \\le t \\le 12$

Les fra midten: t er større enn eller lik 4, **og** t er mindre enn eller lik 12.`,
      { f: ulinje({ fra: 0, til: 16, vis: 2, om: [[4, 12, false, false, "lilla"]], b: 460, alt: "Tallinje fra 0 til 16 med streken trukket fra fylt prikk på 4 til fylt prikk på 12" }), t: "Alle temperaturene fra og med 4 til og med 12." },
      { eks: "Kommunen lover: «Det nye uret skal ikke ta feil av mer enn ett minutt.» La a være avviket i minutter. Skriv som ulikhet.", los: ["Uret kan være for tidlig ute (pluss) eller for sent ute (minus). Begge deler teller som feil.", "Avviket må være minst −1 og høyst 1: **−1 ≤ a ≤ 1**.", "Prøve: a = −0,5 er bra nok. a = −49 er det ikke."] },
`### Hvilke tall snakker vi om?

Løsningen kommer an på hva x står for. Hvis x er antall kilo, passer 2,75 fint i x < 5. Hvis x er antall **personer**, gjør det ikke det. Da er løsningene 0, 1, 2, 3 og 4. Skriv dem heller i en liste enn som en strek på tallinja.`,
      { feil: "«Minst 5 betyr x < 5, for minst er mindre.»", rett: "«Minst 5» betyr 5 **eller mer**: x ≥ 5. Prøv med et tall. Trenger du minst 5 spillere, holder det da med 3? Nei. Holder det med 8? Ja." },
      { regel: "Er du usikker på hvilken vei tegnet skal stå, **prøver du et tall** som helt sikkert passer. Sett det inn, og se om påstanden blir sann.", navn: "Kontroll" }
    ],
    oppg: [
      O(1, "Sett inn <, > eller =.\na) 0,7 __ 0,65\nb) −8 __ −3\nc) 5 · 6 __ 28 + 2\nd) $\\frac{1}{3}$ __ 0,3", "a) >   b) <   c) =   d) >"),
      O(1, "Skriv som ulikhet. La x være tallet.\na) høyst 20\nb) mer enn 6\nc) minst 18\nd) under 0", "a) x ≤ 20   b) x > 6   c) x ≥ 18   d) x < 0"),
      O(2, "Hvilken ulikhet er tegnet?", "a) x > 2   b) x ≤ 4   c) −3 ≤ x < 1. Bokstavene står nedenfra: a rød, b blå og c grønn.", { f: ulinje({ fra: -5, til: 6, om: [[2, null, true, false, "rod"], [null, 4, false, false, "bla"], [-3, 1, false, true, "gronn"]], b: 460, tekst: [], alt: "Tre områder over tallinja. Nederst rød: hul prikk på 2 og pil mot høyre. Midten blå: fylt prikk på 4 og pil mot venstre. Øverst grønn: fylt prikk på minus 3 og hul prikk på 1" }) }),
      O(2, "Hvilke av tallene −4, −1, 0, 2,5, 3 og 7 passer?\na) x ≥ 3\nb) x < 0\nc) −1 ≤ x ≤ 3", "a) 3 og 7   b) −4 og −1   c) −1, 0, 2,5 og 3"),
      O(3, "Tegn løsningene på hver sin tallinje.\na) x ≥ −2\nb) x < 3,5\nc) 1 < x ≤ 6", "a) Fylt prikk på −2 og pil mot høyre.   b) Hul prikk på 3,5 og pil mot venstre.   c) Hul prikk på 1, fylt prikk på 6 og strek mellom."),
      O(3, "Skriv alle de hele tallene som passer.\na) 3 < x < 8\nb) −2 ≤ x ≤ 1\nc) x ≥ 5 og x ≤ 5", "a) 4, 5, 6 og 7   b) −2, −1, 0 og 1   c) bare 5"),
      O(4, "Skriv ulikheter for det som står på skiltene.\na) «Barn under 7 år gratis. Barn 7⁠–⁠15 år: halv pris.» Hvem betaler halv pris?\nb) «Heisen tar høyst 8 personer eller 630 kg.»", "a) 7 ≤ a < 16 (den som er 15 og et halvt, er fortsatt 15 år). Gratis: a < 7.   b) p ≤ 8 og v ≤ 630. Begge må være sanne samtidig."),
      O(4, "Et mål er avrundet til 47 mm. Hvor stort kan det egentlig ha vært? Skriv som ulikhet.", "46,5 ≤ m < 47,5. 47,5 ville blitt rundet opp til 48."),
      O(5, "Er det sant? Begrunn, eller finn et eksempel som viser at det er galt.\na) Hvis a < b, er a + 5 < b + 5.\nb) Hvis a < b, er 2a < 2b.\nc) Hvis a < b, er −a < −b.", "a) Sant. Begge flytter seg like langt på tallinja.   b) Sant. Avstanden mellom dem blir dobbelt så stor, men rekkefølgen er den samme.   c) Galt. 2 < 3, men −2 > −3.")
    ] },

  { navn: "Løse ulikheter", ferd: ["m7-ulikhet-los"], km: "KM13296", antall: 1,
    inn: [
`Innsamlingen skal komme opp i minst 40 000 kr. Etter tre uker er det 17 600 kr i kassa. Det er fem uker igjen. Hvor mye må de samle inn i uka?

La x være antall kroner per uke. Etter fem uker har de 17 600 + 5x, og det skal være **minst** 40 000:

$17\\,600 + 5x \\ge 40\\,000$

### Løs den som en likning

En vekt som **ikke** er i balanse, tipper mot den tunge siden. Legger du til eller tar bort like mye på begge sider, tipper den fortsatt samme vei. Derfor kan vi gjøre det samme på begge sider av en ulikhet også:

- Trekk fra 17 600: $5x \\ge 22\\,400$
- Del på 5: $x \\ge 4480$

De må samle inn **minst 4480 kr i uka**.`,
      { f: F.vekt(["x", "x", "2"], ["7", "5"], { helling: 1 }), t: "2x + 2 < 12. Høyre side er tyngst. Ta bort 2 på begge sider, og den tipper like mye: 2x < 10, og x < 5." },
`### Prøv tre tall

Hvordan vet du at du har løst den riktig? Prøv **grensen**, et tall på den ene siden av den og et tall på den andre.`,
      { eks: "Løs $4x + 6 < 30$, og kontroller.", f: ulinje({ fra: 0, til: 10, om: [[null, 6, false, true, "rod"]], b: 380, alt: "Tallinje fra 0 til 10 med hul prikk på 6 og pil mot venstre" }), los: ["Trekk fra 6: 4x < 24. Del på 4: **x < 6**.", "Prøv grensen: 4 · 6 + 6 = 30. Det er akkurat 30, så 6 er ikke med.", "Prøv 5: 4 · 5 + 6 = 26, og 26 < 30. Passer.", "Prøv 7: 4 · 7 + 6 = 34, og det er for mye. Bra."] },
      { eks: "Hver bærer kan ta høyst 20 kg opp i tårnet. En kasse med messinghjul veier 3,5 kg, og ryggsekken veier 2 kg. Hvor mange kasser kan én bære?", los: ["La x være antall kasser: 3,5x + 2 ≤ 20.", "3,5x ≤ 18, og x ≤ 18 : 3,5 = 5,14 …", "Man kan ikke bære 0,14 kasse. Svaret er **høyst 5 kasser**.", "Kontroll: 5 kasser gir 19,5 kg. 6 kasser gir 23 kg."] },
`Legg merke til avrundingen. Her måtte vi runde **ned**, for 6 kasser er over grensen. Skulle vi funnet ut hvor mange turer som trengs, måtte vi rundet **opp**. Det er teksten som bestemmer, ikke avrundingsregelen.

### Hvilket tilbud er best?

Et av de nyttigste spørsmålene i hverdagen er: **Når** lønner det seg? Mobilabonnement A koster 199 kr i måneden og 0,50 kr per melding til utlandet. B koster 249 kr med fri bruk. Når er A billigst?`,
      { tab: [["Meldinger", "A: 199 + 0,5x", "B: 249", "Billigst"], ["20", "209 kr", "249 kr", "A"], ["80", "239 kr", "249 kr", "A"], ["100", "249 kr", "249 kr", "likt"], ["150", "274 kr", "249 kr", "B"]], t: "En tabell viser hvor det snur." },
`Med ulikhet: 199 + 0,5x < 249. Da er 0,5x < 50, og x < 100. A lønner seg når du sender **færre enn 100** meldinger. Tabellen og ulikheten sier det samme, men ulikheten gir deg grensen med en gang.`,
      { feil: "«3x < 21 gir x = 7.»", rett: "Løsningen er ikke ett tall. Det er **alle** tall som er mindre enn 7: x < 7. Tallet 7 er akkurat det som *ikke* passer." },
      { tenk: "Løs $-2x < 6$. Vetle deler på −2 og får x < −3. Prøv med x = 0 og x = −5. Hva har skjedd?", svar: "x = 0 gir 0 < 6, som er sant, men 0 er ikke mindre enn −3. x = −5 gir 10 < 6, som er galt. Når du deler på et negativt tall, bytter tallene side av null, og tegnet må snus: x > −3. Du kan unngå det ved å legge til 2x på begge sider først: 0 < 6 + 2x." }
    ],
    oppg: [
      O(1, "Løs ulikhetene.\na) x + 4 < 9\nb) x − 3 ≥ 10\nc) 5x ≤ 35\nd) $\\frac{x}{2} > 6$", "a) x < 5   b) x ≥ 13   c) x ≤ 7   d) x > 12"),
      O(2, "Løs, og tegn løsningen på en tallinje.\na) 3x + 1 ≤ 13\nb) 2x − 5 > 3\nc) 10 ≥ 4x − 2", "a) x ≤ 4: fylt prikk på 4, pil mot venstre.   b) x > 4: hul prikk på 4, pil mot høyre.   c) x ≤ 3: fylt prikk på 3, pil mot venstre."),
      O(2, "Er x = 5 med i løsningen?\na) 6x < 30\nb) 2x + 3 ≥ 13\nc) 40 − 3x > 20", "a) Nei, 30 er ikke mindre enn 30.   b) Ja, 13 er lik 13.   c) Ja, 25 > 20."),
      O(3, "Du har 200 kr og vil kjøpe så mange hefter til 36 kr som mulig. Du må ha 15 kr igjen til bussen. Lag en ulikhet, og finn ut hvor mange du kan kjøpe.", "36x + 15 ≤ 200 gir 36x ≤ 185 og x ≤ 5,13 … Du kan kjøpe høyst 5."),
      O(3, "Løs ulikhetene.\na) 5x + 2 < 3x + 12\nb) 2(x + 1) ≥ 14\nc) 7x − 4 > 6x", "a) x < 5   b) x ≥ 6   c) x > 4"),
      O(3, "Tre omvisninger er ferdige, med 11, 14 og 9 besøkende. Målet er minst 60 besøkende på fem omvisninger. Hvor mange må de to siste ha til sammen?", "34 + x ≥ 60, så x ≥ 26. Minst 26 til sammen."),
      O(4, "Klatreparken: Enkeltbillett koster 180 kr. Årskort koster 650 kr, og med det koster hvert besøk 50 kr. Hvor mange ganger må du gå for at årskortet skal lønne seg? Løs med ulikhet, og kontroller med en tabell.", "650 + 50x < 180x gir 650 < 130x, så x > 5. Du må gå minst 6 ganger: 950 kr mot 1080 kr. Ved 5 besøk er det likt, 900 kr."),
      O(4, "En trekant har to sider på 5 cm og 8 cm. Den tredje siden er x cm. Prøv å tegne eller å legge med strimler. Hvor kort og hvor lang kan x være?", "3 < x < 13. Er x 3 cm eller kortere, når ikke de to korteste sidene sammen. Er x 13 cm eller lengre, når ikke 5 og 8 sammen."),
      O(5, "Finn alle positive hele tall som passer i begge: 2x + 3 > 10 og 4x ≤ 27.", "x > 3,5 og x ≤ 6,75. Tallene er 4, 5 og 6."),
      O(5, "Løs ulikhetene. Pass på tegnet, og kontroller med tall.\na) 12 − 3x > 0\nb) −4x ≤ 20\nc) 5 − x < 2", "a) 12 > 3x, så x < 4   b) x ≥ −5   c) 5 < 2 + x, så x > 3")
    ] },

  { navn: "Loggboka: Er det vinden?", ferd: [], km: "KM13296 KM13290",
    inn: [
`Rolf har lagt fram en forklaring som kan prøves. Hvis vinden skyver på viserne, må uret tape **mer** når det blåser mye. Og denne uka er perfekt, for det skal blåse alt fra ingenting til liten storm.

De setter opp en ulikhet før de måler. La t være tapet i minutter på ett døgn. Til nå har det alltid vært slik at

$48 \\le t \\le 49$

Hvis vinden har noe å si, må de finne et døgn som er **utenfor** dette. Finner de ikke det, selv i storm, er det noe annet.`,
      { tab: [["Døgn", "Sterkeste vind", "Tap"], ["28.–29. september", "4 m/s", "49 min"], ["29.–30. september", "17 m/s", "48 min"], ["30. september–1. oktober", "9 m/s", "49 min"], ["1.–2. oktober", "22 m/s, liten storm", "49 min"], ["2.–3. oktober", "2 m/s", "49 min"]] },
      { eks: "Noen døgn er tapet 48 og andre 49. Kan det komme av at de leser av hele minutter?", los: ["Når uret viser 9.21, kan den egentlige avlesningen være litt over eller litt under. La m være det nøyaktige antallet minutter: 20,5 ≤ m < 21,5.", "Hver avlesning kan altså bomme med inntil et halvt minutt, og vi trekker to avlesninger fra hverandre. Da kan tapet bomme med inntil **ett minutt**.", "Er det riktige tapet 48,8, får vi noen ganger 48 og andre ganger 49. Det er **avlesningen** som varierer, ikke uret."] },
      LOGG("Lørdag 3. oktober", `**Forklaring 3: Vinden.**

**Hvis det er vinden,** må tapet bli større når det blåser mer.

**Tallene sier:** I liten storm var tapet 49 minutter. Da det nesten var vindstille, var det også 49 minutter. Alle fem døgnene passer i 48 ≤ t ≤ 49.

**Og en ting til:** Uret har to skiver. Den ene vender mot havna og får vinden rett på, og den andre står i le. De viser det samme, på minuttet.

**Vi mener:** Vinden er ikke grunnen. Strøket. Rolf tok det pent.`)
    ],
    oppg: [
      O(2, "Skriv som ulikhet: Liten storm er vind fra og med 20,8 m/s til og med 24,4 m/s. La v være vindstyrken.", "20,8 ≤ v ≤ 24,4"),
      O(3, "I en gammel vaktbok fra vinteren 1992 står det at uret tapte 50 minutter ett døgn. Passer det i 48 ≤ t ≤ 49? Må de gi opp det de har funnet ut?", "Nei, det passer ikke. Men en avlesning kan bomme med et halvt minutt hver vei, og vaktmesteren kan ha lest av litt etter klokka tolv. Ett tall som er ett minutt utenfor, velter ikke det de har funnet, men de bør skrive det ned og se etter flere."),
      O(4, "Tapet er omtrent 48,8 minutter i døgnet. Etter hvor mange døgn er det samlede tapet mer enn 100 timer? Skriv ulikheten og løs den.", "48,8x > 6000 gir x > 122,95 … Etter 123 døgn."),
      O(5, "Kommunen sier at uret er «godt nok» hvis det tar feil av høyst 5 minutter. Uret taper 2 minutter og 2 sekunder i timen. Omtrent hvor lenge er det godt nok hver gang det har vist riktig? Husk at det er litt foran like før også.", "2 min 2 s er omtrent 2,03 minutter. 2,03x ≤ 5 gir x ≤ 2,46 timer. Det er innenfor 2,46 timer før og 2,46 timer etter, til sammen omtrent 4,9 timer av 14,75 døgn.")
    ] }
  ],
  sam: ["En ulikhet har mange løsninger. ≤ betyr «høyst», og ≥ betyr «minst».", "På tallinja: fylt prikk når grensen er med, hul prikk når den ikke er det.", "Løs ulikheter som likninger: Gjør det samme på begge sider. Deler du på et negativt tall, må tegnet snus.", "Kontroller med tre tall: grensen, ett på hver side av den.", "Teksten bestemmer om du skal runde opp eller ned.", "Tapet er alltid mellom 48 og 49 minutter, i storm og i stille vær. Forklaring 3, vinden, er strøket."] }
])];
}
