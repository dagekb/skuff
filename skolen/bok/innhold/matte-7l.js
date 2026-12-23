/* Matte 7, kapittel 12: Sjanse. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, MESS, MESSM, STAAL, BLEKK, STEIN, PAPIR, skive, kl, taarn, tre, KODE } = BOKER["matte-7"].h;
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Sjanse",
  f: svg(640, 262, `<rect width="640" height="262" rx="12" fill="#cfe0d8"/><rect y="206" width="640" height="56" fill="#8a6a43"/>` + G(170, 150, 1, `<ellipse cx="0" cy="58" rx="112" ry="17" fill="#2b2b38"/><path d="M-72 56L-60 -48H60L72 56A72 12 0 0 1 -72 56z" fill="#3a3a4c" stroke="${BLEKK}" stroke-width="3"/><path d="M-70 34Q0 52 70 34L72 54Q0 72 -72 54z" fill="#a83a32"/><ellipse cx="0" cy="-48" rx="60" ry="12" fill="#1d1a2f"/>` + [[-26, -64, -16, "#fff"], [6, -72, 8, PAPIR], [32, -62, 22, "#fff"]].map(([x, y, v, f]) => `<g transform="translate(${x} ${y}) rotate(${v})"><rect x="-15" y="-12" width="30" height="28" fill="${f}" stroke="${BLEKK}" stroke-width="2"/></g>`).join("")) + [["Eira", 330, 78, -6], ["Vetle", 452, 60, 5], ["Nadia", 344, 142, 4], ["Birk", 474, 134, -5]].map(([t, x, y, v]) => `<g transform="rotate(${v} ${x + 48} ${y + 22})">` + R(x, y, 98, 44, "#fffdf5", { k: BLEKK, w: 2.4 }) + F.tx(x + 49, y + 29, t, { s: 20, f: BLEKK, v: 700 }) + "</g>").join("") + [[368, 226], [414, 232], [452, 224]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="8" fill="${MESS}" stroke="${MESSM}" stroke-width="2.4"/>`).join(""), "En hatt med lapper. Fire lapper med navnene Eira, Vetle, Nadia og Birk", 640),
  laer: ["Tegne valgtre når noe skjer to eller flere ganger", "Gange langs greinene og legge sammen mellom dem", "Skille mellom trekning med og uten å legge tilbake", "Bruke sannsynlighet til å vurdere om noe kan være flaks"],
  inn: [
`Torsdag 29. oktober skal kommunestyret bestemme hva som skal skje med uret. To av de fire skal få tale. Hvem? De skriver navnene på fire lapper og legger dem i hatten til Anton.

– Jeg håper det blir Nadia og meg, sier Eira. – Hvor stor er sjansen for det?

– En halv, sier Vetle. – Enten blir det dere, eller så blir det ikke det.

At det er to muligheter, betyr ikke at de er like sannsynlige. I dette kapitlet lærer du å regne det ut. Etterpå skal du bruke det til å ta den siste, store testen på forklaringen deres.`
  ],
  del: [
  { navn: "Sannsynlighet i flere trekk", ferd: ["m7-sannsynlighet"], km: "", antall: 1,
    inn: [
`Kaster du en mynt, er sannsynligheten for krone $\\frac{1}{2}$: ett gunstig utfall av to mulige som er like sannsynlige. Men hva med krone **to** ganger på rad?

Tegn et **valgtre**. Hver grein er noe som kan skje, og på greina står sannsynligheten.`,
      { f: tre([["K", [1, 2], [["K", [1, 2], null, "gronn"], ["M", [1, 2]]], "gronn"], ["M", [1, 2], [["K", [1, 2]], ["M", [1, 2]]]]], { b: 420, slutt: ["K og K", "K og M", "M og K", "M og M"], alt: "Valgtre for to myntkast. Fire veier: krone og krone, krone og mynt, mynt og krone, mynt og mynt" }), t: "K er krone, og M er mynt. Hver vei gjennom treet er ett utfall." },
`Halvparten av gangene får du krone først. Og i halvparten av **dem** får du krone igjen. Halvparten av halvparten er $\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$. Derfor **ganger** vi langs greinene.

Hva med én av hver? Det kan skje på **to** måter: K og M, eller M og K. Da legger vi sammen: $\\frac{1}{4} + \\frac{1}{4} = \\frac{1}{2}$.`,
      { regel: "- **Langs** en vei i treet: **gang**.\n- Flere veier som passer: **legg sammen**.\n- Alle veiene til sammen skal bli 1.", navn: "Valgtre" },
`### Uten å legge tilbake

I hatten ligger fire lapper. Når den første er trukket, er det bare **tre** igjen. Da endrer sannsynlighetene seg.`,
      { eks: "Hva er sannsynligheten for at Eira og Nadia blir trukket?", f: tre([["E eller N", [2, 4], [["", [1, 3], null, "gronn"], ["", [2, 3]]], "gronn"], ["V eller B", [2, 4], [["", [2, 3]], ["", [1, 3]]]]], { b: 470, slutt: ["Eira og Nadia", "én av hver", "én av hver", "Vetle og Birk"], alt: "Valgtre for å trekke to av fire lapper. Først er det 2 av 4 for Eira eller Nadia, så 1 av 3 for den andre" }), los: ["Først må Eira **eller** Nadia trekkes: $\\frac{2}{4}$.", "Nå er det tre lapper igjen, og bare én av dem er den vi mangler: $\\frac{1}{3}$.", "$\\frac{2}{4} \\cdot \\frac{1}{3} = \\frac{2}{12} = \\frac{1}{6}$. Vetle tok feil. Det er langt fra en halv."] },
      { eks: "I en eske ligger 4 messingskruer og 2 stålskruer. Birk tar to uten å se. Hva er sannsynligheten for at han får én av hver?", los: ["Messing og så stål: $\\frac{4}{6} \\cdot \\frac{2}{5} = \\frac{8}{30}$.", "Stål og så messing: $\\frac{2}{6} \\cdot \\frac{4}{5} = \\frac{8}{30}$.", "Legg sammen: $\\frac{16}{30} = \\frac{8}{15}$, litt over halvparten."] },
`### Minst én

«Minst én sekser på to kast» kan skje på mange måter. Da er det lettere å regne ut det **motsatte**: ingen seksere. Det er $\\frac{5}{6} \\cdot \\frac{5}{6} = \\frac{25}{36}$. Resten, $1 - \\frac{25}{36} = \\frac{11}{36}$, er sannsynligheten for minst én.`,
      { feil: "«Sjansen for krone er $\\frac{1}{2}$, så to krone på rad er $\\frac{1}{2} + \\frac{1}{2} = 1$.»", rett: "Da ville det vært **helt sikkert**! Når noe skal skje **og** noe mer skal skje, blir det mindre sannsynlig. Gang: $\\frac{1}{4}$." }
    ],
    oppg: [
      O(1, "Du kaster en mynt og en terning.\na) Hvor mange utfall finnes det?\nb) Hva er sannsynligheten for krone og sekser?", `a) 2 · 6 = 12   b) ${fr(1, 12)}`),
      O(2, "Kast en mynt tre ganger.\na) Hvor mange utfall er det?\nb) Hva er sannsynligheten for tre krone?\nc) Hva er sannsynligheten for nøyaktig én krone?", `a) 8   b) ${fr(1, 8)}   c) ${fr(3, 8)}, for krona kan komme i første, andre eller tredje kast.`),
      O(2, "I en pose er det 5 gule og 3 grønne kuler. Du trekker én, legger den tilbake og trekker en til. Hva er sannsynligheten for to gule?", `${fr(5, 8)} · ${fr(5, 8)} = ${fr(25, 64)}`),
      O(3, "Posen har fortsatt 5 gule og 3 grønne kuler. Du trekker to, men nå legger du **ikke** den første tilbake. Tegn valgtre. Hva er sannsynligheten?\na) To gule\nb) To grønne\nc) Én av hver", `a) ${fr(20, 56)} = ${fr(5, 14)}   b) ${fr(6, 56)} = ${fr(3, 28)}   c) ${fr(30, 56)} = ${fr(15, 28)}. Til sammen blir det 1.`),
      O(3, "Bussen til Rolf er forsinket én av fem dager. Hva er sannsynligheten for at den er i rute to dager på rad? Hva må vi gå ut fra for å regne slik?", `${fr(4, 5)} · ${fr(4, 5)} = ${fr(16, 25)} = 64 %. Vi går ut fra at den ene dagen ikke har noe å si for den andre. Er det snøstorm begge dagene, stemmer det ikke.`),
      O(3, "Nora har fått krone fem ganger på rad. «Nå må det bli mynt,» sier hun. Har hun rett?", `Nei. Mynten husker ingenting. Sannsynligheten for mynt er fortsatt ${fr(1, 2)}.`),
      O(4, "Du gjetter på tre spørsmål med fire svar hver.\na) Hva er sannsynligheten for at alle blir riktige?\nb) Hva er sannsynligheten for minst ett riktig?", `a) ${fr(1, 64)}   b) Ingen riktige: ${fr(3, 4)} · ${fr(3, 4)} · ${fr(3, 4)} = ${fr(27, 64)}. Minst ett: ${fr(37, 64)}, omtrent 58 %.`),
      O(4, "I skuffen ligger 6 svarte og 4 hvite sokker. Du tar to i mørket. Hva er sannsynligheten for at de har samme farge?", `${fr(6, 10)} · ${fr(5, 9)} + ${fr(4, 10)} · ${fr(3, 9)} = ${fr(30, 90)} + ${fr(12, 90)} = ${fr(42, 90)} = ${fr(7, 15)}`),
      O(5, "Hva regner programmet ut? Hvilken sannsynlighet får du når du deler svaret på 36?", `Det teller hvor mange av de 36 utfallene med to terninger som gir summen 7. Det skriver ut 6, og sannsynligheten er ${fr(6, 36)} = ${fr(1, 6)}.`, { f: KODE(["antall = 0", "for a in range(1, 7):", "    for b in range(1, 7):", "        if a + b == 7:", "            antall = antall + 1", "print(antall)"], ["6"], { skjul: true }) })
    ] },

  { navn: "Loggboka: Kan det være flaks?", ferd: [], km: "",
    inn: [
`– Vi må tenke som noen som er uenige med oss, sier Eira. – Kanskje er 12 timer og 25 minutter bare en tilfeldighet. Havna har flo to ganger om dagen. Noen ganger må jo uret treffe!

Da må de finne ut hvor ofte det ville truffet **av seg selv**. De bestemmer på forhånd hva et treff er: Når tårnuret viser 12, skal det være mindre enn **to timer** til nærmeste flo.`,
      { eks: "Hvor stor er sannsynligheten for treff, hvis uret ikke har noe med havet å gjøre?", los: ["Det går omtrent 12,4 timer mellom to flo.", "To timer før og to timer etter en flo er 4 timer til sammen.", "4 : 12,4 ≈ 0,32. Det er omtrent $\\frac{1}{3}$."] },
`Så trekker de lapper: én tilfeldig dag fra hver av de fem ukene de har fulgt med. De velger ikke dagene selv, for da er det fristende å ta de fine. Tidene for flo finner de i Kartverkets tabell.`,
      { tab: [["Dag", "Uret viste 12", "Flo", "Forskjell"], ["9. september", "10.18", "10.54", "36 min"], ["17. september", "17.03", "15.41", "82 min"], ["23. september", "9.41", "10.15", "34 min"], ["2. oktober", "17.15", "15.35", "100 min"], ["8. oktober", "9.53", "10.36", "43 min"]], t: "Fem trekninger. Tidene er fra Kristiansund." },
      { eks: "Alle fem er treff. Hvor sannsynlig er det, hvis det bare er flaks?", los: ["Vi går langs én vei i et valgtre med fem trekk, og ganger.", "$\\frac{1}{3} \\cdot \\frac{1}{3} \\cdot \\frac{1}{3} \\cdot \\frac{1}{3} \\cdot \\frac{1}{3} = \\frac{1}{243}$.", "1 : 243 ≈ 0,004 = **0,4 %**."] },
      LOGG("Lørdag 24. oktober", `**Vi mener:** Det er ikke flaks. Skulle det vært det, måtte vi hatt hell som bare kommer én av 243 ganger.

**Hvorfor treffer det ikke på minuttet?** Fordi sola også drar i havet, men svakere enn månen. Noen dager kommer floa litt før månen skulle tilsi, og andre dager litt etter. Skarvøy visste nok det. Fiskerne trengte ikke minuttet. De trengte å vite omtrent hvor mye vann det var over skjæret.

**Det vi er mest fornøyd med:** Vi prøvde å bevise at vi tok *feil*. Vi klarte det ikke.`)
    ],
    oppg: [
      O(2, "Finn medianen og gjennomsnittet av de fem forskjellene.", "Sortert: 34, 36, 43, 82, 100. Medianen er 43 minutter. Summen er 295, så gjennomsnittet er 59 minutter."),
      O(3, `Tenk deg at de hadde sagt at et treff er **én** time i stedet for to. Da er sannsynligheten omtrent ${fr(1, 6)}. Hvor mange treff ville de fått? Hvorfor må man bestemme grensen før man ser på tallene?`, "Tre av fem. Bestemmer du grensen etterpå, kan du alltid velge en som får deg til å se flink ut."),
      O(4, "Vetle foreslår å bruke fem dager på rad i stedet. Hvorfor er det en dårligere test?", "Dagene henger sammen. Treffer uret én dag, treffer det nesten sikkert dagen etter også, for både uret og floa flytter seg like mye. Da er det ikke fem uavhengige trekk, og vi kan ikke bare gange."),
      O(5, `Hvor mange treff på rad må de ha for at sannsynligheten for flaks skal bli mindre enn 1 av 10 000? Bruk ${fr(1, 3)} for hvert treff.`, "$3^8$ = 6561 og $3^9$ = 19 683. De må ha ni på rad.")
    ] },

  { navn: "Klokka tolv", ferd: [], km: "",
    inn: [
`Hatten bestemte: Vetle og Nadia. Torsdag 29. oktober står de foran kommunestyret. Nadia viser grafen. Vetle viser to tannhjul.

– Vi trenger ingen ny motor, sier han. – Vi trenger at fire hjul bytter plass.

Terje legger fram regnestykket. Å sette urverket i stand koster 38 000 kr. Hvor skal pengene komme fra?`,
      { eks: "Målet for innsamlingen var 40 000 kr. På møtedagen er det kommet inn 46 000 kr. Hvor mange prosent av målet er det, og hvor mye er igjen når urverket er betalt?", los: ["46 000 : 40 000 = 1,15 = **115 %**.", "46 000 − 38 000 = **8000 kr**. De går til et skilt og en ny benk ved havna."] },
`14 av 17 i kommunestyret stemmer ja.`,
      { tab: [["Forklaring", "Hva de fant ut"], ["1. Kulda", "Uret tapte like mye i varme og kulde."], ["2. Pendelen", "60 slag tar 60,0 sekunder."], ["3. Vinden", "Tapet var det samme i storm."], ["4. Et feil hjul", "Hjulene var skåret riktig, men sto på feil plass."], ["5. Med vilje", "Ja, men det skulle bare gjelde havneskiva."], ["6. «Ingenting i veien»", "Anton hadde rett hele tida."]], t: "Tre forklaringer var feil, to var halvriktige, og én var det ingen som hørte på." },
      { f: svg(480, 262, `<rect width="480" height="262" rx="10" fill="#bfe0f0"/><rect y="206" width="480" height="56" fill="#5f8fbf"/>` + [[128, kl(12), false], [352, kl(10, 18), true]].map(([x, t, ff]) => R(x - 92, 6, 184, 216, STEIN, { k: BLEKK, w: 2.6 }) + skive(x, 114, 76, t, { ff: false }) + (ff ? F.tx(x, 30, "FLO", { s: 17, f: "#1d4fae" }) + F.tx(x, 212, "FJÆRE", { s: 17, f: "#1d4fae" }) : "") + TK(x, 246, ff ? "Mot havna" : "Mot torget", { s: 16, v: 800 })).join(""), "De to skivene etter at hjulene er flyttet. Skiva mot torget viser klokka 12. Skiva mot havna viser litt over 10", 420), t: "Lørdag 14. november kl. 12. Havneskiva viser litt over 10, så det er flo om litt under to timer." },
      LOGG("Lørdag 14. november", `Hele byen sto på torget. Anton gikk opp de 112 trinnene for å sette i gang pendelen. Han brukte elleve minutter og ville ikke ha hjelp.

Kl. 12.00 slo tårnuret tolv. Klokka **var** tolv. Det hadde ikke skjedd siden 1976, sa folk. Men det visste vi jo var feil: Det har skjedd omtrent annenhver uke.

Så gikk alle ned til havna. Under den andre skiva henger et nytt skilt. Eira har skrevet teksten: **«Denne klokka viser ikke hva klokka er. Den viser hvor høyt havet står. Den har aldri tatt feil.»**`)
    ],
    oppg: [
      O(1, "Regn ut.\na) −8 + 13\nb) 4 − 9\nc) −3 − 5", "a) 5   b) −5   c) −8"),
      O(2, "Regn ut.\na) $3 + 4 \\cdot 5^2$\nb) (3 + 4) · 5\nc) $2^3 \\cdot 10 - 30 : 5$", "a) 103   b) 35   c) 74"),
      O(2, `Regn ut.\na) ${fr(2, 3)} + ${fr(1, 4)}\nb) ${fr(3, 5)} · ${fr(10, 9)}\nc) 3 : ${fr(3, 4)}`, `a) ${fr(11, 12)}   b) ${fr(2, 3)}   c) 4`),
      O(2, "a) Hvor mye er 35 % av 240?\nb) Hvor mange prosent er 18 av 24?\nc) En jakke til 400 kr settes ned 15 %. Hva koster den?", "a) 84   b) 75 %   c) 340 kr"),
      O(3, "Løs likningene og ulikheten.\na) 4x − 7 = 21\nb) 3x + 5 = x + 19\nc) 5x − 4 ≤ 16", "a) x = 7   b) x = 7   c) x ≤ 4"),
      O(3, "Finn medianen og gjennomsnittet av 4, 9, 2, 7 og 28. Hvilket passer best til å beskrive tallene?", "Medianen er 7, og gjennomsnittet er 50 : 5 = 10. 28 er en uteligger, så medianen passer best."),
      O(3, "Hvilken ost er billigst per kilo: 350 g til 62,30 kr eller 500 g til 84,50 kr?", "Den på 500 g: 169 kr/kg mot 178 kr/kg"),
      O(3, "Hva skriver programmet ut?", "2. Det teller hvor mange av tallene som er negative.", { f: KODE(["grader = [-4, 2, -1, 5]", "n = 0", "for g in grader:", "    if g < 0:", "        n = n + 1", "print(n)"], ["2"], { skjul: true }) }),
      O(3, "a) Du skal lage 3,5 liter saft i forholdet 1 : 6. Hvor mye vann trenger du?\nb) På et kart i 1 : 25 000 er det 8,6 cm til hytta. Hvor mange kilometer er det?", "a) 7 deler på 0,5 liter: 3 liter vann   b) 8,6 · 250 = 2150 m = 2,15 km"),
      O(4, "En likebeint trekant har en vinkel på 40°. Hvor store er de to andre? Det finnes to svar.", "70° og 70° hvis 40° er toppvinkelen, eller 40° og 100° hvis 40° er en av de to like."),
      O(4, "Et rundt basseng er 4 m i diameter. Vannet skal være 0,9 m dypt.\na) Hvor mange liter er det?\nb) Hvor lang tid tar det å fylle det med 15 liter i minuttet?", "a) 3,14 · 2 · 2 · 0,9 = 11,304 m³ = 11 304 liter   b) 753,6 minutter, omtrent 12 timer og 34 minutter"),
      O(5, "Et døgn på Mars er omtrent 24 timer og 40 minutter. Ragnhild skal gjøre om et vanlig ur til et marsur ved å bytte to like hjul med to som er litt ulike. Hvilket forhold må de ha? Hvor mange tenner kan hjulene ha?", "24 timer er 1440 minutter, og marsdøgnet er 1480. Uret må gå 1440 : 1480 = 36 : 37 så fort. Hjul med 36 og 37 tenner passer, eller 72 og 74. Det som driver, må ha færrest."),
      O(5, "Finn noe i nærheten av deg som «alle vet» at er slik eller slik. Skriv ned hva du venter å finne hvis det er sant, og hva du venter hvis det er feil. Mål i en uke. Hva fant du ut?", "Det finnes ingen fasit. Det viktigste er at du skriver ned hva du venter **før** du måler, og at du er villig til å skifte mening.")
    ] }
  ],
  sam: ["Gang langs greinene i et valgtre, og legg sammen når flere veier passer.", "Uten å legge tilbake: Nevneren blir én mindre for hvert trekk.", "«Minst én» finner du lettest som 1 minus sannsynligheten for ingen.", "Bestem hva du skal regne som et treff før du ser på tallene.", "En god forklaring tåler at du prøver å bevise at den er feil."] }
])];
}
