/* Mat og helse 7, kapittel 5: Bruk det dere har (torsdag ettermiddag). Rammen, tallene og tegnesakene står i mathelse-7.js. */
{
const { S, SNO, VARM, ROD, GRONN, BLA, ORA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, klipp, byste, PERM, HAND, tavle } = BOKER["mathelse-7"].v;
const tape = (x, y, t) => R(x - 48, y - 15, 96, 22, "#fff3c4", 2, 1.6) + TX(x, y + 1, t, { ...HAND, s: 18 });
// Restebordet: alt som sto i kjøleskapet, i bokser med lapp på
const restebord = () => { const l = [[F.mat("ris", { b: 120, skygge: false }), "ris, ons"], [F.mat("kyllinglar", { b: 120, skygge: false }), "kylling, ons"], [F.mat("potet", { b: 120, skygge: false }), "potet, ons"], [F.mat("hodekal", { b: 120, skygge: false }), "kål, tirs"], [F.mat("gulrot", { b: 120, skygge: false }), "gulrot, ons"], [F.mat("grovbrod", { b: 120, skygge: false }), "brød, man"]];
  return fig(640, 300, flate(0, 0, 640, 300, ["#dfeaf4", "#f3e8d3"], 14) + R(30, 22, 580, 100, "#fff", 8, 2) + seri(14, i => strek(`M${50 + i * 42} 24V120`, "#e4ebf2", 1.4)) + ["sander", "kaia", "torgeir", "emre", "ylva", "biret"].map((n, i) => byste(n, 74 + i * 99, 92, .92)).join("") + R(0, 160, 640, 140, "#c99b66", 0, 0) + R(0, 154, 640, 13, "#dcb27c", 0, 2) + l.map(([m, t], i) => { const x = 70 + i * 100; return R(x - 46, 196, 92, 62, "#eaf4fb", 8, 2.2) + inn(m, x - 34, 178, 68, 56) + tape(x, 250, t); }).join(""), "Laget og Torgeir står bak et bord med rester i bokser: ris, kylling, potet, kål, gulrot og brød", 600); };
// Permen med fjorten netter. Skrevet for hånd
const DAG = { ma: "mandag", ti: "tirsdag", on: "onsdag", to: "torsdag", fr: "fredag", lø: "lørdag", sø: "søndag" };
const perm = () => fig(640, 372, R(0, 0, 640, 372, "#7d2f2a", 12, 2.6) + [0, 1].map(s => { const x = 14 + s * 310; return R(x, 12, 302, 348, "#fffdf4", 5, 1.8) + TX(x + 151, 42, `Uke ${9 + s}`, { ...HAND, s: 27, v: 700, f: ROD }) + TX(x + 16, 70, "natt til", { s: 16, a: "start", v: 600 }) + TX(x + 116, 70, "ute", { s: 16, a: "start", v: 600 }) + TX(x + 286, 70, "+1", { s: 16, a: "end", v: 600 }) + PERM.filter(q => q.uke === 9 + s).map((q, i) => { const y = 102 + i * 38; return strek(`M${x + 12} ${y + 10}H${x + 290}`, "#cfd9e6", 1.5) + TX(x + 16, y, DAG[q.d], { ...HAND, s: 22, a: "start", f: "#22356b" }) + TX(x + 116, y, q.v === "s" ? `snø ${q.cm} cm` : q.v === "v" ? "klart, storm" : "klart", { ...HAND, s: 22, a: "start", f: "#22356b" }) + TX(x + 286, y, q.tom ? "tom" : "urørt", { ...HAND, s: 22, a: "end", f: q.tom ? "#1f7a4a" : ROD, v: 700 }); }).join(""); }).join("") + [90, 186, 282].map(y => R(306, y, 28, 14, "#b9c3cf", 7, 2)).join(""), "En åpen perm med fjorten netter. " + PERM.map(q => `Uke ${q.uke}, natt til ${DAG[q.d]}: ${q.v === "s" ? `snø ${q.cm} cm` : q.v === "v" ? "klart, storm" : "klart"}, ${q.tom ? "tom" : "urørt"}.`).join(" "), 640);
// Lappen til den førtiførste
const lapp = () => fig(560, 330, flate(0, 0, 560, 330, ["#dcc39b", "#c9aa7a"], 14) + G(280, 166, 1, `<g transform="rotate(-1.6)">` + P("M-226 -142H226V120L200 146H-226Z", "#fffdf4", 2.2) + P("M226 120H200V146Z", "#e6dfc6", 2) + ["Hei, du som spiser hos oss!", "Vi vet ikke hvem du er, men det er dekket til deg.", "Fredag klokka 13 spiser vi sammen.", "1. Hva tåler du ikke?", "2. Kommer du?"].map((t, i) => TX(-200, -100 + i * 40, t, { ...HAND, s: i ? 20 : 26, a: "start", f: "#22356b" })).join("") + TX(-200, 116, "Hilsen kjøkkenlaget (og Torgeir)", { ...HAND, s: 22, a: "start", f: "#22356b" }) + strek("M20 28H200M-50 66H200", "#8fa0c0", 2, 'stroke-dasharray="3 5"') + `</g>`), "En lapp skrevet for hånd: Hei, du som spiser hos oss! Vi vet ikke hvem du er, men det er dekket til deg. Fredag klokka 13 spiser vi sammen. 1. Hva tåler du ikke? 2. Kommer du? Hilsen kjøkkenlaget og Torgeir", 520);
// To stolper: bare kjøtt mot halvt om halvt
const halvt = () => fig(600, 220, flate(0, 0, 600, 220, ["#fbf4e6", "#f5e8cf"], 12) + [["bare storfe", [[14.2, "#a8573a", "600 g storfe: 14,2 kg"]], 60], ["halvt om halvt", [[7.1, "#a8573a", "300 g storfe: 7,1"], [.24, "#e0a93a", ""]], 132]].map(([n, l, y]) => { let x = 156; return TX(146, y + 28, n, { s: 18, a: "end" }) + l.map(([v, f, t]) => { const b = v * 29, u = R(x, y, b, 44, f, 3, 2) + (t ? TX(x + b / 2, y + 28, t, { s: 17, f: "#fff" }) : ""); x += b; return u; }).join(""); }).join("") + TX(156, 38, "kilo klimagass i maten til fire", { s: 18, a: "start", v: 600 }) + TX(376, 150, "120 g tørre linser:", { s: 17, a: "start", v: 600 }) + TX(376, 172, "0,2 kg", { s: 17, a: "start" }), "To stolper. Bare storfe gir 14,2 kilo klimagass. Halvt om halvt gir 7,1 kilo fra storfe og 0,2 kilo fra linser", 580);

BOKER["mathelse-7"].mer = [...(BOKER["mathelse-7"].mer || []), () => [
{ navn: "Bruk det dere har", f: restebord(),
  laer: ["forklare hva som gjør mat bærekraftig, og veie flere hensyn mot hverandre", "måle matsvinn og finne ut hvorfor det oppstår", "handle det dere trenger, og ikke mer", "lage et nytt måltid av rester på en trygg måte"],
  inn: [`Klokka er halv ett når laget kommer tilbake fra butikken. Kvitteringen er lang som et skjerf.`,
    { f: F.kvittering([["Poteter 10 kg", 160], ["Løk og røtter", 260], ["Kål, purre, agurk", 295], ["Bønner, frø, fett", 160], ["Egg", 315], ["Frosne bær 5 kg", 450], ["Epler 10 kg", 250], ["Mel og gryn", 220], ["Melk, plantedrikk", 380], ["Brød og pålegg", 440], ["Rapsolje", 90], ["Soyasaus u/gluten", 80]], { butikk: "Fjordhandel", dato: "torsdag" }), side: true },
    `«3 100», sier Emre. «Vi hadde 3 600. Da har vi 500 igjen.»

«Og middag for førtién klokka seks», sier Torgeir. «Den har dere ikke kjøpt noe til.»

De ser på kvitteringen. Han har rett. Alt i posene er til frokosten og festmåltidet på fredag.

Torgeir åpner kjøleskapet med den friske hånda. Der står det elleve bokser med lapp på. *Ris, onsdag. Kylling, onsdag. Kål, tirsdag.*

«Middag», sier han.`],
  del: [
  { navn: "Mat for dem som kommer etter", ferd: ["mh7-barekraftig"], km: "KM13625 KM13629", antall: [1, 1, 1, 1, 1], inn: [
    `Mat er **bærekraftig** når vi kan spise den i dag uten å gjøre det vanskeligere for dem som skal spise om femti år. Da må tre ting stemme: naturen må tåle det, folk må ha det bra, og økonomien må gå rundt. Glemmer du én av dem, holder ikke de to andre lenge.`,
    { tab: [["Del", "Spørsmål du kan stille", "Eksempel fra Skarvøra"], ["natur", "Hva gjør maten med klima, vann, jord og dyr?", "Tas det opp mer torsk enn det blir ny?"], ["folk", "Har de som lager den, det bra?", "Er arbeidet på fiskemottaket trygt og betalt?"], ["økonomi", "Kan noen leve av det? Har vi råd?", "Klarer leirskolen 75 kroner per dag?"]], t: "Tre deler som må henge sammen." },
    `### Klimagass i tall

All mat gir noe **klimagass**, som regnes i kilo CO₂. Forskjellene er store. Kuer og sauer er **drøvtyggere**. Når de tygger maten sin om igjen, raper de **metan**, en gass som varmer mye. Planter slipper å gå veien om et dyr.`,
    { f: F.soyler([["lam", 33.9], ["storfe", 23.7], ["ost", 16.5], ["laks", 8.2], ["svin", 6.4], ["kylling", 5.5], ["ris", 4.5], ["egg", 4.3], ["torsk", 2.9], ["linser", 2.0], ["korn", 1.9], ["grønt", 1.1], ["potet", .5]], { over: true, b: 620 }), t: "Kilo klimagass per kilo mat. «Grønt» er grønnsaker, og «korn» er mel, gryn og brød. Tallene er anslag fra 2021 for det vi spiser i Norge (ris og potet: hele verden). Andre undersøkelser gir litt andre svar." },
    { f: F.oppskrift({ tittel: "Halvt om halvt-kaker", porsjoner: 4, tid: "45 min", voksen: "ved komfyren", ting: [[1.5, "dl", "røde linser"], [3, "dl", "vann"], [300, "g", "kjøttdeig av storfe"], [1, "stk.", "løk, finhakket"], [1, "stk.", "egg"], [1, "dl", "havregryn"], [1, "ts", "salt"], [1, "ts", "paprikapulver"], [2, "ss", "rapsolje"]], utstyr: ["kjele", "bolle", "stekepanne", "steketermometer"], steg: ["Kok linsene i vannet i 12–15 minutter, til vannet er borte. Rør på slutten, så de ikke svir seg. Avkjøl.", "Bland alt unntatt oljen. Bruk hendene, men ikke elt lenge.", "La deigen hvile i 10 minutter, så gryna suger til seg væske.", "Form 8 kaker med våte hender.", "Stek på middels varme i 4–5 minutter på hver side. Midten skal være 75 grader."], tips: "Server med poteter og syltet rødløk, eller i brød." }) },
    "**Slik vet du at de er ferdige:** 75 grader midt i den tykkeste kaka.\n\n**Dette lærer kakene deg:** Å bytte ut *halvparten* er ofte lettere enn å bytte ut alt. Linsene holder på saften, så kakene blir mykere enn med bare kjøtt. Faller de fra hverandre? Da var linsene for våte. Ha i en skje gryn til.",
    { f: halvt(), t: "Kakene over mot kaker med bare storfekjøtt. Klimagassen blir nesten halvert." },
    `### Hvor langt har den reist?

Mange tror at frakten betyr mest. For det meste av maten er den under en tidel av klimaavtrykket. Det kommer an på *hvordan* den reiser.`,
    { tab: [["Frakt", "Gram klimagass for ett tonn i én kilometer"], ["skip", "10"], ["tog", "50"], ["lastebil", "200"], ["fly", "1 130"]], t: "Et skip er tregt, men tar tusenvis av tonn på én gang." },
    { eks: "En kilo bananer reiser 10 000 km med skip. Hvor mye klimagass gir reisen? Hva om de fløy?", los: ["1 kg er 0,001 tonn.", "Skip: 0,001 · 10 000 · 10 g = 100 g.", "Fly: 0,001 · 10 000 · 1 130 g = 11 300 g = 11,3 kg.", "Med skip er reisen en liten sak. Med fly ville den vært verre enn en kilo kylling."], navn: "Eksempel: bananen på båttur" },
    `### Når hensynene krangler

Sau på beite gir mye metan. Men sauene spiser gras i bratte lier der det aldri kan vokse korn, og de holder landskapet åpent. Laks gir mye mat og mange arbeidsplasser, men lakselus skader villaksen. Økologisk dyrking bruker ikke kunstgjødsel og nesten ingen sprøytemidler, men trenger ofte mer jord til like mye mat.

Finnes det et svar uten baksider? Sjelden. Da må du **drøfte**: Hva veier tyngst her, og hvorfor?`,
    { feil: "Mange tror at de må slutte med noe for at det skal nytte.", rett: "Små endringer teller når mange gjør dem. Bytt halve kjøttdeigen med linser, velg kål og rot om vinteren, og spis opp det du har. Det siste sparer både klima, arbeid og penger." }
  ], oppg: [
    { grad: 1, sp: "Hører spørsmålet til natur, folk eller økonomi?\na) Får kakaobonden nok betalt?\nb) Blir det mindre plass til ville dyr?\nc) Har kommunen råd til skolematen?", svar: "a) folk (og økonomi)  b) natur  c) økonomi" },
    { grad: 2, sp: "Bruk søylene. Hvor mye klimagass gir en halv kilo av hver av disse?\na) storfekjøtt\nb) torsk\nc) linser", svar: "a) 0,5 · 23,7 = 11,85 kg  b) 0,5 · 2,9 = 1,45 kg  c) 0,5 · 2,0 = 1 kg" },
    { grad: 3, sp: "Skoleklassen din lager Halvt om halvt-kaker til 28 personer.\na) Hvor mange ganger må oppskriften ganges?\nb) Omtrent hvor mye klimagass sparer dere sammenlignet med bare storfekjøtt?", svar: "a) 28 : 4 = 7 ganger  b) 14,2 − 7,35 = 6,85 kg for fire. 7 · 6,85 ≈ 48 kg." },
    { grad: 4, sp: "Lag en vintermiddag for fire av råvarer som kan være dyrket eller fisket i Norge. Skriv to grunner til at den er bærekraftig, og én ting du er usikker på.", svar: "For eksempel ovnsbakt torsk med poteter, kålrot og gulrot. Grunner: rotgrønnsaker kan lagres hele vinteren, og torsk gir lite klimagass. Usikker på: om fisket er bærekraftig akkurat nå, eller om den er sendt til et annet land for å bli skåret opp.", linjer: 5 },
    { grad: 5, sp: "Drøft: «Vi bør ikke spise lam, for det gir mest klimagass.» Skriv minst to argumenter for og to mot.", svar: "For: Lam gir over 30 kg klimagass per kilo, mange ganger mer enn bønner. Vi har nok andre proteinkilder. Mot: Sauer bruker beite som ikke kan bli åker, de holder landskapet åpent, bygdene får arbeid, og lam er en viktig tradisjon. En mulig konklusjon er å spise det sjeldnere, men ikke aldri.", linjer: 6, bred: true }
  ] },
  { navn: "Hva havner i bøtta?", ferd: ["mh7-forbruk"], km: "KM13631", antall: [1, 1, 1, 1, 1], inn: [
    `Under vasken på Skarvøra står det en gul bøtte med vekt under. Torgeir veier den hver kveld og skriver tallet i en perm.

**Matsvinn** er mat som kunne vært spist, men som blir kastet. Eggeskall, bein og løkskall er matavfall, men ikke svinn. I Norge ble det i 2024 rundt **73 kilo** matsvinn på hver person, når alt fra gården til middagsbordet regnes med. Nesten halvparten ble kastet hjemme. Resten kom fra fabrikker, gårder, butikker, kantiner og restauranter.`,
    { f: F.soyler([["hjemme", 35], ["fabrikker", 13], ["gårder", 10], ["butikker", 8]], { over: true }), t: "Kilo matsvinn per person i Norge, regnet sammen for 2024. De siste 7 kiloene kommer fra kantiner, hoteller, fiskeindustri og grossister." },
    { tab: [["Mandag til onsdag", "Gram", "Hvorfor?", "Neste gang"], ["brød og skalker", "1 800", "kuttet for mye", "skjær litt etter litt"], ["kokte poteter", "1 400", "kokt for mange", "spar dem til i morgen"], ["melk i glass", "900", "helt fulle glass", "små glass, fyll på"], ["kålsalat", "500", "for store porsjoner", "gå heller to ganger"], ["pålegg", "300", "sto framme lenge", "små skåler"], ["**til sammen**", "**4 900**", "", ""]], t: "Svinnloggen for 40 personer i tre dager." },
    { eks: "Hvor mye svinn er det per person per dag? Hva blir det på et skoleår med 190 dager?", los: ["40 personer i 3 dager er 120 persondager.", "4 900 g : 120 ≈ **41 g** per person per dag.", "41 g · 190 = 7 790 g, altså nesten **8 kilo** på et skoleår.", "Halverer de svinnet fra brødet, blir tallet 900 g lavere på tre dager."], navn: "Eksempel: 41 gram høres lite ut" },
    `Se på kolonnen «Hvorfor?». Der står nesten aldri at maten var dårlig. Den ble laget i for stor mengde, glemt eller tatt på tallerkenen uten å tenke. Det kan man gjøre noe med. Uten loggen hadde ingen trodd at brød var verst.

### Trenger − har = kjøp

Det meste av svinnet begynner i butikken. Et godt innkjøp har tre steg: **Se** hva dere har. **Planlegg** noen middager, gjerne to som bruker den samme varen. **Skriv** bare opp det som mangler.`,
    { tab: [["Vare", "Trenger", "Har", "Kjøp"], ["egg", "18", "7", "11"], ["gulrøtter", "1,5 kg", "0,9 kg", "0,6 kg"], ["melk", "2 l", "3 dl", "1,7 l"], ["løk", "6", "8", "0"]], t: "En liste for tre dager." },
    `Når varene er i hus, gjelder **gammelt fram, nytt bak**. En egen «spis meg først»-hylle hjelper mye. Dessuten har alle matvarer et sted de trives: brød blir fortere tørt i kjøleskapet, tomater mister smak, og gulrøtter holder lenge i en pose i grønnsaksskuffen.

I 2025 vedtok Stortinget en lov mot matsvinn. Den er laget for bedrifter, som butikker og fabrikker, og ikke for folk hjemme. Hjemme bestemmer du og de du bor med selv.`,
    { f: F.oppskrift({ tittel: "Ovnsomelett «Tøm skuffen»", tid: "15 min + 25 min i ovnen", ovn: "200 °C", voksen: "ved ovnen", bilde: F.rett("omelett", { b: 180, alt: "En omelett med grønnsaker" }), ting: [[8, "stk.", "egg"], [2, "dl", "melk eller havredrikk"], [0.5, "ts", "salt"], [3, "stk.", "kokte poteter fra i går"], [300, "g", "grønnsaker som må brukes"], [1, "dl", "revet ost (eller 2 ss hakkede urter)"], [1, "ss", "rapsolje"]], utstyr: ["ildfast form, ca. 20 x 30 cm", "bolle", "visp"], steg: ["Sett ovnen på 200 grader. Pensle formen med oljen.", "Skjær poteter og grønnsaker i små biter. Harde grønnsaker, som gulrot, skal rives eller kokes først.", "Fordel bitene i formen.", "Visp egg, melk og salt. Hell det over, og strø på ost.", "Stek midt i ovnen i 25 minutter. La omeletten hvile i 5 minutter."] }) },
    "**Slik vet du at den er ferdig:** Midten dirrer som gelé, men renner ikke når du rister forsiktig.\n\n**Dette lærer omeletten deg:** En oppskrift kan være en *ramme*. Egg og melk er fast, og resten er det som finnes. Blir det vann i bunnen, var det for mange våte grønnsaker, som tomat og squash.",
    `### Permen

Emre blar bakover i svinnpermen for å se om forrige uke var like ille. Så stopper han.

Torgeir har skrevet opp været også. «Kjøleskapet i bislaget blir påvirket av kulda», sier han. «Jeg må vite hvor kaldt det har vært.» Og helt til høyre på hver linje står det hva som skjedde med den ekstra tallerkenen. For ble den ikke spist, var jo det også svinn.`,
    { f: perm(), t: "Fjorten netter, skrevet av Torgeir." },
    { tenk: "Les permen før du blar videre. Lag en tabell med to rader (snø, ikke snø) og to kolonner (tom, urørt), og tell. Hva ser du? Er det noe som ikke passer?", svar: "Snø: 8 tomme, 0 urørte. Ikke snø: 1 tom, 5 urørte. Den som kommer, kommer når det har snødd. Den ene natta som ikke passer, var det klart, men storm.", linjer: 4 },
    `«Hver eneste gang det snør», sier Emre. «Åtte av åtte.»

«Og når det er klart, kommer ingen», sier Biret. «Bortsett fra én natt. Natt til onsdag i uke ti.»

«Da var det storm», leser Kaia. «Men ikke snø.»

Trygve har stått i døra og hørt på. «Ikke *fra himmelen*», sier han. «Men når det blåser sånn, flytter snøen seg. Det legger seg store fonner over veien, selv om det er stjerner over oss.»

Ylva sier ingenting. Hun har gått bort til vinduet, og hun ser på brøytekantene.`
  ], oppg: [
    { grad: 1, sp: "Er det matsvinn eller annet matavfall?\na) kaffegrut\nb) en halv brødskive\nc) appelsinskall\nd) gårsdagens pasta", svar: "a) annet matavfall  b) matsvinn  c) annet matavfall  d) matsvinn, hvis den kastes" },
    { grad: 2, sp: "Bruk svinnloggen fra Skarvøra. Hvor mange prosent av svinnet var hver av disse?\na) brød\nb) poteter", svar: "a) 1 800 : 4 900 ≈ 37 %  b) 1 400 : 4 900 ≈ 29 %" },
    { grad: 3, sp: "En pose salat på 200 g koster 28 kr. Halvparten blir kastet.\na) Hva er kiloprisen i butikken?\nb) Hva ble kiloprisen på det som ble spist?\nc) Hva kunne vært gjort annerledes?", svar: "a) 140 kr  b) 280 kr  c) For eksempel kjøpe et salathode som holder lenger, planlegge to retter med salat, eller ha resten i en suppe." },
    { grad: 4, sp: "Lag en svinnlogg for tre dager på et sted du selv velger, for eksempel klasserommet. Skriv hva, omtrent hvor mye og hvorfor. Skriv ikke navn på noen. Foreslå ett tiltak.", svar: "En god logg har like kolonner hver dag og en grunn for hver linje. Tiltaket bør passe til den vanligste grunnen. Husk at målet er å finne en løsning, ikke å gi noen skylden.", linjer: 7, bred: true },
    { grad: 5, sp: "Emre sier: «Åtte av åtte netter med snø. Da er det snøen som får hen til å bli sulten!» Hva er galt med den slutningen? Hva kan vi si sikkert ut fra permen?", svar: "To ting kan skje samtidig uten at den ene er årsaken til den andre. Vi vet bare at den som spiser, kommer de nettene det har snødd eller blåst. Årsaken kan være noe annet, som bare henger sammen med snøen. Fjorten netter er dessuten ikke så mange.", linjer: 4 }
  ] },
  { navn: "Elleve bokser og en plan", ferd: ["mh7-rester"], km: "KM13631", antall: [1, 1, 1, 1, 1], inn: [
    `Bordet er fullt av bokser. «Vi har ingenting», sier Sander.

«Vi har *alt*», sier Biret. «Vi vet bare ikke hva det heter ennå.»

En kokk ser ikke rester. Kokken ser deler til noe nytt, og bruker en enkel metode: **3 + 1**.`,
    { regel: "Finn noe med karbohydrat, noe med protein og noe grønt. Legg til én smak som binder det sammen.", navn: "3 + 1" },
    { tab: [["Del", "Torsdag på Skarvøra", "Prøv også", "Eller"], ["karbohydrat", "kald ris", "kokt potet", "tørt brød"], ["protein", "egg og kylling", "bønner", "linser fra i går"], ["grønt", "kål, gulrot, purre", "paprika", "tomat, spinat"], ["**+ smak**", "soyasaus og ingefær", "spisskummen", "hvitløk og urter"], ["blir til", "**stekt ris**", "**pytt i panne**", "**brødsuppe**"]], t: "Samme metode, tre middager." },
    `### Trygt først

Rester er trygge når du følger tiden. Maten skal i kjøleskapet innen to timer, helst i grunne bokser, så den blir fort kald. Der holder den i to til fire dager. Når du varmer den, skal den bli **75 grader** hele veien inn, og bare varmes én gang.

Ris er et unntak du må huske. I ris og pasta kan det finnes en bakterie som heter *Bacillus cereus*. Står risen lunken lenge, lager bakterien en gift, og den giften *tåler koking*. Derfor hjelper det ikke å varme risen godt etterpå. Kjøl den ned raskt, og bruk den innen et døgn.`,
    { tenk: "Tallerkenen fra onsdag kveld sto urørt i kjøleskapet i bislaget, på 4 grader, fra klokka 19 til klokka 6.40. Kan maten brukes på torsdag? Hva må laget gjøre?", svar: "Ja. Den ble satt kaldt innen to timer og har stått på 4 grader i under et døgn. Den må brukes snart og varmes til 75 grader. Kyllingen og grønnsakene går i stekt ris.", linjer: 3 },
    { f: F.oppskrift({ tittel: "Stekt ris fra i går", tid: "25 min", voksen: "ved komfyren", bilde: F.rett("stektris", { b: 190, alt: "En skål stekt ris med egg og grønnsaker" }), ting: [[8, "dl", "kald, kokt ris (fra i går)"], [3, "stk.", "egg"], [200, "g", "kokt kylling i biter, eller hvite bønner"], [300, "g", "grønnsaker i små biter"], [2, "fedd", "hvitløk"], [1, "ss", "revet ingefær"], [3, "ss", "rapsolje"], [2, "ss", "soyasaus"], [1, "stk.", "lime eller sitron"]], utstyr: ["stor stekepanne eller wok", "stekespade", "steketermometer"], steg: ["Smuldre risen med fuktige hender. Sett alt ferdig kuttet ved siden av panna.", "Pisk eggene, og stek dem i 1 ss olje i ett minutt. Legg dem på en tallerken.", "Ha i 1 ss olje, og stek grønnsakene på sterk varme i 3 minutter. De harde først.", "Ha i siste skje olje, hvitløk, ingefær og ris. Stek i 4 minutter, og la risen ligge litt i ro innimellom.", "Bland inn kylling, egg og soyasaus. Stek til alt er 75 grader. Klem over lime."], tips: "Vanlig soyasaus er laget med hvete. Se etter glutenfri hvis noen har cøliaki." }) },
    "**Slik vet du at den er ferdig:** Riskornene spretter i panna og er løse fra hverandre.\n\n**Dette lærer den stekte risen deg:** Noen retter blir *bedre* av rester. Nykokt ris er full av damp og klistrer. Kald ris har tørket litt utenpå, og da får hvert korn sin egen stekeskorpe.",
    `### Rester med vilje

Risen var ingen tilfeldighet. Mens kyllingen sto i ovnen på onsdag, satte Torgeir laget til å koke nesten tre liter ris i to gryter. Litt av den gikk til vegetarianernes dal. Resten gikk rett i grunne former i kaldt vann, og så i kjøleskapet med dato på lokket. **Planlagte rester** sparer både tid og strøm.`,
    { tab: [["Kok dobbelt i dag", "I morgen blir det"], ["poteter", "ovnsomelett eller potetsalat"], ["linser", "fyll i en lefse"], ["kyllinglår", "suppe, og kraft av beina"], ["grøt", "grøtboller i ovnen"], ["tørt brød", "krutonger eller smuler til bondepiker"]], t: "Merk alltid boksen med innhold og dato." },
    { f: F.bilde("rester"), t: "Slapp, tørr eller overmoden: alt kan få et nytt liv." },
    { feil: "Mange tror at man bare kan skjære bort mugg.", rett: "På myk mat, som brød, bær og suppe, sprer muggen seg i usynlige tråder. Da skal det kastes. På en stor bit hard ost kan du skjære bort to til tre centimeter rundt flekken. Grønne flekker på poteter er noe annet enn mugg: Skjær bort små flekker og groer, men kast poteten hvis den er grønn over det hele." },
    `### Lappen

Kyllingen rekker ikke til alle, så halvparten av risen får hvite bønner i stedet. Det blir 41 porsjoner. Seks bokser er tomme, og bøtta veier 300 gram. Det er rekord.

På TV-en i peisestua står en dame foran et værkart. «Snø fra midnatt», sier hun. «Femten centimeter i ytre strøk.»

Fem hoder snur seg.

«Da kommer hen», sier Kaia.

De kunne ha sittet oppe og ventet. Sander foreslår det. Men Torgeir rister på hodet. «Den som kommer midt på natta uten å vekke noen, gjør det nok med vilje. La hen få slippe å bli tatt på fersken. Spør heller pent.»

Så de skriver en lapp, og legger en blyant ved siden av.`,
    { f: lapp(), t: "Lappen som lå på tallerkenen torsdag kveld." }
  ], oppg: [
    { grad: 1, sp: "Finn karbohydrat, protein, grønt og smak i retten:\na) pasta med bønner, spinat og hvitløk\nb) potetomelett med brokkoli og gressløk", svar: "a) pasta, bønner, spinat, hvitløk  b) potet, egg, brokkoli, gressløk" },
    { grad: 2, sp: "Kan maten brukes? Forklar.\na) Suppe som har stått tre dager i kjøleskapet.\nb) Ris som har stått på benken siden i går.\nc) En banan med brune flekker.", svar: "a) Ja, varm den til 75 grader.  b) Nei. Det kan ha dannet seg gift som tåler koking.  c) Ja, den er bare søtere." },
    { grad: 3, sp: "I kjøleskapet ligger en boks kikerter, to kokte poteter, en halv paprika og litt yoghurt. Lag en rett med 3 + 1. Gi den et navn, og skriv stegene.", svar: "For eksempel «Fredagspytt»: Stek potet i terninger til de er gylne, ha i paprika og så kikerter, krydre med spisskummen og salt. Server med yoghurt rørt med litt hvitløk.", linjer: 5 },
    { grad: 4, sp: "Lag en plan for tre middager der hver dag gir en rest til neste. Skriv hva som må kjøles ned, og hvor fort.", svar: "For eksempel: Dag 1 ovnsbakt kylling med dobbelt så mange poteter. Dag 2 ovnsomelett av potetene. Dag 3 suppe på kraft av kyllingbeina med restene av grønnsakene. Kylling, poteter og kraft skal i kjøleskapet innen to timer, i grunne bokser. Kyllingbeina kan fryses til dag 3.", linjer: 6, bred: true },
    { grad: 5, sp: "Skriv en restoppskrift som virker uansett hva folk har. Den må ha deler som kan byttes ut, en rekkefølge og minst to regler for trygghet.", svar: "For eksempel «Alt-i-ett-suppe»: 1. Fres en løk. 2. Ha i 5 dl harde grønnsaker og 1 liter vann. 3. Ha i noe med protein (bønner, linser, kokt kjøtt). 4. Ha i noe med karbohydrat (pasta, potet, brød). 5. Smak til med salt, syre og urter. Regler: Bruk bare rester som har stått kaldt i høyst to til fire dager, og varm til 75 grader.", linjer: 7, bred: true }
  ] }
  ],
  sam: ["Bærekraft handler om natur, folk og økonomi. Ofte må vi veie dem mot hverandre.", "*Hva* du spiser, betyr som regel mer for klimaet enn hvor langt det har reist.", "Mål svinnet, finn grunnen, og velg ett tiltak.", "Trenger − har = kjøp.", "3 + 1: karbohydrat, protein, grønt og en smak. Kaldt innen to timer, 75 grader når det varmes, ris innen et døgn."],
  samf: tavle(5)
}
]];
}
