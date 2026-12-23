/* Matte 7, kapittel 9: Programmering med data. Tegnesakene kommer fra matte-7.js. Alle programmene ligger i KODER og er kjørt i Python 3. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, linjedia, soyledia, MESS, STAAL, BLEKK, PAPIR, KODE } = BOKER["matte-7"].h;
// Liste som skuffer med plassnummer under
const skuffer = (navn, l, { merk = -1, b = 440, alt } = {}) => { const w = Math.min(62, (b - 90) / l.length); return svg(b, 84, TX(72, 38, navn, { a: "end", s: 16, v: 800 }) + l.map((v, i) => R(84 + i * w, 10, w - 4, 44, i === merk ? "gul" : "bla", { o: i === merk ? .8 : .22, r: 5 }) + F.tx(82 + i * w + w / 2, 39, String(v), { s: 19 }) + TX(82 + i * w + w / 2, 74, String(i), { s: 14, f: "rod", v: 700 })).join(""), alt || `Liste ${navn} med ${l.join(", ")}. Plassene er nummerert fra 0`, b); };
// Månen: fase 0 = ny, .5 = full
const maane = (x, y, r, ny) => ny ? C(x, y, r, "#2b3557", { k: BLEKK, w: 2 }) : C(x, y, r, "#fff3cf", { k: BLEKK, w: 2 }) + C(x - r * .3, y - r * .2, r * .18, "#eadcae", { w: 0, k: "none" }) + C(x + r * .3, y + r * .25, r * .22, "#eadcae", { w: 0, k: "none" });
const TIDE = [[7, 119], [9, 185], [11, 200], [13, 217], [15, 177], [17, 116], [19, 63], [21, 76], [23, 123], [25, 173], [27, 192], [29, 208]];
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Program\u00admering med data",
  f: svg(640, 262, `<rect width="640" height="262" rx="12" fill="#cfd8ea"/><rect y="206" width="640" height="56" fill="#8a6a43"/>` + G(250, 112, 1, R(-150, -94, 300, 186, "#1c2747", { k: BLEKK, w: 4, r: 12 }) + [["tap = [49, 48, 49, 49, 49]", "#ffd86b"], ["total = 0", "#fff"], ["for t in tap:", "#8fd3ff"], ["    total = total + t", "#fff"], ["print(total / len(tap))", "#9be3b0"], ["48.8", "#ff9d8a"]].map(([t, f], i) => `<text x="-132" y="${-62 + i * 26}" font-size="16" font-family="monospace" font-weight="700" fill="${f}" xml:space="preserve">${t}</text>`).join("") + `<path d="M-40 92h80l12 18H-52z" fill="${STAAL}" stroke="${BLEKK}" stroke-width="2.6"/>`) + G(506, 132, 1, `<g transform="rotate(5)">` + R(-70, -86, 140, 166, PAPIR, { k: BLEKK, w: 2.4 }) + F.tx(0, -60, "LOGG", { s: 17, f: BLEKK, v: 800 }) + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M-54 ${-40 + i * 17}h42M4 ${-40 + i * 17}h46" stroke="#8a6f45" stroke-width="3"/>`).join("") + "</g>"), "En dataskjerm med et lite program som regner ut gjennomsnittet av fem målinger. Ved siden av ligger loggboka", 640),
  laer: ["Lage lister i Python og hente ut verdier", "Bruke løkker og vilkår til å summere, telle og sortere data", "Lete gjennom et datasett med flere kolonner", "Bruke et program til å oppdage sammenhenger"],
  inn: [
`Loggboka er blitt tykk. Nadia har skrevet av uret hver dag i fem uker, og hun har målt tidevannet på kaia annenhver dag, bare fordi hun liker tabeller.

– Vi må se etter mønster i alt dette, sier hun. – Men det tar evigheter for hånd.

– Ikke for en datamaskin, sier Birk.

I dette kapitlet skriver du programmer i **Python**. Du kan kjøre dem på en datamaskin eller i en nettside med Python, men du kan også lese dem på papiret og finne ut hva de gjør. Å kunne **lese** et program er halve jobben. I Python skrives desimaltall med punktum: 48.8 betyr 48,8.`
  ],
  del: [
  { navn: "Lister og løkker", ferd: ["m7-kode-liste"], km: "KM13293", antall: 1,
    inn: [
`En vanlig variabel rommer én verdi. En **liste** rommer mange i rekkefølge. Den skrives med hakeparenteser og komma mellom verdiene:`,
      { f: KODE(["tap = [49, 48, 49, 49, 49]", "print(tap[0])", "print(tap[1])", "print(len(tap))"], ["49", "48", "5"]) },
      { f: skuffer("tap", [49, 48, 49, 49, 49], { merk: 1 }), t: "Tenk på lista som skuffer. De røde tallene er plassnumrene. De begynner på 0, så tap[1] er den **andre** skuffen." },
`**len** er kort for *length*, lengde, og forteller hvor mange verdier det er i lista. Når det er fem verdier, heter den siste plassen 4. Spør du etter tap[5], stopper programmet med en feilmelding, for det finnes ingen slik skuff.

### Gå gjennom lista

Skal du gjøre noe med **alle** verdiene, bruker du en løkke. «for t in tap:» betyr «ta verdiene i tap én etter én, og kall den du holder på med, for t». Linjene med innrykk gjøres for hver verdi.`,
      { eks: "Hva skriver programmet ut?", f: KODE(["tap = [49, 48, 49, 49, 49]", "total = 0", "for t in tap:", "    total = total + t", "print(total)", "print(total / len(tap))"], ["244", "48.8"]), los: ["total starter på 0. Så blir den 49, 97, 146, 195 og til slutt **244**.", "De to siste linjene har ikke innrykk, så de kjøres bare én gang, etter løkka.", "244 : 5 = **48,8**. Det er gjennomsnittet."] },
`Legg merke til linja «total = total + t». I matematikk ville det vært umulig, men i Python betyr = «**sett til**». Regn ut høyre side først, og legg svaret i total.

### Verktøy som finnes fra før

Python kan det vanligste selv: **sum**, **max**, **min** og **sorted**. Og med **append** legger du til en ny verdi bakerst i lista.`,
      { f: KODE(["tider = [62, 75, 58, 91, 84]", "print(sum(tider) / len(tider))", "print(max(tider) - min(tider))", "sortert = sorted(tider)", "print(sortert)", "print(sortert[2])", "tider.append(70)", "print(len(tider))"], ["74.0", "33", "[58, 62, 75, 84, 91]", "75", "6"]), t: "Gjennomsnitt, variasjonsbredde og median. Med fem verdier er den midterste på plass 2." },
      { eks: "Skriv et program som teller hvor mange av tidene som er under 70 sekunder.", f: KODE(["tider = [62, 75, 58, 91, 84, 66]", "antall = 0", "for t in tider:", "    if t < 70:", "        antall = antall + 1", "print(antall)"], ["3"]), los: ["Vi trenger en teller som starter på 0.", "For hver tid sjekker vi med **if** om den er under 70. Bare da øker telleren med 1.", "Linja under if har **dobbelt innrykk**, for den hører til både løkka og vilkåret. 62, 58 og 66 er under 70, så svaret er 3."] },
      { feil: "Jeg setter «total = 0» **inne i** løkka.", rett: "Da nullstilles summen for hver runde, og til slutt inneholder total bare den siste verdien. Det som skal gjøres **én gang**, må stå før eller etter løkka, uten innrykk." }
    ],
    oppg: [
      O(1, "Lista er a = [5, 8, 2, 9]. Hva skrives ut?\na) print(a[0])\nb) print(a[3])\nc) print(len(a))\nd) print(max(a))", "a) 5   b) 9   c) 4   d) 9"),
      O(1, "Skriv en liste med navnet dager som inneholder tallene 3, 6 og 10. Skriv så linja som legger til 15 bakerst.", "dager = [3, 6, 10] og dager.append(15)"),
      O(2, "Hva skriver programmet ut?", "9 og 27", { f: KODE(["poeng = [4, 9, 6, 8]", "print(max(poeng))", "print(sum(poeng))"], ["9", "27"], { skjul: true }) }),
      O(3, "Hva skriver programmet ut? Lag en tabell over x og s for hver runde.", "s blir 2, 7 og 14. Programmet skriver 14.", { f: KODE(["s = 0", "for x in [2, 5, 7]:", "    s = s + x", "print(s)"], ["14"], { skjul: true }) }),
      O(3, "Programmet skal regne ut gjennomsnittet, men det er to feil. Finn dem.", "«snitt = 0» skal være «total = 0», eller omvendt, for total finnes ikke når løkka begynner. Og det skal deles på len(l) = 4, ikke på 5.", { f: KODE(["l = [12, 15, 9, 4]", "snitt = 0", "for x in l:", "    total = total + x", "print(total / 5)"], null) }),
      O(3, "Hva gjør programmet? Hva skrives ut?", "Det lager en ny liste med de positive tallene: [4, 7].", { f: KODE(["grader = [-3, 4, -1, 7, 0]", "pluss = []", "for g in grader:", "    if g > 0:", "        pluss.append(g)", "print(pluss)"], ["[4, 7]"], { skjul: true }) }),
      O(4, "Skriv et program som finner hvor mange av tallene i lista [14, 7, 22, 9, 30, 5] som er minst 10, og summen av dem.", "antall = 0 og total = 0 først. Så en løkke med «if x >= 10:», der både antall og total økes. Svaret er 3 og 66."),
      O(4, "Skriv et program som finner det største tallet i en liste **uten** å bruke max. Begynn med: storst = l[0]", "storst = l[0]\nfor x in l:\n    if x > storst:\n        storst = x\nprint(storst)"),
      O(5, "Programmet skal finne medianen. Virker det for alle lister? Prøv for hånd med listene [3, 9, 5] og [3, 9, 5, 7]. Tegnet // er deling uten desimaler.", "Med tre tall: 3 // 2 = 1, og plass 1 i [3, 5, 9] er 5. Riktig. Med fire tall: 4 // 2 = 2, og plass 2 i [3, 5, 7, 9] er 7. Det er feil, for medianen er 6. Programmet må ha et vilkår for partall, der det tar gjennomsnittet av plass 1 og 2.", { f: KODE(["l = [3, 9, 5]", "s = sorted(l)", "midt = len(s) // 2", "print(s[midt])"], ["5"], { skjul: true }) }),
      O(5, "Hva skriver programmet ut? Hva regner det egentlig ut?", "1, 2, 4, 8, 16 og 32 på hver sin linje. Det er potensene av 2, fra $2^0$ til $2^5$.", { f: KODE(["tall = [1]", "for i in range(5):", "    tall.append(tall[i] * 2)", "for x in tall:", "    print(x)"], ["1", "2", "4", "8", "16", "32"], { skjul: true }) })
    ] },

  { navn: "Lete i et datasett", ferd: ["m7-kode-data"], km: "KM13293 KM13290", antall: 1,
    inn: [
`Et datasett har som regel flere kolonner. Fra uværsuka har de både vind og tap for hvert døgn. Da kan vi bruke **to lister**, der samme plass hører sammen: vind[1] og tap[1] er fra det samme døgnet.`,
      { eks: "Hva var tapet de døgnene det blåste mer enn 15 m/s?", f: KODE(["vind = [4, 17, 9, 22, 2]", "tap = [49, 48, 49, 49, 49]", "for i in range(len(vind)):", "    if vind[i] > 15:", "        print(vind[i], tap[i])"], ["17 48", "22 49"]), los: ["range(len(vind)) gir plassene 0, 1, 2, 3 og 4.", "For hver plass i sjekker vi vinden. Er den over 15, skriver vi ut begge tallene fra den samme plassen.", "Det var 17 og 22 m/s. Tapet var 48 og 49 minutter, som ellers."] },
`### Rader som hører sammen

Blir det mange kolonner, er det tryggere å la hver **rad** være en liten liste. Da kan ikke verdiene komme fra hverandre når du sorterer.

Her er Nadias målinger fra kaia i september: datoen, og forskjellen mellom flo og fjære i centimeter.`,
      { f: KODE(["data = [[7, 119], [9, 185], [11, 200],", "        [13, 217], [15, 177], [17, 116],", "        [19, 63], [21, 76], [23, 123],", "        [25, 173], [27, 192], [29, 208]]", "for dag, f in data:", "    if f > 190:", "        print(dag, \"september:\", f, \"cm\")"], ["11 september: 200 cm", "13 september: 217 cm", "27 september: 192 cm", "29 september: 208 cm"]), t: "«for dag, f in data» henter ut begge tallene i raden på en gang." },
      { f: linjedia(TIDE.map(x => String(x[0])), [[TIDE.map(x => x[1]), "bla"]], { min: 0, max: 250, steg: 50, b: 540, h: 230, enhet: "cm", alt: "Linjediagram over forskjellen mellom flo og fjære i september. To topper, rundt 13. og 29., og en bunn rundt 19." }), t: "De samme tallene som diagram. Nederst står datoen i september. (Tallene er Kartverkets beregninger for Kristiansund, avrundet.)" },
`Programmet og diagrammet viser det samme: Forskjellen går opp og ned i **bølger**. Omtrent to uker etter den ene toppen kommer den neste. Når forskjellen er størst, kalles det **springflo**. Når den er minst, heter det **nippflo**.

### Finn den beste raden

Vil du vite **hvilken dag** forskjellen var størst, holder det ikke med max. Du må ta vare på hele raden:`,
      { f: KODE(["data = [[9, 185], [13, 217], [19, 63]]", "best = data[0]", "for rad in data:", "    if rad[1] > best[1]:", "        best = rad", "print(best)"], ["[13, 217]"]), t: "best er alltid den beste raden vi har sett til nå. rad[1] er det andre tallet i raden." },
      { regel: "Fire mønstre løser det meste:\n- **Summere:** total = 0 før løkka, og legg til i løkka.\n- **Telle:** antall = 0 før løkka, og øk med 1 når vilkåret er sant.\n- **Filtrere:** tom liste før løkka, og append når vilkåret er sant.\n- **Finne den beste:** best = den første, og bytt når du finner en bedre.", navn: "Programmønstre" },
      { eks: "Hva er gjennomsnittet av forskjellen for de døgnene den var under 120 cm?", f: KODE(["data = [[7, 119], [9, 185], [17, 116],", "        [19, 63], [21, 76], [23, 123]]", "total = 0", "antall = 0", "for dag, f in data:", "    if f < 120:", "        total = total + f", "        antall = antall + 1", "print(total / antall)"], ["93.5"]), los: ["Vi både summerer og teller, men bare når vilkåret er sant: 119, 116, 63 og 76.", "119 + 116 + 63 + 76 = 374, og 374 : 4 = **93,5 cm**.", "Hadde vi delt på len(data), ville vi delt på 6 og fått feil svar."] },
      { feil: "«Programmet kjørte uten feilmelding, så svaret er riktig.»", rett: "Python klager bare når den ikke **forstår** deg. Den vet ikke hva du *mente*. Prøv alltid programmet på noen få tall der du kan regne ut svaret selv." }
    ],
    oppg: [
      O(1, "navn = [\"Ada\", \"Bo\", \"Cem\"] og alder = [12, 15, 11]. Hva skrives ut?\na) print(navn[1])\nb) print(alder[0])\nc) print(navn[2], alder[2])", "a) Bo   b) 12   c) Cem 11"),
      O(2, "Hva skrives ut? Hva forteller det?", "2 og 3 på hver sin linje. Det er **plassene** til dagene med mer enn 5 mm regn, ikke hvor mye det regnet. Plass 2 er den tredje dagen.", { f: KODE(["regn = [0, 3, 12, 7, 0]", "for i in range(len(regn)):", "    if regn[i] > 5:", "        print(i)"], ["2", "3"], { skjul: true }) }),
      O(2, "Hvilket mønster trenger du: summere, telle, filtrere eller finne den beste?\na) Hvor mange dager var det frost?\nb) Hvilken elev løp fortest?\nc) Hvor mye regn falt det i uka?\nd) Lag en liste over alle som er over 150 cm.", "a) telle   b) finne den beste   c) summere   d) filtrere"),
      O(3, "Skriv ferdig programmet, så det skriver ut navnet på alle som har mer enn 20 poeng.", "if poeng > 20:   og på linja under: print(navn). Da skrives Bo og Dina ut.", { f: KODE(["data = [[\"Ada\", 14],", "        [\"Bo\", 23],", "        [\"Dina\", 31]]", "for navn, poeng in data:", "    if ________:", "        ________"], null) }),
      O(3, "Hva skriver programmet ut?", "Tirsdag og 18. Det er dagen med høyest temperatur.", { f: KODE(["data = [[\"mandag\", 14],", "        [\"tirsdag\", 18],", "        [\"onsdag\", 11]]", "best = data[0]", "for rad in data:", "    if rad[1] > best[1]:", "        best = rad", "print(best[0], best[1])"], ["tirsdag 18"], { skjul: true }) }),
      O(4, "Programmet med mandag 14, tirsdag 18 og onsdag 11 finner den varmeste dagen. Endre det så det finner den **kaldeste**. Hvilket tegn må du bytte?", "> må bli <. Da skrives «onsdag 11»."),
      O(4, "Skriv et program som regner ut hvor mange prosent av tallene i en liste som er over gjennomsnittet. Prøv det på [2, 4, 4, 10].", "l = [2, 4, 4, 10]\nsnitt = sum(l) / len(l)\nantall = 0\nfor x in l:\n    if x > snitt:\n        antall = antall + 1\nprint(100 * antall / len(l))\nSnittet er 5, og bare 10 er over: 25 %."),
      O(5, "Samle data selv: Mål temperaturen eller noe annet to ganger om dagen i en uke. Legg det i et datasett med rader, og skriv et program som finner gjennomsnittet om morgenen og om ettermiddagen hver for seg.", "Rader som [dag, morgen, ettermiddag], for eksempel [\"ma\", 4, 9]. Bruk to totaler i den samme løkka, og del begge på len(data).", { linjer: 4 }),
      O(5, "Programmet prøver alle hele tall fra −10 til 10 og skriver ut dem som løser en likning. Hva skrives ut? Hvilken likning er det?", "−5 og 4. Likningen er $x^2 + x = 20$. I Python skrives en potens med to stjerner, og to likhetstegn spør om noe er likt.", { f: KODE(["for x in range(-10, 11):", "    if x ** 2 + x == 20:", "        print(x)"], ["-5", "4"], { skjul: true }) })
    ] },

  { navn: "Loggboka: Et mønster på himmelen", ferd: [], km: "KM13293 KM13290",
    inn: [
`Uret har vist riktig tre ganger mens de har fulgt med. Birk vil ha en liste over alle gangene framover. Han skriver tida som et tall, der **11.5** betyr 11. september kl. 12, altså midt på dagen.`,
      { eks: "Når viser uret riktig?", f: KODE(["d = 11.5", "for n in range(4):", "    print(d)", "    d = d + 14.75"], ["11.5", "26.25", "41.0", "55.75"]), los: ["26.25 er 26. september og en firedel av et døgn, altså **kl. 6**. Det stemmer.", "41.0: September har 30 dager, så 41 − 30 = 11. Det er **11. oktober kl. 0**. Det stemmer også.", "55.75: 55 − 30 = 25, og 0,75 døgn er 18 timer. Neste gang er **25. oktober kl. 18**."] },
`– Hva skjer egentlig på akkurat de dagene? sier Eira. – De må da være spesielle på et vis.

Anton har en almanakk innenfor jakka. Det har han alltid hatt. Han legger den på benken og peker på de små rundingene ved datoene. Noen er svarte, og noen er hvite. En svart betyr nymåne, og en hvit betyr fullmåne.`,
      { f: svg(560, 176, [["11. sept. kl. 12", "nymåne 11. sept.", 1], ["26. sept. kl. 6", "fullmåne 26. sept.", 0], ["11. okt. kl. 0", "nymåne 10. okt.", 1], ["25. okt. kl. 18", "fullmåne 26. okt.", 0]].map(([a, b, ny], i) => { const x = 74 + i * 138; return TX(x, 22, a, { s: 14, v: 800 }) + R(x - 62, 34, 124, 108, "#26304f", { k: BLEKK, w: 2, r: 8 }) + maane(x, 88, 32, ny) + TX(x, 164, b, { s: 13.5 }); }).join(""), "Fire tidspunkter da uret viser riktig, og månen den samme dagen: nymåne, fullmåne, nymåne og fullmåne", 580), t: "Øverst: når uret viser riktig. Nederst: hva almanakken sier om månen." },
      LOGG("Torsdag 15. oktober", `**Vi har funnet et mønster vi ikke lette etter.** Hver gang uret viser riktig, er det **nymåne eller fullmåne**, på dagen eller dagen etter eller før.

**Er det tilfeldig?** Det går omtrent 29,5 døgn fra en nymåne til den neste. Halvparten er 14,75. Det er *vårt* tall!

**Og et mønster til:** I Nadias tabell er forskjellen mellom flo og fjære størst rundt 13. og 29. september. Det er et par dager etter nymåne og fullmåne.

**Vi mener:** Havnefogden bestilte hjul «etter egen beregning». Var det *månen* han regnet på? Men hvorfor skal et tårnur følge månen? Vetle mener det er varulver.`)
    ],
    oppg: [
      O(2, "Hva må du endre i programmet til Birk for å få de **ti** neste gangene?", "range(4) må bli range(10)."),
      O(3, "Regn ut den femte gangen: 55.75 + 14.75. Hvilken dato og hvilket klokkeslett blir det? Oktober har 31 dager.", "70.5. 70 − 30 − 31 = 9, så det er 9. november kl. 12, hvis vi ser bort fra at klokka stilles til vintertid imens. Den dagen er det nymåne igjen."),
      O(3, "Birk vil bare ha hver **andre** gang, altså nymånene. Hvilken linje må han endre, og til hva? Hvilke tre tall skrives ut først?", "Siste linje: d = d + 29.5. Da skrives 11.5, 41.0 og 70.5."),
      O(4, "Hva skriver programmet ut, og hva forteller tallet om uret? Finn svaret uten datamaskin.", "24. Så mange ganger viser uret riktig i løpet av 365 døgn etter den første gangen, for 365 : 14,75 ≈ 24,7.", { f: KODE(["n = 0", "for i in range(1, 100):", "    if 14.75 * i <= 365:", "        n = n + 1", "print(n)"], ["24"], { skjul: true }) }),
      O(4, "Programmet skal skrive ut omtrent hva uret viser kl. 12 hver dag, i minutter etter tolv. Tegnet % gir resten når man deler, så 730 % 720 er 10. Hva skrives ut? Hvilke klokkeslett er det?", "671.2, 622.4 og 573.6. Det er 11.11, 10.22 og 9.34, akkurat som i loggen for 12., 13. og 14. september.", { f: KODE(["m = 720", "for dag in range(12, 15):", "    m = (m - 48.8) % 720", "    print(round(m, 1))"], ["671.2", "622.4", "573.6"], { skjul: true }) }),
      O(5, "Natt til 25. oktober stilles klokka én time tilbake, men ingen stiller på tårnuret. Da viser uret riktig på et annet tidspunkt enn det programmet sier. Skjer det tidligere eller senere? Omtrent hvor mye, når uret taper 2,03 minutter i timen?", "Senere. Når det er 25. oktober kl. 18 etter sommertid, er den riktige tida 17, så tårnuret er én time foran. Den timen må det tape først: 60 : 2,03 ≈ 29,5 timer. Da er det mandag 26. oktober omtrent kl. 22.30.")
    ] }
  ],
  samf: svg(640, 254, [["Summere", ["total = 0", "for x in liste:", "    total = total + x"], "bla"], ["Telle", ["antall = 0", "for x in liste:", "    if x > 10:", "        antall = antall + 1"], "gronn"], ["Filtrere", ["store = []", "for x in liste:", "    if x > 10:", "        store.append(x)"], "oransje"], ["Finne den beste", ["best = liste[0]", "for x in liste:", "    if x > best:", "        best = x"], "lilla"]].map(([n, l, f], i) => { const x = 5 + i % 2 * 318, y = 5 + Math.floor(i / 2) * 124; return R(x, y, 310, 116, f, { r: 9, o: .16 }) + TX(x + 14, y + 23, n, { a: "start", s: 16, v: 800 }) + l.map((t, j) => `<text x="${x + 14 + (t.length - t.trimStart().length) * 8.4}" y="${y + 45 + j * 19}" font-family="ui-monospace, Menlo, Consolas, monospace" font-size="14" font-weight="600" fill="var(--ink)">${t.trimStart().replace(/>/g, "&gt;")}</text>`).join(""); }).join(""), "Fire korte programmer: summere, telle, filtrere og finne den beste", 600),
  sam: ["En liste rommer mange verdier. Den første har plass 0, og len gir antallet.", "for går gjennom lista. Linjer med innrykk hører til løkka, og if gjør at noe bare skjer når vilkåret er sant.", "sum, max, min, sorted og append er verktøy som finnes fra før.", "Fire mønstre: summere, telle, filtrere og finne den beste.", "Et program uten feilmelding kan likevel gi feil svar. Prøv med tall du kan kontrollere.", "Uret viser riktig hver gang det er nymåne eller fullmåne. Det er neppe tilfeldig."] }
])];
}
