/* Matte 6, kapittel 3: Brøk og prosent (bane 3, Brua). Tegnesakene kommer fra matte-6.js. */
{
const { rens, fr, bl, O, LAPP, TX, TK, R, P, C, L, D, svg, BR, TB, maal, hundre, stang, prosentstang, brokrute, bane, ball, hull, flagg, tre, banebilde, TREL, TRE } = BOKER["matte-6"].h;
// Hele stenger etter hverandre delt i like deler, med grupper merket: n deler i hver, g = hvor mange deler som hører sammen
const grupper = (hele, n, g, { b = 560, h = 44, farger = ["rod", "bla", "gronn", "oransje", "lilla", "turkis"], alt, tekst = true } = {}) => { const luft = 14, w = (b - 20 - (hele - 1) * luft) / hele / n; let u = ""; for (let i = 0; i < hele * n; i++) { const x = 10 + i * w + Math.floor(i / n) * luft, k = Math.floor(i / g), full = (k + 1) * g <= hele * n; u += R(x, 8, w, h, full ? farger[k % farger.length] : "var(--kort)", { o: full ? .75 : 1, w: 1.8 }) + (tekst ? TX(x + w / 2, 8 + h / 2 + 6, k + 1, { s: 15, f: full ? "#1d1a2f" : "ink", v: 700 }) : ""); } for (let i = 0; i < hele; i++) u += R(10 + i * (n * w + luft), 8, n * w, h, "none", { w: 3 }); return svg(b, h + 18, u, alt || `${hele} hele delt i ${n} like deler hver`, b); };
Object.assign(BOKER["matte-6"].h, { grupper });

BOKER["matte-6"].mer = [...(BOKER["matte-6"].mer || []), () => rens([
/* ============ 3. BRUA: BRØK OG PROSENT ============ */
{ navn: "Brøk og prosent",
  f: banebilde(230, 3, "Brua", `<path d="M282 0Q300 60 276 116T300 230H396Q372 170 392 112T378 0z" fill="#a9d8f0" stroke="#6fb4d8" stroke-width="2"/>` + bane([[110, 86], [570, 86], [570, 144.5], [110, 144.5]]) + `<path d="M225 82H455V148.5H225z" fill="#cfa06a" stroke="#5b3a1d" stroke-width="2.4"/>` + [...Array(22)].map((_, i) => L(235.5 + i * 10.45, 83, 235.5 + i * 10.45, 148, { f: "#8a5a33", b: 1.2 })).join("") + L(225, 80, 455, 80, { f: "#5b3a1d", b: 5 }) + L(225, 151, 455, 151, { f: "#5b3a1d", b: 5 }) + hull(545, 115, 6) + flagg(545, 115, "3") + ball(134, 115, 5) + BR(167, 180, [1, 4], { s: 17, f: "rod" }) + BR(340, 180, [1, 2], { s: 17, f: "rod" }) + BR(512, 180, [1, 4], { s: 17, f: "rod" }) + tre(52, 150, 1) + tre(606, 176, .9) + tre(230, 34, .7), "Bane 3, Brua, sett ovenfra. Den midterste halvdelen av banen er en bru over en bekk. En firedel av banen er foran brua og en firedel bak"),
  laer: ["Legge sammen og trekke fra brøker med ulik nevner", "Gange og dele med brøk, og forklare hvorfor reglene virker", "Finne prosent av et tall, og regne ut rabatt", "Bytte mellom brøk, desimaltall og prosent og velge den formen som er lettest", "Lage og løse egne problemer, og argumentere for svaret"],
  inn: [
`Over bekken på Furumo går bane 3. Halvparten av den er bru. Rekkverket mangler maling, teppet er mosegrønt av ekte mose, og i billettbua står åtte halvfulle malingsbokser med tørre kanter.

– Ikke kast noe, sier Mathea. – En halv boks her og en tredel der blir også til noe.

I avisa finner Levi en annonse: «TEPPEHJØRNET: 30 % PÅ ALT FILT DENNE UKA.» Nå må de regne med deler. Noen er brøker, noen er prosenter, og de betyr det samme oftere enn du tror.`
  ],
  del: [
  { navn: "Felles nevner", ferd: ["m6-fellesnevner"], km: "KM13277", antall: 1,
    inn: [
`Mathea heller sammen to bokser med grønn maling. I den ene er det ${fr(1, 2)} liter igjen, og i den andre ${fr(1, 3)} liter. Hvor mye blir det?

Bitene er **ulikt store**. En halv og en tredel er to stykker maling, men det er ikke to av noe. Skal vi kunne telle dem, må vi først dele begge opp i biter som er like store.`,
      { f: stang([{ n: 2, t: 1, f: "rod", navn: [1, 2] }, { n: 3, t: 1, f: "bla", navn: [1, 3] }, { n: 6, t: 3, t2: 2, f: "rod", f2: "bla", navn: [5, 6], i: ["", "", "", "", "", ""] }], { alt: "En halv, en tredel og summen fem seksdeler vist på like lange stenger" }), t: "En halv er 3 seksdeler. En tredel er 2 seksdeler. Til sammen er det 5 seksdeler." },
`Seksdeler passer til begge, for både 2 og 3 går opp i 6. Et slikt tall heter en **fellesnevner**. Når brøkene har samme nevner, er det bare å telle bitene:

${"$$\\frac{1}{2}+\\frac{1}{3}=\\frac{3}{6}+\\frac{2}{6}=\\frac{5}{6}$$"}

Å utvide en brøk er å gange teller og nevner med det samme tallet. Da blir bitene mindre, men det blir like mange flere av dem. Mengden er den samme.

### Slik finner du fellesnevneren

Skriv opp gangetabellen til den største nevneren, og stopp på det første tallet som den minste også går opp i. For 4 og 6: 6 går ikke, for 4 går ikke opp i 6. **12** går. Finner du ingen, kan du alltid gange nevnerne med hverandre. For 4 og 6 blir det 24. Det virker også, men tallene blir større enn de trenger å være.`,
      { eks: `Regn ut ${fr(3, 4)} − ${fr(1, 6)}.`, f: stang([{ n: 12, t: 9, f: "rod", navn: [9, 12], i: ["", "", "", "", "", "", "", "−", "−"] }], { h: 34, alt: "Ni tolvdeler, der to blir trukket fra" }), los: ["12 er det minste tallet som både 4 og 6 går opp i.", `${fr(3, 4)} = ${fr(9, 12)}, for 4 · 3 = 12 og 3 · 3 = 9.`, `${fr(1, 6)} = ${fr(2, 12)}, for 6 · 2 = 12 og 1 · 2 = 2.`, `${fr(9, 12)} − ${fr(2, 12)} = **${fr(7, 12)}**.`, "Kontroll: Tre firedeler minus litt skal bli litt over en halv. 7 tolvdeler er litt over 6 tolvdeler. Det stemmer."] },
      { feil: `${fr(1, 2)} + ${fr(1, 3)} = ${fr(2, 5)}. «Jeg la sammen oppe og nede.»`, rett: `${fr(2, 5)} er **mindre** enn en halv. Da har svaret krympet, enda vi la til noe! Nevneren sier hvor store bitene er, og den skal ikke legges sammen. Riktig er ${fr(5, 6)}.` },
`### Blandede tall

Når det er hele med i stykket, kan du regne hele og brøker hver for seg. Er det for lite brøk å trekke fra, veksler du én hel.`,
      { eks: `Hodan har ${bl(2, 1, 4)} m ståltråd og bruker ${bl(1, 2, 3)} m. Hvor mye er igjen?`, los: [`Fellesnevneren til 4 og 3 er 12: ${bl(2, 3, 12)} − ${bl(1, 8, 12)}.`, `3 tolvdeler er mindre enn 8. Veksle én hel i 12 tolvdeler: ${bl(2, 3, 12)} = ${bl(1, 15, 12)}.`, `Hele: 1 − 1 = 0. Tolvdeler: 15 − 8 = 7.`, `Det er **${fr(7, 12)} m** igjen.`, `Annen vei: Gjør begge til uekte brøker. ${fr(27, 12)} − ${fr(20, 12)} = ${fr(7, 12)}.`] },
      { regel: "1. Finn et tall som begge nevnerne går opp i.\n2. Utvid brøkene, så begge får den nevneren. Gang oppe og nede med det samme tallet.\n3. Legg sammen eller trekk fra **tellerne**. Nevneren står.\n4. Forkort svaret hvis du kan.", navn: "Pluss og minus med ulik nevner" }
    ],
    oppg: [
      O(1, `Skriv som seksdeler.\na) ${fr(1, 2)}\nb) ${fr(2, 3)}\nc) ${fr(1, 3)}`, `a) ${fr(3, 6)}   b) ${fr(4, 6)}   c) ${fr(2, 6)}`),
      O(1, `Regn ut.\na) ${fr(1, 4)} + ${fr(1, 2)}\nb) ${fr(5, 8)} − ${fr(1, 4)}`, `a) ${fr(3, 4)}   b) ${fr(5, 8)} − ${fr(2, 8)} = ${fr(3, 8)}`),
      O(2, `Regn ut.\na) ${fr(1, 3)} + ${fr(1, 4)}\nb) ${fr(2, 3)} − ${fr(1, 2)}\nc) ${fr(2, 5)} + ${fr(1, 2)}`, `a) ${fr(7, 12)}   b) ${fr(1, 6)}   c) ${fr(9, 10)}`),
      O(2, "Hva er den minste fellesnevneren?\na) 3 og 5\nb) 4 og 10\nc) 6 og 8\nd) 5 og 15", "a) 15   b) 20   c) 24   d) 15"),
      O(3, `Regn ut, og skriv svaret som blandet tall.\na) ${fr(3, 4)} + ${fr(5, 6)}\nb) ${bl(1, 1, 2)} + ${bl(2, 3, 5)}\nc) ${bl(3, 1, 6)} − ${bl(1, 1, 2)}`, `a) ${fr(19, 12)} = ${bl(1, 7, 12)}   b) ${bl(4, 1, 10)}   c) ${bl(1, 4, 6)} = ${bl(1, 2, 3)}`),
      O(3, `De maler rekkverket. Levi maler ${fr(3, 8)} av det, og Adil maler ${fr(1, 3)}. Hvor stor del er igjen?`, `${fr(9, 24)} + ${fr(8, 24)} = ${fr(17, 24)}. Det er ${fr(7, 24)} igjen.`),
      O(4, `Finn feilen. ${fr(3, 5)} − ${fr(1, 3)} = ${fr(3, 15)} − ${fr(1, 15)} = ${fr(2, 15)}`, `Nevnerne er byttet, men tellerne er ikke ganget. ${fr(9, 15)} − ${fr(5, 15)} = ${fr(4, 15)}.`),
      O(4, `Regn ut ${fr(1, 2)} + ${fr(1, 4)} + ${fr(1, 8)} + ${fr(1, 16)}. Hva skjer hvis du fortsetter med ${fr(1, 32)} og ${fr(1, 64)}? Kommer du noen gang fram til 1? Tegn gjerne et kvadrat.`, `${fr(15, 16)}. Så ${fr(31, 32)} og ${fr(63, 64)}. Det mangler alltid like mye som den siste brøken, så du kommer nærmere og nærmere 1, men aldri helt fram.`),
      O(5, `I det gamle Egypt skrev de nesten alle brøker som en sum av **ulike** brøker med 1 i telleren. ${fr(3, 4)} ble ${fr(1, 2)} + ${fr(1, 4)}. Skriv på egyptisk måte:\na) ${fr(5, 6)}\nb) ${fr(7, 12)}\nc) ${fr(2, 5)}`, `Det finnes flere svar.\na) ${fr(1, 2)} + ${fr(1, 3)}\nb) ${fr(1, 3)} + ${fr(1, 4)}, eller ${fr(1, 2)} + ${fr(1, 12)}\nc) ${fr(1, 3)} + ${fr(1, 15)}`),
      O(5, `Hvilket helt tall er det? ${fr(1, 2)} + ${fr(1, 3)} + $\\frac{1}{n}$ = 1`, `n = 6. ${fr(1, 2)} + ${fr(1, 3)} = ${fr(5, 6)}, og det mangler ${fr(1, 6)}.`)
    ] },

  { navn: "Gange med brøk", ferd: ["m6-brok-gange"], km: "KM13277", antall: 1,
    inn: [
`Brua skal beises. På boksen står det at hver meter bru trenger ${fr(2, 3)} liter beis. Brua er 3 meter lang. Hvor mye beis er det?

### Helt tall ganger brøk

3 · ${fr(2, 3)} er ${fr(2, 3)} tre ganger: 2 tredeler + 2 tredeler + 2 tredeler = 6 tredeler. Det er 2 liter. Vi ganger bare **telleren**, for det er antall biter som øker. Bitene er like store som før.`,
      { feil: `3 · ${fr(2, 7)} = ${fr(6, 21)}. «Jeg ganget både oppe og nede.»`, rett: `Når du ganger både teller og nevner med 3, har du **utvidet** brøken. ${fr(6, 21)} er like mye som ${fr(2, 7)}! Skriv heller 3 som ${fr(3, 1)}: 3 · 2 oppe og 1 · 7 nede gir ${fr(6, 7)}.` },
`### Brøk av noe

I matematikk betyr «av» det samme som ganger. ${fr(3, 5)} av 45 stolper er ${fr(3, 5)} · 45. Del i 5 like deler, og ta 3 av dem: 45 : 5 = 9, og 3 · 9 = 27 stolper.

### Brøk ganger brøk

${fr(3, 4)} av rekkverket skal males. I dag har Levi malt ${fr(2, 3)} **av det**. Hvor stor del av hele rekkverket har han malt? Vi tegner rekkverket som et rektangel. Bortover deler vi i 3, nedover i 4.`,
      { f: brokrute(2, 3, 3, 4, { b: 270, h: 170, maks: 330 }), t: "3 · 4 = 12 ruter i alt. 2 · 3 = 6 av dem er med i begge. Det er $\\frac{6}{12}$, altså halve rekkverket." },
`Nå ser vi hvorfor regelen er som den er. **Nevnerne** ganget med hverandre gir hvor mange ruter det er i alt. **Tellerne** ganget med hverandre gir hvor mange av dem som er med.`,
      { regel: "Teller ganger teller, og nevner ganger nevner:\n\n$$\\frac{2}{3}\\cdot\\frac{3}{4}=\\frac{2\\cdot 3}{3\\cdot 4}=\\frac{6}{12}=\\frac{1}{2}$$", navn: "Brøk ganger brøk" },
      { eks: `Regn ut ${fr(3, 4)} · ${fr(2, 5)}.`, los: [`Teller ganger teller: 3 · 2 = 6. Nevner ganger nevner: 4 · 5 = 20.`, `${fr(6, 20)} kan forkortes med 2: **${fr(3, 10)}**.`, `Kontroll: Vi tar bare en del av ${fr(2, 5)}, så svaret må være mindre enn ${fr(2, 5)} = ${fr(4, 10)}. Det er det.`] },
      { eks: `En oppskrift på fugemasse til 1 meter kant trenger ${bl(1, 1, 2)} dl vann. De skal tette ${bl(2, 1, 2)} meter. Hvor mye vann trengs?`, los: [`Gjør de blandede tallene til uekte brøker: ${fr(5, 2)} · ${fr(3, 2)}.`, `5 · 3 = 15 og 2 · 2 = 4. ${fr(15, 4)} = **${bl(3, 3, 4)} dl**.`, "Kontroll med desimaltall: 2,5 · 1,5 = 3,75. Det er tre og tre firedeler."] },
`Du trenger **ingen fellesnevner** når du ganger. Den trengs bare i pluss og minus, der bitene skal telles sammen.

Er tallene store, kan du forkorte **før** du ganger. I ${fr(5, 6)} · ${fr(3, 10)} går 5 opp i både 5 og 10, og 3 går opp i både 3 og 6. Da blir det ${fr(1, 2)} · ${fr(1, 2)} = ${fr(1, 4)}. Uten å forkorte får du ${fr(15, 60)}, og det er det samme.`,
      { tenk: `Hodan sier: «Når jeg ganger to brøker som begge er mindre enn 1, blir svaret alltid mindre enn begge.» Har Hodan rett? Forklar med en tegning eller med ord.`, svar: `Ja. ${fr(2, 3)} · ${fr(3, 4)} betyr en del **av** ${fr(3, 4)}, så svaret er mindre enn ${fr(3, 4)}. Og vi kan snu rekkefølgen: Det er også en del av ${fr(2, 3)}. Derfor er svaret mindre enn begge.` }
    ],
    oppg: [
      O(1, `Regn ut.\na) 3 · ${fr(1, 5)}\nb) 2 · ${fr(3, 8)}\nc) 4 · ${fr(2, 9)}`, `a) ${fr(3, 5)}   b) ${fr(6, 8)} = ${fr(3, 4)}   c) ${fr(8, 9)}`),
      O(2, `Regn ut.\na) ${fr(2, 3)} av 24\nb) ${fr(3, 8)} av 40\nc) ${fr(5, 6)} av 42`, "a) 16   b) 15   c) 35"),
      O(2, `Regn ut.\na) ${fr(1, 2)} · ${fr(1, 3)}\nb) ${fr(2, 5)} · ${fr(1, 3)}\nc) ${fr(3, 4)} · ${fr(3, 5)}`, `a) ${fr(1, 6)}   b) ${fr(2, 15)}   c) ${fr(9, 20)}`),
      O(3, `Hvilket gangestykke viser figuren? Regn ut og forkort.`, `${fr(4, 5)} · ${fr(1, 2)} = ${fr(4, 10)} = ${fr(2, 5)}`, { f: brokrute(4, 5, 1, 2, { b: 200, h: 90, navn: false, maks: 215, alt: "Et rektangel delt i 5 bortover og 2 nedover, der 4 kolonner og 1 rad er farget" }) }),
      O(3, `${fr(3, 4)} av elevene på 6. trinn er med på minigolfen. ${fr(2, 9)} av dem er i malegruppa. Hvor stor del av trinnet er i malegruppa? Det er 48 elever på trinnet. Hvor mange er det?`, `${fr(3, 4)} · ${fr(2, 9)} = ${fr(6, 36)} = ${fr(1, 6)}. Det er 8 elever.`),
      O(4, `Hvilke tall mangler?\na) ${fr(2, 3)} · $\\frac{□}{5}$ = ${fr(8, 15)}\nb) $\\frac{3}{□}$ · ${fr(1, 2)} = ${fr(3, 14)}\nc) 6 · $\\frac{□}{7}$ = ${fr(12, 7)}`, "a) 4   b) 7   c) 2"),
      O(4, `En boks inneholder ${fr(4, 5)} liter lakk. Mathea bruker ${fr(3, 8)} av den. Hvor mye lakk bruker hun, og hvor mye er igjen? Kontroller med desimaltall.`, `${fr(3, 8)} · ${fr(4, 5)} = ${fr(12, 40)} = ${fr(3, 10)} liter. Igjen: ${fr(8, 10)} − ${fr(3, 10)} = ${fr(1, 2)} liter. Med desimaltall: 0,8 − 0,3 = 0,5.`),
      O(5, `En ball spretter opp til ${fr(2, 3)} av høyden den faller fra. Den slippes fra 81 cm. Hvor høyt kommer den etter første, andre, tredje og fjerde sprett? Skriv regnestykket for fjerde sprett med bare brøker.`, `54 cm, 36 cm, 24 cm og 16 cm. ${fr(2, 3)} · ${fr(2, 3)} · ${fr(2, 3)} · ${fr(2, 3)} = ${fr(16, 81)}, og ${fr(16, 81)} av 81 er 16.`),
      O(5, `Finn tre ulike par av brøker som gir ${fr(1, 6)} når du ganger dem. Finn også ett par der ingen av brøkene har 1 i telleren.`, `For eksempel ${fr(1, 2)} · ${fr(1, 3)}, ${fr(1, 6)} · ${fr(5, 5)} og ${fr(1, 4)} · ${fr(2, 3)}. Uten 1 i telleren: ${fr(2, 3)} · ${fr(2, 8)} eller ${fr(3, 4)} · ${fr(2, 9)}.`)
    ] },

  { navn: "Dele med brøk", ferd: ["m6-brok-dele"], km: "KM13277", antall: 1,
    inn: [
`Hodan har 3 meter list og skal sage den i biter på ${fr(1, 4)} meter. Hvor mange biter blir det?

3 : ${fr(1, 4)} spør: **Hvor mange firedeler er det plass til i 3?** I én meter er det fire. I tre meter er det 3 · 4 = 12.`,
      { f: BOKER["matte-6"].h.grupper(3, 4, 1, { farger: ["oransje"], alt: "Tre meter delt i firedeler: tolv biter" }), t: "3 : $\\frac{1}{4}$ = 3 · 4 = 12 biter." },
`Å dele på ${fr(1, 4)} er altså det samme som å gange med 4. Det er ikke et triks. Det er bare to måter å telle de samme bitene på.

### Når telleren ikke er 1

Nå skal bitene være ${fr(2, 3)} meter, og lista er 4 meter. 4 : ${fr(2, 3)}. Først teller vi tredeler: 4 · 3 = 12. Men det går **to** tredeler i hver bit, så vi må dele på 2: 12 : 2 = 6 biter.`,
      { f: BOKER["matte-6"].h.grupper(4, 3, 2, { alt: "Fire meter delt i tredeler, der to og to tredeler hører sammen. Det blir seks grupper" }), t: "Vi ganget med 3 og delte på 2. Det er det samme som å gange med $\\frac{3}{2}$." },
`${fr(3, 2)} er ${fr(2, 3)} snudd på hodet. Den kalles den **omvendte** brøken. Slik henger det sammen: Nevneren sier hvor mange småbiter det er i hver hel, så den ganger vi med. Telleren sier hvor mange småbiter som går med til hver bit, så den deler vi på.`,
      { regel: "Å dele på en brøk er det samme som å gange med den **omvendte** brøken. Snu bare brøken du deler **på**.", navn: "Dele på en brøk" },
      { eks: `Regn ut ${fr(3, 4)} : ${fr(1, 8)} på to måter.`, f: stang([{ n: 4, t: 3, f: "bla", navn: [3, 4] }, { n: 8, t: 6, f: "gronn", navn: [6, 8], i: [1, 2, 3, 4, 5, 6] }], { h: 34, alt: "Tre firedeler er like langt som seks åttedeler" }), los: [`**Med lik nevner:** ${fr(3, 4)} = ${fr(6, 8)}. Hvor mange ganger går 1 åttedel opp i 6 åttedeler? 6 : 1 = **6** ganger.`, `**Med omvendt brøk:** ${fr(3, 4)} · ${fr(8, 1)} = ${fr(24, 4)} = **6**.`, "Når bitene er like store, kan vi altså bare dele tellerne på hverandre."] },
      { eks: `Hvert flagg trenger ${fr(3, 4)} m stoff. De har 2 m. Regn ut 2 : ${fr(3, 4)}. Hva betyr svaret?`, f: BOKER["matte-6"].h.grupper(2, 4, 3, { b: 420, alt: "To meter delt i firedeler. Tre og tre hører sammen. Det blir to hele grupper og to firedeler til overs" }), los: [`2 · ${fr(4, 3)} = ${fr(8, 3)} = **${bl(2, 2, 3)}**.`, "Det er nok til 2 hele flagg.", `Til overs er det 2 ruter, altså ${fr(2, 4)} m stoff. Det er **to tredeler av et flagg**, for et flagg trenger 3 ruter.`, `Pass på: ${fr(2, 3)} i svaret betyr to tredels flagg, ikke to tredels meter.`] },
`### Brøk delt på helt tall

${fr(3, 4)} liter saft deles likt på 2. Halvparten av tre firedeler er vanskelig å se. Kløyver vi hver firedel i to, får vi 6 åttedeler, og halvparten er 3 åttedeler: ${fr(3, 4)} : 2 = ${fr(3, 8)}. Med regelen: 2 = ${fr(2, 1)}, og den omvendte er ${fr(1, 2)}. ${fr(3, 4)} · ${fr(1, 2)} = ${fr(3, 8)}.`,
      { feil: `6 : ${fr(1, 2)} = 3. «Halvparten av 6 er 3.»`, rett: `Å dele **på** en halv er ikke å dele **i to**. Hvor mange halve er det i 6? Det er **12**. Å dele i to skrives 6 : 2, eller 6 · ${fr(1, 2)}.` }
    ],
    oppg: [
      O(1, `Regn ut.\na) 2 : ${fr(1, 3)}\nb) 5 : ${fr(1, 2)}\nc) 4 : ${fr(1, 5)}`, "a) 6   b) 10   c) 20"),
      O(1, `Skriv den omvendte brøken.\na) ${fr(3, 5)}\nb) ${fr(1, 7)}\nc) 4`, `a) ${fr(5, 3)}   b) 7   c) ${fr(1, 4)}`),
      O(2, `Regn ut.\na) 6 : ${fr(2, 3)}\nb) ${fr(1, 2)} : ${fr(1, 6)}\nc) ${fr(4, 5)} : 2`, `a) 9   b) 3   c) ${fr(2, 5)}`),
      O(3, `Regn ut.\na) ${fr(5, 6)} : ${fr(5, 12)}\nb) ${fr(3, 5)} : ${fr(2, 3)}\nc) ${bl(1, 1, 2)} : ${fr(3, 8)}`, `a) 2   b) ${fr(9, 10)}   c) ${fr(3, 2)} · ${fr(8, 3)} = 4`),
      O(3, `En øse tar ${fr(3, 20)} liter. Hvor mange øser skal til for å fylle en gryte på 3 liter?`, `3 : ${fr(3, 20)} = 3 · ${fr(20, 3)} = 20 øser.`),
      O(4, `Finn feilen. ${fr(2, 3)} : ${fr(4, 5)} = ${fr(3, 2)} · ${fr(4, 5)} = ${fr(12, 10)}`, `Feil brøk er snudd. Det er den vi deler **på**, som skal snus: ${fr(2, 3)} · ${fr(5, 4)} = ${fr(10, 12)} = ${fr(5, 6)}.`),
      O(4, `Skriv ett regnestykke til hver, og regn ut.\na) Hvor mange ${fr(2, 5)}-liters flasker kan fylles av 6 liter?\nb) Seks venner deler ${fr(2, 5)} liter likt.`, `a) 6 : ${fr(2, 5)} = 15 flasker   b) ${fr(2, 5)} : 6 = ${fr(2, 30)} = ${fr(1, 15)} liter til hver`),
      O(5, `Bruk tallene 1, 2, 3 og 4, ett i hver rute: $\\frac{□}{□}$ : $\\frac{□}{□}$. Hva er det største svaret du kan få? Hva er det minste?`, `Svaret er den første telleren ganger den andre nevneren, delt på de to andre. Størst: 3 · 4 delt på 1 · 2 = 6, for eksempel ${fr(3, 1)} : ${fr(2, 4)}. Minst: 1 · 2 delt på 3 · 4 = ${fr(1, 6)}, for eksempel ${fr(1, 3)} : ${fr(4, 2)}.`),
      O(5, `To slanger fyller en dam. Den ene bruker 3 timer alene, den andre 6 timer. Hvor stor del fyller de til sammen på én time? Hvor lang tid bruker de sammen?`, `${fr(1, 3)} + ${fr(1, 6)} = ${fr(1, 2)} dam på én time. 1 : ${fr(1, 2)} = 2 timer.`)
    ] },

  { navn: "Prosent av et tall", ferd: ["m6-prosent"], km: "KM13277", antall: 1,
    inn: [
`De har 24 000 kroner fra Furumo vel. Gry har skrevet hvordan pengene skal deles, men bare i prosent. Hvor mange kroner er det?`,
      { tab: [["Hva", "Del av pengene"], ["Filt til banene", "35 %"], ["Planker og lister", "25 %"], ["Køller og baller", "20 %"], ["Maling", "15 %"], ["Til overs, i tilfelle", "5 %"]], t: "Til sammen er det 100 %. Det skal det alltid bli når alt er delt ut." },
`**Prosent** betyr hundredeler. 35 % er ${fr(35, 100)}, eller 0,35. Ett hundre prosent er **alt**. Hva «alt» er, må du finne ut hver gang. Her er det 24 000 kroner.

### 10 %-metoden

10 % er en tidel. Da er det bare å dele på 10. 10 % av 24 000 er 2400. Når du vet det, kan du bygge nesten alle andre prosenter. 5 % er halvparten av 10 %, og 30 % er tre ganger så mye.`,
      { f: prosentstang(10, 3.5, { topp: i => i * 10 + " %", bunn: i => i % 2 ? "" : tall(i * 2400), klamme: [[0, 3.5, "35 % = ?"]], b: 580, alt: "En stang som viser 0 til 100 prosent øverst og 0 til 24 000 kroner nederst. 35 prosent er merket" }), t: "Prosenten øverst og kronene nederst går i takt." },
      { eks: "Hvor mye er 35 % av 24 000 kr?", los: ["10 % er 24 000 : 10 = 2400.", "30 % er 3 · 2400 = 7200.", "5 % er halvparten av 2400: 1200.", "35 % er 7200 + 1200 = **8400 kr** til filt.", `Kontroll: En tredel av 24 000 er 8000, og 35 % er litt mer enn en tredel.`] },
`### 1 %-metoden

Noen prosenter er ikke så lette å bygge. Da finner du 1 % først, ved å dele på 100, og ganger med antall prosent. Dette virker **alltid**.`,
      { eks: "Hvor mye er 7 % av 1800 kr?", los: ["1 % er 1800 : 100 = 18 kr.", "7 % er 7 · 18 = **126 kr**.", "Det er det samme som 0,07 · 1800. På kalkulatoren kan du regne slik."] },
      { regel: `50 % = ${fr(1, 2)}: del på 2.   25 % = ${fr(1, 4)}: del på 4.   20 % = ${fr(1, 5)}: del på 5.   10 % = ${fr(1, 10)}: del på 10.   1 % = ${fr(1, 100)}: del på 100.\n\nAlle andre kan du bygge av disse.`, navn: "De lette prosentene" },
      { feil: "«20 % av 300 er 15, for 300 : 20 = 15.»", rett: "Det er bare ved 10 % at tallet i prosenten og tallet du deler på, er like. 20 % går **fem** ganger i 100 %, så du deler på 5: 300 : 5 = **60**." },
`### Den andre veien: Hvor mange prosent?

Av 40 prøveslag på bane 3 traff Levi brua på 14. Hvor mange prosent er det? Skriv det som brøk, og gjør nevneren til 100.`,
      { eks: "Hvor mange prosent er 14 av 40?", los: [`${fr(14, 40)} = ${fr(7, 20)}, forkortet med 2.`, `${fr(7, 20)} = ${fr(35, 100)}, utvidet med 5.`, "Det er **35 %**.", "Annen vei: 10 % av 40 er 4. 30 % er 12 og 5 % er 2. Til sammen 14."] }
    ],
    oppg: [
      O(1, "Regn ut 10 % av dette:\na) 350 kr\nb) 80 m\nc) 46 kr", "a) 35 kr   b) 8 m   c) 4,60 kr"),
      O(1, "Hvor mange prosent er farget?", "32 %", { f: hundre([[32, "turkis"]], { alt: "Et rutenett med 100 ruter der noen er farget", maks: 165 }) }),
      O(2, "Regn ut.\na) 25 % av 60\nb) 20 % av 450\nc) 5 % av 240\nd) 75 % av 80", "a) 15   b) 90   c) 12   d) 60"),
      O(2, "Regn ut resten av budsjettet til Gry: planker og lister, køller og baller, maling, og det som er til overs. Kontroller at summen blir 24 000.", "Planker og lister 6000 kr, køller og baller 4800 kr, maling 3600 kr, til overs 1200 kr. Med filten på 8400 kr blir det 24 000 kr."),
      O(3, "Regn ut.\na) 3 % av 700\nb) 12 % av 250\nc) 45 % av 60\nd) 1,5 % av 400", "a) 21   b) 30   c) 27   d) 6"),
      O(3, "Hvor mange prosent?\na) 9 av 30\nb) 12 av 48\nc) 18 av 200", "a) 30 %   b) 25 %   c) 9 %"),
      O(4, "Hva er mest: 30 % av 80 eller 80 % av 30? Prøv med to andre tall. Kan du forklare det du ser?", "De er like: 24. Det gjelder alltid, for begge er 30 · 80 delt på 100, og i et gangestykke kan vi bytte rekkefølge. Derfor er 4 % av 75 det samme som 75 % av 4, altså 3."),
      O(4, "35 % av et beløp er 420 kr. Hva er 5 %? Hva er hele beløpet?", "35 % er sju ganger 5 %. 5 % er 420 : 7 = 60 kr. 100 % er 20 · 60 = 1200 kr."),
      O(5, "I en skål er det 60 % røde og 40 % gule kuler. Det er 20 kuler. Hvor mange røde kuler må du ta **ut** for at det skal være like mange av hver? Hvor mange prosent av de røde tok du da ut?", "12 røde og 8 gule. Ta ut 4 røde. 4 av 12 er en tredel, omtrent 33 %."),
      O(5, "Undersøk en pakke mat hjemme eller i butikken. Finn hvor mange gram sukker det er i 100 g. Hvor mange prosent er det? Hvor mye sukker er det i hele pakken? Sammenlign tre varer og sett dem i en tabell.", "Svaret kommer an på varene du velger. Gram per 100 g er det samme som prosent: 12 g i 100 g er 12 %. I en pakke på 750 g er det da 0,12 · 750 = 90 g.")
    ] },

  { navn: "Rabatt", ferd: ["m6-rabatt"], km: "KM13277", antall: [0, 1, 0, 1, 1],
    inn: [
`Filten i Teppehjørnet koster vanligvis 249 kroner per kvadratmeter. Denne uka er det 30 % rabatt. **Rabatt** er den delen av prisen du **slipper** å betale.`,
      { f: prosentstang(10, 7, { topp: i => i * 10 + " %", bunn: i => ({ 0: "0", 7: "?", 10: "249 kr" })[i] || "", f: "gronn", f2: "#f3c6bd", klamme: [[0, 7, "betaler 70 %"], [7, 10, "rabatt 30 %", "rod"]], b: 580, alt: "En prosentstang der 70 prosent er det du betaler og 30 prosent er rabatten" }), t: "Rabatten og det du betaler, er alltid 100 % til sammen." },
`Det er to veier til den nye prisen.`,
      { eks: "Hva koster én kvadratmeter filt med 30 % rabatt?", los: ["**Vei 1: Finn rabatten og trekk fra.** 10 % er 24,90 kr. 30 % er 3 · 24,90 = 74,70 kr. Ny pris: 249 − 74,70 = **174,30 kr**.", "**Vei 2: Finn det du betaler.** 100 % − 30 % = 70 %. 7 · 24,90 = **174,30 kr**.", "Kontroll: 70 % er litt mer enn to tredeler. To tredeler av 249 er 166, så 174 er rimelig."] },
`Vei 2 er kortere, for du slipper å trekke fra. Vei 1 er grei når du også vil vite hvor mye du sparer.`,
      { feil: "«30 % rabatt på 249 kr. Da koster det 249 − 30 = 219 kr.»", rett: "Det er 30 **prosent**, ikke 30 kroner. Prosent er alltid prosent **av noe**, og her er det av prisen. Tretti kroner er bare riktig hvis varen koster 100 kroner." },
      { feil: "«Ny pris er 74,70 kr.»", rett: "Det er **rabatten**. Les spørsmålet en gang til: Spør de om hva du sparer, eller hva du betaler?" },
`### «3 for 2» og andre tilbud

Butikker skriver tilbud på mange måter. Skal du sammenligne dem, må du regne ut **hva én vare koster**. Penslene koster 45 kroner, og det er «3 for 2». Da betaler du 90 kroner for tre, altså 30 kroner per pensel. Du sparer en tredel, omtrent 33 %. Men bare hvis du trenger tre.`,
      { eks: "Køller: Sport 1 har 149 kr minus 20 %. Sport 2 har 139 kr minus 10 %. Hvor er det billigst å kjøpe 12 køller?", los: ["Sport 1: 10 % er 14,90. Du betaler 80 %: 8 · 14,90 = 119,20 kr.", "Sport 2: 10 % er 13,90. Du betaler 90 %: 9 · 13,90 = 125,10 kr.", "Sport 1 er billigst: 12 · 119,20 = **1430,40 kr**.", "De sparer 12 · 5,90 = 70,80 kr på å velge riktig."] },
      { eks: "En stige kostet 800 kr. Nå koster den 600 kr. Hvor mange prosent rabatt er det?", los: ["Rabatten er 800 − 600 = 200 kr.", `200 av 800 er ${fr(200, 800)} = ${fr(1, 4)}.`, "Det er **25 %** rabatt. Vi sammenligner alltid med prisen **før**."] },
      { snakk: "En butikk skrur opp prisen fra 400 til 600 kroner. Uka etter står det «Nå −30 %!». Hva koster varen nå? Er det et godt tilbud? Hva må du vite for å avgjøre om et tilbud er godt?" }
    ],
    oppg: [
      O(1, "Hvor mye sparer du?\na) 10 % rabatt på 300 kr\nb) 50 % rabatt på 90 kr\nc) 25 % rabatt på 200 kr", "a) 30 kr   b) 45 kr   c) 50 kr"),
      O(1, "Rabatten er 40 %. Hvor mange prosent betaler du?", "60 %"),
      O(2, "Hva blir den nye prisen?\na) 500 kr, 20 % rabatt\nb) 160 kr, 25 % rabatt\nc) 1200 kr, 5 % rabatt", "a) 400 kr   b) 120 kr   c) 1140 kr"),
      O(3, "De skal ha 46 m² filt til de ni banene. Prisen er 174,30 kr per m². Hva koster det? Har de nok, når det er satt av 8400 kr?", "46 · 174,30 = 8017,80 kr. Ja, det er 382,20 kr til overs."),
      O(3, "Hvor mange prosent rabatt?\na) Før 200 kr, nå 150 kr\nb) Før 80 kr, nå 72 kr\nc) Før 1500 kr, nå 900 kr", "a) 25 %   b) 10 %   c) 40 %"),
      O(3, "Tre tilbud på samme type baller til 15 kr stykket:\n- «4 for 3»\n- «20 % rabatt»\n- «Kjøp 10, få 3 gratis»\n\nHva koster én ball i hvert av tilbudene? Hvilket er best?", "4 for 3: 45 : 4 = 11,25 kr. 20 % rabatt: 12 kr. 13 for 10: 150 : 13 ≈ 11,54 kr. «4 for 3» er billigst per ball."),
      O(4, "Finn feilen. «Jakken koster 600 kr. Først er det 20 % rabatt, og så 10 % til i kassa. Da er det 30 % rabatt, og jeg betaler 420 kr.»", "Den siste rabatten regnes av den **nye** prisen. 600 − 120 = 480. 10 % av 480 er 48. Du betaler 432 kr. Til sammen er det 28 % rabatt."),
      O(4, "Etter 25 % rabatt koster en malerrull 90 kr. Hva kostet den før?", `90 kr er 75 %, altså ${fr(3, 4)}. En firedel er 30 kr, og hele prisen er 120 kr.`),
      O(5, "Er det best å få først 10 % og så 30 % rabatt, eller først 30 % og så 10 %? Prøv med 1000 kr. Forklar hvorfor det blir slik.", "Det blir likt: 630 kr. 1000 · 0,9 · 0,7 = 1000 · 0,7 · 0,9. Rekkefølgen betyr ikke noe når vi ganger."),
      O(5, "Lag en tilbudsplakat for minigolfen med tre ulike tilbud. En voksenbillett koster 60 kr og en barnebillett 40 kr. Regn ut hva en familie på to voksne og tre barn betaler med hvert tilbud, og hvor mange prosent de sparer.", "Uten tilbud: 2 · 60 + 3 · 40 = 240 kr. Betaler familien for eksempel 180 kr, sparer de 60 av 240, altså 25 %.")
    ] },

  { navn: "Velg den letteste formen", ferd: ["m6-problem"], km: "KM13277 KM13276", antall: 1,
    inn: [
`${fr(1, 4)}, 0,25 og 25 % er tre navn på den **samme** andelen. Derfor får du lov til å bytte når som helst. Den som er god i dette, regner ikke mer enn andre. Den velger bare den formen som gir minst arbeid.`,
      { f: svg(600, 150, [[1, 4, "0,25", "25 %"], [2, 5, "0,4", "40 %"], [7, 10, "0,7", "70 %"]].map(([t, n, d, p], i) => { const x = 14 + i * 196; let u = R(x, 10, 180, 34, "var(--kort)", { w: 2 }); for (let k = 0; k < n; k++) u += R(x + k * 180 / n, 10, 180 / n, 34, k < t ? ["rod", "bla", "gronn"][i] : "var(--kort)", { o: k < t ? .75 : 1, w: 1.6 }); return u + BR(x + 28, 92, [t, n], { s: 22 }) + TX(x + 60, 100, "=", { s: 20 }) + TX(x + 92, 100, d, { s: 20, v: 700 }) + TX(x + 124, 100, "=", { s: 20 }) + TX(x + 156, 100, p, { s: 20, v: 700 }); }).join(""), "Tre stenger som viser en firedel, to femdeler og sju tideler, med samme andel skrevet som brøk, desimaltall og prosent", 600), t: "Samme andel, tre skrivemåter." },
`### Slik bytter du

- **Fra brøk til desimaltall:** Del telleren på nevneren. ${fr(3, 8)} = 3 : 8 = 0,375.
- **Fra desimaltall til prosent:** Gang med 100, for prosent er hundredeler. 0,375 = 37,5 %.
- **Fra prosent til brøk:** Skriv prosenten over 100, og forkort. 45 % = ${fr(45, 100)} = ${fr(9, 20)}.`,
      { feil: `${fr(1, 4)} = 1,4, og 0,5 = 5 %.`, rett: `Spør alltid: Er det mer eller mindre enn en halv? ${fr(1, 4)} er mindre enn en halv, men 1,4 er mer enn 1. Og 0,5 er en halv, altså **50 %**.` },
      { eks: "Regn ut på letteste måte: 25 % av 84 kr, 0,75 av 16 liter og 30 % av 250 kr.", los: [`25 % er en firedel: 84 : 4 = **21 kr**.`, `0,75 er tre firedeler: 16 : 4 = 4, og 3 · 4 = **12 liter**.`, "30 % er 3 · 10 %: 3 · 25 = **75 kr**."] },
`### Sammenlign på samme form

Hvem har solgt størst del av billettene sine? Mathea har solgt ${fr(2, 5)}, Adil 0,38 og Levi 35 %. Gjør alle til prosent: 40 %, 38 % og 35 %. Mathea har solgt mest. Dette er arbeidsmåten fra bane 1, med nye tall.

### Baklengs

Noen ganger kjenner du delen, men ikke det hele. Tegn en stang, og finn ut hva **én** bit er verdt.`,
      { eks: `Adil har brukt ${fr(2, 5)} av ukepengene på en ny ball. Ballen kostet 36 kr. Hvor mye fikk han?`, f: stang([{ n: 5, t: 2, f: "oransje", i: ["18", "18", "18", "18", "18"], navn: "" }], { venstre: 20, b: 440, alt: "En stang delt i fem, der to deler er farget og hver del er 18" }), los: ["To femdeler er 36 kr. Da er én femdel 36 : 2 = 18 kr.", "Alle ukepengene er fem femdeler: 5 · 18 = **90 kr**.", `Kontroll: ${fr(2, 5)} er 40 %. 40 % av 90 er 4 · 9 = 36.`] },
`### Når du løser et problem

I en ordentlig oppgave står det ikke hvilken regneart du skal bruke. Da hjelper disse fire spørsmålene: **Hva vet jeg? Hva spør de om? Hva er det hele (100 %)? Kan svaret stemme?** Og når du er ferdig: Forklar for noen hvorfor du gjorde som du gjorde. Kan du ikke forklare det, er det ofte noe du ikke har sett ennå.`,
      { eks: `Av 60 baller i kassa er ${fr(2, 5)} hvite og 0,35 gule. Resten er røde. Hvor mange er røde, og hvor mange prosent?`, los: [`Det hele er 60 baller. ${fr(2, 5)} = 40 % og 0,35 = 35 %.`, "Røde: 100 % − 40 % − 35 % = **25 %**.", "25 % av 60 er en firedel: **15 røde baller**.", "Kontroll: Hvite er 24 og gule er 21. 24 + 21 + 15 = 60."] }
    ],
    oppg: [
      O(1, "Skriv som prosent.\na) 0,6\nb) " + fr(3, 4) + "\nc) 0,08\nd) " + fr(3, 10), "a) 60 %   b) 75 %   c) 8 %   d) 30 %"),
      O(2, "Skriv som desimaltall.\na) " + fr(4, 5) + "\nb) 7 %\nc) " + fr(5, 8), "a) 0,8   b) 0,07   c) 0,625"),
      O(2, "Regn ut på letteste måte.\na) 50 % av 37 m\nb) 0,2 av 45 kg\nc) 12,5 % av 64 kr", `a) 18,5 m   b) ${fr(1, 5)} av 45 = 9 kg   c) ${fr(1, 8)} av 64 = 8 kr`),
      O(3, `Sett i stigende rekkefølge: 0,45   ${fr(2, 5)}   48 %   ${fr(1, 2)}   0,405`, `${fr(2, 5)} (0,4)   0,405   0,45   48 %   ${fr(1, 2)}`),
      O(3, `${fr(3, 4)} av et tau er 9 m. Hvor langt er hele tauet? Hvor langt er 0,1 av tauet?`, "En firedel er 3 m. Hele er 12 m. En tidel er 1,2 m."),
      O(4, `I en spørreundersøkelse svarte 200 elever på hva de helst vil ha i kiosken. 0,45 vil ha is, ${fr(1, 4)} vil ha vaffel, og 22 % vil ha frukt. Resten vil ikke ha noe. Hvor mange elever er det i hver gruppe?`, "Is 90, vaffel 50, frukt 44. Resten er 200 − 184 = 16 elever, altså 8 %."),
      O(4, `Av pengene fra kiosken går ${fr(1, 3)} til nye varer og 40 % til vedlikehold. Resten går til leirskolen. En dag selger kiosken for 3600 kr. Hvor mye går til hver? Går det mest til varer eller til leirskolen?`, "Varer 1200 kr, vedlikehold 1440 kr, leirskolen 3600 − 2640 = 960 kr. Det går mest til varer."),
      O(5, `Hodan har en pose drops. Hun gir bort ${fr(1, 3)} av dem, og så 25 % av resten. Da er det 18 igjen. Hvor mange var det i posen?`, `Etter den første gaven er ${fr(2, 3)} igjen. Hun gir bort en firedel av det og har ${fr(3, 4)} · ${fr(2, 3)} = ${fr(1, 2)} igjen. Halve posen er 18, så det var 36 drops.`),
      O(5, "Lag et problem der svaret er **36 kr**, og der man må bruke både en brøk og en prosent. Løs det selv først. Gi det til en annen, og be om å få forklart løsningen.", `Mange svar. For eksempel: «Jeg har 120 kr. Jeg bruker ${fr(1, 4)} på buss og sparer 60 % av resten. Hvor mye er igjen?» 120 − 30 = 90, og 40 % av 90 er 36.`)
    ] },

  { navn: "Siste slag: Tegn det", ferd: [], km: "KM13277",
    inn: [
`Arbeidsmåten på bane 3 er en blyant. Når det er mange deler av deler i en oppgave, går det fort i surr i hodet. **Tegn en stang**, del den opp, og skriv på det du vet. Tegningen trenger ikke være pen. Den skal bare gjøre at du ser hva som er det hele, og hva som er biten.`,
      { eks: `Kassa med maling er delt slik: ${fr(1, 2)} er grønn, ${fr(1, 3)} av resten er rød, og de siste 8 boksene er hvite. Hvor mange bokser er det?`, f: svg(560, 136, R(20, 38, 260, 40, "gronn", { o: .6 }) + TX(150, 64, "grønn") + R(280, 38, 87, 40, "rod", { o: .6 }) + TX(323, 64, "rød") + R(367, 38, 87, 40, "var(--kort)") + TX(410, 64, "hvit") + R(454, 38, 86, 40, "var(--kort)") + TX(497, 64, "hvit") + P("M367 30v-8H540v8", "none", { k: "rod" }) + TX(454, 15, "8 bokser", { f: "rod", s: 15 }) + P("M280 86v8H540v-8", "none", { k: "bla" }) + TX(410, 116, "resten, delt i tre like deler", { f: "bla", s: 15 }), "En stang der halvparten er grønn, og den andre halvparten er delt i tre. Én del er rød og to er hvite, 8 bokser til sammen", 480), los: ["Tegn en stang. Halvparten er grønn.", "Den andre halvparten er «resten». Del den i tre. Én del er rød, og da er to deler hvite.", "To deler er 8 bokser, så én del er 4. Halve stanga er tre deler: 3 · 4 = 12 bokser.", "Hele kassa: 2 · 12 = **24 bokser**. Kontroll: 12 grønne + 4 røde + 8 hvite = 24."] },
`Uten tegning er det lett å ta en tredel av **alt**. Tegningen husker hele tiden ordet «resten» for deg.

Under rekkverket på brua sitter lapp nummer tre fast med en tegnestift.`,
      LAPP("C", "Under rekkverket på bane 3", "Hver ny vegg i Sneglehuset er litt kortere enn den forrige. C er hvor mye.\n\nTa den første veggen, B. Finn 40 % av den. En firedel av det du nå har, er C. Skriv C i **centimeter**."),
      { tenk: "Finn C, og skriv tallet på planen din. Hvor mange prosent av den første veggen er C? Hvor lang blir vegg nummer to?", svar: `B er 4 m. 40 % av 4 m er 1,6 m. En firedel av 1,6 m er 0,4 m. **C = 40 cm.** En firedel av 40 % er 10 %, og 10 % av 4 m er 0,4 m. Vegg nummer to blir 4 − 0,4 = 3,6 m.` }
    ],
    oppg: [
      O(1, `Tegn en stang og finn svaret: ${fr(3, 5)} av et tall er 12. Hva er tallet?`, "Én femdel er 4. Tallet er 20."),
      O(2, `Regn ut.\na) ${fr(1, 2)} + 0,3 (svar som desimaltall)\nb) 75 % − ${fr(1, 2)} (svar som brøk)`, `a) 0,8   b) ${fr(1, 4)}`),
      O(3, "En malingsboks er 80 % full. Så brukes halvparten av malingen. Hvor mange prosent full er boksen nå? Boksen rommer 5 liter. Hvor mange liter er igjen?", "40 %. Det er 2 liter."),
      O(4, `Levi, Hodan og Mathea deler 180 kr. Levi får ${fr(1, 3)}. Hodan får 60 % av resten. Mathea får det som er igjen. Hvor mye får hver?`, "Levi 60 kr. Resten er 120 kr. Hodan får 72 kr og Mathea 48 kr."),
      O(5, "En snegle klatrer opp en stolpe på 1 meter. Hver dag kommer den halvveis av det som er **igjen**. Hvor høyt er den etter 1, 2, 3 og 4 dager, i prosent? Når kommer den til toppen?", "50 %, 75 %, 87,5 % og 93,75 %. Den kommer aldri helt til topps etter denne regelen, men etter en uke mangler det mindre enn 1 cm.")
    ] }
  ],
  sam: ["Skal brøker legges sammen eller trekkes fra, må de ha **samme nevner**. Utvid dem først.", "Gange: teller ganger teller, nevner ganger nevner. Ingen fellesnevner trengs.", "Dele: gang med den **omvendte** av brøken du deler på.", "Prosent betyr hundredeler. Finn 10 % eller 1 %, og bygg svaret av det.", "Med 30 % rabatt betaler du 70 %. Rabatten regnes alltid av prisen før.", `${fr(1, 4)}, 0,25 og 25 % er samme andel. Bytt til den formen som er lettest, og tegn en stang når det er mange deler.`] }
])];
}
