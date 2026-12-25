/* Biologi 2, kapittel 9. Energi og kretsløp. Silver Springs: Odum 1957. Karbon: Global Carbon Budget 2026 (ESSD, november 2026). Norske utslipp: SSB og Miljødirektoratet november 2026. Myr: Innst. 520 S (2024–2025). Nitrogen: Fowler mfl. 2013, Erisman mfl. 2008. Hubbard Brook: Likens mfl. 1970. Kysten og Oslofjorden: Miljødirektoratet april og oktober 2026. Laksefôr: Nofima (Aas mfl. 2022). Død laks i bekker: McLennan mfl. 2019. Skjell og karbonisotoper: MacKenzie mfl. 2011. Alaska: Helfield og Naiman 2002. Tegnesakene kommer fra biologi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, skjell, skjellfig, konvolutt, KFELT, stengtkart } = BOKER["biologi-2"].v;
/* ---------- Kapittel 9 ---------- */
const silver = () => { const v = [[20810, "planter og alger", "#9cc68c"], [3368, "planteetere", "#f3d27a"], [383, "små rovdyr", "#eea76a"], [21, "topprovdyr", "#d9705f"]]; let x = 6; const B = 172; return fig(640, 262, v.map(([n, t, f], i) => { const s = Math.sqrt(n / 20810) * 168, w = [190, 158, 142, 128][i], cx = x + w / 2, u = R(cx - s / 2, B - s + 24, s, s, f, 2, 1.8) + TX(cx, 222, ["20 810", "3368", "383", "21"][i], { s: 20 }) + TX(cx, 246, t, { s: 17, v: 500 }); x += w; return u; }).join("") + TX(6, 17, "energi som tas opp (kcal per m² per år)", { s: 16.5, a: "start", v: 500 }), "Fire kvadrater der flaten viser energien: planter og alger 20 810, planteetere 3368, små rovdyr 383 og topprovdyr 21 kilokalorier per kvadratmeter per år", 640); };
const gcbfig = () => { const X = v => 4 + v * 55.4, rad = (y, l) => { let x = 0; return l.map(([v, n, f, w]) => { const a = X(x), b = v * 55.4; x += v; return R(a, y, b, 62, f, 2, 1.8) + (n ? TX(a + b / 2, y + 27, n, { s: 18, f: MORK }) + TX(a + b / 2, y + 50, v.toFixed(1).replace(".", ","), { s: 18, v: 500, f: MORK }) : ""); }).join(""); };
  return fig(640, 226, TX(4, 18, "inn i lufta: 11,3 milliarder tonn karbon i året", { s: 18, a: "start" }) + TX(636, 18, "arealbruk: 1,3", { s: 17, a: "end" }) + rad(28, [[10, "kull, olje, gass og sement", "#c9b9a6"], [1.3, "", "#e4c98a"]]) + TX(4, 126, "og der ble det av", { s: 18, a: "start" }) + rad(136, [[5.4, "igjen i lufta", "#e8a49a"], [3, "havet", "#9cc3dc"], [2.5, "planter og jord", "#a9d19a"], [.4, "", "#dfe3e7"]]) + TX(636, 220, "0,4 vet vi ikke", { s: 16, a: "end", v: 500 }), "Karbonbudsjettet 2016 til 2025: inn i lufta 10,0 fra kull, olje, gass og sement og 1,3 fra arealbruk. Av dette ble 5,4 igjen i lufta, 3,0 gikk til havet, 2,5 til planter og jord, og 0,4 er ikke gjort rede for", 640); };
const co2kurve = () => diagram({ x: [1750, 2030, 40], y: [260, 440, 40], xt: v => String(v), xn: "år", yn: "CO₂ i lufta (ppm)", b: 520, h: 290, serier: [{ p: [[1750, 278], [1800, 283], [1850, 285], [1900, 296], [1930, 307], [1940, 310], [1950, 312], [1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2025, 426]], f: ROD, punkt: false }], ekstra: (X, Y) => C(X(2025), Y(426), 5, ROD, 2) + TX(X(2018), Y(428), "426 i 2025", { s: 17, a: "end", f: ROD }) + TX(X(1752), Y(292), "278 i 1750", { s: 17, a: "start", f: ROD }), alt: "CO₂ i lufta steg fra 278 ppm i 1750 til 317 i 1960 og 426 i 2025. Kurven blir stadig brattere" });
const hubbard = () => soyler([["før hogsten", 1, 0, "#9cc68c"], ["første året", 41, 0, "#eea76a"], ["andre året", 56, 0, "#d9705f"]], { maks: 60, steg: 20, yn: "nitrat i bekken (før hogsten = 1)", b: 440, h: 270, alt: "Nitrat i bekken ble 41 ganger så høyt det første året etter hogsten og 56 ganger så høyt det andre" });
const elvekrets = () => fig(640, 250, R(4, 34, 170, 190, "#c3dce8", 10, 2) + TX(89, 62, "havet", { s: 20, f: MORK }) + R(466, 34, 170, 190, "#dcebd2", 10, 2) + TX(551, 62, "elva", { s: 20, f: MORK }) + inn(F.dyr("laks", { b: 120, tett: true, skygge: false }), 29, 84, 120, 60) + inn(F.dyr("laks", { b: 60, tett: true, skygge: false }), 521, 150, 60, 30) + pil(182, 90, 458, 90, "#c4402f", 5) + TX(320, 78, "opp: en hunn på 4 kg", { s: 17.5 }) + TX(320, 114, "16 g fosfor", { s: 17.5, v: 500 }) + pil(458, 176, 182, 176, "#2d6db3", 3.4) + TX(320, 164, "ned: 81 smolt på 20 g", { s: 17.5 }) + TX(320, 200, "6,5 g fosfor", { s: 17.5, v: 500 }) + TX(89, 204, "beite", { s: 17, v: 500, f: MORK }) + TX(551, 112, "gyter og dør,\neller drar", { s: 17, v: 500, f: MORK }), "En hunnlaks på 4 kilo tar med 16 gram fosfor fra havet til elva. 81 smolt på 20 gram tar med 6,5 gram fosfor ned igjen", 640);
const nkrets = () => { const k = (x, y, t, u, f, w = 150) => R(x - w / 2, y - 30, w, 60, f, 8, 2) + TX(x, y - 4, t, { s: 19, f: MORK }) + TX(x, y + 19, u, { s: 16, v: 500, f: MORK }); return fig(640, 330, k(320, 36, "N₂", "nitrogen i lufta", "#cfe3ef", 170) + k(90, 170, "NH₄⁺", "ammonium", "#f3e3a8") + k(550, 170, "NO₃⁻", "nitrat", "#f0c6a8") + k(320, 292, "protein og DNA", "i planter og dyr", "#cfe6d2", 190) + pil(232, 52, 108, 134, GRONN) + TX(120, 74, "fiksering", { s: 17.5, f: GRONN }) + pil(172, 170, 468, 170, ORANSJE) + TX(320, 158, "nitrifikasjon", { s: 17.5, f: ORANSJE }) + TX(320, 192, "trenger oksygen", { s: 16, v: 500 }) + pil(532, 134, 410, 52, ROD) + TX(536, 74, "denitrifikasjon", { s: 17.5, f: ROD }) + TX(552, 95, "uten oksygen", { s: 16, v: 500 }) + pil(106, 206, 218, 282, S) + pil(536, 206, 422, 282, S) + TX(520, 268, "opptak", { s: 17.5 }) + pil(248, 256, 160, 206, BRUN) + TX(100, 268, "opptak", { s: 17.5 }) + TX(272, 232, "nedbryting", { s: 17.5, f: BRUN }), "Nitrogenkretsløpet: N₂ i lufta blir ammonium ved fiksering. Ammonium blir nitrat ved nitrifikasjon, som trenger oksygen. Nitrat blir N₂ ved denitrifikasjon uten oksygen. Planter tar opp ammonium og nitrat, og nedbryting gir ammonium", 640); };
const isofig = () => fig(640, 268, R(70, 40, 540, 170, "#f6f9fb", 0, 1.2) + E(170, 168, 78, 27, "#dcebd2", 2) + TX(170, 174, "elva", { s: 18 }) + E(330, 118, 74, 29, "#cfe3ef", 2) + TX(330, 124, "Norskehavet", { s: 17 }) + E(500, 76, 78, 28, "#f3e3c8", 2) + TX(500, 82, "lenger sør", { s: 18 }) + pil(70, 210, 622, 210, S) + pil(70, 210, 70, 26, S) + TX(340, 238, "mer ¹³C: varmere hav, eller hav i stedet for elv", { s: 17.5, v: 500 }) + TX(82, 24, "mer ¹⁵N: høyere i næringskjeden", { s: 17.5, v: 500, a: "start" }), "Tenkt diagram. Mer ¹³C bortover og mer ¹⁵N oppover. Elva ligger nederst til venstre, Norskehavet i midten og havet lenger sør øverst til høyre", 640);
const oppover = () => { const tre = (x, y, s) => G(x, y, s, P("M0 0v-16", "none", 4, "#6b4f35") + P("M0 -12l-13 0 13 -22 13 22Z", "#4e7f52", 1.6, "#3b6340") + P("M0 -28l-11 0 11 -20 11 20Z", "#4e7f52", 1.6, "#3b6340"));
  return fig(640, 258, P("M0 168L640 66L640 252L0 252Z", JORD, 0) + R(0, 150, 164, 102, HAV, 0, 0) + strek("M150 172L640 94", "#6ba3c9", 13) + strek("M150 172L640 94", "#9ec9e2", 7)
    + tre(300, 150, 1) + tre(470, 122, 1.1) + tre(556, 108, .9) + tre(214, 164, .85)
    + G(330, 124, 1, `<g transform="scale(-1 1)">${inn(F.dyr("laks", { b: 120, tett: true, skygge: false }), -60, -26, 120, 52)}</g>`, -9)
    + pil(200, 92, 580, 50, BLA, 3) + TX(330, 30, "laksen bærer havet oppover: nitrogen og fosfor i kroppen", { s: 18, f: BLA })
    + pil(610, 214, 240, 240, BRUN, 3) + TX(420, 202, "vannet fører stoffene ned igjen", { s: 18, f: BRUN })
    + TX(76, 140, "havet", { s: 19, f: MORK }) + TX(610, 128, "elva", { s: 19, a: "end", f: MORK }),
    "Et landskap i snitt, med havet nede til venstre og elva som stiger mot høyre. En laks svømmer oppover elva. En pil oppover viser at laksen bærer nitrogen og fosfor med seg, og en pil nedover viser at vannet fører stoffene ned igjen", 640); };
BOKER["biologi-2"].mer = [...(BOKER["biologi-2"].mer || []), () => [

/* ==================== 9 ENERGI OG KRETSLØP ==================== */
{ navn: "Energi og kretsløp", f: oppover(),
  laer: ["regne på hvor mye energi som går videre i et økosystem", "forklare karbonkretsløpet med lagre, strømmer og ferske tall", "drøfte tiltak mot utslipp og vurdere hva de gjør med kretsløpet", "forklare nitrogenets kretsløp og hva som skjer når vi endrer det", "bruke isotoper og forsøk til å si hvordan vi vet dette"],
  inn: [
    `Når en laks dør i en bekk, blir den ikke borte. Den blir til døgnfluer, til neste års laksunger og til blader på oretreet ved kanten. Fosforet i den var ute i Norskehavet et halvt år før.

To ting skjer samtidig i alle økosystemer. **Energi** strømmer gjennom: Den kommer inn som lys og går ut som varme, og kan ikke brukes om igjen. **Stoff** går rundt: Atomene brukes om og om igjen, og det finnes ikke noe annet lager enn det vi har.

Dette kapitlet følger energien, karbonet og nitrogenet. Og så følger det laksen, som gjør noe nesten ingen andre gjør: Den bærer havet *oppover*.`
  ],
  del: [
  { navn: "Hvor blir det av energien?", ferd: ["bi2-energistrom"], antall: [2, 1, 1, 1, 1], inn: [
    `Av lyset som treffer en eng, blir omtrent én prosent bundet i sukker. Alt plantene binder, er **brutto primærproduksjon**, BPP. Mye av det bruker de selv i celleåndingen. Det som er igjen til blader, røtter og frø, er **netto primærproduksjon**, NPP:

$$\\text{NPP} = \\text{BPP} - \\text{celleånding}$$

NPP er hele matbudsjettet til alt annet som lever der.

### Kilden i Florida

På 1950-tallet målte Howard Odum hele energiregnskapet til Silver Springs, en klar kildeelv i Florida. Han målte oksygenet i vannet oppstrøms og nedstrøms, dag og natt. Om dagen steg det med fotosyntesen, om natten sank det med celleåndingen. Forskjellen gav ham produksjonen uten at han måtte veie et eneste blad.`,
    { f: silver(), t: "Silver Springs. Flaten på hvert kvadrat viser energien som tas opp på hvert nivå." },
    `Hvert ledd i en næringskjede er et **trofisk nivå**. Ofte går omtrent 10 % av energien videre til neste. I Silver Springs var det 16 %, 11 % og 5 %. Tallet er en tommelfingerregel, ikke en naturlov.

Hvor blir det av resten? En del blir aldri spist, og en del går rett gjennom og ut igjen. Det blir mat for **nedbryterne**. Det meste av det som *tas opp*, brennes i celleåndingen og blir varme. Varmblodige dyr bruker nesten alt på å holde seg varme, ofte 97–99 %. En fisk har samme temperatur som vannet og kan bygge kropp av en mye større del.

Derfor er det langt mellom laksungene i en bekk. De spiser bunndyr, som spiser alger og blader. Hvert ledd koster. En elvebunn full av liv kan bare holde noen få laksunger per kvadratmeter, og de må kjempe om hver stein.

Det var Raymond Lindeman som gjorde energien til felles mynt for alt liv i en innsjø. Han hadde i årevis talt og veid det som levde i en liten sjø i Minnesota. Tidsskriftet avslo artikkelen hans først. Den kom på trykk i oktober 1942, noen måneder etter at han døde, 26 år gammel. Nå regnes den som starten på faget.

### Laks som mat

I 2020 ble det brukt 1,98 millioner tonn fôr for å lage rundt 1,56 millioner tonn laks og regnbueørret i Norge. Det er snaut 1,3 kilo fôr per kilo fisk, og nesten ingen andre husdyr gjør det bedre. Men fôret er tørt, og fisken er mest vann. Regnet i energi når bare en liten del av fôret tallerkenen.

Nesten tre firedeler av fôret var planter, for eksempel soya, raps og hvete. Villaksen er et rovdyr på fjerde eller femte nivå. Oppdrettslaksen er flyttet nedover i kjeden, nesten til planteeternes plass. Det sparer havet for småfisk, men flytter fotavtrykket til åkrer på land.`,
    { eks: "Et tjern har NPP på 5000 kJ per m² i året. Dyreplankton får 10 % og fisk 10 % av det igjen. En oter trenger 3000 kJ om dagen, og kan ta en tidel av fisken uten at det går ut over bestanden. Hvor stort tjern trenger den?", navn: "Fra sol til oter", los: ["**Fisk per m²:** $5000 \\cdot 0{,}10 \\cdot 0{,}10 = 50$ kJ i året.", "**Det oteren kan ta:** en tidel, altså 5 kJ per m².", "**Behov:** $3000 \\cdot 365 = 1\\,095\\,000$ kJ i året.", "**Areal:** $\\frac{1\\,095\\,000}{5} = 219\\,000$ m², omtrent tretti fotballbaner.", "**Tolk:** Derfor har topprovdyr store områder, og derfor er de få. Behovet til oteren er et rundt tall, så svaret viser størrelsen, ikke nøyaktig areal."] },
    `### Tre pyramider

**Energipyramiden** er alltid bredest nederst. **Antallspyramiden** kan stå på hodet: Ett tre kan mette tusener av larver. **Biomassepyramiden** kan også gjøre det i havet, for planteplankton veier lite på ett tidspunkt, men deler seg så raskt at det rekker til mye.

### Det som ikke forsvinner

Energien tapes, men noen stoffer blir med hele veien. Kvikksølv og PCB skilles nesten ikke ut. Når ti kilo byttedyr blir til én kilo rovdyr, blir giften igjen i den ene kiloen. Det heter **biomagnifikasjon**. Derfor rådes gravide til å unngå stor ferskvannsfisk som gjedde, stor abbor og stor ørret, mens mindre fisk lenger nede i kjeden er tryggere.`,
    { feil: "«Energien blir borte i hvert ledd.»", rett: "Energi blir aldri borte. Den blir til *varme*, som ingen organismer kan bygge kropp av." },
    { tenk: "Hvorfor finnes det ikke rovdyr som lever av å jakte på ulv?", svar: "Det er for lite energi igjen. Et slikt dyr måtte ha et område så stort at det brukte mer energi på å finne ulver enn det fikk av å spise dem. Ulver er dessuten farlige å fange. Det nærmeste vi kommer, er parasitter: De er små og slipper å lete." }
  ], oppg: [
    { grad: 1, sp: "En eng har BPP på 1800 g per m² i året. Plantene bruker 1050 g i celleåndingen. Regn ut NPP. Hvem lever av den?", svar: "$1800 - 1050 = 750$ g per m². Alle andre på enga: planteetere, rovdyr og nedbrytere." },
    { grad: 2, sp: "Bruk tallene fra Silver Springs. Hvor mange prosent av energien i første ledd nådde topprovdyrene?", svar: "$\\frac{21}{20\\,810} \\approx 0{,}10\\,\\%$. Omtrent en tusendel." },
    { grad: 3, sp: "En ørret i et vann har 0,4 mg kvikksølv per kilo. Byttefisken har 0,08 og insektene 0,02. Hvor mange ganger øker det i hvert ledd? Hva kan ha skjedd hvis en ørret på samme størrelse i et annet vann bare har 0,1?", svar: "Fra insekter til byttefisk: 4 ganger. Fra byttefisk til ørret: 5 ganger.\nI det andre vannet kan ørreten spise insekter i stedet for fisk og dermed være ett ledd lavere. Vannet kan også ha mindre kvikksølv i utgangspunktet, eller fisken kan vokse raskere, så giften fordeles på mer kropp." },
    { grad: 4, sp: "«Hvis alle spiste planter i stedet for dyr, ville det blitt ti ganger så mye mat.» Drøft påstanden med det du vet om energitap og om hvor mat kan dyrkes.", svar: "Riktig i prinsippet: Spiser vi korn i stedet for dyr fôret med korn, sparer vi et ledd, og da er det mye mer energi til mennesker.\nMen «ti ganger» er for enkelt: Tapet varierer mye mellom kylling, fisk, gris og storfe. Mye av det dyr spiser, som gress, halm og beite i fjellet, kan ikke mennesker fordøye. I Norge er mye av jorda for bratt eller kald til korn til mat. Dyr gir også gjødsel, og vi trenger protein og ikke bare energi.\nKonklusjon: Mindre kjøtt fra dyr som spiser kraftfôr, gir mer mat. Dyr på utmarksbeite konkurrerer lite med mennesker om maten." },
    { grad: 5, sp: "Oppdrettslaks trenger mindre fôr per kilo enn gris og storfe. Bygg et argument *for* og et *mot* at det er bra for miljøet å bytte rødt kjøtt med oppdrettslaks. Bruk energistrøm, trofisk nivå og minst én av sakene fra kapittel 8.", svar: "For: Laksen er vekselvarm og svever i vannet, så mer av energien blir til kropp. Den trenger mindre fôr og areal per kilo, og slipper ikke ut metan slik storfe gjør.\nMot: Fôret kommer mest fra åkrer og litt fra fiskebestander som kunne vært menneskemat. Avfall og fôrrester går rett i fjorden i stedet for på en åker. Lus og rømming skader villaks. Storfe på beite kan bruke planter vi ellers ikke får nytte av.\nGod avslutning: Svaret avhenger av hva som byttes ut, hvor fôret kommer fra, og om anlegget er åpent eller lukket. Ett tall for «fôr per kilo» viser bare en del av bildet." }
  ] },

  { navn: "Karbon på vandring", ferd: ["bi2-karbon"], antall: [2, 1, 1, 1, 1], inn: [
    `Karbonet i neglene dine har vært CO₂ i lufta for ikke så lenge siden. Før det kan det ha vært i en furu, en torsk eller et stykke kull. Det er de samme atomene som før dinosaurene. Det eneste vi kan endre, er *hvor de er*.`,
    { f: F.bilde("karbonkretslop", { anim: false }), t: "Grønt: fotosyntese. Oransje: celleånding. Brunt: nedbryting. Rødt: forbrenning. Blått: hav og luft bytter." },
    `Et kretsløp har **lagre** og **strømmer**. Et lite lager med store strømmer endrer seg fort. Lufta er et slikt.`,
    { tab: [["Lager", "Milliarder tonn karbon"], ["berg", "over 60 000 000"], ["havet", "38 000"], ["jord og permafrost", "3000"], ["lufta", "900"], ["levende planter", "450"]], t: "Omtrentlige tall." },
    `**Det raske kretsløpet** går mellom luft, levende ting, jord og havoverflaten. Det tar fra dager til noen hundre år. **Det langsomme** går gjennom berg: Kalkskall og døde rester begraves og kommer tilbake gjennom vulkaner og forvitring etter millioner av år. Når vi brenner kull, olje og gass, flytter vi karbon fra det langsomme til det raske, mange tusen ganger fortere enn det ble lagt ned.

### Regnskapet

Hvert år regner over hundre forskere ut hvor karbonet ble av. Dette er snittet for 2016–2025:`,
    { f: gcbfig(), t: "Global Carbon Budget 2026, i milliarder tonn karbon per år." },
    `Knapt halvparten av utslippene blir værende i lufta. Havet og plantene tar resten. De er **karbonsluk**. Uten dem hadde det gått dobbelt så fort. De siste 0,4 vet forskerne ikke hvor ble av, og det *skriver* de. Et regnskap som går opp på komma og prikk, ville vært mer mistenkelig.`,
    { f: co2kurve(), t: "CO₂ i lufta. Målt i lufta siden 1958, og i luftbobler i is for tiden før." },
    `I 1958 begynte Charles Keeling å måle CO₂ på toppen av vulkanen Mauna Loa på Hawaii, langt fra byer og fabrikker. Han fant to ting. Kurven steg fra år til år. Og den *pustet*: Hver sommer sank den litt, når skogene på den nordlige halvkulen fikk blader, og hver vinter steg den igjen. Målingene går fortsatt.

### Hvordan vet vi at det er oss?

Det kunne vært vulkaner eller havet. Tre spor peker på oss:

- **Regnskapet:** Det vi brenner, er *mer* enn nok til å forklare økningen.
- **Oksygenet:** Det synker litt samtidig, slik det må når noe brennes. Kom det fra havet, ville det ikke gjort det.
- **Fingeravtrykket:** Karbon finnes som ¹²C og den litt tyngre ¹³C. Planter foretrekker den lette. Kull og olje er gamle planter og alger, og har derfor lite ¹³C. Andelen ¹³C i lufta synker år for år. I tillegg inneholder de ikke noe radioaktivt ¹⁴C, for det er borte for lenge siden.

Det siste sporet kommer vi tilbake til. Det finnes nemlig også i skjell.`,
    { eks: "I 2025 var utslippene 11,7 milliarder tonn karbon. Hvor mye er det i CO₂? CO₂ i lufta økte med 2,06 ppm. Hvor stor del av utslippene ble igjen? 1 ppm tilsvarer 2,12 milliarder tonn karbon.", navn: "Karbon, CO₂ og ppm", los: ["**Fra C til CO₂:** Karbon har atommasse 12, CO₂ har 44. $11{,}7 \\cdot \\frac{44}{12} \\approx 42{,}9$ milliarder tonn CO₂.", "**I lufta:** $2{,}06 \\cdot 2{,}12 \\approx 4{,}4$ milliarder tonn karbon.", "**Andel:** $\\frac{4{,}4}{11{,}7} \\approx 38\\,\\%$.", "**Sammenlign:** Snittet for ti år er 48 %. Landplantene tok uvanlig mye i 2025.", "**Vær på vakt:** Aviser blander ofte karbon og CO₂. Tallet for CO₂ er 3,7 ganger så stort for det samme utslippet."] },
    `### Når havet drikker

CO₂ løses i vann og gir karbonsyre, som slipper fra seg H⁺:

CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻

pH i havoverflaten har falt fra omtrent 8,2 til 8,1 siden før industrien. Det høres lite ut, men skalaen er logaritmisk: $10^{0{,}1} \\approx 1{,}26$. Det er 26 % mer H⁺. H⁺ binder karbonat, som skjell, koraller og mange plankton trenger til kalk.`,
    { feil: "«Jorda blir varmere fordi det er hull i ozonlaget.»", rett: "Ozonlaget stopper UV-stråling fra sola. Oppvarmingen kommer av at CO₂ og andre gasser holder på *varmestrålingen* fra jorda." },
    { tenk: "Utslippene fra kull, olje og gass er ventet å flate ut. Vil CO₂ i lufta da slutte å stige?", svar: "Nei. Utslippene er en *strøm*, lufta er et *lager*. Et badekar stiger så lenge det renner inn mer enn ut, selv om kranen står stille. For at CO₂ skal slutte å stige, må utslippene ned til omtrent det hav og land tar opp, og for at temperaturen skal slutte å øke, må de ned mot null." }
  ], oppg: [
    { grad: 1, sp: "Hvilken vei går karbonet: ut av lufta eller til lufta?\na) en tørr sommer med skogbrann\nb) algeblomstring om våren\nc) en myr som dreneres\nd) en ung skog", svar: "a) til\nb) ut av\nc) til\nd) ut av" },
    { grad: 2, sp: "Norge slapp ut 44 millioner tonn CO₂-ekvivalenter i 2025. Hvor mange tonn er det per innbygger, når vi er 5,6 millioner?", svar: "$\\frac{44}{5{,}6} \\approx 7{,}9$ tonn. Utslipp fra varer vi importerer og olje vi selger, er ikke med." },
    { grad: 3, sp: "Lufta økte fra 280 ppm til 426 ppm.\na) Hvor mange prosent er det?\nb) Hvor mange milliarder tonn karbon tilsvarer økningen? Bruk 2,12 milliarder tonn per ppm.", svar: "a) $\\frac{146}{280} \\approx 52\\,\\%$.\nb) $146 \\cdot 2{,}12 \\approx 310$ milliarder tonn karbon." },
    { grad: 4, sp: "En venn sier: «Naturen slipper ut mye mer CO₂ enn mennesker, så vårt bidrag betyr ingenting.» Første del er riktig. Hvorfor er konklusjonen feil?", svar: "Celleånding, nedbryting og hav slipper ut mange ganger så mye som oss. Men fotosyntesen og havet tar opp omtrent like mye. De to store strømmene opphever hverandre, slik de gjorde i tusener av år da nivået lå nesten fast rundt 280 ppm.\nVårt utslipp er et tillegg som ikke har noe tilsvarende opptak. Det er *forskjellen* som bestemmer om lageret øker. Som en bedrift med hundre millioner inn og hundre millioner ut: Ti kroner ekstra hver dag gjør kontoen større for hvert år." },
    { grad: 5, sp: "Forskerne regnet i november 2026 med at det var 150 milliarder tonn CO₂ igjen å slippe ut fra 2027 for å ha 50 % sjanse til å holde oppvarmingen under 1,5 grader. Utslippene var omtrent 43 milliarder tonn i året.\na) Hvor lenge varer det?\nb) Forklar hva «50 % sjanse» og «milliarder tonn igjen» betyr, og hvorfor tallet kan endre seg fra år til år.\nc) Er tallet nyttig? Drøft.", svar: "a) $\\frac{150}{43} \\approx 3{,}5$ år.\nb) Temperaturen følger omtrent summen av alt CO₂ som er sluppet ut. Derfor finnes det en mengde som svarer til 1,5 grader. Vi vet ikke nøyaktig hvor følsomt klimaet er. I halvparten av beregningene holder det seg under. Tallet endres når vi slipper ut mer, når målinger blir bedre, og når andre gasser og partikler endres.\nc) For: Det gjør et vanskelig mål til et regnestykke og viser at det haster. Det gjør det mulig å spørre hvem som skal få bruke resten.\nMot: Folk kan tro at alt er tapt når det er brukt opp. Men hver tidel grad teller, og 1,6 er mye bedre enn 2,0. Usikkerheten er stor i forhold til tallet.\nEn god drøfting konkluderer med at det er nyttig sammen med en forklaring." }
  ] },
  { navn: "Hva kan vi gjøre med karbonet?", km: "KM6303", inn: [
    `Alle tiltak mot klimaendringer gjør én av to ting med kretsløpet: Det kommer *mindre inn* i lufta, eller det tas *mer ut*. Bruk det som en sorteringsmaskin når du leser nyheter. Spør også hvor lenge karbonet blir der det legges.`,
    { tab: [["Tiltak", "I kretsløpet", "For", "Mot"], ["bytte ut kull, olje og gass", "mindre inn fra det langsomme", "virker for alltid", "krever ny kraft og areal"], ["verne myr og gammel skog", "lageret blir liggende", "billig, tar vare på arter", "stopper bygging og dyrking"], ["plante skog", "mer ut til planter", "enkelt og synlig", "kan brenne, tar tiår"], ["fange CO₂ og lagre i berg", "tilbake til det langsomme", "tar utslipp vi ikke kan unngå", "dyrt, bruker energi"], ["spise lavere i kjeden", "mindre areal og metan", "mer mat av hver åker", "rammer bønder, tar tid"]], t: "Fem tiltak. Ingen av dem er nok alene." },
    `### Myr: tynt lag, stort lager

I en myr er det så vått at oksygenet ikke slipper til. Dødt plantestoff råtner nesten ikke, og torven vokser med rundt en millimeter i året. En meter torv har tatt omtrent tusen år. Graver du en grøft, kommer oksygenet inn, og nedbryterne tar igjen det forsømte.`,
    { eks: "Norsk myr lagrer minst 950 millioner tonn karbon. Hvor mange år med norske utslipp tilsvarer det? Utslippene var 44 millioner tonn CO₂-ekvivalenter i 2025.", navn: "Lager mot strøm", los: ["**Gjør om til CO₂:** $950 \\cdot \\frac{44}{12} \\approx 3480$ millioner tonn.", "**Del:** $\\frac{3480}{44} \\approx 79$ år.", "**Betyr det at myra redder oss?** Nei. Karbonet ligger der alt. Det hjelper bare så lenge vi *lar det ligge*.", "**Hvor fort kan det gå ut?** Drenerer du en myr, kommer karbonet ut over flere tiår. Å legge det tilbake tar tusenvis av år.", "**Konklusjon:** Å verne myr er ikke å kutte utslipp, men å la være å lage nye."] },
    `### Fange og lagre

Sement lages ved å varme kalkstein, og da slipper kalken selv fra seg CO₂. Ingen vindmølle kan gjøre noe med det. I Brevik åpnet i 2025 det første store anlegget i verden som fanger CO₂ fra en sementfabrikk. Det er bygget for 400 000 tonn i året, omtrent halvparten av det fabrikken slipper ut. Gassen fraktes med skip og pumpes ned i sandstein under Nordsjøen. Karbonet går altså tilbake til det langsomme kretsløpet, det det kom fra.

400 000 tonn er knapt én prosent av de norske utslippene. Motstanderne sier at pengene ville kuttet mer andre steder, og at fangst brukes som unnskyldning for å fortsette. Tilhengerne sier at verden trenger sement uansett, og at noen må bygge det første anlegget for at det neste skal bli billigere.

### Når kretsløpet svarer

En **tilbakekobling** er at en virkning påvirker sin egen årsak. Den kan *forsterke* eller *dempe*:

- *Forsterker:* Varme tiner permafrosten. Bakterier spiser det som var frosset, og slipper ut CO₂ og metan. Det blir varmere.
- *Forsterker:* Snø smelter, og mørk mark tar opp mer sol enn hvit.
- *Demper:* Mer CO₂ gir raskere fotosyntese, så lenge plantene har nok vann og nitrogen. Husk flaskehalsen fra kapittel 2: Det plantene har minst av, bestemmer.

At havet og plantene tar halvparten av utslippene nå, betyr altså ikke at de alltid vil gjøre det. Varmt vann holder mindre gass, og tørr skog brenner.

### Hvem skal kutte?

Naturvitenskapen kan si hva hvert tonn gjør. Den kan ikke si hvem som bør ta regningen. Fire regler folk bruker, gir fire ulike svar: likt per person, mest til dem som har sluppet ut mest *før*, mest til dem som har råd, eller der det er billigst. Norge har lovet å kutte minst 55 % fra 1990 til 2030. I 2025 var nedgangen 14 %. Du kan si at det er for lite, eller at landet har gjort mye på vei som er vanskelig. Begge må i så fall forklare hvilken regel de bruker.`,
    { feil: "«Vi planter et tre for hver flyreise, så er vi like langt.»", rett: "Flybensin er karbon fra det langsomme kretsløpet. Treet holder på det i noen tiår i det raske. Brenner eller råtner det, er CO₂-en tilbake i lufta." },
    { tenk: "Ved er bioenergi. Er det klimanøytralt å hugge skog og brenne den?", svar: "Det kommer an på tiden. CO₂-en fra veden ble tatt opp mens treet vokste, og et nytt tre kan ta den opp igjen. Men i Norge tar det 60–100 år. I mellomtiden er den i lufta. Brukes avfall fra sagbruk som ellers ville råtnet, er det nær nøytralt med en gang. Hugges gammel skog bare for å brennes, tar det et århundre å nærme seg null, og leveområdene er borte." }
  ], oppg: [
    { grad: 1, sp: "Mindre inn eller mer ut?\na) solceller i stedet for kull\nb) planting av tare\nc) å fange CO₂ rett fra lufta\nd) å la en myr være", svar: "a) mindre inn\nb) mer ut\nc) mer ut\nd) mindre inn (lageret blir der det er)" },
    { grad: 2, sp: "En skog binder 1,5 tonn karbon per dekar i løpet av 30 år. Hvor mange tonn CO₂ per dekar og år er det?", svar: "$1{,}5 \\cdot \\frac{44}{12} = 5{,}5$ tonn CO₂. Per år: $\\frac{5{,}5}{30} \\approx 0{,}18$ tonn." },
    { grad: 3, sp: "Tegn en tilbakekobling med minst tre piler som forsterker en varm sommer i en skog. Forklar hvorfor den ikke fortsetter for alltid.", svar: "For eksempel: Varme → tørr skog → brann → CO₂ i lufta og svart mark som tar opp mer sol → mer varme.\nDen stopper fordi noe tar slutt eller en annen kobling tar over: Det er ikke mer å brenne, det regner, ny vegetasjon vokser og tar opp CO₂. Lokalt virker den over noen år. Globalt er hver brann liten, men mange branner kan legge seg sammen." },
    { grad: 4, sp: "En kommune kan bygge vindkraft på en myr eller på et fjell der rein beiter. Hvilke spørsmål må besvares før du kan si hva som er best for klimaet og for naturen?", svar: "Karbon: Hvor dyp er torven, hvor mye må graves, og hvor lang tid tar det før kraften har spart like mye som myra taper? Kan veiene legges utenom?\nNatur: Hvilke arter finnes på myra? Hvor viktig er fjellet for reinen, og på hvilken årstid?\nRettigheter: Reindriftssamene har vern for sin kultur. Høyesterett slo i 2021 fast at tillatelsen til vindkraft på Fosen krenket det.\nAlternativer: Finnes det områder som alt er bygget ut, eller kan strøm spares?\nEn god vurdering skiller mellom det som kan regnes ut (karbon, kraft) og det som må veies (rettigheter, arter), og velger ikke bare det minst dårlige av to dårlige uten å lete etter et tredje." },
    { grad: 5, sp: "Du har 1 milliard kroner. Fordel den på minst tre tiltak fra tabellen. Begrunn med hva de gjør med lagre og strømmer, hvor raskt og hvor lenge de virker, og hva de gjør med mangfoldet. Avslutt med den sterkeste innvendingen mot planen din.", svar: "Vurder planen med disse spørsmålene:\nHar du minst ett tiltak som stopper karbon *før* det kommer fra det langsomme kretsløpet? Bare det løser problemet varig.\nHar du brukt noe på det billigste, å la lagre ligge (myr, gammel skog)? Det gir også mest igjen for mangfoldet.\nHar du sagt når virkningen kommer? Skog hjelper mest etter 2050. En nedlagt kullovn hjelper i morgen.\nHar du tenkt på hvem som taper: bonden med myra, arbeideren i industrien?\nInnvendingen bør være ekte, for eksempel: «Pengene ville kuttet ti ganger så mye i et land som brenner kull.» Et mulig svar er at Norge også må klare sine egne mål, og at løsninger som virker her, kan brukes av andre." }
  ] },

  { navn: "Nitrogen: mangel midt i overflod", ferd: ["bi2-nitrogen"], antall: [2, 1, 1, 1, 1], inn: [
    `78 prosent av lufta er nitrogen. Hver plante står altså i et hav av det, og likevel er mangel på nitrogen noe av det vanligste en plante kan lide av. Grunnen er at atomene i N₂ er bundet sammen med en trippelbinding som nesten ingen kan bryte.

Nesten alt nitrogen i kroppen din har vært innom en bakterie eller en fabrikk.`,
    { f: nkrets(), t: "Nitrogenets kretsløp. Mikroorganismer står for alt i jorda. Planter og dyr tar bare opp det de trenger." },
    `- **Fiksering:** Noen bakterier og arkeer har enzymet nitrogenase og lager ammonium av N₂. De lever fritt eller i **rotknoller** på erter, kløver og or. Planten betaler med sukker.
- **Nedbryting** (ammonifikasjon): Døde rester og urin blir til ammonium.
- **Nitrifikasjon:** Bakterier *spiser* ammonium og lager nitrat, NO₃⁻. Det krever oksygen.
- **Denitrifikasjon:** I våt jord uten oksygen bruker andre bakterier nitrat i stedet for oksygen og sender N₂ tilbake til lufta. Noe slipper ut som **lystgass**, N₂O, som varmer rundt 270 ganger så mye som CO₂ per kilo.

Nitrat er lett å ta opp, men det sitter løst. Jord er negativt ladet, og det er nitrat også. Regner det, renner det ut.

### Skogen de hogde for å finne ut noe

Vinteren 1965 hogde forskere ved Hubbard Brook i USA ned *all* skogen i et lite dalføre, lot trærne ligge og holdt ny vekst nede med plantegift. De hadde målt vannet i bekken nedenfor på forhånd. Et likt dalføre ved siden av fikk stå.`,
    { f: hubbard(), t: "Nitrat i bekken steg til 41 og så 56 ganger det vanlige." },
    `Uten røtter til å ta opp nitratet rant det ut. Forsøket viste at det er *plantene* som holder et økosystem tett. Tenk på bekken til Aila, Mathias og Noor en gang til. Kantskogen gjør mer enn å gi skygge.

### Fabrikken som tok igjen naturen

Tidlig på 1900-tallet fant Fritz Haber ut hvordan man lager ammoniakk av N₂ og hydrogen, og Carl Bosch bygde fabrikken. Forskere har anslått at omtrent halvparten av alle mennesker spiser mat som ikke kunne vært dyrket uten. Samtidig fikserer menneskene nå rundt 210 millioner tonn nitrogen i året med gjødsel, belgvekster og forbrenning. All naturen til sammen, på land og i havet, fikserer 203. Vi har altså *doblet* et av jordas store kretsløp.

### Når vannet får for mye

I vann er det ofte ett stoff det er minst av. I innsjøer er det gjerne **fosfor**, i havet gjerne **nitrogen**. Kommer det mer, skjer **eutrofiering**:`,
    { f: flytkort([["næring\nrenner ut", "#f3e3a8"], ["alger\nblomstrer", "#cfe6d2"], ["alger dør\nog synker", "#dcd5c4"], ["bakterier\nbruker O₂", "#f0d0b0"], ["bunndyr\ndør", "#f4cfc8"]], { alt: "Næring renner ut, alger blomstrer, algene dør og synker, bakterier bruker oksygenet, og bunndyr dør" }), t: "Det er ikke algene som kveler fisken. Det er de som *spiser* algene." },
    `Oslofjorden er det tydeligste norske eksemplet. Jordbruk og avløp er de største kildene. Forskere har regnet ut at det må komme 30–40 % mindre nitrat enn i 2017–2019 for at fjorden skal bli frisk. Fra 2026 er deler av den stengt for alt fiske. Renseanleggene bygges om, og bønder lar halmen stå over vinteren så jorda ikke vaskes ut.

Fra Lindesnes og nordover til Finnmark er det en annen kilde som er størst av de menneskeskapte: **oppdrett**. Der er vannet ofte dypt og utskiftingen god, så virkningen er ikke den samme overalt. Det er enda en grunn til at noen vil samle opp avfallet fra merdene. Det er næring på feil sted.`,
    { eks: "En bonde gjødsler med 120 kg nitrogen per hektar. Kornet tar med seg 80 kg. Av resten går 60 % ut i bekken og 1 % av hele gjødselen blir til nitrogen i lystgass. Hva betyr det for vannet og for klimaet på 50 hektar?", navn: "Et regnskap for en åker", los: ["**Til overs:** $120 - 80 = 40$ kg per hektar.", "**I bekken:** $40 \\cdot 0{,}60 = 24$ kg per hektar, $24 \\cdot 50 = 1200$ kg.", "**Lystgass:** $120 \\cdot 0{,}01 = 1{,}2$ kg nitrogen per hektar, altså 60 kg på hele gården. N₂O veier $\\frac{44}{28}$ så mye: 94 kg.", "**Som CO₂:** $94 \\cdot 270 \\approx 25\\,000$ kg, altså 25 tonn CO₂-ekvivalenter.", "**Tiltak:** Del gjødslingen i to, så plantene rekker å ta den. Dekk jorda om vinteren. La en våt sone ligge mot bekken: Der gjør denitrifikasjonen nitrat om til N₂ før det når vannet."] },
    { feil: "«Planter tar opp nitrogen gjennom bladene, akkurat som CO₂.»", rett: "De kan ikke bruke N₂. De tar opp nitrat og ammonium *med røttene*." },
    { tenk: "En gartner vanner så mye at jorda står under vann. Plantene blir gule. Hvorfor kan det være nitrogenmangel, selv om hun gjødslet i går?", svar: "Uten oksygen i jorda slutter røttene å ta opp næring aktivt, for det krever ATP fra celleåndingen. Bakteriene som driver nitrifikasjon, stopper også. De som driver denitrifikasjon, får det derimot perfekt og gjør nitratet om til N₂. Resten vaskes ut. Mer gjødsel hjelper ikke. Mindre vann gjør det." }
  ], oppg: [
    { grad: 1, sp: "Hvilken prosess er det?\na) NO₃⁻ blir N₂\nb) N₂ blir NH₄⁺ i en rotknoll\nc) NH₄⁺ blir NO₃⁻\nd) protein i et dødt blad blir NH₄⁺", svar: "a) denitrifikasjon\nb) nitrogenfiksering\nc) nitrifikasjon\nd) nedbryting (ammonifikasjon)" },
    { grad: 2, sp: "Forklar hvorfor en bonde kan så kløver i enga i stedet for å kjøpe mer gjødsel.", svar: "Kløver har rotknoller med bakterier som gjør N₂ fra lufta om til ammonium. Kløveren får nitrogen, og når røtter og blader dør og brytes ned, får gresset ved siden av også av det." },
    { grad: 3, sp: "Et renseanlegg fjerner nitrogen i to tanker. I den første bobler det luft, i den andre ikke. Hva skjer i hver tank, og hvorfor må rekkefølgen være slik?", svar: "Tank 1 (med oksygen): nitrifikasjon. Ammonium fra urin blir til nitrat.\nTank 2 (uten oksygen): denitrifikasjon. Nitrat blir til N₂, som bobler opp i lufta.\nDenitrifikasjon trenger nitrat, og det finnes ikke før nitrifikasjonen har laget det. Avløp inneholder mest ammonium. (Noen anlegg pumper vannet i ring så begge kan skje flere ganger.)" },
    { grad: 4, sp: "En innsjø har for mye alger. En kommune fjerner nitrogen fra avløpet, men algene blir like mange, og det blir flere cyanobakterier. Forklar hva som kan ha skjedd, og hva de burde gjort.", svar: "I innsjøer er det ofte fosfor det er minst av i forhold til behovet. Å fjerne nitrogen hjelper da lite. Mange cyanobakterier kan i tillegg fiksere N₂ selv. Når nitrogenet blir knapt, får de en fordel framfor andre alger, og noen av dem er giftige.\nDe burde målt forholdet mellom nitrogen og fosfor først og fjernet fosfor. Det kan også ligge mye fosfor i bunnen som lekker ut når det er lite oksygen, så bedringen kan ta mange år." },
    { grad: 5, sp: "«Kunstgjødsel har reddet flere liv enn noen annen oppfinnelse.» «Kunstgjødsel er et av de største miljøproblemene i verden.» Kan begge være sanne? Drøft, og foreslå en vei videre som tar begge på alvor.", svar: "Ja. Uten fabrikklaget ammoniakk kunne trolig bare rundt halvparten av dagens mennesker fått mat. Og den samme gjødselen har doblet nitrogenet i omløp, gir døde soner i havet, lystgass og mindre artsmangfold i enger der noen få grådige planter tar over.\nPoenget er at problemet er *overskuddet*, ikke gjødselen. Noen steder i verden brukes det langt mer enn plantene tar opp. Andre steder, som i store deler av Afrika, er det for lite, og avlingene er lave.\nEn vei videre: gjødsle etter måling, bruke belgvekster i vekstskifte, bruke møkk og slam om igjen, våtmark langs bekker, mindre matsvinn og mindre kjøtt fra kraftfôr. Lage ammoniakk med fornybar strøm fjerner CO₂-utslippene fra fabrikken, men ikke avrenningen.\nEt godt svar unngår å gjøre det til enten–eller." }
  ] },
  { navn: "Laksen som bærer havet oppover", km: "KM6288 KM6303", inn: [
    `Alt renner nedover. Regn vasker næring ut av jorda, bekken fører den til elva, og elva til havet. Der synker den. Skulle det bare gått den veien, ville landet blitt tømt. Vinden tar med litt tilbake, og fjellkjedene hever gammel havbunn, men det tar millioner av år.

Noen dyr snur strømmen. Sjøfugl gjødsler øyene de hekker på. Laks svømmer opp.

### Forsøket med de døde fiskene

I mange skotske bekker kommer det nesten ikke laks lenger. En gruppe forskere spurte: Hva mister bekken, ut over fisken? De valgte ti bekker og la ut 3000 egg i hver, fra de samme 30 familiene. I fem av bekkene la de også ut det som svarer til noen få døde laks.

Et år senere var det **fem ganger så mye bunndyr** i bekkene med død laks. Ungene der vokste fortere, og flere ble store nok til å dra til havs som toåringer. Og en ting de ikke hadde ventet like tydelig: Flere *familier* overlevde. Rikelig med mat gav mer genetisk mangfold.

Se på oppsettet med øynene fra kapittel 1. Like mange egg, samme familier og fem gjentak av hver. Uten det kunne forskjellen vært at noen bekker var bedre fra før, eller at noen familier var sterkere.

### Skogen som spiser fisk

I Alaska drar bjørner laks opp på land og spiser de beste bitene. Forskere har målt nitrogen i bladene på trær langs slike elver. Omtrent en firedel av det kom fra havet. Lenger unna elva var det mindre.

Forskerne fant også et forbehold: Der det vokste mye or, betydde fisken mindre. Or har bakterier i røttene som henter nitrogen fra lufta selv.

### Er det slik i Norge også?

Ikke uten videre. Stillehavslaksene i Alaska *dør alle* etter gytingen, og de kommer i millioner. Atlantisk laks kan overleve og dra ut igjen. Et arkiv med over 200 000 laks fra 179 norske bestander viste at 3,8 % av fiskene hadde gytt før. I noen elver var det ingen, i andre 26 %.`,
    { f: elvekrets(), t: "Et regnestykke for én hunn. Vi regner med at 0,4 % av kroppen er fosfor." },
    { eks: "En hunn på 4 kg gyter 5800 egg, og 81 av dem blir smolt på 20 g. Regn med 0,4 % fosfor. Hvor mye fosfor får elva netto hvis hunnen dør der? Og hvis hun overlever, taper 40 % av vekten og drar tilbake til havet?", navn: "Giver eller tyv?", los: ["**Inn:** $4000 \\cdot 0{,}004 = 16$ g.", "**Ut med smolten:** $81 \\cdot 20 = 1620$ g fisk, og $1620 \\cdot 0{,}004 \\approx 6{,}5$ g.", "**Dør hun:** $16 - 6{,}5 = 9{,}5$ g i pluss.", "**Overlever hun:** Hun veier $4000 \\cdot 0{,}6 = 2400$ g og tar med $2400 \\cdot 0{,}004 = 9{,}6$ g. Elva får $16 - 6{,}5 - 9{,}6 \\approx 0$ g.", "**Tolk:** Den samme fisken kan være en gave eller et nullspill. Er det mange smolt og få voksne, kan laks til og med *tappe* elva. Det er målt i Newfoundland.", "**Hva mangler?** Egg som blir spist, hanner og fisk som blir tatt av fiskere eller oter. Modellen viser hva som avgjør, ikke hva svaret er i en bestemt elv."] },
    `Hanner dør oftere enn hunner etter gytingen, og i små bekker blir de fleste døde liggende der. I næringsfattige elver på fjell med tynt jordlag kan selv noen få gram bety noe for det første leddet: algene på steinene.

### Tiltak for en elv

Å legge ut fiskerester eller gjødsel i elver er prøvd. Det kan virke der elva er *fattigere enn før*. Det er galt der elva får for mye fra jorder og avløp. Det er også en risiko for å spre sykdom. Forskerne i Skottland skrev selv at det gjenstår å vise at fordelen varer hele livet til fisken.

Det beste tiltaket er det enkleste: nok gytefisk. Da kommer næringen gratis, til rett tid og på rett sted. Et gytebestandsmål er altså ikke bare et mål for egg. Det er også et mål for hvor mye hav elva skal få.`,
    { tab: [["Hva gjør vi?", "Hva skjer med kretsløpet?", "Tiltak"], ["hogger kantskog", "nitrat og jord renner ut, bekken blir varm", "ti meter med trær får stå"], ["bygger demning", "grus, blader og fisk stopper", "fisketrapp, slippe vann"], ["fisker for hardt", "mindre næring oppover", "gytebestandsmål"], ["gjødsler for mye", "alger, mindre oksygen", "måling, våtmark, fangvekster"], ["åpne merder", "næring fra åkrer langt borte havner i fjorden", "samle opp slam"]], t: "Fem inngrep og hva som kan gjøres." },
    { feil: "«Laks gjødsler alltid elva den kommer til.»", rett: "Den tar med næring opp, og smolten tar med næring ned. Hva som er størst, kommer an på hvor mange som gyter, og hvor mange som dør der." },
    { tenk: "Når du renser laks ved elva, bør du kaste innvollene i vannet eller ta dem med hjem?", svar: "For kretsløpet er det bra om næringen blir igjen i elva. Men fisken kan ha sykdom eller parasitter, og én stor haug på ett sted gir bare lite oksygen og lukt. Mange elver har egne regler om det, og de må følges. Aldri ta med rester til en *annen* elv. Tenk på *Gyrodactylus* i kapittel 7." }
  ], oppg: [
    { grad: 1, sp: "Hvilken vei går næringen?\na) smolt som vandrer ut\nb) måker som hekker på en holme\nc) regn på et pløyd jorde\nd) laks som gyter og dør", svar: "a) fra elv til hav\nb) fra hav til land\nc) fra land til vann\nd) fra hav til elv" },
    { grad: 2, sp: "En elv får 300 gytefisk på i snitt 5 kg. Halvparten dør i elva. Hvor mange kilo fosfor er det, med 0,4 %?", svar: "$150 \\cdot 5 = 750$ kg fisk. $750 \\cdot 0{,}004 = 3$ kg fosfor." },
    { grad: 3, sp: "I det skotske forsøket var eggene fra de samme 30 familiene i alle bekkene. Forklar hva forskerne ikke kunne ha konkludert med hvis hver bekk hadde fått egg fra sine egne lokale fisk.", svar: "Da kunne forskjellen i vekst og overlevelse kommet av gener i stedet for næring: Fisk fra noen bekker kunne vokst raskere uansett. De kunne heller ikke målt hvor mange familier som overlevde, på en måte som kunne sammenlignes. Med samme familier overalt er behandlingen den eneste planlagte forskjellen." },
    { grad: 4, sp: "En grunneier foreslår å kjøpe slakteavfall fra et oppdrettsanlegg og legge det i elva for å hjelpe laksen. Gi et faglig råd med minst fire punkter.", svar: "1. Er elva næringsfattig? Mål fosfor og bunndyr først. Får den alt næring fra jorder, gjør det skade.\n2. Smitte: Oppdrettsfisk kan ha virus, bakterier og parasitter. Avfall skal ikke ut i elver, og det krever uansett tillatelse.\n3. Er det mat som bremser bestanden? Er det for få gytefisk, for høy temperatur eller lus i fjorden, hjelper ikke gjødsel.\n4. Mye på ett sted bruker opp oksygenet.\n5. Alternativ: færre fangede hunner, mer kantskog og åpne gytebekker gir det samme uten risiko.\nRåd: nei til slakteavfall. Start med måling og med flere gytefisk." },
    { grad: 5, sp: "Bestanden i en elv har gått fra 2000 til 400 gytefisk. Lag en årsakskjede der tapet av næring gjør at bestanden fortsetter å synke. Foreslå så hvordan du kunne undersøkt om det er dette som skjer, og ikke noe annet.", svar: "Kjede: færre gytefisk → mindre næring fra havet → færre alger og bunndyr → smolten vokser saktere, blir eldre og færre → færre voksne kommer tilbake → enda færre gytefisk. Det er en forsterkende tilbakekobling.\nMotkrefter: Når det er færre unger, får hver av dem mer plass og mat (tetthetsavhengighet). De to virker hver sin vei.\nUndersøkelse: Mål bunndyr og størrelse på smolt før og nå, for eksempel med gamle skjell. Er smolten blitt *mindre* selv om den er sjeldnere, taler det for næringsmangel. Er den blitt større, er det nok mat, og årsaken ligger et annet sted, for eksempel i havet. Et forsøk i flere sideelver, der halvparten får tilført næring og valget er tilfeldig, ville vært sterkest. Følg dem i minst en smoltgenerasjon." }
  ] },

  { navn: "Test deg selv", km: "KM6288 KM6303", inn: [
    `Lukk boka først. Tegn karbonkretsløpet og nitrogenkretsløpet fra hukommelsen på hvert sitt ark. Sett navn på pilene, ikke bare på boksene. Pilene er prosesser, og det er prosessene du får poeng for.`,
    { tab: [["Når du ser …", "tenk …"], ["prosent videre til neste nivå", "del på det som var *før*, ikke på det første"], ["tonn karbon og tonn CO₂", "gange eller dele med $\\frac{44}{12}$"], ["«stiger fortsatt»", "er det strømmen eller lageret?"], ["alger i innsjø", "fosfor først, så nitrogen"], ["våt jord uten oksygen", "denitrifikasjon, lystgass, torv"], ["gift i topprovdyr", "biomagnifikasjon"], ["«tiltaket kutter utslipp»", "mindre inn eller mer ut, og hvor lenge?"]], t: "Hva ordene i oppgaven forteller deg." },
    { eks: "I en fjord produserer alger 200 g karbon per m² i året. Algene inneholder karbon og nitrogen i forholdet 106 : 16, regnet i atomer. Et anlegg slipper ut 12 tonn nitrogen i året til et område på 2 km². Hvor stor del av algenes behov er det?", navn: "To kretsløp i ett regnestykke", los: ["**Fra atomer til gram:** 106 karbonatomer veier $106 \\cdot 12 = 1272$, og 16 nitrogenatomer veier $16 \\cdot 14 = 224$. Forholdet i masse er $\\frac{1272}{224} \\approx 5{,}7$.", "**Behov:** $\\frac{200}{5{,}7} \\approx 35$ g nitrogen per m² i året.", "**Utslipp:** $\\frac{12\\,000\\,000 \\text{ g}}{2\\,000\\,000 \\text{ m}^2} = 6$ g per m².", "**Andel:** $\\frac{6}{35} \\approx 17\\,\\%$.", "**Drøft:** Det høres mye ut, men algene bruker det samme nitrogenet flere ganger i løpet av året, og strøm fører mye av det bort. I en grunn og stille poll kan det være for mye, i en dyp fjord med god utskifting merkes det kanskje ikke. Mål oksygen ved bunnen før du konkluderer."] },
    `### Å drøfte et tiltak

Eksamen spør ofte om menneskelig påvirkning. Mange skriver en liste. En drøfting har en rekkefølge:

1. **Hvilken strøm eller hvilket lager** endrer mennesker? Bruk navnet på prosessen.
2. **Hva fører det til**, ledd for ledd?
3. **Hva kan gjøres**, og hvilket ledd virker det på?
4. **Hva koster det**, og for hvem?
5. **Hvor sikkert** er det vi vet?

Skriv for eksempel: «Fangvekster tar opp nitrat om høsten. Da er det mindre igjen til å renne ut (1–3). Bonden må kjøpe frø og så en gang til (4). Virkningen er målt på forsøksfelt, men varierer med nedbøren (5).» Fire setninger, og alt er med.

### Konvolutten: hva den spiste

Skjellet i konvolutten har fortalt om alder, slekt og gener. Men bokstavene i DNA sier ingenting om hvor fisken har *vært*. Det gjør atomene.

Du er laget av det du spiser. Det er ikke en talemåte. Et skjell vokser i ringer, og hver ring er bygget av maten fisken fikk akkurat da. Karbon finnes som ¹²C og ¹³C, nitrogen som ¹⁴N og ¹⁵N. Det er de samme stoffene, bare litt ulik vekt. Forholdet mellom dem forandrer seg med temperatur og for hvert ledd i kjeden, og det blir stående i skjellet.`,
    { f: isofig(), t: "Prinsippet, tegnet uten tall. En ring i skjellet blir ett punkt i et slikt diagram." },
    `Britiske forskere tok fram over 500 gamle skjell fra arkivene og målte karbonet i den ytterste sonen. De sammenlignet med temperaturen i havet år for år. Fisken fra elva Frome i sør så ut til å ha beitet ved Island. Fisken fra elver nordøst i England hadde vært nærmere Norskehavet. Ingen hadde fulgt etter dem. Skjellene hadde ligget i skuffer i tiår, samlet av folk som ville vite alderen på fisken.

I sentrum av skjellet vårt er karbonet fra en bekk: fra døgnfluer som spiste blader fra et tre på bredden. Ytterst er det fra havet: krill og småfisk, som levde av alger, som tok opp CO₂ som var løst i vannet. Noe av det kom fra lufta over en by. Fra 1998 til i dag har vi brent så mye gammelt karbon at andelen ¹³C i havet har sunket målbart. Et skjell fra 1998 skiller seg derfor litt fra et fra i år, selv om fisken levde på samme måte. Forskerne må korrigere for det. Vi har skrevet oss inn i laksen.`,
    { tab: [["En art", "En stamme", "Et sted"], ["Laksen binder hav og elv sammen. Få andre arter gjør det.", "Laks fra ulike elver beiter på ulike steder i havet.", "Atomene er fra bekken innerst og havet ytterst. Elva lager den neste av den forrige."]], t: "Tre svar, etter kapittel 9." },
    `Nå er skjellet lest så langt faget rekker: ringer, gener, slekt, hav. Bare én ting gjenstår. Kan det du har lært, brukes på en dag da ingen sier deg hvilket kapittel oppgaven kommer fra?`
  ], oppg: [
    { grad: 1, sp: "Hvilket ord passer?\na) BPP minus celleånding\nb) lager som tar opp mer karbon enn det slipper ut\nc) gift som blir sterkere for hvert ledd\nd) bakterier i røttene på or", svar: "a) netto primærproduksjon\nb) karbonsluk\nc) biomagnifikasjon (stoffet *hoper seg opp*)\nd) nitrogenfikserende bakterier" },
    { grad: 2, sp: "En bit torv på 1 m² og 2 m dybde veier 200 kg tørr. Halvparten er karbon. Hvor mye CO₂ blir det hvis alt brytes ned?", svar: "$200 \\cdot 0{,}5 = 100$ kg karbon. $100 \\cdot \\frac{44}{12} \\approx 367$ kg CO₂, fra én eneste kvadratmeter." },
    { grad: 3, sp: "Andelen ¹⁵N øker med rundt 3,4 promille for hvert trofisk nivå. Planteetende dyreplankton (nivå 2) har 5,0 promille. En laks har 10,1. Hvilket nivå er den på? Hva betyr det at svaret ikke er et helt tall?", svar: "$\\frac{10{,}1 - 5{,}0}{3{,}4} = 1{,}5$ nivåer over dyreplanktonet: $2 + 1{,}5 = 3{,}5$.\nLaksen spiser både dyreplankton og krill (nivå 2 til 3) og småfisk (nivå 3). Tallet er et *snitt* over maten den har spist mens den ringen vokste." },
    { grad: 4, sp: "Finn feilene i denne teksten: «Planter tar opp karbon og nitrogen fra lufta og gjør dem til energi. Når dyr spiser dem, går 10 % av karbonet videre og resten forsvinner. Bakterier i jorda gjør så nitratet om til energi igjen.»", svar: "1. Planter tar CO₂ fra lufta, men nitrogen som nitrat og ammonium fra jorda.\n2. Atomer blir ikke til energi. Energien kommer fra *lyset* og bindes i stoffene.\n3. Det er *energi* som ofte går videre med omtrent 10 %. Karbonet forsvinner ikke. Det puster dyrene ut som CO₂, eller det går til nedbryterne.\n4. Bakteriene gjør nitrat om til N₂ (denitrifikasjon). De får energi av å bryte ned stoffer med nitrat i stedet for oksygen, men nitratet blir ikke til energi.\nEn bedre tekst holder de to fra hverandre: Energi strømmer gjennom, stoff går rundt." },
    { grad: 5, sp: "Velg ett inngrep: demning, åpne merder, flatehogst eller drenering av myr. Forklar hvordan det påvirker energistrømmen *og* både karbon- og nitrogenkretsløpet. Vurder ett tiltak med de fem punktene i kapitlet.", svar: "Eksempel, drenering av myr:\nEnergi: Produksjonen kan øke fordi det kan vokse skog eller gras, men mye av energien som lå lagret i torv, brukes nå av nedbryterne.\nKarbon: Oksygen slipper til, celleåndingen i jorda øker, og CO₂ strømmer ut. Metanutslippet går ned. Over tid blir det likevel et stort tap av karbon.\nNitrogen: Når torven brytes ned, frigjøres ammonium som blir til nitrat. Noe blir til lystgass, noe renner ut i bekken.\nTiltak: plugge grøftene. (1) Vannstanden stiger, og oksygenet går ned. (2) Nedbrytingen bremser, torvmose kommer tilbake. (3) Det virker på karbonlageret først. (4) Grunneieren mister areal og bør få betalt. (5) Vi vet sikkert at CO₂-tapet går ned. Mer usikkert er hvor mye metan som slippes ut de første årene.\nAndre valg godtas når alle tre delene er med og prosessene har rett navn." }
  ] }
  ],
  samf: flytkort([["sol", "#f3e3a8"], ["planter", "#cfe6d2"], ["dyr", "#f0d0b0"], ["nedbrytere", "#dcd5c4"], ["varme", "#f4cfc8"]], { alt: "Sol, planter, dyr, nedbrytere, varme" }),
  sam: [
    "Energi strømmer gjennom og blir til varme. Stoff går rundt.",
    "NPP = BPP − celleånding. Ofte går rundt 10 % av energien videre til neste trofiske nivå.",
    "Stoffer som ikke skilles ut, hoper seg opp i topprovdyr: biomagnifikasjon.",
    "Vi flytter karbon fra det langsomme kretsløpet til det raske. Knapt halvparten blir i lufta, resten tar hav og land.",
    "Utslipp er en strøm, lufta er et lager. Lageret øker så lenge det går mer inn enn ut.",
    "Nitrogen: fiksering, opptak, nedbryting, nitrifikasjon (med O₂), denitrifikasjon (uten O₂).",
    "Mennesker har doblet mengden nitrogen som fikseres. Overskuddet gir eutrofiering og lystgass.",
    "Et tiltak vurderes etter hvilken strøm eller hvilket lager det endrer, hvor lenge, og hvem som betaler.",
    "Laks kan føre næring fra hav til elv. Isotoper i skjellene viser hvor den har spist."
  ] }
]];
}
