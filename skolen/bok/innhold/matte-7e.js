/* Matte 7, kapittel 5: Likninger. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, maskin, skive, kl, taarn, MESS, STAAL, BLEKK, STEIN, linjedia } = BOKER["matte-7"].h;
// Stolpemodell: rader = [[ [bredde, tekst, farge], … ], …] der begge radene er like lange
const stolper = (rader, { b = 460, navn = [], alt = "To like lange stolper", maks = b, h = 40 } = {}) => { const x0 = navn.length ? 74 : 8, W = b - x0 - 8; return svg(b, rader.length * (h + 10) + 8, rader.map((r, j) => { const sum = r.reduce((a, q) => a + q[0], 0); let x = x0; const y = 6 + j * (h + 10); return (navn[j] ? TX(x0 - 8, y + h / 2 + 5, navn[j], { a: "end", s: 15 }) : "") + r.map(([w, t, f]) => { const ww = w / sum * W, u = R(x, y, ww, h, f || "var(--kort)", { o: f ? .35 : 1, w: 2 }) + TX(x + ww / 2, y + h / 2 + 6, t, { v: 800, s: 17 }); x += ww; return u; }).join(""); }).join(""), alt, maks); };
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Likninger",
  f: svg(640, 280, `<rect width="640" height="280" rx="12" fill="#27315a"/>` + [[50, 40], [120, 90], [220, 34], [300, 80], [400, 40], [470, 100], [600, 60], [560, 30], [350, 130]].map(q => C(...q, 1.8, "#fff", { w: 0, k: "none" })).join("") + C(92, 150, 27, "#fff3cf", { w: 0, k: "none" }) + C(84, 143, 5, "#eadcae", { w: 0, k: "none" }) + C(100, 158, 6, "#eadcae", { w: 0, k: "none" }) + `<path d="M0 206H640V280H0z" fill="#3c4f86"/><path d="M60 214h64M72 226h40M80 238h24" stroke="#fff3cf" stroke-width="4" stroke-linecap="round" opacity=".8"/>` + `<path d="M0 280V252Q60 236 120 250T260 246T400 262V280z" fill="#4b4438"/>` + [[30, 254, 12], [70, 250, 9], [170, 252, 13], [220, 250, 9], [300, 256, 12]].map(([x, y, r]) => `<path d="M${x - r} ${y}q${r} ${-r * 1.5} ${r * 2} 0z" fill="#2f6b4f" stroke="${BLEKK}" stroke-width="1.6"/>`).join("") + R(380, 226, 260, 60, "#8d8375", { k: BLEKK, w: 2.4 }) + taarn(500, 232, .42, kl(6, 0), { natt: true }) + [[420, "#3b6fb5"], [440, "#c9573f"], [574, "#2f7a6b"], [594, "#8a5a9c"]].map(([x, f]) => G(x, 240, .8, `<path d="M-9 0v-24a9 9 0 0 1 18 0V0z" fill="${f}" stroke="${BLEKK}" stroke-width="1.8"/><circle cx="0" cy="-41" r="8" fill="#e8b48f" stroke="${BLEKK}" stroke-width="1.8"/>`)).join(""), "Tidlig morgen i mørket. En nesten full måne står lavt over havet. Vannet er lavt, og steinene på stranda ligger bare. Fire elever står ved tårnet, der uret viser seks", 640),
  laer: ["Avgjøre om et tall er løsningen på en likning ved å sette prøve", "Løse likninger ved å regne baklengs og ved å gjøre det samme på begge sider", "Lage en likning av en tekst, og kontrollere svaret mot teksten", "Bruke en likning til å forutsi noe som ikke har skjedd ennå"],
  inn: [
`Hver dag taper uret 48,8 minutter. Men viserne går i ring. Når uret har tapt 12 timer til sammen, viser det riktig igjen. Når skjer det?

– Vi kan jo bare vente og se, sier Birk.

– Vi kan regne det ut, sier Nadia. – Og så kan vi stå der og se om vi hadde rett.

Det er forskjellen på å gjette og å vite. I dette kapitlet lærer du å løse **likninger**: å finne et tall du ikke kjenner, når du vet noe om det. Til slutt møtes de på torget klokka seks om morgenen. Stiller du opp?`
  ],
  del: [
  { navn: "Hva er en løsning?", ferd: ["m7-likning-prov"], km: "KM13291", antall: 1,
    inn: [
`En **likning** er en påstand om at to ting er like mye verdt, der minst ett tall er ukjent. Det ukjente kaller vi gjerne x.

$2x + 3 = 11$

På verkstedet har Ragnhild en skålvekt. På den ene siden ligger to like tannhjul og et lodd på 3 hg. På den andre siden ligger det 11 hg. Vekta står i ro. Hva veier ett hjul?`,
      { f: F.vekt(["x", "x", "3"], ["11"]), t: "Vekta er i balanse. Da er 2x + 3 og 11 like mye." },
`### Sett prøve

Å **løse** likningen er å finne tallet som gjør påstanden sann. Tror du at du har funnet det, trenger du aldri spørre noen om det er riktig. Sett tallet inn og se:

- Prøv x = 5. Venstre side: 2 · 5 + 3 = 13. Høyre side: 11. Ikke like, så 5 er **ikke** løsningen.
- Prøv x = 4. Venstre side: 2 · 4 + 3 = 11. Høyre side: 11. Like! **x = 4** er løsningen.

Dette kalles å **sette prøve**. Regn ut venstre side for seg og høyre side for seg, og sammenlign.`,
      { feil: "«x = 4 er riktig, for det står det i fasiten.»", rett: "Fasiten kan ha trykkfeil. Prøven kan ikke det. Når venstre og høyre side blir like, er det **bevist** at tallet passer." },
`### Finn løsningen ved å prøve deg fram

Du kan gjette, og så bruke svaret til å gjette bedre. Skriv det i en tabell, så ser du hvilken vei du må gå.`,
      { eks: "Løs $7x - 12 = 37$ ved å prøve.", los: ["x = 5: 7 · 5 − 12 = 23. For lite.", "x = 10: 7 · 10 − 12 = 58. For mye.", "x = 7: 7 · 7 − 12 = 37. **x = 7** er løsningen.", "Når 5 gir for lite og 10 for mye, må løsningen ligge mellom dem. Da er det lurt å prøve midt imellom."] },
`### Regn baklengs

Noen likninger er en rekke med ting som er gjort med x. I $2x + 3 = 11$ er x først ganget med 2, og så er det lagt til 3. Da kan du gå baklengs og gjøre det **motsatte** i omvendt rekkefølge. Det er som med sokker og sko: Du tar på sokkene først, men du tar av skoene først.`,
      { f: maskin("x", ["· 2", "+ 3"], "11", { bak: [": 2", "− 3"], b: 520, alt: "En maskin: x ganges med 2 og får lagt til 3, og det blir 11. Baklengs: 11 minus 3 er 8, og 8 delt på 2 er 4" }), t: "11 − 3 = 8, og 8 : 2 = 4." },
      { eks: "Løs $\\frac{x}{3} - 5 = 4$ ved å regne baklengs.", los: ["x er delt på 3, og så er det trukket fra 5. Svaret ble 4.", "Baklengs: 4 + 5 = 9, og 9 · 3 = **27**.", "Prøve: 27 : 3 − 5 = 9 − 5 = 4. Det stemmer."] },
      { tenk: "Noen likninger er rare. Finn ut hvor mange tall som passer i hver av dem: $x + 2 = x + 5$, $x \\cdot x = 49$ og $2(x + 1) = 2x + 2$.", svar: "Ingen tall passer i den første, for 2 og 5 kan ikke bli like. To tall passer i den andre: 7 og −7. Alle tall passer i den tredje, for de to sidene er det samme uttrykket skrevet på to måter." }
    ],
    oppg: [
      O(1, "Sett prøve. Er x = 6 løsningen?\na) x + 9 = 15\nb) 3x = 16\nc) 20 − x = 14\nd) 2x + 1 = 13", "a) Ja   b) Nei, 3 · 6 = 18   c) Ja   d) Ja"),
      O(1, "Hvilket av tallene er løsningen?\na) 5x = 35: 6, 7 eller 8\nb) x − 8 = 5: 3, 12 eller 13\nc) x : 4 = 3: 7, 12 eller 1", "a) 7   b) 13   c) 12"),
      O(2, "Regn baklengs.\na) Jeg tenkte på et tall, ganget med 5 og la til 2. Da fikk jeg 47.\nb) Jeg tenkte på et tall, trakk fra 6 og delte på 2. Da fikk jeg 10.", "a) (47 − 2) : 5 = 9   b) 10 · 2 + 6 = 26"),
      O(2, "Fyll ut tabellen for 4x − 5, og bruk den til å løse 4x − 5 = 19.", "−1, 7, 11, 15, 19 og 23. Løsningen er x = 6.", { f: svg(400, 82, [["x", "1", "3", "4", "5", "6", "7"], ["4x − 5", "", "", "", "", "", ""]].map((r, j) => r.map((t, i) => R(i ? 78 + (i - 1) * 52 : 4, 4 + j * 36, i ? 52 : 74, 36, i ? "var(--kort)" : "bla", { o: i ? 1 : .2, w: 1.8 }) + TX(i ? 104 + (i - 1) * 52 : 41, 28 + j * 36, t, { v: 700 })).join("")).join(""), "Tabell med x lik 1, 3, 4, 5, 6 og 7 og en tom rad for 4x minus 5", 400) }),
      O(3, "Løs likningene på den måten du liker best. Sett prøve.\na) 8x + 4 = 60\nb) 50 − 3x = 26\nc) $\\frac{x}{6} + 7 = 12$", "a) x = 7   b) x = 8   c) x = 30"),
      O(3, "Mina har løst 6x − 9 = 27 og fått x = 3. Vis at det er feil. Hva kan hun ha gjort? Hva er riktig?", "6 · 3 − 9 = 9, ikke 27. Hun har kanskje regnet 27 − 9 = 18 og 18 : 6 = 3. Men 9 skal legges til: 36 : 6 = 6. x = 6."),
      O(4, "Løs ved å prøve deg fram.\na) $x^2 = 144$\nb) x · (x + 1) = 72\nc) $x^3 = 125$", "a) x = 12 (og x = −12)   b) x = 8 (og x = −9)   c) x = 5"),
      O(4, "Lag tre forskjellige likninger som alle har løsningen x = −2. Minst én av dem skal ha x på begge sider.", "Flere svar, for eksempel x + 5 = 3, 4x = −8 og 3x + 2 = x − 2. Kontroller med prøve."),
      O(5, "Løs $x^2 + x = 20$ ved å prøve. Finnes det mer enn én løsning? Prøv også med negative tall.", "x = 4, for 16 + 4 = 20, og x = −5, for 25 − 5 = 20.")
    ] },

  { navn: "Det samme på begge sider", ferd: ["m7-likning"], km: "KM13291 KM13294", antall: 1,
    inn: [
`Å gjette tar lang tid når svaret er 13,7. Å regne baklengs går bare når x står på ett sted. Her er en metode som virker uansett hvor mange ganger x står der.

Tar du bort 3 hg fra venstre side av vekta, tipper den. Tar du bort 3 hg fra **begge** sider, er den i balanse. Du kan gjøre nesten hva du vil, så lenge du gjør **det samme på begge sider**.`,
      { rad: [{ f: F.vekt(["x", "x", "3"], ["8", "3"]), t: "11 er det samme som 8 og 3." }, { f: F.vekt(["x", "x"], ["8"]), t: "Vi tok bort 3 på begge sider." }, { f: F.vekt(["x"], ["4"]), t: "Vi delte begge sider på 2." }] },
`Målet er å få **x alene** på den ene siden. Da må vi fjerne det som står sammen med x, og vi gjør det med den **motsatte** regnearten: Pluss fjernes med minus, og gange fjernes med dele.`,
      { eks: "Løs $5x - 8 = 27$.", f: F.steg(["5x - 8 = 27", ["5x = 35", "legg til 8"], ["x = 7", "del på 5"]]), los: ["Det står −8 sammen med 5x. Legg til 8 på begge sider: 5x = 35.", "5x er 5 ganger x. Del begge sider på 5: **x = 7**.", "Prøve: 5 · 7 − 8 = 35 − 8 = 27."] },
      { eks: "Løs $\\frac{x}{4} = 6$ og $x - 2{,}5 = 9$.", los: ["x er delt på 4. Gang begge sider med 4: **x = 24**. Prøve: 24 : 4 = 6.", "Legg til 2,5 på begge sider: **x = 11,5**. Løsningen trenger ikke være et helt tall."] },
`### x på begge sider

Hva om det ligger x-er i begge skålene? Da tar du bort like mange x-er fra begge sider. x-ene veier jo det samme, selv om vi ikke vet hvor mye ennå.`,
      { eks: "Løs $5x + 1 = 2x + 13$.", f: F.steg(["5x + 1 = 2x + 13", ["3x + 1 = 13", "ta bort 2x"], ["3x = 12", "trekk fra 1"], ["x = 4", "del på 3"]]), los: ["Ta bort 2x fra begge sider. Da er det x bare til venstre: 3x + 1 = 13.", "Trekk fra 1, og del på 3: **x = 4**.", "Prøve: Venstre side er 5 · 4 + 1 = 21. Høyre side er 2 · 4 + 13 = 21."] },
      { eks: "Løs $3(x + 2) = 24$.", los: ["Gang inn i parentesen: 3x + 6 = 24. Trekk fra 6: 3x = 18. Del på 3: **x = 6**.", "Her går det også raskere: Del begge sider på 3 først. x + 2 = 8, så x = 6."] },
      { regel: "1. Er det parenteser, ganger du inn og trekker sammen.\n2. Samle **x-ene** på den ene siden og **tallene** på den andre. Gjør det samme på begge sider.\n3. **Del** på tallet foran x.\n4. **Sett prøve** i den opprinnelige likningen.", navn: "Løse en likning" },
      { feil: "«4x + 6 = 30. Jeg deler på 4: x + 6 = 7,5.»", rett: "Når du deler, må du dele **alt** på begge sider. Da blir også 6 delt på 4. Det er enklere å trekke fra 6 først: 4x = 24, og **x = 6**." },
      { visste: "Likhetstegnet er ikke så gammelt. Robert Recorde fra Wales brukte det i en bok i 1557. Han var lei av å skrive «er lik» om og om igjen, og valgte to like lange streker, for «ingen to ting kan være mer like»." }
    ],
    oppg: [
      O(1, "Løs likningene.\na) x + 7 = 19\nb) x − 4 = 11\nc) 6x = 42\nd) $\\frac{x}{5} = 3$", "a) 12   b) 15   c) 7   d) 15"),
      O(1, "Hva må du gjøre på begge sider først?\na) 3x + 10 = 31\nb) 7x − 2 = 26\nc) $\\frac{x}{2} + 1 = 9$", "a) Trekke fra 10. (x = 7)   b) Legge til 2. (x = 4)   c) Trekke fra 1. (x = 16)"),
      O(2, "Løs likningene, og sett prøve.\na) 4x + 7 = 31\nb) 9x − 5 = 40\nc) 2x + 3 = 10\nd) 15 = 6x − 3", "a) 6   b) 5   c) 3,5   d) 3"),
      O(3, "Løs likningene.\na) 6x = 4x + 14\nb) 7x − 3 = 5x + 9\nc) 8 + x = 3x − 4\nd) 10x + 2 = 7x + 17", "a) 7   b) 6   c) 6   d) 5"),
      O(3, "Løs likningene.\na) 5(x − 1) = 20\nb) 2(x + 3) = x + 10\nc) 4x + 3x − 5 = 16", "a) 5   b) 4   c) 3"),
      O(3, "Hva veier ett hjul? Skriv likningen først.", "3x + 2 = x + 10 gir 2x = 8, så x = 4. Ett hjul veier 4 hg.", { f: F.vekt(["x", "x", "x", "2"], ["x", "10"]) }),
      O(4, "Løs likningene. Svarene kan være negative tall eller desimaltall.\na) 3x + 14 = 5\nb) 0,5x + 2 = 4,5\nc) 12 − 2x = 20\nd) $\\frac{2x}{3} = 8$", "a) −3   b) 5   c) −4   d) 12"),
      O(4, "Finn feilen i løsningen til Emre, og løs likningen riktig.\n\n6x − 4 = 2x + 12\n\n8x − 4 = 12\n\n8x = 16\n\nx = 2", "Han la til 2x på venstre side, men tok bort 2x på høyre. Det skal være 4x − 4 = 12, 4x = 16 og x = 4. Prøve: 20 = 20."),
      O(5, "I likningen 4x + a = 2x + 15 står a for et tall du kan velge.\na) Hva må a være for at løsningen skal bli x = 5?\nb) Hvilke verdier av a gir en løsning som er et helt positivt tall? Finn alle når a er et positivt helt tall.", "a) 2 · 5 + a = 15, så a = 5.   b) 2x = 15 − a, så 15 − a må være et positivt partall: a = 1, 3, 5, 7, 9, 11 og 13."),
      O(5, "Løs $\\frac{x + 3}{2} = x - 4$.", "Gang begge sider med 2: x + 3 = 2x − 8. Da er x = 11. Prøve: 14 : 2 = 7 og 11 − 4 = 7.")
    ] },

  { navn: "Lag likningen selv", ferd: ["m7-likning-lag"], km: "KM13294 KM13291", antall: 1,
    inn: [
`I virkeligheten er det sjelden noen som gir deg en ferdig likning. Du får et problem, og så må du lage den selv. Det er den vanskeligste delen, og den viktigste. Når likningen først står der, vet du hvordan den løses.

### Bestem hva x er

*Eira og Birk har samlet inn 1150 kr i bøsser. Birk har samlet 250 kr mer enn Eira. Hvor mye har hver av dem?*

Skriv **hele setningen**: «x er antall kroner Eira har samlet.» Da må Birk ha x + 250. Og sammen har de 1150:

$x + (x + 250) = 1150$`,
      { f: stolper([[[45, "x", "bla"], [45, "x", "bla"], [25, "250", "rod"]], [[115, "1150", "gul"]]], { navn: ["", ""], alt: "Øverst en stolpe med to like deler x og en del på 250. Under en like lang stolpe på 1150" }), t: "En tegning med stolper viser likningen. Tar du bort 250, er resten to like deler." },
`2x + 250 = 1150 gir 2x = 900 og x = 450. Er vi ferdige? Nei! Spørsmålet var hvor mye **hver av dem** har. Eira har 450 kr og Birk har 450 + 250 = 700 kr.

### Kontroller mot teksten

Sett ikke bare prøve i likningen, for den kan jo være feil. Gå tilbake til **teksten**: 450 + 700 = 1150, og 700 er 250 mer enn 450. Begge deler stemmer.`,
      { regel: "1. **Les** til du kan fortelle oppgaven uten å se.\n2. **Bestem** hva x er, og skriv det med ord. Velg gjerne det minste eller det du får spørsmål om.\n3. Skriv **alt annet** ved hjelp av x.\n4. Finn **to uttrykk** som er like store. Det er likningen.\n5. **Løs**, svar på spørsmålet, og **kontroller** mot teksten.", navn: "Fra tekst til likning" },
      { eks: "To malere tilbyr seg å male vaktrommet. Maler A tar 600 kr for å komme og 450 kr per time. Maler B tar 520 kr per time og ikke noe for å komme. Hvor mange timer må jobben ta for at de skal koste det samme?", los: ["La x være antall timer. Maler A: 600 + 450x. Maler B: 520x.", "Like dyrt: 600 + 450x = 520x. Ta bort 450x: 600 = 70x.", "x = 600 : 70 ≈ **8,6 timer**. Tar jobben kortere tid, er B billigst. Tar den lengre tid, er A billigst."] },
      { eks: "Et rektangel er 3 cm lengre enn det er bredt. Omkretsen er 34 cm. Hvor lange er sidene?", los: ["La x være bredden i centimeter. Da er lengden x + 3.", "Omkretsen er to bredder og to lengder: 2x + 2(x + 3) = 34.", "Gang inn og trekk sammen: 4x + 6 = 34. Da er 4x = 28 og x = 7.", "Sidene er **7 cm og 10 cm**. Kontroll: 7 + 10 + 7 + 10 = 34."] },
      { feil: "«Nadia er tre ganger så gammel som broren. Til sammen er de 16. Altså 3x = 16.»", rett: "Hvis x er alderen til broren, er Nadia 3x, og **sammen** er de x + 3x = 16. Da er x = 4. Broren er 4 år og Nadia 12." },
      { snakk: "Hvorfor er det ofte lurt å la x være det **minste** tallet i oppgaven? Prøv å løse oppgaven om Eira og Birk der x er det Birk har samlet. Får du samme svar?" }
    ],
    oppg: [
      O(1, "Skriv som likning, og løs.\na) Et tall pluss 14 er 40.\nb) Fire ganger et tall er 52.\nc) Halvparten av et tall er 17.", "a) x + 14 = 40, x = 26   b) 4x = 52, x = 13   c) $\\frac{x}{2} = 17$, x = 34"),
      O(2, "«Per kjøper tre is og en brus til 32 kr. Han betaler 122 kr.» Hvilken likning passer? Hva koster en is?\na) 3x = 122 + 32\nb) 3x + 32 = 122\nc) 32x + 3 = 122", "b) 3x + 32 = 122. En is koster 30 kr."),
      O(3, "Lag en likning, og løs den.\na) Tre etter hverandre følgende hele tall har summen 72. Hvilke?\nb) Lea er 5 år eldre enn Noah. Sammen er de 27 år.", "a) x + (x + 1) + (x + 2) = 72, 3x + 3 = 72, x = 23. Tallene er 23, 24 og 25.   b) x + (x + 5) = 27, x = 11. Noah er 11 og Lea 16."),
      O(3, "Trykkeriet tar 8 kr per merke og 150 kr i frakt. Regningen er på 1110 kr. Hvor mange merker ble det trykt?", "8x + 150 = 1110, 8x = 960, x = 120 merker"),
      O(3, "Tre vinkler i en trekant er til sammen 180°. Den minste er x, den neste er dobbelt så stor, og den største er tre ganger den minste. Hvor store er de?", "x + 2x + 3x = 180, x = 30. Vinklene er 30°, 60° og 90°."),
      O(4, "Treningssenter A: 299 kr i måneden og 500 kr for å bli medlem. Senter B: 349 kr i måneden og 100 kr for å bli medlem. Etter hvor mange måneder har de kostet det samme? Hvem er billigst det første halvåret?", "299x + 500 = 349x + 100 gir 400 = 50x, så x = 8 måneder. Det første halvåret er B billigst: 2194 kr mot 2294 kr."),
      O(4, "En far er 38 år og datteren er 12. Om hvor mange år er faren dobbelt så gammel som datteren?", "38 + x = 2(12 + x) gir 38 + x = 24 + 2x, så x = 14 år. Da er de 52 og 26."),
      O(4, "Lag en tekstoppgave som passer til likningen 40x + 25 = 185. Løs den etterpå.", "Løsningen er x = 4. For eksempel: En omvisning koster 40 kr per person og 25 kr i bestilling. En familie betaler 185 kr. Hvor mange er de?"),
      O(5, "I en kiste er det femkroner og tjuekroner, til sammen 30 mynter. De er verdt 345 kr. Hvor mange er det av hver?", "x tjuekroner og 30 − x femkroner: 20x + 5(30 − x) = 345, 15x + 150 = 345, 15x = 195, x = 13. Det er 13 tjuekroner og 17 femkroner."),
      O(5, "To syklister starter samtidig fra hver sin by. Det er 78 km mellom byene. Den ene sykler 18 km/t og den andre 21 km/t, mot hverandre. Når møtes de, og hvor langt har de syklet?", "18x + 21x = 78, 39x = 78, x = 2 timer. De har syklet 36 km og 42 km.")
    ] },

  { navn: "Loggboka: Når er det riktig igjen?", ferd: [], km: "KM13291 KM13294",
    inn: [
`Uret viste riktig fredag 11. september kl. 12.00. Siden har det tapt 48,8 minutter i døgnet. Det kommer lenger og lenger bak, helt til det er et halvt døgn på etterskudd. En hel runde for timeviseren er 12 timer, altså 720 minutter. Når uret har tapt akkurat så mye, peker viserne riktig igjen.`,
      { eks: "Hvor mange døgn går det før uret viser riktig neste gang?", los: ["La x være antall døgn. Hvert døgn taper det 48,8 minutter: 48,8x = 720.", "Del begge sider på 48,8: x = 720 : 48,8 ≈ **14,75**.", "Prøve: 48,8 · 14,75 = 719,8. Det er nær nok."] },
      { f: linjedia(["0", "2", "4", "6", "8", "10", "12", "14", "16"], [[[0, 2, 4, 6, 8, 10, 12, 14, 16].map(() => 720), "rod"], [[0, 2, 4, 6, 8, 10, 12, 14, 16].map(x => x * 48.8), "bla"]], { min: 0, max: 800, steg: 200, b: 520, h: 240, enhet: "min", prikk: false, alt: "Linjediagram. Den blå linja viser tapet og stiger jevnt fra 0. Den krysser den røde linja på 720 minutter mellom 14 og 16 døgn" }), t: "Nederst står antall døgn siden fredag 11. september. Den blå linja er tapet, og den røde er en hel runde: 720 minutter. De krysser hverandre litt før 15 døgn." },
`14,75 døgn er 14 døgn og tre firedeler av et døgn, altså 18 timer. Vetle teller på fingrene: – Fredag 11. pluss 14 er fredag 25. Klokka 12 pluss 18 timer … det er lørdag klokka seks. Om **morgenen**!

Klokka 5.50 lørdag 26. september står fire elever og en urmaker på et mørkt torg. Månen er nesten full og henger lavt over havet. Vannet har trukket seg langt ut, så båtene ved den innerste brygga ligger på skrå i gjørma. Det lukter tang.

Ingen sier noe. De ser på minuttviseren. De ser på mobilen til Eira.

06.00. Uret viser seks.

– YES! roper Vetle, så en måke letter.`,
      { f: svg(400, 150, `<rect width="400" height="150" rx="10" fill="#26304f"/>` + C(358, 112, 15, "#fbf0c4", { k: "none" }) + R(64, 4, 142, 142, STEIN, { k: BLEKK, w: 2.4 }) + skive(135, 75, 60, kl(6)) + R(252, 32, 58, 100, "#101426", { k: "#cfd6e4", w: 3, r: 9 }) + F.tx(281, 88, "06.00", { s: 18, f: "#fff" }), "Tårnuret viser klokka seks, og det gjør mobilen også", 360), t: "Uret og mobilen er enige, for første gang på 14,75 døgn." },
      LOGG("Lørdag 26. september kl. 06.00", `**Vi spådde** at uret ville vise riktig nå. **Det gjorde det.**

**Hva betyr det?** Tallet vårt er riktig. Feilen er så jevn at vi kan regne ut hva uret viser når som helst.

**Riktig til nå:** fredag 11. september kl. 12.00 og lørdag 26. september kl. 6.00.

**Rart:** Anton var der også. Han satt på benken sin i mørket. «Så dere er kommet for å se fjæra?» sa han.`)
    ],
    oppg: [
      O(2, "Når viser uret riktig neste gang etter 26. september kl. 6.00? Legg til 14 døgn og 18 timer.", "Søndag 11. oktober kl. 0.00, altså midnatt natt til søndag."),
      O(3, "Hvor mange ganger viser uret riktig i løpet av et år på 365 døgn?", "365 : 14,75 ≈ 24,7. Det blir 24 eller 25 ganger."),
      O(3, "Et annet ur vinner 9 minutter i døgnet. Lag en likning for hvor mange døgn det går mellom hver gang det viser riktig, og løs den.", "9x = 720, x = 80 døgn"),
      O(4, "Vetle sier: «En klokke som står helt stille, viser riktig to ganger i døgnet. Da er den jo mye bedre enn tårnuret!» Har han rett? Hva mener vi egentlig med en god klokke?", "Tallet er riktig: En stoppet klokke viser riktig to ganger i døgnet, og tårnuret bare hvert femtende døgn. Men en klokke som står, forteller deg ingenting. Med tårnuret kan du regne ut tida når du kjenner feilen."),
      O(5, "To ur blir stilt likt. Det ene taper 2 minutter i døgnet, og det andre vinner 3. Etter hvor mange døgn viser de det samme neste gang? Lag en likning.", "Avstanden mellom dem vokser med 5 minutter i døgnet. 5x = 720 gir x = 144 døgn. (Begge viser likt, men ikke nødvendigvis riktig.)"),
      O(5, "a) Sett opp en likning for et ur som taper m minutter i døgnet og viser riktig etter x døgn. Løs den for x.\nb) Hvor mye må et ur tape i døgnet for at det skal vise riktig nøyaktig hver tiende dag?", "a) m · x = 720, så x = $\\frac{720}{m}$   b) 72 minutter, altså 1 time og 12 minutter.")
    ] }
  ],
  sam: ["En likning sier at to ting er like mye. Løsningen er tallet som gjør påstanden sann.", "Sett prøve: Regn ut venstre og høyre side hver for seg, og se om de blir like.", "Gjør det samme på begge sider helt til x står alene.", "Når du lager en likning: Skriv med ord hva x er, uttrykk alt annet med x, og finn to ting som er like store.", "Kontroller svaret mot teksten, ikke bare mot likningen.", "48,8x = 720 gir x ≈ 14,75. Uret viser riktig hvert 14,75. døgn."] }
])];
}
