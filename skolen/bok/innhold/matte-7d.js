/* Matte 7, kapittel 4: Prosent. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, hundre, prosentstang, stang, soyledia, MESS, BLEKK, PAPIR } = BOKER["matte-7"].h;
const kr = v => tall(v);
// Batteri/måler som kan gå over 100 %
const maaler = (p, { b = 480, tekst = "", f = "gronn", maks = 120, alt } = {}) => { const X = v => 20 + v / maks * (b - 40); let u = R(X(0), 34, X(100) - X(0), 34, "var(--kort)", { w: 2.6 }) + R(X(0), 34, X(p) - X(0), 34, f, { o: .75, w: 2.2 }) + L(X(100), 24, X(100), 78, { f: "rod", b: 3 }); for (let v = 0; v <= maks; v += 20) u += L(X(v), 68, X(v), 75, { b: 2 }) + TX(X(v), 92, v + " %", { s: 13 }); return svg(b, 98, u + TX(X(Math.min(p, 88)), 26, tekst, { v: 800, f: f, a: p > 88 ? "end" : "middle" }), alt || `Måler som viser ${p} prosent`, b); };
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Prosent",
  f: svg(640, 262, `<rect width="640" height="262" rx="12" fill="#cfe6f5"/><rect y="206" width="640" height="56" fill="#cbbfae"/>` + R(56, 60, 268, 146, "#fff", { k: BLEKK, w: 3, r: 6 }) + F.tx(190, 92, "HVA ER GALT MED URET?", { s: 17, f: BLEKK, v: 800 }) + [["kulda", 40, "bla"], ["vinden", 25, "turkis"], ["pendelen", 20, "oransje"], ["et hjul", 10, "rod"], ["vet ikke", 5, "graa"]].map(([n, p, f], i) => F.tx(140, 116 + i * 19, n, { s: 13, a: "end", f: BLEKK }) + R(148, 104 + i * 19, p * 3, 14, f, { k: BLEKK, w: 1.4 }) + F.tx(154 + p * 3, 116 + i * 19, p + " %", { s: 13, a: "start", f: BLEKK })).join("") + `<path d="M86 206v26M294 206v26" stroke="${BLEKK}" stroke-width="6"/>` + R(410, 104, 128, 102, "#fff", { k: BLEKK, w: 3, r: 8, o: .8 }) + R(410, 164, 128, 42, "#e2b34c", { k: BLEKK, w: 2, o: .8 }) + [[430, 182], [456, 190], [480, 178], [506, 188], [524, 178], [444, 172], [494, 170]].map(q => C(...q, 9, "#ffd86b", { k: "#8f6714", w: 2 })).join("") + R(450, 96, 48, 10, BLEKK, { k: BLEKK, r: 3 }) + F.tx(474, 140, "TIL URET", { s: 17, f: BLEKK, v: 800 }) + `<circle cx="474" cy="58" r="16" fill="#ffd86b" stroke="#8f6714" stroke-width="2.4"/>`, "En plakat på torget viser svarene i en spørreundersøkelse i prosent. Ved siden av står en innsamlingsbøsse", 640),
  laer: ["Vise prosent med ruter, striper, tabeller og tekst, også over 100 %", "Gå mellom brøk, desimaltall og prosent", "Finne delen, prosenten eller det hele", "Regne med økning og nedgang, og avsløre prosentfeller"],
  inn: [
`De fire setter opp et bord på torget og stiller alle det samme spørsmålet: «Hva tror du er galt med uret?» 200 mennesker svarer. Nadia vil lage en plakat, men 80, 50, 40, 20 og 10 sier ikke så mye alene. Er 80 mye?

Det er her prosent er nyttig. Da tenker vi oss at **alle** er 100, og så er det lett å sammenligne. Den samme uka kommer det også inn penger på bordet, og kommunen får et tilbud på en elektrisk motor. Tallene hoper seg opp, og folk er flinke til å si dem på den måten som passer dem best. Du må kunne se gjennom det.`
  ],
  del: [
  { navn: "Mange måter å vise prosent på", ferd: ["m7-prosent-vis"], km: "KM13286", antall: 1,
    inn: [
`**Prosent** betyr «av hundre». 40 % er 40 av hver 100. Det kan vi vise på mange måter. Ingen av dem er den ene riktige, men de er gode til ulike ting.`,
      { rad: [{ f: hundre([[40, "bla"], [25, "turkis"], [20, "oransje"], [10, "rod"], [5, "graa"]], { alt: "Hundrerute der 40 ruter er blå, 25 turkise, 20 oransje, 10 røde og 5 grå" }), t: "**Hundrerute.** Én rute er 1 %. Du kan telle." }, { f: F.sektor([["kulda", 40, "bla"], ["vinden", 25, "turkis"], ["pendelen", 20, "oransje"], ["et hjul", 10, "rod"], ["vet ikke", 5, "graa"]], { s: 190, vis: v => v + " %", forklaring: true }), t: "**Sirkel.** Du ser delen av det hele med en gang." }] },
`### Den doble stripen

Det nyttigste redskapet når du skal **regne**, er en stripe med to skalaer. Oppå står prosenten, og under står det den betyr i virkeligheten. 100 % og 200 personer hører sammen. Da kan du dele opp stripen og lese av resten.`,
      { f: prosentstang(10, 4, { bunn: i => kr(i * 20), alt: "Dobbel stripe. Øverst fra 0 til 100 prosent, nederst fra 0 til 200 personer. 40 prosent og 80 personer er merket" }), t: "10 % er 20 personer. Da er 40 % fire ganger så mye: 80 personer." },
      { eks: "Hvor mange av de 200 svarte «vinden», når det var 25 %?", los: ["25 % er midt mellom 20 % (40 personer) og 30 % (60 personer). Det må være **50 personer**.", "Eller: 25 % er en fjerdedel, og en fjerdedel av 200 er 50."] },
`### Prosenttabellen

En tabell gjør det samme som stripen, men den krever ikke at du tegner nøyaktig. Skriv prosenten på den ene linja og tallet på den andre. Gjør så **det samme** med begge når du går bortover.`,
      { f: svg(500, 132, [["prosent", "100 %", "10 %", "5 %", "35 %"], ["kroner", "40 000", "4000", "2000", "14 000"]].map((r, j) => r.map((t, i) => R(8 + i * 96, 32 + j * 36, 96, 36, i ? "var(--kort)" : "bla", { o: i ? 1 : .2, w: 1.8 }) + TX(56 + i * 96, 56 + j * 36, t, { s: 16, v: i ? 700 : 800, f: i === 4 ? "rod" : "ink" })).join("")).join("") + F.bue(152, 28, 246, 28, 18, { f: "bla" }) + TX(200, 14, ": 10", { s: 14, f: "bla" }) + F.bue(252, 28, 340, 28, 18, { f: "bla" }) + TX(296, 14, ": 2", { s: 14, f: "bla" }) + TX(446, 22, "3 · 10 % + 5 %", { s: 13, f: "rod" }), "Prosenttabell. 100 prosent er 40 000 kroner, 10 prosent er 4000, 5 prosent er 2000 og 35 prosent er 14 000", 500), t: "Målet for innsamlingen er 40 000 kr. Hvor mye er 35 % av det?" },
`### Mer enn 100 %

Kan noe være 115 %? Det kommer an på hva 100 % er. Du kan ikke spise 115 % av én pizza. Men du kan samle inn 115 % av **målet** ditt, hvis det kommer mer enn du hadde håpet på.`,
      { f: maaler(115, { tekst: "46 000 kr", alt: "Måler der søylen går forbi den røde streken ved 100 prosent og stopper på 115 prosent, 46 000 kroner" }), t: "Tenk om det kom inn 46 000 kr! Målet er 40 000 kr. Det er 115 % av målet, altså 15 % **mer** enn målet." },
      { regel: "Spør alltid først: **Hva er 100 %?** Er det alle som svarte, målet for innsamlingen eller prisen før salget? Uten det er prosenten bare et tall.", navn: "Det hele" },
      { feil: "«30 av 60 elever tar buss. Det er 30 %.»", rett: "30 av **hundre** er 30 %. Her er det hele 60, og 30 er halvparten av det: **50 %**." },
      { gjor: "**Prosentstrikk.** Klipp opp en bred, flat strikk eller et bånd fra en gammel bukse, omtrent 20 cm lang. Legg den flat uten å strekke, og sett merker for 0 %, 10 %, 20 % … 100 % med like stor avstand.\n\nHold 0 % ved den ene enden av pulten, og strekk til 100 % når den andre enden. Nå viser strikken 10 %, 50 % og 80 % av pulten uten at du regner. Prøv på en bok, en dør og armen din. Hvorfor virker det, uansett hvor langt du strekker?", navn: "Konkret" },
      { snakk: "En avis skriver: «Hele 40 % tror at det er kulda!» En annen skriver: «Et stort flertall tror **ikke** det er kulda.» Kan begge ha rett? Hva forsøker de å få leseren til å tenke?" }
    ],
    oppg: [
      O(1, "Hvor mange prosent er farget i hver farge? Hvor mange prosent er ikke farget?", "Rødt: 30 %. Blått: 15 %. Ikke farget: 55 %.", { f: hundre([[30, "rod"], [15, "bla"], [55, "var(--kort)"]], { alt: "Hundrerute med 30 røde ruter, 15 blå og 55 hvite", maks: 170 }) }),
      O(1, "Tegn en stripe som er 10 cm lang. Farg 70 % av den. Hvor mange centimeter ble det? Hvor mange prosent er ikke farget?", "7 cm. 30 % er ikke farget."),
      O(2, "Lag en dobbel stripe der 100 % er 60 elever. Les av hvor mange elever dette er.\na) 50 %\nb) 10 %\nc) 80 %", "a) 30   b) 6   c) 48"),
      O(2, "Fyll ut prosenttabellen i boka di. 100 % er 250 kr.\na) 10 %\nb) 1 %\nc) 20 %\nd) 21 %", "a) 25 kr   b) 2,50 kr   c) 50 kr   d) 52,50 kr"),
      O(3, "Innsamlingen skal nå 40 000 kr. Hvor mange prosent av målet er dette?\na) 10 000 kr\nb) 26 000 kr\nc) 50 000 kr", "a) 25 %   b) 65 %   c) 125 %"),
      O(3, "Tegn det samme på to måter: 45 av 150 fugler i havna er terner. Hvor mange prosent er det?", "30 %. For eksempel en hundrerute med 30 farget, eller en dobbel stripe der 100 % er 150 og 10 % er 15 fugler."),
      O(4, "Kan det være sant? Forklar.\na) «Billettprisen er 200 % av det den var i fjor.»\nb) «110 % av klassen var på skolen.»\nc) «Vi solgte 0,5 % av boka.»", "a) Ja. Prisen er blitt dobbelt så høy.   b) Nei. Hele klassen er 100 %, og flere enn alle kan det ikke være.   c) Nei, ikke av én bok. Men 0,5 % av et opplag på 1000 bøker er 5 bøker."),
      O(4, "På plakaten på torget er søylen for «kulda» 12 cm lang, og den står for 40 %. Hvor lange må søylene for 25 %, 20 %, 10 % og 5 % være?", "10 % er 3 cm. Da blir de 7,5 cm, 6 cm, 3 cm og 1,5 cm."),
      O(5, "Av 200 voksne svarte 40 % «kulda». Etterpå spurte de 50 barn, og 60 % av dem svarte «kulda». Vetle sier at da er det 50 % til sammen. Har han rett? Lag en tabell og finn ut.", "Nei. 80 voksne og 30 barn er 110 av 250. Det er 44 %. De voksne er flere, så prosenten deres teller mest.")
    ] },

  { navn: "Brøk, desimaltall og prosent", ferd: ["m7-omregning"], km: "KM13286", antall: 1,
    inn: [
`– Halvparten, sier Birk.
 
– 0,5, sier Eira.

– 50 prosent, sier Nadia.

De krangler ikke. De sier det samme på tre språk. Hvilket av dem som er best, kommer an på hva du skal gjøre: Brøk er fint i hodet, desimaltall er fint på kalkulatoren, og prosent er fint når du skal sammenligne. Derfor må du kunne **oversette**.`,
      { f: F.tallinje({ fra: 0, til: 1, steg: .1, vis: .2, merk: [[.25, "rod", "25 %"], [.5, "bla", "50 %"], [.75, "gronn", "75 %"]], b: 560 }), t: "Samme punkt, tre navn: 0,25 er en fjerdedel, og det er 25 %." },
`### Slik oversetter du

**Desimaltall og prosent.** 0,35 er 35 hundredeler, og prosent betyr hundredeler. Derfor er 0,35 = 35 %. Gang med 100 den ene veien, og del på 100 den andre. Pass på nullen: 0,07 = 7 %, men 0,7 = 70 %.

**Brøk til prosent.** Klarer du å utvide eller forkorte til hundredeler, er du ferdig: $\\frac{7}{20} = \\frac{35}{100}$ = 35 %. Går ikke det, husker du at brøkstreken betyr **dele**: $\\frac{3}{8}$ = 3 : 8 = 0,375 = 37,5 %.

**Prosent til brøk.** Skriv som hundredeler, og forkort: 45 % = $\\frac{45}{100} = \\frac{9}{20}$.`,
      { tab: [["Brøk", fr(1, 2), fr(1, 4), fr(1, 5), fr(1, 8), fr(1, 10), fr(1, 3)], ["Desimaltall", "0,5", "0,25", "0,2", "0,125", "0,1", "0,333 …"], ["Prosent", "50 %", "25 %", "20 %", "12,5 %", "10 %", "≈ 33,3 %"]], t: "Disse bør du kunne utenat. Da får du $\\frac{3}{4}$, $\\frac{2}{5}$ og $\\frac{5}{8}$ gratis." },
      { eks: "I urets hovedverk er det 140 tenner til sammen. 56 av dem er ripet. Hvor mange prosent er det?", los: ["Som brøk: $\\frac{56}{140}$. Forkort med 28: $\\frac{2}{5}$.", "$\\frac{2}{5}$ = 0,4 = **40 %**.", "Så du ikke at 28 går opp i begge? Forkort litt om gangen: $\\frac{56}{140} = \\frac{28}{70} = \\frac{14}{35} = \\frac{2}{5}$."] },
      { eks: "Hvor mange prosent er $\\frac{5}{6}$?", los: ["6 går ikke opp i 100, så vi deler: 5 : 6 = 0,8333 …", "Det er 83,333 … %. Vi runder av: $\\frac{5}{6}$ **≈ 83,3 %**.", "Brøken er nøyaktig, men prosenten er avrundet. Skal du regne videre, er det best å beholde brøken."] },
`### Under 1 og over 100

Prosenten kan være et desimaltall også. 2,5 % er to og en halv hundredel. Del på 100, og du får 0,025. Tenk på det slik: 1 % er 0,01, så 2,5 % må være litt over 0,02.

Og i den andre enden: 1,75 er mer enn én hel. $1{,}75 \\cdot 100 = 175$, så det er 175 %. Er tallet større enn 1, er prosenten alltid mer enn 100.

### Sammenligne

Hvem traff best på straffekastene: Aylin med 13 av 20 eller Jonas med 16 av 25? Antallene kan ikke sammenlignes rett fram, for Jonas fikk flere forsøk. Men prosenten kan: $\\frac{13}{20}$ = 65 % og $\\frac{16}{25}$ = 64 %. Aylin var et lite hakk bedre.`,
      { feil: "«0,4 = 4 % og $\\frac{1}{3}$ = 3 %.»", rett: "0,4 er 4 **tideler**, og det er 40 hundredeler: **40 %**. Og en tredel er mer enn en fjerdedel, så det må være mer enn 25 %. Den er omtrent **33,3 %**." },
      { gjor: "**Tre på rad.** Lag 24 kort: åtte brøker og de samme tallene som desimaltall og prosent, for eksempel $\\frac{3}{5}$, 0,6 og 60 %. Legg kortene med baksiden opp. Snu tre om gangen. Er alle tre like mye verdt, får du dem. Flest kort vinner.", navn: "Spill" }
    ],
    oppg: [
      O(1, "Skriv som prosent.\na) 0,48\nb) 0,05\nc) 0,9\nd) 1,2", "a) 48 %   b) 5 %   c) 90 %   d) 120 %"),
      O(1, "Skriv som desimaltall.\na) 63 %\nb) 8 %\nc) 150 %\nd) 2,5 %", "a) 0,63   b) 0,08   c) 1,5   d) 0,025"),
      O(2, `Skriv som prosent.\na) ${fr(3, 4)}\nb) ${fr(7, 10)}\nc) ${fr(9, 25)}\nd) ${fr(3, 5)}`, "a) 75 %   b) 70 %   c) 36 %   d) 60 %"),
      O(2, "Skriv som brøk, og forkort.\na) 30 %\nb) 24 %\nc) 5 %\nd) 175 %", `a) ${fr(3, 10)}   b) ${fr(6, 25)}   c) ${fr(1, 20)}   d) ${fr(7, 4)} = ${bl(1, 3, 4)}`),
      O(3, `Sett i rekkefølge fra minst til størst: 0,6   ${fr(5, 8)}   58 %   ${fr(3, 5)}   0,609`, `58 %, så 0,6 og ${fr(3, 5)}, som er like, så 0,609 og til slutt ${fr(5, 8)} (0,625).`),
      O(3, "Tre håndballkeepere har reddet 18 av 50 skudd, 12 av 40 og 7 av 20. Hvem har best redningsprosent?", "36 %, 30 % og 35 %. Den første er best."),
      O(4, `Bruk kalkulator, og rund av til én desimal i prosenten.\na) ${fr(5, 7)}\nb) ${fr(2, 9)}\nc) ${fr(11, 12)}`, "a) 71,4 %   b) 22,2 %   c) 91,7 %"),
      O(4, `Hvilket tall ligger midt mellom ${fr(1, 4)} og 60 %? Skriv det på alle tre måtene.`, `42,5 %, 0,425 og ${fr(17, 40)}`),
      O(5, `a) Regn ut ${fr(1, 9)}, ${fr(2, 9)} og ${fr(3, 9)} som desimaltall. Hvilket mønster får du?\nb) Hva skulle da ${fr(9, 9)} bli etter mønsteret? Hva er det egentlig?`, `a) 0,111 …, 0,222 … og 0,333 …   b) 0,999 … Men ${fr(9, 9)} er 1. Derfor må 0,999 … med uendelig mange niere være akkurat det samme som 1.`)
    ] },

  { navn: "Delen, prosenten og det hele", ferd: ["m7-prosent"], km: "KM13286 KM13288", antall: 1,
    inn: [
`I alle prosentoppgaver er det tre tall: **det hele**, **prosenten** og **delen**. Du kjenner to og skal finne det tredje. Derfor er det første du gjør, å finne ut hvilket som mangler.`,
      { f: svg(560, 112, [["Det hele", "40 000 kr", "bla"], ["Prosenten", "35 %", "rod"], ["Delen", "14 000 kr", "gronn"]].map(([a, b, f], i) => R(14 + i * 186, 12, 160, 74, f, { o: .18, r: 10 }) + TX(94 + i * 186, 38, a, { f, v: 800 }) + F.tx(94 + i * 186, 70, b, { s: 21 })).join("") + F.tx(187, 58, "·", { s: 34 }) + F.tx(373, 58, "=", { s: 28 }) + TX(280, 106, "det hele · prosenten = delen", { s: 15 }), "Tre bokser: det hele er 40 000 kroner, ganger prosenten som er 35 prosent, er lik delen som er 14 000 kroner", 560) },
      { regel: "- Mangler **delen**: Gang. 35 % av 40 000 = 0,35 · 40 000 = 14 000.\n- Mangler **prosenten**: Del delen på det hele. 14 000 : 40 000 = 0,35 = 35 %.\n- Mangler **det hele**: Finn 1 % (eller 10 %) først, og gang opp. 35 % er 14 000. Da er 1 % 400, og 100 % er 40 000.", navn: "Tre slags prosentoppgaver" },
`Hvorfor ganger vi for å finne delen? «35 % **av** 40 000» er $\\frac{35}{100}$ **av** 40 000. I forrige kapittel så du at «av» betyr gange når det gjelder brøk. Prosent er bare en brøk med 100 i nevneren.`,
      { eks: "**Delen mangler.** Tilbudet på en elektrisk motor er 186 000 kr. 20 % må betales på forskudd. Hvor mye er det?", los: ["10 % er 18 600 kr.", "20 % er det dobbelte: **37 200 kr**.", "Med kalkulator: 0,20 · 186 000 = 37 200."] },
      { eks: "**Prosenten mangler.** På lørdag kjøpte 27 av 180 kunder hos Latifa en «tårnbolle». Hvor mange prosent var det?", los: ["Det hele er 180 kunder. Delen er 27.", "$\\frac{27}{180} = \\frac{3}{20} = \\frac{15}{100}$ = **15 %**.", "Kontroll: 10 % av 180 er 18, og 5 % er 9. Det blir 27."] },
      { eks: "**Det hele mangler.** 60 % av plassene i omvisningen er solgt. Det er 45 billetter. Hvor mange plasser er det?", f: prosentstang(5, 3, { bunn: i => i === 3 ? "45" : i === 5 ? "?" : i ? String(i * 15) : "0", alt: "Dobbel stripe delt i fem. 60 prosent svarer til 45 billetter, og 100 prosent er ukjent" }), los: ["60 % er tre av fem deler på stripen. Tre deler er 45, så én del er 15.", "Det hele er fem deler: 5 · 15 = **75 plasser**.", "Uten stripe: 1 % er 45 : 60 = 0,75, og 100 % er 75."] },
`### Gjør et overslag først

Prosentoppgaver er lette å taste feil. Et overslag tar ti sekunder. Skal du finne 48 % av 612, vet du at svaret er litt under halvparten: rundt 300. Får du 2937 på kalkulatoren, har du glemt et komma. Skal du finne hvor mange prosent 19 er av 81, er det nesten 20 av 80, altså rundt 25 %. Og leter du etter **det hele**, må svaret bli større enn delen så lenge prosenten er under 100.`,
      { eks: "I havna ligger det 120 båter. 45 av dem er seilbåter, og 20 % av seilbåtene er av tre. Hvor mange prosent av **alle** båtene er seilbåter av tre?", los: ["Seilbåter av tre: 20 % av 45 er 9.", "Nå er det hele 120 båter: 9 : 120 = 0,075 = **7,5 %**.", "20 % og 7,5 % handler om de samme ni båtene. Forskjellen er hva som er 100 %."] },
      { feil: "«8 av 32 er 4 %, for 32 : 8 = 4.»", rett: "Regn andre veien: **delen delt på det hele**. 8 : 32 = 0,25 = **25 %**. Tallet 4 forteller at 8 går fire ganger i 32, altså at det er en fjerdedel." },
      { visste: "Tegnet % er laget av ordene *per cento*, «av hundre» på italiensk. Kjøpmenn forkortet ordet når de skrev fort, og etter noen hundre år var det bare to små ringer og en strek igjen. Et liknende tegn, ‰, heter **promille** og betyr «av tusen»." }
    ],
    oppg: [
      O(1, "Finn delen.\na) 25 % av 80\nb) 30 % av 90\nc) 5 % av 400\nd) 100 % av 37", "a) 20   b) 27   c) 20   d) 37"),
      O(1, "Hvor mange prosent er det?\na) 9 av 18\nb) 12 av 48\nc) 6 av 60\nd) 21 av 30", "a) 50 %   b) 25 %   c) 10 %   d) 70 %"),
      O(2, "Hva er det hele?\na) 50 % er 34 kr.\nb) 10 % er 7 elever.\nc) 25 % er 12 poeng.", "a) 68 kr   b) 70 elever   c) 48 poeng"),
      O(3, "Hva mangler: delen, prosenten eller det hele? Regn ut.\na) 18 av 72 båter i havna er seilbåter.\nb) 12 % av 350 gjester kommer fra utlandet.\nc) 14 fisk er 35 % av fangsten.", "a) Prosenten: 25 %   b) Delen: 42 gjester   c) Det hele: 40 fisk"),
      O(3, "Et beger yoghurt på 180 g har 11 % sukker. En flaske brus på 500 g har 9 % sukker.\na) Hvilken har høyest prosent?\nb) I hvilken får du mest sukker, og hvor mye mer?", "a) Yoghurten.   b) I brusen: 45 g mot 19,8 g. Det er 25,2 g mer."),
      O(3, "Kassa for innsamlingen ble talt etter tre uker. Det var 17 600 kr av målet på 40 000 kr. Hvor mange prosent var det, og hvor mange prosent manglet?", "17 600 : 40 000 = 0,44 = 44 %. Det manglet 56 %."),
      O(4, "I nabobyen samlet et idrettslag inn 24 000 kr. 45 % kom fra bedrifter, 30 % fra enkeltpersoner og resten fra et kakesalg.\na) Hvor mye kom fra kakesalget?\nb) Råvarene til kakene kostet 1500 kr. Hvor mange prosent av inntektene fra kakesalget var det?", "a) 25 % av 24 000 = 6000 kr   b) 1500 : 6000 = 25 %"),
      O(4, "Promille betyr «av tusen».\na) Skriv 3 ‰ som desimaltall og som prosent.\nb) Havvann har omtrent 35 ‰ salt. Hvor mye salt er det i 2 kg havvann?", "a) 0,003 og 0,3 %   b) 0,035 · 2000 g = 70 g"),
      O(5, "I en kiste med gamle mynter er 40 % av sølv. Halvparten av sølvmyntene og en tredel av de andre er fra før 1876. Det er 132 mynter fra før 1876. Hvor mange mynter er det i kista?", `Sølv fra før 1876: 20 % av alle. Andre: ${fr(1, 3)} av 60 % er 20 %. Til sammen 40 %. 40 % er 132, så 10 % er 33 og det hele er 330 mynter.`)
    ] },

  { navn: "Økning, nedgang og prosentfeller", ferd: ["m7-endring"], km: "KM13288 KM13295", antall: 1,
    inn: [
`Firmaet som selger den elektriske motoren, sender et nytt brev: «Prisene går opp 15 % fra nyttår. Bestill nå!» Terje fra kommunen er bekymret. Hva blir prisen?

En måte er å regne ut 15 % og legge til. Men det går i ett steg også. Den nye prisen er hele den gamle (100 %) og 15 % til. Det er **115 %** av den gamle. Vi ganger med 1,15:

186 000 · 1,15 = 213 900 kr

Tallet 1,15 kalles **vekstfaktoren**. Settes prisen **ned** 15 %, er det 85 % igjen. Da er vekstfaktoren 0,85.`,
      { f: svg(520, 178, [["før", 100, 0, "bla"], ["opp 15 %", 115, 15, "rod"], ["ned 15 %", 85, -15, "gronn"]].map(([n, p, e, f], i) => { const y = 12 + i * 54, w = v => v * 3; return TX(92, y + 26, n, { a: "end", v: 700 }) + R(104, y, w(Math.min(p, 100)), 38, "bla", { o: .45 }) + (e > 0 ? R(104 + w(100), y, w(e), 38, "rod", { o: .55 }) : e < 0 ? R(104 + w(85), y, w(15), 38, "var(--kort)", { w: 1.6 }) : "") + TX(104 + w(Math.min(p, 100)) / 2, y + 26, p === 115 ? "100 %" : p + " %", { v: 700 }) + (e ? TX(104 + w(e > 0 ? 107.5 : 92.5), y + 26, "15 %", { s: 14, v: 700 }) : "") + TX(462, y + 26, ["· 1", "· 1,15", "· 0,85"][i], { a: "start", f: ["bla", "rod", "gronn"][i], v: 800 }); }).join(""), "Tre stolper. Før: 100 prosent. Opp 15 prosent: 115 prosent, gange med 1,15. Ned 15 prosent: 85 prosent, gange med 0,85", 540) },
      { regel: "- Opp p %: Gang med det som er **100 % + p %**. Opp 8 % er · 1,08.\n- Ned p %: Gang med det som er **igjen**. Ned 8 % er · 0,92.\n- Hvor mange prosent er det endret? **Endringen delt på det gamle tallet.**", navn: "Prosentvis endring" },
      { eks: "En bolle hos Latifa kostet 25 kr i fjor og 29 kr i år. Hvor mange prosent har prisen gått opp?", los: ["Endringen er 29 − 25 = 4 kr.", "Vi sammenligner med det den kostet **før**: 4 : 25 = 0,16.", "Prisen har gått opp **16 %**."] },
      { eks: "En jakke er satt ned 30 % og koster nå 420 kr. Hva kostet den før?", los: ["420 kr er 70 % av den gamle prisen.", "10 % er 420 : 7 = 60 kr, så 100 % er **600 kr**.", "Kontroll: 600 · 0,70 = 420."] },
`Vekstfaktoren er særlig nyttig når det skal regnes **flere ganger**. Går prisen opp 15 % ett år og 4 % det neste, blir den 186 000 · 1,15 · 1,04. Du slipper å regne ut hvor mye som legges til på veien.

### Felle 1: Opp og ned igjen

En billett til 200 kr settes opp 10 % og så ned 10 %. Er vi tilbake? Opp: 200 · 1,10 = 220. Ned: 220 · 0,90 = 198. Nei! Den andre gangen er 10 % regnet av et **større** tall, så vi mister mer enn vi fikk.

### Felle 2: Prosent og prosentpoeng

Tenk deg at 40 % av byen tror på kulda i dag, og at det er 30 % om en måned. Har det da falt med 10 %? Forskjellen mellom prosentene er 10 **prosentpoeng**. Men gruppa ble en fjerdedel mindre: 10 : 40 = 25 %. Avisene blander disse ofte. Når du leser at noe har økt med så og så mange prosent, spør du: Prosent av **hva**?`,
      { feil: "«Først 20 % rabatt og så 30 % til. Det er 50 % rabatt!»", rett: "Den andre rabatten regnes av den **nye** prisen. 1000 · 0,80 · 0,70 = 560 kr. Det er 44 % rabatt, ikke 50." },
      { tenk: "Spiller det noen rolle om du får 20 % rabatt først og 30 % etterpå, eller omvendt?", svar: "Nei. 0,80 · 0,70 og 0,70 · 0,80 er det samme: 0,56. Rekkefølgen i et gangestykke har ikke noe å si." }
    ],
    oppg: [
      O(1, "Hva skal du gange med?\na) opp 20 %\nb) ned 20 %\nc) opp 5 %\nd) ned 35 %", "a) 1,20   b) 0,80   c) 1,05   d) 0,65"),
      O(1, "Finn den nye prisen.\na) 300 kr, opp 10 %\nb) 80 kr, ned 25 %\nc) 1200 kr, ned 5 %", "a) 330 kr   b) 60 kr   c) 1140 kr"),
      O(2, "Hvor mange prosent har det endret seg?\na) fra 50 til 60\nb) fra 80 til 72\nc) fra 12 til 24", "a) opp 20 %   b) ned 10 %   c) opp 100 %"),
      O(3, "Ullersund hadde 2000 innbyggere i 2016 og 2140 i 2026. I 1976 var det 1600.\na) Hvor mange prosent økte det fra 2016 til 2026?\nb) Og fra 1976 til 2016?", "a) 140 : 2000 = 7 %   b) 400 : 1600 = 25 %"),
      O(3, "Noe koster 360 kr etter at prisen er satt opp 20 %. Hva kostet det før?", "360 kr er 120 %. 20 % er 60 kr, så 100 % er 300 kr."),
      O(3, "To butikker selger den samme hodelykten. Butikk A: 249 kr med 20 % avslag. Butikk B: 229 kr med 15 % avslag. Hvor er den billigst?", "B: 229 · 0,85 = 194,65 kr. A: 249 · 0,80 = 199,20 kr."),
      O(4, "Søylene viser antall besøkende i tårnet i august og september. «Besøket er tredoblet!» skriver avisa. Hvor mange prosent har det egentlig økt? Hvorfor lyver tegningen?", "Fra 200 til 220 er en økning på 10 %. Aksen starter på 190 og ikke på 0, så søylen for september ser tre ganger så høy ut.", { f: soyledia([["august", 200], ["september", 220, "rod"]], { min: 190, max: 225, steg: 5, b: 270, h: 210, alt: "Søylediagram der aksen starter på 190. August er 200 og september er 220" }) }),
      O(4, "Et beløp blir satt opp 50 %. Hvor mange prosent må det settes ned etterpå for å komme tilbake til det gamle? Prøv med 100 kr.", "Fra 150 til 100 er en nedgang på 50 : 150 = 33,3 …, altså omtrent 33,3 %. En tredel."),
      O(5, "Vaktmesteren setter 1000 kr i banken og får 4 % rente hvert år. Renten blir stående på kontoen.\na) Hvor mye har han etter to år?\nb) Hvorfor får han mer rente det andre året enn det første?\nc) Bruk kalkulator: Etter hvor mange år har beløpet passert 1500 kr?", "a) 1000 · 1,04 · 1,04 = 1081,60 kr   b) Fordi renten regnes av 1040 kr, ikke av 1000.   c) Etter 11 år: 1000 · $1{,}04^{10}$ ≈ 1480 og 1000 · $1{,}04^{11}$ ≈ 1539."),
      O(5, "En butikk setter opp prisen 25 % natt til fredag, og fredag står det «20 % rabatt på alt!». Hvor stor er rabatten egentlig?", "1,25 · 0,80 = 1. Prisen er akkurat den samme som før, så rabatten er 0 %. Slikt er ikke lov i Norge: Førprisen skal være en pris butikken virkelig har brukt.")
    ] },

  { navn: "Loggboka: Hvor mye for sakte?", ferd: [], km: "KM13286 KM13288",
    inn: [
`Fra loggen vet de at uret taper 537 minutter på elleve døgn. Det er omtrent 48,8 minutter i døgnet. Men hvor stor **del** av tida er det?

Et døgn er 24 · 60 = 1440 minutter. Det er det hele. Delen er 48,8.`,
      { eks: "Hvor mange prosent for sakte går uret?", los: ["48,8 : 1440 = 0,0338 …, altså omtrent **3,4 %**.", "Uret går altså med 100 % − 3,4 % = **96,6 %** av riktig fart."] },
`Eira stusser. – Hvis det er 3,4 % **hele tida**, må det tape like jevnt i løpet av én time. Kanskje noen lurer seg opp om natta og skrur viserne tilbake 49 minutter? Da ville det gått riktig om dagen.

Det kan de prøve. Torsdag sitter de på benken i fem timer med termos og stoppeklokke.`,
      { tab: [["Riktig tid", "12.00", "13.00", "14.00", "15.00", "16.00", "17.00"], ["Uret viser", "1.25", "2.23", "3.21", "4.19", "5.17", "6.15"], ["Tapt siden kl. 12", "0", "2 min", "4 min", "6 min", "8 min", "10 min"]] },
      LOGG("Torsdag 24. september", `**Hvis noen skrur på uret om natta,** må det gå riktig om dagen.

**Tallene sier:** 3,4 % av 60 minutter er omtrent 2 minutter. Vi målte 2 minutter hver time, fem timer på rad. Uret går jevnt og trutt 3,4 % for sakte, også midt på dagen.

**Vi mener:** Ingen lurer seg opp i tårnet. Skal noen ha gjort dette med vilje, må det være gjort **én gang**, og så virker det fortsatt. Forklaring 5 får stå, men på en ny måte.`),
`På vei hjem stopper de hos Anton på benken ved havna. Han er 91 år og var fisker hele livet. – Jeg har brukt den klokka hver eneste dag i femti år, sier han. – Den har aldri lurt meg.

Vetle himler med øynene. Nadia skriver det ned.`
    ],
    oppg: [
      O(2, "Hvor mye taper uret på en halv time når det går 3,4 % for sakte? Svar i sekunder, og rund av.", "3,4 % av 1800 sekunder er 61,2 sekunder, altså omtrent ett minutt."),
      O(3, "Eiras armbåndsur vinner 3 sekunder i døgnet. Hvor mange prosent for fort går det? Et døgn har 86 400 sekunder. Bruk kalkulator.", "3 : 86 400 ≈ 0,0000347, altså omtrent 0,0035 %. Det er rundt tusen ganger mindre feil enn tårnuret."),
      O(3, "Uret går 96,6 % av riktig fart. Hvor mange timer viser det at det er gått når det egentlig er gått 100 timer?", "96,6 timer, altså 96 timer og 36 minutter."),
      O(4, "Hvis en pendel er 7 % for lang, går uret omtrent 3,4 % for sakte. Pendelen skal være 99,4 cm. Hvor lang måtte den vært for å forklare feilen? Nadia målte 0,994 m. Hva sier det deg?", "99,4 · 1,07 ≈ 106,4 cm. Den måtte vært 7 cm for lang. Målingen tyder på at pendelen er riktig, men det må sjekkes grundigere. Det gjør vi i kapittel 7."),
      O(5, "En dag da uret er 100 minutter foran, blir det stoppet og satt i gang igjen etter akkurat 100 minutter. Viser det riktig da? Hvor lenge varer det?", "Ja, i det øyeblikket det starter igjen, for den riktige tida har tatt det igjen. Men etter en time er det 2 minutter bak, og dagen etter 49 minutter.")
    ] }
  ],
  sam: ["Prosent betyr «av hundre». Spør alltid hva som er 100 %. Det kan bli mer enn 100 % av et mål eller en gammel pris.", "0,35 = 35 % = $\\frac{35}{100} = \\frac{7}{20}$. Brøk til prosent: Utvid til hundredeler, eller del teller på nevner.", "Det hele · prosenten = delen. Finn ut hvilket av de tre tallene som mangler.", "Opp 15 % er · 1,15, og ned 15 % er · 0,85. Endring i prosent er endringen delt på det gamle tallet.", "Opp 10 % og ned 10 % bringer deg ikke tilbake. Rabatter kan ikke legges sammen.", "Uret går jevnt 3,4 % for sakte, altså med 96,6 % av riktig fart. Ingen skrur på det om natta."] }
])];
}
