/* Matte 7, kapittel 3: Brøk og desimaltall. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, stilt, deling, stang, brokrute, hjul, hjulpar, MESS, STAAL, BLEKK, skive, plasstabell } = BOKER["matte-7"].h;
// To pil-buer som viser dreieretningen
const drei = (x, y, r, med = true, f = "rod") => { const a = -140, b = -40, q = v => [rd(x + r * Math.cos(v * Math.PI / 180)), rd(y + r * Math.sin(v * Math.PI / 180))], [s, t] = med ? [q(a), q(b)] : [q(b), q(a)], k = (med ? b + 90 : a - 90) * Math.PI / 180, z = u => `L${rd(t[0] - 10 * Math.cos(k + u))} ${rd(t[1] - 10 * Math.sin(k + u))}M${t[0]} ${t[1]}`; return P(`M${s[0]} ${s[1]}A${r} ${r} 0 0 ${med ? 1 : 0} ${t[0]} ${t[1]}${z(.5)}${z(-.5)}`, "none", { k: f, w: 3 }); };
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Brøk og desimaltall",
  f: svg(640, 262, `<rect width="640" height="262" rx="12" fill="#26304f"/>` + L(156, 132, 330, 132, { f: "#fff", b: 3, stiplet: true }) + L(440, 132, 548, 132, { f: "#fff", b: 3, stiplet: true }) + F.tx(292, 40, "samme aksel", { s: 15, f: "#fff" }) + L(292, 50, 292, 122, { f: "#fff", b: 2, pil: true }) + hjulpar(41, 132, 8, 64, 3.2, { t: "8", ts: 13 }, { t: "64", f: MESS }).replaceAll("var(--kort)", "#33456f") + hjulpar(330, 132, 8, 60, 3.2, { t: "8", ts: 13 }, { t: "60", f: MESS }).replaceAll("var(--kort)", "#33456f") + skive(590, 132, 40, 10, { tall: "ingen" }) + F.tx(590, 196, "minuttviser", { s: 13, f: "#fff" }), "To par tannhjul: 8 tenner griper inn i 64, og på samme aksel sitter et hjul med 8 tenner som griper inn i 60. Det siste hjulet driver minuttviseren", 640),
  laer: ["Legge sammen og trekke fra brøker med ulike nevnere, også blandede tall", "Gange og dele brøker, og forklare hvorfor metodene virker", "Regne med desimaltall i alle fire regneartene", "Velge smarte måter å regne i hodet på"],
  inn: [
`– Hvorfor er noen hjul store og andre små? spør Birk.

– Fordi hjul kan regne, sier Ragnhild.

Hun setter fingeren på et lite hjul med 8 tenner. Det griper inn i et stort hjul med 64. Når det lille har gått en hel runde, har det skjøvet 8 tenner forbi. Da har det store også flyttet seg 8 tenner, men det er bare $\\frac{8}{64}$ av en runde. Det er $\\frac{1}{8}$.

Et par tannhjul er altså en **brøk**. Og når flere par står etter hverandre, ganger de brøkene sine sammen. I dette kapitlet lærer du å regne med brøk og desimaltall så godt at du kan kontrollere hele urverket. Er det et hjul som er skåret feil, skal vi finne det.`
  ],
  del: [
  { navn: "Pluss og minus med brøk", ferd: ["m7-brok-pm"], km: "KM13288", antall: 1,
    inn: [
`Et hjul med 24 tenner dreier $\\frac{3}{8}$ av en runde. Så stopper det, og dreier $\\frac{1}{6}$ til. Hvor langt har det gått i alt?

Åttedeler og sjettedeler er ulike store biter, så vi kan ikke bare telle dem sammen. Men vi kan telle **tenner**:

- $\\frac{3}{8}$ av 24 tenner er 9 tenner.
- $\\frac{1}{6}$ av 24 tenner er 4 tenner.

Til sammen er det 13 av 24 tenner, altså $\\frac{13}{24}$ av en runde.`,
      { f: svg(300, 250, hjul(150, 125, 24, 9, { v0: -82.5, eiker: 6, t: "24", ts: 20, merk: [...Array(9).keys()].map(i => [i, "rod"]).concat([9, 10, 11, 12].map(i => [i, "bla"])) }) + TX(272, 66, "9", { f: "rod", v: 800, s: 18, a: "start" }) + TX(240, 224, "4", { f: "bla", v: 800, s: 18 }), "Tannhjul med 24 tenner. Ni tenner er røde og fire er blå", 270), t: "9 røde og 4 blå tenner av 24." },
`Hvorfor virket akkurat 24 så bra? Fordi både 8 og 6 går opp i 24. Da treffer begge brøkene en hel tann. 24 er en **fellesnevner**.

### Slik gjør du det

Finn et tall som begge nevnerne går opp i. **Utvid** så brøkene, det vil si gang teller og nevner med samme tall. Da deler du hver bit i mindre biter, men verdien er den samme.

$\\frac{3}{8} + \\frac{1}{6} = \\frac{3 \\cdot 3}{8 \\cdot 3} + \\frac{1 \\cdot 4}{6 \\cdot 4} = \\frac{9}{24} + \\frac{4}{24} = \\frac{13}{24}$`,
      { regel: "1. Finn en **fellesnevner**. Prøv gangetabellen til den største nevneren: 8, 16, **24** …\n2. **Utvid** hver brøk til den nevneren.\n3. Legg sammen eller trekk fra **tellerne**. Nevneren er navnet på bitene, og den forandrer seg ikke.\n4. **Forkort** svaret hvis det går.", navn: "Pluss og minus med brøk" },
      { eks: "Regn ut $\\frac{5}{6} - \\frac{3}{4}$.", los: ["Gangetabellen til 6 er 6, **12**, og 4 går opp i 12.", "$\\frac{5}{6} = \\frac{10}{12}$ og $\\frac{3}{4} = \\frac{9}{12}$.", "$\\frac{10}{12} - \\frac{9}{12} = \\frac{1}{12}$"] },
      { eks: "Birk pusser hjul i $1\\,\\frac{3}{4}$ time på mandag og $2\\,\\frac{2}{3}$ time på tirsdag. Hvor lenge er det til sammen?", los: ["Ta de hele for seg: 1 + 2 = 3 timer.", "Brøkene: $\\frac{3}{4} + \\frac{2}{3} = \\frac{9}{12} + \\frac{8}{12} = \\frac{17}{12} = 1\\,\\frac{5}{12}$.", "Til sammen: $3 + 1\\,\\frac{5}{12} = 4\\,\\frac{5}{12}$ timer. Det er **4 timer og 25 minutter**, for en tolvdels time er 5 minutter."] },
      { eks: "Regn ut $3\\,\\frac{1}{6} - 1\\,\\frac{3}{4}$.", los: ["Med tolvdeler blir det $3\\,\\frac{2}{12} - 1\\,\\frac{9}{12}$. Vi kan ikke ta 9 tolvdeler fra 2.", "Gjør om til **uekte brøker**. Da slipper vi å veksle: $3\\,\\frac{2}{12} = \\frac{38}{12}$ og $1\\,\\frac{9}{12} = \\frac{21}{12}$.", "$\\frac{38}{12} - \\frac{21}{12} = \\frac{17}{12} = 1\\,\\frac{5}{12}$"] },
      { feil: "«$\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$»", rett: "To femdeler er **mindre** enn en halv. Man kan ikke få mindre av å legge til! Halve og tredeler må gjøres om til sjettedeler: $\\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$." },
`### Se etter gode par

Er det flere brøker, trenger du ikke ta dem i rekkefølge. I $\\frac{3}{4} + \\frac{2}{7} + \\frac{1}{4} + \\frac{5}{7}$ er $\\frac{3}{4} + \\frac{1}{4} = 1$ og $\\frac{2}{7} + \\frac{5}{7} = 1$. Svaret er 2, og vi trengte ingen fellesnevner.`,
      { visste: "I det gamle Egypt skrev de nesten alle brøker som summer av brøker med teller 1. I stedet for $\\frac{3}{4}$ kunne de skrive $\\frac{1}{2} + \\frac{1}{4}$. I over 3500 år gamle papyrusruller finnes det lange tabeller over slike summer." }
    ],
    oppg: [
      O(1, `Regn ut.\na) ${fr(3, 7)} + ${fr(2, 7)}\nb) ${fr(1, 2)} + ${fr(1, 4)}\nc) ${fr(5, 6)} − ${fr(1, 3)}`, `a) ${fr(5, 7)}   b) ${fr(3, 4)}   c) ${fr(3, 6)} = ${fr(1, 2)}`),
      O(2, `Regn ut.\na) ${fr(2, 3)} + ${fr(1, 5)}\nb) ${fr(7, 8)} − ${fr(1, 6)}\nc) ${fr(4, 9)} + ${fr(5, 6)}`, `a) ${fr(13, 15)}   b) ${fr(17, 24)}   c) ${fr(23, 18)} = ${bl(1, 5, 18)}`),
      O(2, `En oljekanne er ${fr(5, 6)} full. De bruker ${fr(1, 4)} av hele kanna på lagrene. Hvor full er den nå?`, `${fr(10, 12)} − ${fr(3, 12)} = ${fr(7, 12)}`),
      O(3, `Regn ut.\na) ${bl(2, 1, 4)} + ${bl(1, 2, 5)}\nb) ${bl(4, 1, 3)} − ${bl(2, 5, 6)}\nc) 5 − ${bl(3, 3, 8)}`, `a) ${bl(3, 13, 20)}   b) ${bl(1, 3, 6)} = ${bl(1, 1, 2)}   c) ${bl(1, 5, 8)}`),
      O(3, `Et hjul med 30 tenner dreier først ${fr(2, 5)} runde og så ${fr(1, 6)} runde.\na) Hvor mange tenner er det til sammen?\nb) Hvor stor del av runden er igjen?`, `a) 12 + 5 = 17 tenner   b) ${fr(13, 30)}`),
      O(3, `Finn gode par, og regn ut i hodet.\na) ${fr(2, 5)} + ${fr(1, 3)} + ${fr(3, 5)} + ${fr(2, 3)}\nb) ${fr(7, 8)} + ${fr(3, 4)} + ${fr(1, 8)}\nc) ${bl(2, 1, 6)} + ${bl(1, 1, 2)} + ${bl(3, 5, 6)}`, `a) 2   b) ${bl(1, 3, 4)}   c) ${bl(7, 1, 2)}`),
      O(4, `Hvilken brøk mangler?\na) ${fr(1, 3)} + ☐ = ${fr(3, 4)}\nb) ☐ − ${fr(2, 5)} = ${fr(1, 2)}\nc) ${fr(1, 2)} + ${fr(1, 3)} + ☐ = 1`, `a) ${fr(5, 12)}   b) ${fr(9, 10)}   c) ${fr(1, 6)}`),
      O(4, `Ola sier at ${fr(3, 4)} + ${fr(2, 5)} = ${fr(5, 9)}. Uten å regne ut: Hvordan kan du se at det er feil? Hva er riktig?`, `${fr(5, 9)} er mindre enn ${fr(3, 4)}, og svaret må være større enn begge brøkene. Riktig er ${fr(15, 20)} + ${fr(8, 20)} = ${fr(23, 20)} = ${bl(1, 3, 20)}.`),
      O(5, `Skriv som en sum av to **forskjellige** brøker med teller 1, slik de gjorde i det gamle Egypt.\na) ${fr(3, 4)}\nb) ${fr(2, 3)}\nc) ${fr(2, 5)}\nd) ${fr(5, 6)}`, `a) ${fr(1, 2)} + ${fr(1, 4)}   b) ${fr(1, 2)} + ${fr(1, 6)}   c) ${fr(1, 3)} + ${fr(1, 15)}   d) ${fr(1, 2)} + ${fr(1, 3)}`),
      O(5, `Regn ut ${fr(1, 2)} + ${fr(1, 4)} + ${fr(1, 8)} + ${fr(1, 16)}. Hva blir summen hvis du tar med ${fr(1, 32)} også? Fortsett i tankene. Kommer summen noen gang over 1?`, `${fr(15, 16)}, og så ${fr(31, 32)}. Summen kommer aldri over 1. For hvert nytt ledd fyller du bare halvparten av det som mangler.`)
    ] },

  { navn: "Gange og dele med brøk", ferd: ["m7-brok-gd"], km: "KM13288", antall: 1,
    inn: [
`Et fat olje er $\\frac{3}{4}$ fullt. Ragnhild bruker $\\frac{2}{3}$ **av** det. Hvor mye av et helt fat er det?

«$\\frac{2}{3}$ av $\\frac{3}{4}$» er det samme som $\\frac{2}{3} \\cdot \\frac{3}{4}$. Vi kan se svaret i en tegning. Del et fat i fire like søyler og farg tre. Del så på tvers i tre like rader og farg to.`,
      { f: brokrute(3, 4, 2, 3, { alt: "Rektangel med 4 kolonner og 3 rader. Tre kolonner er røde, to rader er blå, og de seks rutene som har begge fargene, er lilla" }), t: "De lilla rutene er med i begge brøkene: 6 av 12 ruter." },
`Det blir 3 · 2 = 6 lilla ruter, og hele fatet er delt i 4 · 3 = 12. Derfor **ganger vi teller med teller og nevner med nevner**:

$\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{2 \\cdot 3}{3 \\cdot 4} = \\frac{6}{12} = \\frac{1}{2}$

### Forkort før du ganger

Se på stykket en gang til. Det står 3 både over og under streken. Å gange med 3 og så dele på 3 er bortkastet arbeid, så vi kan stryke dem med en gang: $\\frac{2}{4} = \\frac{1}{2}$. Dette kalles å **forkorte**. Du kan forkorte en teller mot hvilken som helst nevner når det er gange mellom brøkene.`,
      { eks: "Regn ut $\\frac{5}{12} \\cdot \\frac{8}{15}$.", los: ["5 går opp i 5 og 15: Da blir 5 til 1 og 15 til 3.", "4 går opp i 8 og 12: Da blir 8 til 2 og 12 til 3.", "$\\frac{1}{3} \\cdot \\frac{2}{3} = \\frac{2}{9}$. Uten å forkorte ville vi fått $\\frac{40}{180}$, og måttet forkorte etterpå."] },
      { eks: "Regn ut $6 \\cdot \\frac{3}{4}$ og $2\\,\\frac{1}{2} \\cdot \\frac{3}{5}$.", los: ["Et helt tall er en brøk med nevner 1: $\\frac{6}{1} \\cdot \\frac{3}{4} = \\frac{18}{4} = 4\\,\\frac{1}{2}$.", "Et blandet tall må gjøres om til uekte brøk først: $\\frac{5}{2} \\cdot \\frac{3}{5} = \\frac{3}{2} = 1\\,\\frac{1}{2}$."] },
`### Å dele er å spørre hvor mange ganger det går

Olja skal fylles på små flasker som rommer $\\frac{3}{8}$ liter. Hvor mange flasker blir det av $2\\,\\frac{1}{4}$ liter? Det er $2\\,\\frac{1}{4} : \\frac{3}{8}$.

Gjør alt om til åttedeler: $2\\,\\frac{1}{4} = \\frac{18}{8}$. Hvor mange ganger går 3 åttedeler på 18 åttedeler? 18 : 3 = 6. Det blir **6 flasker**. Når bitene er like store, kan vi bare dele tellerne.`,
      { f: stang([{ n: 24, t: 18, f: "oransje", navn: "olje" }, { n: 8, t: 6, f: "bla", navn: "flasker", i: ["1", "2", "3", "4", "5", "6"] }], { b: 560, venstre: 66, alt: "Øverst en stang på 3 liter delt i åttedeler, der 18 er farget. Under er det 6 felt som er 3 åttedeler lange" }), t: "Hver flaske tar tre åttedeler. Det går seks slike på 18 åttedeler." },
`Det finnes en raskere vei. Hvor mange flasker på $\\frac{3}{8}$ liter går det på **én** liter? En liter er 8 åttedeler, og 8 : 3 = $\\frac{8}{3}$. Av $2\\,\\frac{1}{4}$ liter blir det $2\\,\\frac{1}{4}$ ganger så mange: $\\frac{9}{4} \\cdot \\frac{8}{3} = \\frac{72}{12} = 6$. Se hva som skjedde: Å **dele** på $\\frac{3}{8}$ er det samme som å **gange** med $\\frac{8}{3}$.`,
      { regel: "- **Gange:** Teller ganger teller, og nevner ganger nevner. Forkort først.\n- **Dele:** Gang med den **omvendte** brøken, altså brøken snudd på hodet.\n- Blandede tall gjør du om til uekte brøk først.", navn: "Gange og dele med brøk" },
      { eks: "Regn ut $\\frac{3}{4} : 2$ og $\\frac{5}{6} : \\frac{2}{3}$.", los: ["Den omvendte av 2 er $\\frac{1}{2}$: $\\frac{3}{4} \\cdot \\frac{1}{2} = \\frac{3}{8}$. Halvparten av tre fjerdedeler er tre åttedeler.", "$\\frac{5}{6} \\cdot \\frac{3}{2} = \\frac{5}{2} \\cdot \\frac{1}{2} = \\frac{5}{4} = 1\\,\\frac{1}{4}$. Vi forkortet med 3."] },
      { feil: "«Når jeg deler, blir svaret alltid mindre.»", rett: "Bare når du deler på noe **større enn 1**. $6 : \\frac{1}{2} = 12$, for det går 12 halve på 6 hele. Og å gange med noe mindre enn 1 gjør svaret mindre." }
    ],
    oppg: [
      O(1, `Regn ut.\na) ${fr(1, 2)} · ${fr(3, 5)}\nb) 4 · ${fr(2, 9)}\nc) ${fr(1, 3)} av 24\nd) ${fr(3, 4)} av 20`, `a) ${fr(3, 10)}   b) ${fr(8, 9)}   c) 8   d) 15`),
      O(1, `Hvor mange går det på?\na) 3 : ${fr(1, 4)}\nb) 2 : ${fr(1, 5)}\nc) ${fr(6, 7)} : ${fr(2, 7)}`, "a) 12   b) 10   c) 3"),
      O(2, `Forkort først, og gang.\na) ${fr(3, 7)} · ${fr(7, 9)}\nb) ${fr(4, 5)} · ${fr(15, 16)}\nc) ${fr(9, 10)} · ${fr(5, 6)}`, `a) ${fr(1, 3)}   b) ${fr(3, 4)}   c) ${fr(3, 4)}`),
      O(2, `Regn ut.\na) ${fr(5, 8)} : ${fr(1, 4)}\nb) ${fr(4, 5)} : 3\nc) ${fr(2, 3)} : ${fr(4, 9)}`, `a) ${fr(5, 2)} = ${bl(2, 1, 2)}   b) ${fr(4, 15)}   c) ${fr(3, 2)} = ${bl(1, 1, 2)}`),
      O(3, `Regn ut.\na) ${bl(1, 1, 3)} · ${bl(2, 1, 4)}\nb) ${bl(3, 3, 4)} : ${bl(1, 1, 4)}\nc) ${fr(2, 3)} · ${fr(3, 4)} · ${fr(4, 5)}`, `a) ${fr(4, 3)} · ${fr(9, 4)} = 3   b) ${fr(15, 4)} · ${fr(4, 5)} = 3   c) ${fr(2, 5)}. Nesten alt kan forkortes.`),
      O(3, `En oppskrift på boller trenger ${fr(3, 4)} dl sukker. Latifa har ${bl(4, 1, 2)} dl sukker. Hvor mange ganger kan hun lage oppskriften?`, `${fr(9, 2)} : ${fr(3, 4)} = ${fr(9, 2)} · ${fr(4, 3)} = 6 ganger`),
      O(4, `Uten å regne ut: Er svaret større eller mindre enn ${fr(7, 8)}? Forklar.\na) ${fr(7, 8)} · ${fr(5, 6)}\nb) ${fr(7, 8)} : ${fr(5, 6)}\nc) ${fr(7, 8)} · ${bl(1, 1, 9)}`, `a) Mindre, for vi tar en del av ${fr(7, 8)}.   b) Større, for vi deler på noe som er mindre enn 1.   c) Større, for vi ganger med noe som er mer enn 1.`),
      O(4, `${fr(3, 5)} av elevene på trinnet tar buss til skolen. ${fr(2, 3)} av dem som tar buss, kommer nordfra. Det er 24 elever på trinnet.\na) Hvor stor del av trinnet tar buss fra nord?\nb) Hvor mange elever skulle det blitt? Hva sier det om tallene?`, `a) ${fr(3, 5)} · ${fr(2, 3)} = ${fr(2, 5)}   b) ${fr(2, 5)} av 24 er 9,6. Det går ikke an, så minst én av brøkene må være avrundet, eller så er det ikke 24 elever på trinnet.`),
      O(5, `Et hjul med 12 tenner driver et hjul med 36. På samme aksel som hjulet med 36 sitter et hjul med 10 tenner, og det driver et hjul med 40.\na) Hvor stor del av en runde går det siste hjulet når det første går én runde?\nb) Hvor mange runder må det første gå for at det siste skal gå én?`, `a) ${fr(12, 36)} · ${fr(10, 40)} = ${fr(1, 3)} · ${fr(1, 4)} = ${fr(1, 12)}   b) 12 runder`),
      O(5, `Jeg tenker på en brøk. Når jeg ganger den med seg selv, får jeg ${fr(4, 25)}. Når jeg deler den på ${fr(1, 5)}, får jeg et helt tall.\na) Hvilken brøk er det?\nb) Hva får jeg når jeg deler den på seg selv?`, `a) ${fr(2, 5)} (−${fr(2, 5)} passer også)   b) 1`)
    ] },

  { navn: "Regne med desimaltall", ferd: ["m7-desimal"], km: "KM13288", antall: 1,
    inn: [
`Nadia måler pendelen med et stålbånd. Fra festet og ned til midten av loddet er det 0,994 m. Ragnhild nikker: – Nesten en meter. Det er riktig for en pendel som slår én gang i sekundet.

Mål i virkeligheten er sjelden hele tall. Derfor må du være trygg på desimaltall i alle fire regneartene. Begynn alltid med et **overslag**, så ser du om kommaet har havnet feil.

### Pluss og minus: like plasser under hverandre

Tideler skal legges sammen med tideler og hundredeler med hundredeler. Sett komma under komma, og fyll på med nuller så tallene blir like lange.`,
      { eks: "Pendelstanga er 1,2 m lang og stikker litt ut under loddet. Midten av loddet er 0,994 m fra toppen. Hvor langt er det derfra og ned til enden?", f: stilt([" 1,200", "−0,994", " 0,206"], { strek: [1], komma: 3, noter: { 0: "1,2 = 1,200", 2: "Kontroll: 0,206 + 0,994 = 1,2" } }), los: ["Overslag: 1,2 − 1 = 0,2.", "Vi skriver 1,2 som 1,200, så hver plass har noe å trekke fra.", "Svaret er **0,206 m**, altså 20,6 cm. Det ligger nær overslaget."] },
`### Gange: glem kommaet, og sett det inn til slutt

Hva er 2,35 · 1,6? Gjør begge tallene om til hele tall: 2,35 er 235 hundredeler, og 1,6 er 16 tideler. 235 · 16 = 3760. Men nå er svaret 100 · 10 = 1000 ganger for stort, for en hundredel av en tidel er en tusendel. Vi deler på 1000 og får 3,760.

Derfor stemmer den gamle regelen: Det er **like mange desimaler i svaret som i de to tallene til sammen**. Her er det 2 + 1 = 3.`,
      { rad: [{ f: stilt(["  235", " · 16", " 1410", " 2350", " 3760"], { strek: [1, 3], noter: { 2: "6 · 235", 3: "10 · 235" }, s: 26 }), t: "Regn med hele tall." }, { f: svg(250, 150, TX(125, 24, "2,35 · 1,6", { s: 22, v: 800 }) + TX(70, 52, "2 desimaler", { s: 14, f: "bla" }) + TX(180, 52, "1 desimal", { s: 14, f: "rod" }) + F.tx(125, 92, "3,760 = 3,76", { s: 24 }) + TX(125, 118, "2 + 1 = 3 desimaler", { s: 14, f: "lilla", v: 700 }) + TX(125, 140, "Overslag: 2 · 1,5 = 3", { s: 14 }), "2,35 har to desimaler og 1,6 har én. Svaret 3,760 har tre", 250), t: "Sett kommaet, og sjekk med overslag." }] },
`### Dele: gjør delingstallet helt

Et tannhjul veier 0,35 kg. Hvor mange like hjul er det i en kasse som veier 8,4 kg? Å dele på 0,35 er vondt. Men hvis vi veier i **gram** i stedet, blir det 8400 : 350, og antallet hjul er jo det samme. Vi kan alltid gange **begge** tallene med 10, 100 eller 1000. Det er som å utvide en brøk:

$\\frac{8{,}4}{0{,}35} = \\frac{840}{35} = 24$`,
      { eks: "Regn ut 9,45 : 0,6.", f: deling(["94,50 : 6 = 15,75", "6", "34", "30", " 4 5", " 4 2", "   30", "   30", "    0"], { strek: [[1, 0, 0], [3, 0, 1], [5, 1, 3], [7, 3, 4]], noter: { 0: "Begge er ganget med 10", 4: "45 tideler. Sett komma i svaret.", 6: "3 tideler er 30 hundredeler." }, alt: "94,50 delt på 6 er 15,75, stilt opp" }), los: ["Gang begge med 10: 94,5 : 6. Nå deler vi på et helt tall.", "Overslag: 90 : 6 = 15.", "6 går 1 gang i 9, med 3 til rest. 6 går 5 ganger i 34, med 4 til rest.", "Når vi går forbi kommaet i 94,5, setter vi komma i svaret. 6 går 7 ganger i 45, med 3 til rest, og 5 ganger i 30.", "Svaret er **15,75**. Kontroll: 15,75 · 0,6 = 9,45."] },
      { regel: "- **Pluss og minus:** Komma under komma.\n- **Gange:** Regn med hele tall. Svaret får like mange desimaler som tallene har til sammen.\n- **Dele:** Gang begge tallene med 10, 100 eller 1000 til delingstallet er helt.\n- **Alltid:** Overslag først.", navn: "Desimaltall" },
      { feil: "«0,3 · 0,2 = 0,6»", rett: "Tre tideler av to tideler er seks **hundredeler**: 0,3 · 0,2 = **0,06**. Når du ganger to tall som begge ligger mellom 0 og 1, må svaret bli mindre enn begge." }
    ],
    oppg: [
      O(1, "Regn ut.\na) 3,7 + 12,45\nb) 8,2 − 0,65\nc) 0,4 · 9\nd) 6,3 : 3", "a) 16,15   b) 7,55   c) 3,6   d) 2,1"),
      O(1, "Hvor skal kommaet stå? Bruk overslag.\na) 4,8 · 2,1 = 1008\nb) 0,52 · 30 = 156\nc) 19,6 · 0,5 = 98", "a) 10,08   b) 15,6   c) 9,8"),
      O(2, "Regn ut.\na) 0,6 · 0,7\nb) 1,2 · 0,05\nc) 4,5 : 0,9\nd) 2 : 0,25", "a) 0,42   b) 0,06   c) 5   d) 8"),
      O(2, "Regn ut på papir.\na) 3,24 · 1,5\nb) 7,38 : 6\nc) 20 − 13,075", "a) 4,86   b) 1,23   c) 6,925"),
      O(3, "Birk kjøper 2,4 m messingrør til 89,50 kr per meter og 6 skruer til 4,75 kr stykket. Hva koster det? Rund av til nærmeste krone.", "2,4 · 89,50 = 214,80 kr og 6 · 4,75 = 28,50 kr. Til sammen 243,30 kr ≈ 243 kr."),
      O(3, "Du får vite at 38 · 46 = 1748. Finn svarene uten å regne på nytt.\na) 3,8 · 4,6\nb) 0,38 · 46\nc) 174,8 : 4,6\nd) 1,748 : 0,38", "a) 17,48   b) 17,48   c) 38   d) 4,6"),
      O(3, "En trapp er 21,28 m høy, og alle trinnene er 0,19 m. Hvor mange trinn har den?", "21,28 : 0,19 = 2128 : 19 = 112 trinn. Det er trappa i tårnet."),
      O(4, "Regn ut på papir.\na) 12,6 · 0,45\nb) 15,3 : 0,18\nc) (4,2 − 1,75) · 0,8", "a) 5,67   b) 1530 : 18 = 85   c) 2,45 · 0,8 = 1,96"),
      O(4, "Sett sifrene 2, 4, 5 og 8 i rutene i 0,☐☐\u00a0·\u00a0☐,☐.\na) Få svaret så stort som mulig.\nb) Få svaret så lite som mulig.", "a) 0,82 · 5,4 = 4,428. (0,54 · 8,2 gir det samme.)   b) 0,25 · 4,8 = 1,2. (0,48 · 2,5 gir det samme.)"),
      O(5, "Når man skal dele på 0,125, kan man gange med 8 i stedet.\na) Hvorfor virker det?\nb) Hva kan du gange med i stedet for å dele på 0,2? Og på 0,04?\nc) Regn ut 3,15 : 0,125 i hodet.", "a) 0,125 er en åttedel, og det går åtte åttedeler på hver hel.   b) 5 og 25   c) 3,15 · 8 = 25,2")
    ] },

  { navn: "Hoderegning", ferd: ["m7-hoderegning"], km: "KM13288", antall: 1,
    inn: [
`– Hvor mange tenner er det på åtte hjul med 64? roper Ragnhild ned fra stigen.

Vetle tar fram mobilen. Eira ser i taket i to sekunder. – 512, sier hun.

Hun husket ikke svaret. Hun **bygde** det: 8 · 60 = 480, 8 · 4 = 32, og 480 + 32 = 512. Hoderegning handler lite om å huske og mye om å se hva som er lurt med akkurat disse tallene.

### Fire triks du bør kunne`,
      { tab: [["Triks", "Eksempel", "Hvorfor det går"], ["**Del opp**", "8 · 64 = 8 · 60 + 8 · 4", "Åtte grupper av 64 er åtte seksti-grupper og åtte firer-grupper."], ["**Rund av og rett opp**", "6 · 49 = 300 − 6 = 294", "Du tok 1 for mye seks ganger."], ["**Doble og halvere**", "35 · 14 = 70 · 7 = 490", "Dobbelt så store grupper, men halvparten så mange."], ["**Bytt til brøk**", "0,25 · 84 = 84 : 4 = 21", "0,25 er en fjerdedel."]] },
`Doble og halvere virker i **gangestykker**. I delestykker må du gjøre det samme med begge tallene: 135 : 5 = 270 : 10 = 27. Å dele på 5 er altså å doble og så dele på 10.`,
      { f: svg(460, 212, R(76, 54, 40, 100, "bla", { o: .3 }) + TX(96, 176, "14 bred", { s: 15 }) + TX(68, 109, "35 høy", { s: 15, a: "end" }) + L(96, 54, 96, 154, { f: "rod", b: 2.6, stiplet: true }) + L(140, 104, 188, 104, { pil: true, b: 3 }) + R(214, 6, 20, 100, "bla", { o: .3 }) + R(214, 106, 20, 100, "bla", { o: .3 }) + TX(248, 92, "70 høy og 7 bred", { a: "start", s: 15 }) + TX(248, 118, "70 · 7 = 490", { a: "start", s: 17, v: 700 }), "Et rektangel som er 14 bredt og 35 høyt, deles i to og settes oppå hverandre. Da blir det 7 bredt og 70 høyt", 440), t: "Del rektanglet på langs og sett delene oppå hverandre. Arealet er det samme." },
      { eks: "Regn ut i hodet.\n\na) 398 + 257\n\nb) 1002 − 675\n\nc) 25 · 36", los: ["a) Flytt 2 fra 257 til 398: 400 + 255 = **655**.", "b) Tell oppover fra 675: 25 til 700, 300 til 1000 og 2 til: **327**.", "c) 25 er en fjerdedel av 100: 100 · 36 = 3600, og 3600 : 4 = **900**. Eller doble og halvere: 50 · 18 = 100 · 9."] },
`### Prosent i hodet

Finn 10 % først ved å flytte kommaet. Så bygger du resten: 5 % er halvparten, 20 % er det dobbelte, og 1 % er en tidel av 10 %. Og så finnes det et lite underverk: **Du kan snu prosenten.** 16 % av 25 er det samme som 25 % av 16. Begge er 16 · 25 : 100. Men 25 % av 16 er en fjerdedel av 16, altså 4.`,
      { eks: "Hva er 35 % av 240 kr?", los: ["10 % er 24 kr.", "30 % er 3 · 24 = 72 kr, og 5 % er 12 kr.", "72 + 12 = **84 kr**."] },
      { feil: "«7 · 39 = 7 · 40 + 7 = 287»", rett: "Da du byttet 39 med 40, tok du **for mye**. Da må du trekke fra etterpå: 280 − 7 = **273**. Spør deg selv: Ble det for mye eller for lite da jeg rundet av?" },
      { regel: "Se på tallene **før** du regner. Er et av dem nær et rundt tall? Kan noe dobles til 10 eller 100? Er prosenten eller desimaltallet en kjent brøk? Bruk to sekunder på å velge. Det sparer du inn igjen.", navn: "Velg først" },
      { gjor: "**Forklar trikset.** To spillere. Etter tur sier dere et gangestykke med ett tosifret og ett ensifret tall. Den andre regner i hodet og forklarer **hvordan**. Riktig svar gir ett poeng, og en forklaring den andre ikke hadde tenkt på selv, gir ett til. Først til ti.", navn: "Spill" }
    ],
    oppg: [
      O(1, "Regn ut i hodet.\na) 5 · 48\nb) 99 + 76\nc) 0,5 · 68\nd) 10 % av 350", "a) 240   b) 175   c) 34   d) 35"),
      O(1, "Hvilket stykke er lettere, men gir samme svar? Fyll inn.\na) 45 · 12 = 90 · __\nb) 198 + 64 = 200 + __\nc) 85 : 5 = 170 : __", "a) 6 (540)   b) 62 (262)   c) 10 (17)"),
      O(2, "Regn ut i hodet, og skriv hvilket triks du brukte.\na) 7 · 98\nb) 15 · 18\nc) 420 : 5\nd) 0,25 · 48", "a) 686 (rund av: 700 − 14)   b) 270 (doble og halvere: 30 · 9)   c) 84 (840 : 10)   d) 12 (48 : 4)"),
      O(2, "Regn ut i hodet.\na) 5 % av 180\nb) 20 % av 45\nc) 75 % av 60\nd) 1 % av 3200", "a) 9   b) 9   c) 45   d) 32"),
      O(3, "Snu prosenten, og regn ut.\na) 12 % av 50\nb) 28 % av 25\nc) 44 % av 75", "a) 50 % av 12 = 6   b) 25 % av 28 = 7   c) 75 % av 44 = 33"),
      O(3, "Regn ut i hodet.\na) 4 · 17 · 25\nb) 2003 − 1876\nc) 3,9 · 5\nd) 6 · 1,99", "a) 100 · 17 = 1700   b) 127   c) 19,5   d) 11,94"),
      O(4, "En jakke koster 640 kr og er satt ned 15 %. Forklar to forskjellige måter å finne den nye prisen på i hodet.", "For eksempel: 10 % er 64 og 5 % er 32, så avslaget er 96 kr og prisen 544 kr. Eller: Du betaler 85 %. 80 % er 512 og 5 % er 32, til sammen 544 kr."),
      O(4, "Hvor mange tenner er det til sammen på et hjul med 8, ett med 64, ett med 8 og ett med 60? Finn en rekkefølge som gjør det lett.", "For eksempel (64 + 8 + 8) + 60 = 80 + 60 = 140."),
      O(5, "Å gange et tosifret tall med 11 er lett: 34 · 11 = 374. Se på sifrene: 3, 3 + 4 og 4.\na) Hva er 52 · 11?\nb) Hvorfor virker det? Bruk at 11 = 10 + 1.\nc) Hva skjer med 68 · 11?", "a) 572   b) 52 · 11 = 520 + 52. Tierne i 520 er 2, og tierne i 52 er 5. De legges sammen i midten.   c) 6 + 8 = 14, så én hundrer går videre: 748."),
      O(5, "Regn ut 21 · 19, 31 · 29 og 41 · 39.\na) Sammenlign med $20^2$, $30^2$ og $40^2$. Hva ser du?\nb) Bruk mønsteret til å regne 99 · 101 i hodet.\nc) Virker noe liknende for 22 · 18?", "a) 399, 899 og 1599. De er 1 mindre enn 400, 900 og 1600.   b) 10 000 − 1 = 9999   c) Ja. 22 · 18 = 396, og det er 4 mindre enn 400. Tallene ligger 2 fra 20, og 2 · 2 = 4.")
    ] },

  { navn: "Loggboka: Er det et feil hjul?", ferd: [], km: "KM13288",
    inn: [
`Nå skal forklaring 4 prøves. Eira og Birk teller tennene på hvert eneste hjul de kommer til. De setter en krittstrek på den første tannen og teller to ganger hver. Vetle tegner.

**Hovedverket** skal gjøre om fra pendelen til minuttviseren. For hver tann på **ganghjulet** slår pendelen to slag. Ganghjulet har 30 tenner, så det går én runde på 60 slag, altså ett minutt. Minuttviseren skal gå én runde på 60 minutter.

**Viserverket** sitter bak hver av de to skivene. Det skal gjøre om fra minuttviseren til timeviseren. Når minuttviseren går tolv runder, skal timeviseren gå én. Innerst ved hver skive sitter det også to helt like hjul, 58 og 58 tenner. De regner ikke om noe.`,
      { f: svg(560, 214, TX(120, 18, "Hovedverket", { v: 800 }) + TX(420, 18, "Viserverket", { v: 800 }) + hjulpar(20, 112, 8, 64, 2, {}, { t: "64", f: MESS }) + hjulpar(168, 112, 8, 60, 2, {}, { t: "60", f: MESS }) + TX(20, 142, "8", { v: 800 }) + TX(168, 142, "8", { v: 800 }) + hjulpar(326, 112, 10, 30, 3.2, { t: "10", ts: 13 }, { t: "30" }) + hjulpar(462, 112, 8, 32, 3.2, { t: "8", ts: 13 }, { t: "32" }) + TB(92, 196, "8 : 64", { s: 15 }) + TB(236, 196, "8 : 60", { s: 15 }) + TB(390, 196, "10 : 30", { s: 15 }) + TB(526, 196, "8 : 32", { s: 15 }), "Hovedverket har to par: 8 og 64 tenner, og 8 og 60 tenner. Viserverket har to par: 10 og 30 tenner, og 8 og 32 tenner", 580), t: "Hjulene de har talt. Det lille hjulet i hvert par driver det store." },
      { eks: "Går minuttviseren riktig fart, hvis hjulene er som på tegningen?", los: ["Første par: $\\frac{8}{64} = \\frac{1}{8}$. Andre par: $\\frac{8}{60} = \\frac{2}{15}$.", "Etter hverandre: $\\frac{1}{8} \\cdot \\frac{2}{15} = \\frac{2}{120} = \\frac{1}{60}$.", "Når ganghjulet går én runde på ett minutt, går minuttakselen $\\frac{1}{60}$ runde. Den bruker en hel time på runden. **Det er riktig.**"] },
      LOGG("Mandag 21. september", `**Forklaring 4: Et feil hjul.**

**Hvis det er et feil hjul,** må brøken for et av verkene være gal.

**Tallene sier:** Hovedverket gir $\\frac{1}{60}$, akkurat som det skal. Viserverket regner vi ut i oppgavene under.

**Men:** Mellom hovedverket og skivene går akselen inn i en kasse av jern. Dekselet er klinket fast. Ragnhild sier at det bare er to hjul der inne. I boka fra 1876 står det at begge har 58 tenner. De skal ikke regne om noe, bare føre bevegelsen videre. «Skal vi bore opp et deksel som er 50 år gammelt, må vi ha en god grunn,» sier hun.

**Vi mener:** Hjulene vi har sett, er riktige. Kassa har vi ikke sett i. Forklaring 4 får stå, men med spørsmålstegn.`)
    ],
    oppg: [
      O(2, "Hvor stor del av en runde går et hjul med 58 tenner når det drives én runde av et annet hjul med 58 tenner?", "En hel runde: 58 av 58 tenner. Bevegelsen føres videre uten å endres."),
      O(3, "Regn ut brøken for viserverket: 10 tenner driver 30, og på samme aksel driver 8 tenner 32.\na) Går timeviseren riktig?\nb) Hva sier du til Vetle, som vil bytte om på 10 og 8?", `a) ${fr(10, 30)} · ${fr(8, 32)} = ${fr(1, 3)} · ${fr(1, 4)} = ${fr(1, 12)}. Ja, den går én runde når minuttviseren går tolv.   b) Brøken ville blitt den samme: ${fr(8, 30)} · ${fr(10, 32)} = ${fr(80, 960)} = ${fr(1, 12)}. Men avstanden mellom akslene måtte endres.`),
      O(3, "For at to hjul skal gripe riktig inn i hverandre, må avstanden mellom akslene passe til summen av tennene. Regn ut summen for hvert av de to parene i viserverket. Hva ser du?", "10 + 30 = 40 og 8 + 32 = 40. Summene er like, så begge parene passer mellom de samme to akslene. Da kan minuttviseren og timeviseren sitte på samme sted."),
      O(4, "Et annet verk har ett par med 7 og 56 tenner. Hvilket par må komme etter for at det til sammen skal bli 1/60, når det lille hjulet har 8 tenner?", `${fr(7, 56)} = ${fr(1, 8)}. Da mangler ${fr(1, 60)} : ${fr(1, 8)} = ${fr(8, 60)}, altså 8 og 60 tenner.`),
      O(5, "Tenk deg at noen hadde byttet hjulet med 60 tenner i hovedverket med et hjul med 62.\na) Hvor lang tid ville minuttviseren brukt på en runde?\nb) Hvor mye ville uret tapt i løpet av 12 runder?\nc) Kan det være dette som er feilen i Ullersund?", `a) ${fr(8, 64)} · ${fr(8, 62)} = ${fr(1, 62)}, altså 62 minutter.   b) 12 · 2 = 24 minutter   c) Nei. Da ville det tapt omtrent 46 minutter i døgnet (24 minutter på 12,4 timer), ikke 49. Og de har talt 60 tenner.`)
    ] }
  ],
  sam: ["Pluss og minus med brøk krever samme nevner. Fellesnevneren er et tall begge nevnerne går opp i.", "Gange: teller ganger teller og nevner ganger nevner. Forkort før du ganger.", "Dele på en brøk er det samme som å gange med den omvendte brøken.", "Desimaltall: komma under komma i pluss og minus. Tell desimalene når du ganger. Gjør delingstallet helt når du deler.", "I hodet: Del opp, rund av og rett opp, doble og halvere, eller bytt til brøk.", "Et par tannhjul er en brøk. Hovedverket gir $\\frac{1}{60}$ og viserverket $\\frac{1}{12}$, akkurat som de skal. Bare kassa er ikke undersøkt."] }
])];
}
