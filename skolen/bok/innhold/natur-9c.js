/* Naturfag 9, kapittel 3: strøm og energi. Dag 14–18 (10.–14. mai 2026).
   Strømanlegget: et batteri på 100 Wh (Amirs varmeste lomme), et solpanel med to halvdeler i parallell, hver med 12 celler i serie (6 V). Hver halvdel gir i snitt 10 Wh om dagen. Forbruket er 16 Wh om dagen.
   Stormen: to dager uten sol og med ekstra mye bruk av satellittelefonen, 23 Wh hver dag: 100 − 46 = 54 Wh etter dag 13. Stormen knuste en celle, så halve panelet er dødt: 10 − 16 = −6 Wh per dag.
   Batteriet om kvelden: dag 13: 54, 14: 49, 15: 42, 16: 37, 17: 30, 18: 25. Tomt natt til dag 23 (dag 22 ± 1). Satellittelefonen og sporsenderen lades fra det samme batteriet. Nødpeilesenderen har sitt eget, forseglet. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, telt, soylediagram } = BOKER["natur-9"].v;
const LADNING = [[13, 54], [14, 49], [15, 42], [16, 37], [17, 30], [18, 25]];

/* ---------- Solpanelet ---------- */
const celler = (x, y, dod) => R(x, y, 236, 150, "#24405e", 6, 3) + seri(12, i => R(x + 9 + (i % 4) * 55.5, y + 9 + Math.floor(i / 4) * 45, 50, 40, dod ? "#4d6278" : "#2f6ea8", 3, 1.2, "#0f2338") + strek(`M${x + 9 + (i % 4) * 55.5} ${y + 29 + Math.floor(i / 4) * 45}h50`, dod ? "#7d8fa1" : "#7fb2dd", 1.2));
const panel = () => fig(620, 330, `<defs><linearGradient id="pn9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cde4"/><stop offset="1" stop-color="#fbeccb"/></linearGradient></defs>` + `<rect width="620" height="330" rx="6" fill="url(#pn9)"/>` + C(560, 60, 24, "#fff3c4", 0) + P("M0 176C140 160 320 170 620 158V324Q620 330 614 330H6Q0 330 0 324Z", "#f2f7fa", 0)
  + G(40, 84, 1, celler(0, 0) + celler(246, 0, 1)) + strek("M352 226l10 -26l-12 -16l16 -20l-8 -22l18 -20l-6 -28M362 200l22 6M366 164l-26 -10M376 122l24 8", "#fff", 3) + strek("M162 234C162 262 200 262 240 262H440C470 262 480 270 494 270M400 234C400 250 420 262 440 262", KULL, 3.6) + R(494, 246, 96, 48, "#3a3f49", 8, 2.6, KULL) + R(503, 255, 62, 30, "#1c2027", 4, 0) + TX(534, 277, "54 Wh", { s: 17, f: "#ffd76a" }) + R(590, 260, 8, 20, "#3a3f49", 2, 2), "Et solpanel med to halvdeler ligger på snøen. Den høyre halvdelen har en sprekk. Begge er koblet til et batteri som viser 54 wattimer", 620);

/* ---------- Budsjettet ---------- */
const budsjett = () => { const k = 24, rad = (y, t, l, w) => TX(0, y - 10, t, { s: 18, a: "start" }) + (() => { let x = 0; return l.map(([m, n, f]) => { const u = R(x, y, m * k, 44, f, 4, 2) + TX(x + m * k / 2, y + 28, n, { s: 16.5 }); x += m * k; return u; }).join(""); })() + (w || "");
  return fig(600, 330, rad(30, "Inn før stormen: 20 Wh", [[10, "venstre halvdel 10", "#ffe08a"], [10, "høyre halvdel 10", "#ffe08a"]]) + rad(134, "Ut hver dag: 16 Wh", [[4.8, "sporsender", "#f3b3a4"], [4, "satellitt", "#f6cdb8"], [3, "mobil", "#f9dfd0"], [4.2, "resten", "#fbece3"]]) + rad(238, "Inn etter stormen: 10 Wh", [[10, "venstre halvdel 10", "#ffe08a"]], R(240, 238, 144, 44, "none", 4, 2.4, ROD, 'stroke-dasharray="7 6"') + TX(312, 266, "mangler 6", { s: 16.5, f: ROD })), "Tre rader med blokker. Før stormen kom det 20 wattimer inn hver dag. Ut går 16. Etter stormen kommer bare 10 inn, og det mangler 6 hver dag", 580); };
const batterigraf = (o = {}) => diagram({ x: [12, 26, 2], y: [0, 60, 10], xn: "dag på isen", yn: "energi i batteriet om kvelden (Wh)", b: 540, h: 300, L: 40, serier: [...(o.linje ? [{ p: [[13, 54.6], [18, 25.3]], f: BLA, punkt: false, glatt: false }] : []), { p: LADNING, f: ORANSJE, linje: false }], alt: "Seks punkter som synker jevnt, fra 54 wattimer på dag 13 til 25 på dag 18", ekstra: o.linje ? (X, Y) => TX(X(18) + 14, Y(29), "gjennomsnittlig −5,8 Wh per dag", { s: 16, a: "start", f: BLA }) : null });

/* ---------- Strøm ---------- */
const vannrenne = () => fig(600, 250, TX(140, 22, "Vannkrets", { s: 19 }) + TX(450, 22, "Strømkrets", { s: 19 }) + P("M40 60H240V200H40ZM64 84V176H216V84Z", "#a9d3e8", 2.4, S, 'fill-rule="evenodd"') + C(40 + 12, 130, 30, "#dfe6ea", 2.6) + strek("M36 142L52 114L68 142", BLA, 4) + R(196, 104, 64, 52, "#f6d9a0", 6, 2.4) + strek("M206 130h44M228 112v36M212 116l32 28M244 116l-32 28", S, 2) + TX(52, 188 + 36, "pumpe", { s: 17 }) + TX(228, 224, "møllehjul", { s: 17 }) + pil(120, 72, 166, 72, "#fff", 3) + pil(166, 188, 120, 188, "#fff", 3)
  + strek("M350 72H550V104M550 156V188H350V152M350 72V108", KULL, 4) + R(330, 108, 40, 44, "#8fc18f", 4, 2.4) + R(342, 100, 16, 8, "#c9a13a", 1, 2) + TX(350, 136, "6 V", { s: 16 }) + C(550, 130, 26, "#ffe9a0", 2.6) + strek("M532 112L568 148M568 112L532 148", S, 2.4) + TX(350, 224, "batteri", { s: 17 }) + TX(544, 224, "pære", { s: 17 }) + pil(420, 72, 476, 72, ROD, 3.4) + pil(476, 188, 420, 188, ROD, 3.4), "Til venstre en rund vannledning med pumpe og møllehjul. Til høyre en strømkrets med batteri og pære. Pilene går samme vei rundt i begge", 580);

/* ---------- Kraftlinja over Ameralik ---------- */
const ameralik = () => fig(640, 262, `<defs><linearGradient id="am9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d7e8"/><stop offset="1" stop-color="#f4f8fa"/></linearGradient></defs>` + `<rect width="640" height="262" rx="6" fill="url(#am9)"/>` + P("M0 212H640V256Q640 262 634 262H6Q0 262 0 256Z", "#4f86a6", 0) + P("M0 214V92L40 60L86 74L128 128L170 170L206 214Z", "#8d8f8a", 2.2) + P("M40 60L86 74L70 92L50 84L30 96L14 82Z", "#fff", 1.4) + P("M640 214V70L604 52L560 72L524 120L474 164L440 214Z", "#8d8f8a", 2.2) + P("M604 52L560 72L576 88L598 78L622 92L640 70Z", "#fff", 1.4)
  + strek("M84 76V44M74 52H94M562 72V40M552 48H572", KULL, 3) + strek("M74 52Q320 268 552 48", KULL, 1.8) + strek("M94 52Q330 262 572 48", KULL, 1.8) + strek("M84 34V22M562 34V22M84 28H262M384 28H562", "#12304a", 2) + TX(323, 34, "5376 meter", { s: 19 }) + TX(30, 240, "kraftverket", { s: 17, a: "start", f: "#fff" }) + TX(610, 240, "Nuuk", { s: 17, a: "end", f: "#fff" }) + P("M296 212l10 10h30l12 -10Z", "#d8472f", 1.8), "To fjell på hver sin side av en fjord. Kraftledninger henger i ett eneste spenn på 5376 meter over fjorden, fra kraftverket til Nuuk", 620);
const co2 = () => { const l = [["kull", 1000], ["gass", 430], ["sol", 37], ["vind", 12], ["vann", 11], ["kjerne", 5]], k = .42; return fig(600, 268, l.map(([n, v], i) => TX(66, 26 + i * 43, n, { s: 18, a: "end" }) + R(80, 6 + i * 43, Math.max(3, v * k), 30, v > 100 ? "#6b6f76" : "#6fae85", 3, 2) + TX(80 + Math.max(3, v * k) + 12, 27 + i * 43, tall(v) + (i ? "" : " gram"), { s: 18, a: "start" })).join(""), "Søyler for gram karbondioksid per kilowattime: kull 1000, gass 430, sol 37, vind 12, vann 11 og kjernekraft 5", 560); };

/* ---------- Oppsummering: serie, parallell, induksjon og de tre formlene ---------- */
const trekretser = () => { const paere = (x, y) => C(x, y, 13, "#fdeeb0", 2.4) + strek(`M${x - 9} ${y - 9}L${x + 9} ${y + 9}M${x - 9} ${y + 9}L${x + 9} ${y - 9}`, S, 2), batt = (x, y) => `<rect x="${x - 7}" y="${y - 6}" width="14" height="12" fill="var(--paper, #fff)"/>` + strek(`M${x - 6} ${y - 15}V${y + 15}`, S, 2.6) + strek(`M${x + 6} ${y - 8}V${y + 8}`, S, 5), under = (x, t) => TX(x, 176, t, { s: 17, v: 500 }), brikke = (x, a, b) => R(x, 224, 194, 58, "#fff7df", 7, 2) + TX(x + 97, 248, a, { s: 19, v: 700 }) + TX(x + 97, 270, b, { s: 16, v: 500 });
  return fig(620, 286, TX(97, 18, "serie", { s: 18, v: 700 }) + TX(310, 18, "parallell", { s: 18, v: 700 }) + TX(523, 18, "induksjon", { s: 18, v: 700 })
    + strek("M22 52H172V138H22Z", S, 2.6) + paere(66, 52) + paere(128, 52) + batt(97, 138) + under(97, "samme strøm,\nspenningen deles")
    + strek("M235 46H385V138H235Z", S, 2.6) + strek("M235 92H385", S, 2.6) + C(235, 92, 4, S, 0) + C(385, 92, 4, S, 0) + paere(310, 46) + paere(310, 92) + batt(310, 138) + under(310, "samme spenning,\nstrømmen deles")
    + R(432, 74, 30, 26, BLA, 2, 2) + R(462, 74, 30, 26, ROD, 2, 2) + TX(447, 94, "S", { s: 17, f: "#fff" }) + TX(477, 94, "N", { s: 17, f: "#fff" }) + pil(440, 56, 484, 56, ORANSJE, 3) + [0, 1, 2, 3, 4].map(i => E(528 + i * 13, 87, 8, 27, "none", 3, "#b5682e")).join("") + strek("M520 87V138H588V87", "#b5682e", 2.6) + C(554, 138, 15, "#fff", 2.4) + TX(554, 144, "V", { s: 17 }) + under(523, "bevegelse gir\nspenning")
    + brikke(0, "U = R · I", "spenning i volt") + brikke(213, "P = U · I", "effekt i watt") + brikke(426, "E = P · t", "energi i wattimer"), "Tre små figurer: en seriekobling, en parallellkobling og en magnet som beveger seg mot en spole. Under står formlene U er lik R ganger I, P er lik U ganger I og E er lik P ganger t", 600); };

BOKER["natur-9"].mer = [...(BOKER["natur-9"].mer || []), () => [

/* ==================== 3 STRØM OG ENERGI ==================== */
{ navn: "Strøm og energi", f: panel(),
  laer: ["forklare hva strøm, spenning og motstand er, og regne med Ohms lov", "sammenligne seriekobling og parallellkobling, og finne feil i en krets", "regne ut effekt og energi, og lage et energibudsjett", "forklare hvordan bevegelse blir til strøm, og hvorfor kraftlinjer har høy spenning", "drøfte hva energikildene gjør med miljøet, der de står og i resten av verden"],
  inn: [
    `Søndag 10. mai er det blå himmel og 24 kuldegrader. De bruker to timer på å spa fram teltet. Amir spar fram solpanelet, holder det opp mot lyset og blir stående. En sprekk går tvers gjennom den høyre halvdelen.

Panelet er det eneste som gir dem strøm. Det lader ett batteri, på størrelse med en tykk bok. Alt annet drikker av det batteriet: sporsenderen som viser hvor de er, satellittelefonen som sender kveldsmeldingen, mobilen med kartet, og måleren som passer på blodsukkeret til Amir.

Den kvelden sender de et tall til i meldingen. Og Grete lager en ny kolonne i boka.`,
    { tab: [["Dag", "Gått (km)", "Kl. 6 (°C)", "Batteri (Wh)"], ["13, lørdag", "0", "−12", "54"], ["14, søndag", "22", "−24", "49"], ["15, mandag", "25", "−26", "42"], ["16, tirsdag", "26", "−27", "37"], ["17, onsdag", "27", "−25", "30"], ["18, torsdag", "27", "−28", "25"]], t: "Batteriet måles i wattimer (Wh) hver kveld. Fullt er 100. Etter dag 18 har de gått 309 kilometer." },
    { les: "Basens bok", av: "Florø, søndag 10. mai", tekst: "Brenselet klarer seg, tror jeg. 22 kilometer i dag.\n\nMen halve solpanelet er knust. Amir sier at de går i minus. Jeg spurte hva som skjer når det er tomt.\n\n«Da blir vi stille», skrev han. «Ikke borte. Bare stille.»\n\nDet skal jeg prøve å huske, for det kommer til å føles likt." },
    `De har også en nødpeilesender. Den er på størrelse med en sjokoladeplate, har sitt eget forseglede batteri, og skal bare brukes hvis noen er i livsfare. Den kan ikke lades, og den kan ikke lånes strøm fra.

Grete har altså en ny oppgave. Hun må finne ut *når* de blir stille, før det skjer. Da kan hun vite om stillheten kommer når den skal. Dette kapitlet gir henne verktøyene.`
  ],
  del: [
  { navn: "Hva som dytter, og hva som bremser", ferd: ["nf9-strom"], antall: [1, 1, 2, 1, 1], inn: [
    `Amir har et multimeter i lomma. Det er et instrument som kan måle tre ting i en krets, og de tre tingene forklarer nesten alt.

### Ladninger som flytter seg

I et metall er noen av elektronene frie. Kobles en ledning til et batteri, begynner de å drive samme vei. **Strøm** er ladninger som flytter seg.

De har ikke hastverk. Et elektron i en vanlig ledning kryper mindre enn en millimeter i sekundet. Likevel lyser lampa med en gang. Ledningen er nemlig full av elektroner fra før, hele veien rundt, og alle begynner å bevege seg samtidig. Tenk på en hageslange som alt er full av vann: Skrur du opp krana, renner det ut i den andre enden med det samme, selv om vannet fra krana ikke er kommet fram ennå.`,
    { f: vannrenne(), t: "Batteriet er pumpen. Pæra er møllehjulet. Vannet blir ikke brukt opp, det går rundt." },
    { feil: "«Strømmen brukes opp i pæra, så det kommer mindre ut enn det går inn.»", rett: "Det går like mange elektroner ut som inn. Det pæra tar, er *energi*. På samme måte tar møllehjulet energi fra vannet uten å drikke det." },
    `Kretsen må være **lukket**, hel hele veien rundt. Er det brudd ett sted, stopper strømmen overalt på en gang.

### Tre størrelser`,
    { tab: [["Størrelse", "Hva det er", "Enhet"], ["**Strøm** $I$", "hvor mye ladning som passerer hvert sekund", "ampere (A)"], ["**Spenning** $U$", "hvor mye energi hver ladning får, hvor kraftig batteriet dytter", "volt (V)"], ["**Motstand** $R$", "hvor mye noe bremser", "ohm (Ω)"]], t: "Du kan måle alle tre med et multimeter." },
    `Spenning dytter, motstand bremser, og strømmen er resultatet. Dobler du spenningen, dobles strømmen. Dobler du motstanden, blir strømmen halvert. Læreren Georg Simon Ohm fant dette ut i 1827, etter års forsøk med utstyr han bygde selv.`,
    { regel: "$$U=R\\cdot I$$\n\nVil du finne strømmen, bruker du $I=\\frac{U}{R}$. Vil du finne motstanden, bruker du $R=\\frac{U}{I}$.\n\n1000 milliampere (mA) er 1 A. Regn om til ampere *før* du setter inn.", navn: "Ohms lov" },
    { eks: "Sporsenderen går på 5 V. Amir måler at den trekker 40 mA. Hvor stor motstand har den?", los: ["Skriv det du vet: $U=5$ V og $I=40$ mA $=0,04$ A.", "Velg formelen med $R$ alene: $R=\\frac{U}{I}$.", "Sett inn: $R=\\frac{5}{0,04}=125$ Ω.", "Rimelig? En stor motstand gir liten strøm. Det er det du vil ha i noe som skal stå på hele døgnet."] },
    `### Hva bestemmer motstanden?

Når elektronene driver gjennom metallet, støter de mot ioner som sitter og dirrer. Jo lengre ledning, jo flere støt. Jo tykkere ledning, jo flere veier forbi. Og jo varmere metall, jo mer dirrer ionene. En kobberledning leder altså *bedre* i kulda på Grønland enn i stua til Grete.

Hvorfor klager da alle polfarere over batterier i kulda? Fordi batteriet ikke er en ledning. Det er en kjemisk fabrikk.`,
    { f: F.bilde("litiumbatteri", { navn: true, anim: false, maks: 600 }), t: "Inne i batteriet vandrer litiumioner fra den ene siden til den andre. Elektronene må gå utenom, gjennom det du har koblet til." },
    `For at elektronene skal gå rundt utenfor, må litiumioner vandre *inni* batteriet, gjennom en væske. I kulda blir væska seig, og ionene går saktere. Det virker som om batteriet får en ekstra motstand inni seg. Ved −20 °C kan et slikt batteri ofte bare levere halvparten til to tredeler av det det har. Energien er ikke borte. Varmer du det, kommer den tilbake.

Å *lade* i frost er verre. Da rekker ikke ionene inn i materialet, og litium legger seg som metall utenpå. Det skader batteriet for alltid. Derfor nekter elektronikken i gode batterier å lade når det er under 0 °C. Amir bærer batteriet innerst mot kroppen hele dagen. Den lomma er like viktig som panelet.`,
    { f: F.krets({ serie: ["amperemeter", { t: "motstand", r: 125, navn: "sporsender", volt: true }], spenning: 5, maks: 460 }), t: "Slik måler Amir: Amperemeteret (A) står i serie, så hele strømmen går gjennom det. Voltmeteret (V) kobles over det han vil måle." },
    { gjor: "**Du trenger:** et 4,5 V-batteri eller tre AA-batterier i holder, blyantstifter (H, HB og 6B), to ledninger med klemmer og et multimeter.\n\n1. Tegn en tykk, svart strek på papir, 10 cm lang og 5 mm bred. Grafitt leder strøm.\n2. Still multimeteret på ohm. Mål motstanden med pinnene 2, 4, 6, 8 og 10 cm fra hverandre.\n3. Tegn en graf med lengde på den ene aksen og motstand på den andre.\n4. Gjør streken dobbelt så bred, og mål igjen.\n5. Koble batteriet til streken, og regn ut strømmen med Ohms lov. Still multimeteret på mA, og mål den etterpå.\n\n**Forklar** formen på grafen med det som skjer med elektronene.\n\n**Sikkerhet:** Bare batterier. Aldri noe fra stikkontakten, der spenningen er 230 V og kan drepe.", navn: "Forsøk: Motstand med blyant" }
  ], oppg: [
    { grad: 1, sp: "Hvilken størrelse handler det om: strøm, spenning eller motstand?\n\na) «Batteriet er på 9 volt.»\n\nb) «Det går 0,2 ampere gjennom pæra.»\n\nc) «En lang, tynn ledning bremser mer.»", svar: "a) spenning, b) strøm, c) motstand" },
    { grad: 2, sp: "Regn ut det som mangler.\n\na) $U=12$ V, $R=40$ Ω\n\nb) $R=15$ Ω, $I=0,4$ A\n\nc) $U=3$ V, $I=60$ mA", svar: "a) I = 12 : 40 = 0,3 A. b) U = 15 · 0,4 = 6 V. c) R = 3 : 0,06 = 50 Ω." },
    { grad: 3, sp: "Et batteri på 6 V er koblet til en pære, og strømmen er 0,5 A. Så byttes batteriet i ett på 12 V, og strømmen blir 0,8 A, ikke 1,0. Regn ut motstanden begge gangene, og forklar hvorfor den har forandret seg.", svar: "Først: 6 : 0,5 = 12 Ω. Etterpå: 12 : 0,8 = 15 Ω. Glødetråden er blitt varmere. Da dirrer ionene i metallet mer, elektronene støter oftere, og motstanden øker." },
    { grad: 4, sp: "En elev forklarer hvorfor lampa tennes med en gang: «Elektronene går med lysets fart fra bryteren til pæra.» Skriv en bedre forklaring til eleven. Bruk gjerne en sammenligning.", svar: "For eksempel: Elektronene beveger seg svært sakte, under en millimeter i sekundet. Men ledningen er full av elektroner fra før. Når kretsen lukkes, begynner alle å bevege seg nesten samtidig, også de som alt er inne i pæra. Det er som en rad med sykler i kø som starter på samme signal: Den siste begynner å rulle uten at den første har kommet bort til ham." },
    { grad: 5, sp: "Mobilen din slår seg av på skitur, enda den viste 30 prosent. Når du kommer inn, viser den 28 prosent igjen. Forklar hva som har skjedd, og gi tre råd. Hvilket vanlig råd er direkte feil: å varme den i lomma, eller å sette den til lading ute i frosten?", svar: "I kulda går ionene i batteriet tregere, så batteriet virker som det har en ekstra motstand inni seg. Når mobilen trenger mye strøm, faller spenningen, og den slår seg av for å beskytte seg. Energien er der ennå, så når batteriet blir varmt, viser den omtrent det samme som før. Råd: Ha den innerst mot kroppen, bruk den i korte økter, slå av det som trekker mye strøm. Å lade den i frost er feil, for det kan skade batteriet for alltid." }
  ] },

  { navn: "Én vei eller flere", ferd: ["nf9-kretser"], antall: [1, 1, 2, 1, 1], inn: [
    `Bare én av de tolv cellene i høyre halvdel er sprukket. De elleve andre er hele, og sola skinner på dem. Likevel kommer det ikke noe ut. Venstre halvdel virker som om ingenting har hendt. Hvorfor?

Svaret ligger i hvordan delene er koblet.

### Serie: alle etter hverandre

I en **seriekobling** står delene etter hverandre i én løkke. Strømmen har bare én vei. Derfor er den like stor overalt, og derfor stopper alt hvis veien brytes ett sted.

Hvorfor kobler noen solceller slik? Fordi spenningene **legges sammen**. Én solcelle gir omtrent 0,5 V, og det er for lite til nesten alt. Tolv i serie gir $12\\cdot 0,5=6$ V.

### Parallell: hver sin vei

I en **parallellkobling** deler strømmen seg i grener. Hver gren er koblet rett til de samme to punktene, så alle får **hele** spenningen. Ryker én gren, går de andre videre.`,
    { f: F.bilde("serieparallell", { navn: true, anim: false, maks: 600 }), t: "Seriekobling har én vei. Parallellkobling har flere." },
    `Panelet til Amir er bygd med begge deler. *Inne i* hver halvdel står cellene i serie, så de får nok spenning. *De to halvdelene* er koblet i parallell. Sprekken har åpnet kretsen i høyre halvdel, og da er alle tolv ute. Men venstre halvdel har sin egen vei til batteriet.

Den som tegnet panelet, visste at noe kunne gå i stykker, og bestemte på forhånd hvor mye som skulle gå tapt. Det er god ingeniørkunst.`,
    { regel: "**I serie:** Strømmen er lik overalt. Spenningen *deles* mellom delene. Motstandene legges sammen: $R=R_1+R_2$.\n\n**I parallell:** Hver gren får *hele* spenningen. Strømmen deler seg, og grenstrømmene legges sammen: $I=I_1+I_2$.", navn: "Serie og parallell" },
    { eks: "To motstander på 10 Ω og 20 Ω er koblet i serie til 9 V. Finn strømmen og spenningen over hver av dem.", f: F.krets({ serie: [{ t: "motstand", r: 10, navn: "R1" }, { t: "motstand", r: 20, navn: "R2" }], spenning: 9, maks: 400 }), los: ["Motstanden til sammen: $R=10+20=30$ Ω.", "Strømmen: $I=\\frac{9}{30}=0,3$ A. Den er lik gjennom begge.", "Spenningen over hver: $U_1=10\\cdot 0,3=3$ V og $U_2=20\\cdot 0,3=6$ V.", "Kontroll: $3+6=9$ V, akkurat det batteriet gir. Den største motstanden får mest."] },
    { eks: "Mobilen (10 Ω) og hodelykta (40 Ω) lades samtidig fra batteriet på 5 V, i parallell. Hvor stor strøm må batteriet gi?", f: F.krets({ parallell: [{ t: "motstand", r: 10, navn: "mobil" }, { t: "motstand", r: 40, navn: "lykt" }], spenning: 5, maks: 400 }), los: ["Mobilen får hele spenningen: $I_1=\\frac{5}{10}=0,5$ A.", "Det gjør hodelykta også: $I_2=\\frac{5}{40}=0,125$ A.", "Til sammen: $I=0,5+0,125=0,625$ A.", "Motstanden til sammen er $\\frac{5}{0,625}=8$ Ω. Det er *mindre* enn begge hver for seg. En ekstra vei gjør det alltid lettere å komme fram, slik en ekstra kasse gjør det i butikken."] },
    `### Slik finner du feilen

En krets som ikke virker, kan granskes slik en lege undersøker en pasient. Amir gjør det i denne rekkefølgen:

1. Er kilden i orden? Mål spenningen over batteriet.
2. Mål spenningen over hver del mens kretsen er koblet til. Er det null volt over alt unntatt ett sted, og hele spenningen *der*, har du funnet bruddet.
3. Koble fra, og mål motstanden over den delen. Et brudd gir uendelig motstand.

Først kobler han de to halvdelene fra hverandre, ellers måler han den friske uansett. Over venstre halvdel får han 6 V. Over høyre får han 0. Så måler han celle for celle til han finner den ene. Å lodde den på isen lar seg ikke gjøre, men nå vet han at det ikke er *hans* feil, og at resten av anlegget er friskt.

### Hjemme hos deg

I huset er alt koblet i parallell. Derfor får hvert apparat 230 V, og derfor går kjøleskapet selv om du slår av lyset. Men parallellkobling har en bakside: Hvert apparat du kobler til, legger sin strøm til de andres. Alt sammen går gjennom de samme ledningene i veggen, og de blir varme.

Derfor har hver kurs en **sikring**. Blir strømmen for stor, bryter den kretsen. En **jordfeilbryter** gjør noe annet: Den sammenligner strømmen ut med strømmen tilbake. Mangler det noe, går strømmen kanskje gjennom et menneske, og den slår av på et øyeblikk.`,
    { eks: "En kurs har en sikring på 16 A. Kan vannkokeren (8,7 A), varmeovnen (5,2 A) og hårføneren (7,8 A) stå på samtidig?", los: ["De er koblet i parallell, så strømmene legges sammen: $8,7+5,2+7,8=21,7$ A.", "Det er mer enn 16 A. Sikringen slår av etter en stund.", "Vannkokeren og ovnen alene gir 13,9 A, og det går bra. En større sikring er *ikke* løsningen. Da ville ledningene i veggen blitt for varme før den slo av."] },
    { regel: "- Elektrisk arbeid i hus gjøres av en registrert elektriker. Det er loven, og det er for å hindre brann.\n- Koble aldri skjøteledninger etter hverandre, og dekk aldri til en ovn.\n- Har noen fått strøm i seg: *Bryt strømmen først*, så du ikke får den i deg selv. Ring 113.", navn: "Strøm hjemme" },
    { gjor: "**Du trenger:** en knappcelle CR2032 (3 V), tre røde lysdioder, aluminiumsfolie klippet i strimler, limbånd og papp.\n\n1. Klem en lysdiode over knappcella, med det lange beinet mot pluss. Lyser den?\n2. Bygg en parallellkobling på pappen: to strimler av folie fra batteriet, og diodene som trinn i en stige mellom dem.\n3. Bygg en seriekobling med to dioder etter hverandre. Hva skjer nå?\n4. Lag et brudd i hver krets, og beskriv forskjellen.\n\n**Forklar:** En rød lysdiode trenger omtrent 1,8 V for å lyse. Hvor mye trenger to i serie? Hvor mye trenger to i parallell?\n\n**Sikkerhet:** Knappceller er livsfarlige å svelge. Hold dem unna små barn og dyr, og lever dem til gjenvinning. Har noen svelget en: Ring 113.", navn: "Forsøk: Stigen og rekka" }
  ], oppg: [
    { grad: 1, sp: "Serie eller parallell?\n\na) Lysene slukker alle når ett ryker.\n\nb) Stikkontaktene på kjøkkenet.\n\nc) Batteriene i en lommelykt, der det ene ligger etter det andre.", svar: "a) serie, b) parallell, c) serie" },
    { grad: 2, sp: "Tre like pærer på 5 Ω er koblet i serie til 6 V.\n\na) Hva er motstanden til sammen?\n\nb) Hvor stor er strømmen?\n\nc) Hvor stor er spenningen over hver pære?", svar: "a) 15 Ω, b) 6 : 15 = 0,4 A, c) 5 · 0,4 = 2 V" },
    { grad: 3, sp: "Regn ut strømmen i hver gren, strømmen fra batteriet og motstanden til sammen.", f: F.krets({ parallell: [{ t: "motstand", r: 20, navn: "R1" }, { t: "motstand", r: 5, navn: "R2" }], spenning: 5, maks: 380 }), svar: "I gjennom R1: 5 : 20 = 0,25 A. Gjennom R2: 5 : 5 = 1 A. Til sammen 1,25 A. Motstanden er 5 : 1,25 = 4 Ω." },
    { grad: 4, sp: "En krets har batteri på 9 V og tre pærer i serie. Ingen lyser. Du måler 0 V over pære A, 9 V over pære B og 0 V over pære C. Hvilken er ødelagt? Forklar hvorfor det er *full* spenning over nettopp den.", svar: "Pære B. Det er brudd i den, så det går ingen strøm. Uten strøm er det ingen spenning over A og C, for $U=R\\cdot 0=0$. Hele spenningen fra batteriet ligger da over bruddet. Voltmeteret er koblet til batteriets pluss på den ene siden og minus på den andre, gjennom de to hele pærene." },
    { grad: 5, sp: "Amir vurderer tre måter å bygge et nytt solpanel med 24 celler: alle i serie, alle i parallell, eller fire rekker i parallell med seks i serie. Hver celle gir 0,5 V. Batteriet må ha minst 3 V for å lades. Finn spenningen i hvert tilfelle, og drøft hvilken du ville valgt når panelet må tåle at en celle ryker.", svar: "Alle i serie: 24 · 0,5 = 12 V, men én ødelagt celle stanser alt. Alle i parallell: bare 0,5 V, for lite til å lade, selv om bruddet da nesten ikke merkes. Fire rekker à seks: 6 · 0,5 = 3 V, akkurat nok, og én ødelagt celle tar bort bare en firedel. Det siste er det beste av de tre. Et godt svar kan også påpeke at 3 V er på grensen når lyset er svakt, og at tre rekker à åtte (4 V) ville gitt bedre margin, men mistet en tredel ved brudd." }
  ] },

  { navn: "Budsjettet i batteriet", ferd: ["nf9-effekt"], antall: [1, 1, 2, 1, 1], inn: [
    `Et batteri har et budsjett, akkurat som en lommebok. Noe kommer inn, noe går ut, og forskjellen avgjør hvor lenge det varer. For å sette opp budsjettet må Grete vite hva hvert apparat koster.

### Effekt er hvor fort

**Effekt** er hvor mye energi som omdannes hvert sekund. Den måles i **watt** (W), og 1 W er 1 joule i sekundet. I en krets er effekten spenningen ganger strømmen. Det er rimelig: Spenningen sier hvor mye energi hver ladning har med seg, og strømmen sier hvor mange ladninger som kommer.`,
    { regel: "$$P=U\\cdot I \\qquad E=P\\cdot t$$\n\n**Effekt** $P$ måles i watt: *hvor fort* energien brukes.\n\n**Energi** $E$ er effekt ganger tid: *hvor mye* som er brukt. Måles i wattimer (Wh) eller kilowattimer (kWh). 1 kWh = 1000 Wh = 3,6 MJ.", navn: "Effekt og energi" },
    { eks: "Sporsenderen går på 5 V og trekker 0,04 A. Hvor mye energi bruker den i døgnet?", los: ["Effekten: $P=U\\cdot I=5\\cdot 0,04=0,2$ W.", "Den står på hele døgnet, altså 24 timer.", "Energien: $E=0,2\\cdot 24=4,8$ Wh.", "En liten ting som står på lenge, kan altså bruke mer enn en stor ting som står på litt."] },
    `Slik går Grete og Amir gjennom alt som er koblet til:`,
    { tab: [["Apparat", "Effekt (W)", "Timer per døgn", "Energi (Wh)"], ["sporsender", "0,2", "24", "4,8"], ["satellittelefon", "2", "2", "4,0"], ["mobil med kart", "1", "3", "3,0"], ["blodsukker-utstyr", "0,06", "24", "1,4"], ["hodelykter", "0,6", "2", "1,2"], ["kamera", "2", "0,5", "1,0"], ["temperaturlogger", "0,025", "24", "0,6"], ["**til sammen**", "", "", "**16,0**"]], t: "Energibudsjettet for ett døgn." },
    { f: budsjett(), t: "Før stormen gikk de 4 wattimer i pluss hver dag. Nå går de 6 i minus." },
    `Hver halvdel av panelet gir i snitt 10 Wh om dagen. Det er lite, for sola står lavt, panelet ligger flatt på pulken, og Amir kan bare lade når batteriet er varmt nok.

Kan de kutte? Det diskuterer de i teltet tirsdag. Blodsukkermåleren er utenfor diskusjon. Kameraet kan legges bort. Men hva med sporsenderen? Den er den største posten, og den er samtidig det eneste som viser Grete hvor de er hver time av døgnet. Ragnhild vil slå den av om natta. Hedda vil heller kutte telefonen. De blir enige om å la den stå på, fordi den er det som ville ledet hjelpen fram.

Et budsjett kan regnes ut. Hva som er viktigst, må noen bestemme.`,
    { feil: "«Laderen er på 20 kWh.» «Vi brukte 3 kW i går.»", rett: "kW er hvor *fort*, som farten på en bil. kWh er hvor *mye*, som strekningen. En lader har en effekt: 20 W. Et forbruk er en energi: 3 kWh." },
    `### Hva koster det hjemme?

Hjemme kommer regningen i kroner. I 2025 betalte norske husholdninger i snitt omtrent 1,25 kroner per kilowattime, med nettleie, avgifter og støtte regnet med.`,
    { eks: "Hva koster en dusj på ti minutter når vannet varmes med 20 kW? Hvor mange ganger kan du lade en mobil (0,015 kWh) for den samme energien?", los: ["Tiden i timer: 10 minutter er $\\frac{10}{60}=\\frac{1}{6}$ time.", "Energien: $20\\cdot \\frac{1}{6}\\approx 3,3$ kWh.", "Prisen: $3,3\\cdot 1,25\\approx 4,10$ kr.", "Mobilen: $3,3:0,015=220$ ganger. Å varme vann koster mye. Å drive elektronikk koster lite."] },
    `### Virkningsgrad

Energi blir aldri borte, men noe av den havner der du ikke vil ha den. **Virkningsgraden** er den delen som gjør nytte: nyttig energi delt på tilført energi. En glødepære gjorde omtrent 5 prosent av strømmen om til lys og resten til varme. En LED-pære klarer rundt 40 prosent.

Når Amir lader mobilen fra batteriet, blir rundt 15 prosent til varme på veien. I teltet er det ikke bortkastet, for mobilen ligger i soveposen.`,
    { f: F.sankey({ inn: ["fra batteriet", 100], ut: [["til mobilen", 85, true], ["varme", 15]] }), t: "Av 100 wattimer ut av batteriet når omtrent 85 fram til mobilen." },
    { tenk: "Hedda foreslår å smelte snø med strømmen fra batteriet i stedet for brenselet, for å spare. Regn ut hvor mye snø 25 Wh kan smelte. 1 Wh er 3,6 kJ, og 1 kg snø på −20 °C trenger 376 kJ for å bli vann.", svar: "$25\\cdot 3,6=90$ kJ. Det smelter $90:376\\approx 0,24$ kg, omtrent et glass vann. Et batteri veier mye mer enn brensel med samme energi." },
    { gjor: "**Du trenger:** strømmåleren hjemme (en app fra nettselskapet eller displayet i sikringsskapet) og papir. Ikke åpne noe i skapet.\n\n1. Noter effekten når lite er på.\n2. Få en voksen til å slå på vannkokeren. Hvor mye øker tallet?\n3. Gjør det samme med komfyren, varmeovnen, TV-en og fem lamper, én om gangen.\n4. Lag et energibudsjett for ett døgn. Anslå hvor lenge hver ting står på.\n5. Sammenlign summen med forbruket i appen.\n\n**Vurder:** Hva bommet du mest på? Hvilket tiltak ville spart mest?", navn: "Forsøk: Husets budsjett" }
  ], oppg: [
    { grad: 1, sp: "Hva er størst?\n\na) 500 W eller 0,4 kW\n\nb) 2 kWh eller 1500 Wh\n\nc) En ovn på 1 kW i tre timer, eller en på 2 kW i én time?", svar: "a) 500 W, b) 2 kWh, c) ovnen på 1 kW i tre timer (3 kWh mot 2 kWh)" },
    { grad: 2, sp: "En støvsuger er koblet til 230 V og trekker 3 A.\n\na) Hva er effekten?\n\nb) Hvor mye energi bruker den på 20 minutter?", svar: "a) 230 · 3 = 690 W. b) 0,69 kW · 1/3 time = 0,23 kWh." },
    { grad: 3, sp: "En ruter står på hele året og bruker 8 W. Hva koster det med 1,25 kr per kWh?", svar: "Et år har 365 · 24 = 8760 timer. 8 · 8760 = 70 080 Wh ≈ 70 kWh. 70 · 1,25 ≈ 88 kr." },
    { grad: 4, sp: "Laget kan slå av sporsenderen om natta, i ti timer. Hvor mye sparer de i døgnet, og hvor mye må de fortsatt ta fra batteriet hver dag? Hvor mange dager varer da 25 Wh? Drøft om det er verdt det.", svar: "De sparer 0,2 · 10 = 2 Wh. Da bruker de 14 Wh og får inn 10, altså 4 Wh i minus. 25 : 4 ≈ 6 dager i stedet for 4. For: Batteriet varer to dager lenger, og de ligger stille om natta uansett. Mot: Skjer det noe om natta, for eksempel at teltet blåser bort, vet ikke Grete hvor de er. Et godt svar veier dette mot hverandre og sier hva som må være på plass, for eksempel at de sender posisjonen sin før de slår av." },
    { grad: 5, sp: "«Vi sparer strøm ved å ta ut mobilladeren av kontakten.» Undersøk påstanden med tall. En lader som ikke lader, bruker rundt 0,1 W. Sammenlign med ett minutt kortere dusj hver dag, og vurder hva slags råd som er verdt å gi.", svar: "Laderen: 0,1 · 8760 = 876 Wh ≈ 0,9 kWh i året, omtrent én krone. Ett minutt mindre dusj: 20 kW · 1/60 time ≈ 0,33 kWh om dagen, altså rundt 120 kWh i året, omtrent 150 kr. Dusjen betyr over 100 ganger så mye. Påstanden er sann, men rådet er dårlig fordi det får folk til å føle at de har gjort noe. Gode råd gjelder det som varmer eller kjøler: vann, rom, klær som tørkes." }
  ] },

  { navn: "Fra bevegelse til strøm", ferd: ["nf9-induksjon"], antall: [1, 1, 2, 1, 0], inn: [
    `I nødposen ligger en lommelykt uten batteri. Den har en sveiv. Hedda sveiver i et halvt minutt, og lykta lyser i to. Hvor kommer strømmen fra? Det er ingen kjemi i den, og ingen sol. Bare en arm som beveger seg.

### To oppdagelser

I 1820 skulle Hans Christian Ørsted vise studentene i København et forsøk med strøm. Et kompass lå ved siden av ledningen. Da han slo på strømmen, rykket nåla til. Det var ingen magnet der. **Strøm lager altså et magnetfelt.**

Vikler du ledningen til en **spole**, legges feltene fra hver runde sammen. Setter du en kjerne av jern inni, blir det mange ganger sterkere. Det er en **elektromagnet**, og den har en egenskap vanlige magneter mangler: Den kan slås av.`,
    { f: F.bilde("magnet", { navn: true, anim: false, maks: 560 }), t: "Et magnetfelt tegnes med linjer fra nord til sør. Der linjene er tette, er feltet sterkt." },
    `Går strømmen gjennom en spole som henger mellom to magneter, blir den dyttet rundt. Det er en **elektromotor**. Strøm inn, bevegelse ut.

Da begynte mange å lure på om det gikk an å snu det. Kan magnetisme lage strøm? Michael Faraday i London prøvde flere ganger gjennom ti år. Han sendte sterk strøm gjennom én spole og så etter strøm i en annen, uten å finne noe. I 1831 så han hvorfor. Måleren rykket til bare i det øyeblikket han slo strømmen i den første spolen *av eller på*. Noen uker senere fikk han det samme til ved å *flytte* en magnet inn og ut av en spole. Så lenge alt sto stille, skjedde det ingenting.`,
    { sim: "induksjon", o: { v: 2, n: 10 }, tid: 2.6, t: "Magneten er ført inn i spolen og er på vei ut igjen. Spenningen U skifter fortegn når bevegelsen snur." },
    { regel: "Når magnetfeltet gjennom en spole **endrer seg**, blir det en spenning i spolen.\n\nSpenningen blir større når magneten er sterkere, bevegelsen er raskere, eller spolen har flere vindinger.\n\nLigger magneten stille, er spenningen null.", navn: "Induksjon" },
    `### Generatoren

En **generator** er en motor kjørt baklengs. Noe dreier en magnet eller en spole rundt, og feltet gjennom spolen endrer seg hele tiden. I lykta er det armen til Hedda. I et vannkraftverk er det vann, i en vindturbin er det vind, og i et kullkraftverk er det damp. Alt etter akselen er likt.

For hver halve runde snur feltet, og da snur spenningen også. Derfor lager generatorer **vekselspenning**. I Norge svinger den fram og tilbake 50 ganger i sekundet, 50 **hertz** (Hz). Batterier og solceller gir **likespenning**, som alltid har samme retning.`,
    { f: F.bilde("generator", { navn: true, anim: false, maks: 560 }), t: "Sveiven dreier spolen mellom to magneter." },
    { eks: "Kunne Hedda ha sveivet dem ut av problemet? Lykta gir 2 W når hun sveiver. De mangler 6 Wh om dagen.", los: ["Tiden: $t=\\frac{E}{P}=\\frac{6}{2}=3$ timer hver dag.", "6 Wh er $6\\cdot 3,6=21,6$ kJ. Musklene gjør bare omtrent en firedel av energien i maten om til bevegelse, og sveiven taper halvparten av resten.", "Det trengs altså omtrent $21,6\\cdot 4\\cdot 2\\approx 173$ kJ mat, under fem gram fett.", "Maten er ikke problemet. Tiden og armen er det. Og lykta har dessverre ikke noe uttak til å lade fra, det har Amir alt sjekket."] },
    `### Hvorfor kraftlinjer har høy spenning

På vestkysten av Grønland ligger et vannkraftverk ved Buksefjorden. Det forsyner hovedstaden Nuuk gjennom en kraftlinje på mer enn fem mil. Underveis må linja over Ameralik, den samme fjorden Nansen gikk ned til i 1888. Der henger ledningene i ett eneste spenn på 5376 meter, det lengste i verden.`,
    { f: ameralik(), t: "Spennet over Ameralik. Linja har en spenning på 132 000 volt." },
    `Hvorfor 132 000 volt, når ledningene i huset har 230? Fordi strøm i en lang ledning koster. Ledningen har motstand, og den blir varm. Varmen øker med *kvadratet* av strømmen: Dobbel strøm gir fire ganger så mye tap. Trikset er å sende den samme effekten med **høy spenning og liten strøm**.`,
    { eks: "Vi skal sende 230 kW gjennom en ledning med motstand 0,1 Ω. Sammenlign tapet ved 230 V og ved 23 000 V.", los: ["Ved 230 V: $I=\\frac{230\\,000}{230}=1000$ A. Spenningen som går tapt i ledningen, er $U=0,1\\cdot 1000=100$ V. Tapet er $P=100\\cdot 1000=100\\,000$ W. Nesten halvparten er borte.", "Ved 23 000 V: $I=\\frac{230\\,000}{23\\,000}=10$ A. Da er $U=0,1\\cdot 10=1$ V, og tapet er $P=1\\cdot 10=10$ W.", "Hundre ganger så høy spenning gir hundre ganger mindre strøm og *ti tusen* ganger mindre tap."] },
    `For å heve og senke spenningen brukes en **transformator**: to spoler på samme jernkjerne. Vekselstrøm i den første lager et felt som snur hele tiden, og det gir spenning i den andre. Med flere vindinger på den andre blir spenningen høyere, med færre blir den lavere.`,
    { regel: "$$\\frac{U_2}{U_1}=\\frac{N_2}{N_1}$$\n\nSpenningen følger antall vindinger. Transformatoren virker bare med vekselspenning, for feltet må endre seg. Energien blir ikke større: Dobles spenningen, halveres strømmen.", navn: "Transformatoren" },
    { gjor: "**Du trenger:** en jernspiker på 8–10 cm, 1,5 m tynn, isolert ledning, ett AA-batteri, binders og et kompass.\n\n1. Vikle ledningen 20 ganger rundt spikeren, i samme retning.\n2. Hold endene mot batteriet i *høyst fem sekunder*. Hvor mange binders løfter den? Prøv tre ganger.\n3. Gjør det samme med 40 og 60 vindinger. Lag en tabell og en graf.\n4. Hold kompasset ved spikerhodet. Snu batteriet. Hva skjer?\n\n**Vurder:** Er løftet dobbelt så stort med dobbelt så mange vindinger? Hva annet endrer seg når ledningen blir lengre?\n\n**Sikkerhet:** Ledningen blir fort varm, og batteriet også. Slipp med en gang det kjennes varmt. Bruk aldri et ladbart batteri til dette, og aldri stikkontakten.", navn: "Forsøk: Magneten du kan slå av" }
  ], oppg: [
    { grad: 1, sp: "Hva lager hva? Skriv «strøm» eller «bevegelse» på de tomme plassene.\n\na) En motor gjør … om til …\n\nb) En generator gjør … om til …", svar: "a) strøm til bevegelse, b) bevegelse til strøm" },
    { grad: 2, sp: "Laderen til en gammel mobil gjør 230 V om til 5 V med en transformator. Den har 920 vindinger på inngangen. Hvor mange trengs på utgangen?", svar: "920 · 5 : 230 = 20 vindinger." },
    { grad: 3, sp: "Tre elever prøver å få lys i en diode med en spole og en magnet. Den ene legger magneten inni spolen og venter. Den andre fører den rolig ut og inn. Den tredje rister den raskt. Hvem lykkes best, og hvorfor?", svar: "Den tredje. Spenningen kommer bare mens feltet endrer seg, og den blir større jo raskere det skjer. Den første får ingen spenning. Den andre får litt, men kanskje for lite til at dioden lyser." },
    { grad: 4, sp: "Den trådløse laderen til en mobil har en spole, og mobilen har en spole. Forklar hvordan energien kommer over uten ledning. Hvorfor må laderen bruke vekselstrøm, og hvorfor virker det dårlig når det er et tykt deksel mellom dem?", svar: "Vekselstrøm i laderens spole lager et magnetfelt som snur mange ganger i sekundet. Feltet går gjennom spolen i mobilen, og fordi det endrer seg, blir det spenning der. Med likestrøm ville feltet stått stille, og ingenting ville blitt indusert. Feltet blir svakere med avstanden, så et tykt deksel gir mindre spenning og mer tap." },
    { grad: 5, sp: "Faraday prøvde flere ganger i løpet av ti år uten å finne noe, enda han hadde alt utstyret han trengte. Hva var det han ikke la merke til i begynnelsen? Drøft hva dette sier om forholdet mellom det forskere venter å se, og det de ser.", svar: "Han ventet at en jevn strøm i den ene spolen skulle gi en jevn strøm i den andre, slik en jevn strøm gir en jevn magnet. Utslaget kom bare i det korte øyeblikket noe endret seg, og det er lett å overse når du leter etter noe varig. Forventninger er nødvendige, for de sier hvor du skal lete, men de kan også gjøre at du overser det som ikke passer. Å skrive ned også små, rare utslag er en god vane." }
  ] },

  { navn: "Hva energien koster naturen", ferd: ["nf9-energikilder"], antall: [1, 1, 2, 1, 1], inn: [
    `Langt nord på innlandsisen, mer enn hundre mil fra DYE-2, ligger det en hel by under snøen. Den heter Camp Century. I 1959 begynte den amerikanske hæren å grave tuneller i snøen, med brakker, sykestue og bibliotek. Lys og varme kom fra en liten kjernereaktor som var fraktet inn på sleder. Den gikk i omtrent to år og ble tatt med ut igjen. I 1967 var byen tømt for folk.

Resten ble liggende: diesel, kjølevann med litt radioaktivitet, kjemikalier og kloakk. Tanken var at snøen skulle gjemme det for alltid. I 2016 regnet en gruppe forskere på hva som skjer hvis Arktis fortsetter å bli varmere. De kom til at isen over byen kan begynne å krympe mot slutten av dette hundreåret, og da kommer avfallet nærmere dagen. I 2021 regnet de på nytt med målinger fra stedet. Da så det ut til at det blir liggende frosset til etter år 2100. Hva som skjer senere, vet ingen.

DYE-2 har en lignende historie. Den gikk på diesel som ble fløyet inn. Snøen rundt den er ikke like ren som den ser ut.

Historien om de to stedene er historien om all energi: Den er aldri bare strøm. Den kommer fra et sted, og den etterlater seg noe.

### Fra kilde til kontakt

Kraftverk *lager* ikke energi. De **omdanner** den. Noen kilder fylles på av naturen like fort som vi bruker dem, og kalles **fornybare**: vann, vind, sol, bølger og varme fra jorda. **Ikke-fornybare** kilder, som kull, olje, gass og uran, finnes i begrenset mengde.`,
    { f: F.bilde("vannkraftverk", { navn: true, anim: false, maks: 620 }), t: "Vannet i magasinet har stillingsenergi. Den blir til bevegelse i røret, og til strøm i generatoren." },
    `I Norge kom 90 prosent av strømmen fra vannkraft i 2025, og nesten 9 prosent fra vind. Det er uvanlig. Et vannmagasin er dessuten et **lager**: Kraftverket kan spare vannet til det trengs. Vind og sol må brukes når de er der.

De fleste kraftverk i verden koker vann. **Varmekraftverk** brenner kull eller gass, dampen driver en turbin, og rundt 60 prosent av energien går ut som varme. **Kjernekraftverk** gjør det samme uten flamme. Der treffer et nøytron en urankjerne, som deler seg og sender ut nye nøytroner. Det heter **fisjon**.`,
    { f: F.bilde("fisjon", { navn: true, anim: false, maks: 580 }), t: "Én kjerne deler seg og sender ut nøytroner som kan treffe nye kjerner. Kontrollstaver i reaktoren fanger dem som er til overs." },
    `**Solceller** er de eneste uten noe som går rundt. Lys slår elektroner løs i et tynt lag silisium, og et elektrisk felt mellom to lag dytter dem samme vei. Panelet til Amir er stille, også når det virker.

### Virkninger nær og fjern

Når vi skal vurdere en energikilde, må vi spørre om to ting: Hva gjør den med stedet der den er? Det er **lokale** virkninger. Og hva gjør den med hele jorda? Det er **globale** virkninger. De to svarene kan peke hver sin vei.`,
    { tab: [["Kilde", "Der den er", "For hele jorda"], ["Vannkraft", "tørre elver, vann som stiger og synker, fisk som mister gyteplasser", "små utslipp"], ["Vindkraft", "veier og master i naturen, støy, fugler, beite for rein", "små utslipp"], ["Sol", "tar plass, gruver for metaller", "små utslipp"], ["Kull og gass", "støv, sur nedbør, gruver", "store utslipp av CO₂"], ["Kjernekraft", "avfall som må voktes, liten fare for store ulykker", "små utslipp"]], t: "Lokale og globale virkninger." },
    { f: co2(), t: "Gram karbondioksid per kilowattime strøm, regnet fra gruve til skrothaug (FN-tall fra 2021, midt i store spenn). Andre undersøkelser gir litt andre tall." },
    `Tallene i figuren tar med *hele* livet til kraftverket: stålet i turbinen, betongen i dammen, transporten og rivingen. Derfor er ingen av dem null. Men legg merke til forskjellen. Kull slipper ut omtrent 80 ganger så mye som vind for den samme strømmen. Karbondioksid blandes i lufta over hele jorda, så utslipp ett sted varmer opp alle steder, også isen på Grønland. Hvordan det skjer, er tema i Naturfag 10.

### Når nær og fjern er i konflikt

På Fosen i Trøndelag ble det bygd vindkraftverk som gir mye strøm med små utslipp. Globalt er det en gevinst. Men turbinene står på vinterbeitet til reinen, og i 2021 slo Høyesterett fast at utbyggingen krenket retten samene har til å utøve kulturen sin. Etter lange protester ble det inngått avtaler i 2023 og 2024, om penger, nye beiteområder og rett til å si nei når tillatelsen går ut.

Grønland har sitt eget eksempel. Landet har mye mineraler og kanskje olje, og mange ønsker inntekter til skoler og sykehus. I 2021 bestemte politikerne likevel at det ikke skulle deles ut nye lisenser for å lete etter olje, og de forbød gruver der malmen inneholder mye uran. Noen mente det var klokt, andre at landet sa nei til framtida si.

Naturfaget kan fortelle hva som skjer med elva, reinen og lufta. Det kan ikke alene avgjøre hva som veier tyngst. Det er et politisk valg, og det må tas med alle kortene på bordet.`,
    { feil: "«Fornybar betyr at den ikke skader naturen.»", rett: "Fornybar betyr bare at kilden fylles på igjen. En regulert elv er fornybar kraft og et tap for laksen. Omvendt er uran ikke fornybart, men gir små utslipp." },
    { regel: "1. **Gjør rede:** Hva er saken? Hvilke tall finnes, og hvor kommer de fra?\n2. **To sider:** Skriv det sterkeste argumentet for *hver* side, slik de selv ville sagt det.\n3. **Skill:** Hva er fakta, og hva er verdier?\n4. **Vei:** Lokalt mot globalt, nå mot senere, hvem får fordelen og hvem får ulempen?\n5. **Konkluder** forsiktig, og si hva som kunne fått deg til å endre mening.", navn: "Slik drøfter du en energisak" },
    `### Den energien vi ikke bruker

Alle kildene har en ulempe. Derfor er energien vi *ikke* trenger, den reneste. Å isolere et hus, bytte til varmepumpe eller kjøre tre i samme bil gir det samme resultatet med mindre strøm eller drivstoff. En elbil bruker omtrent en tredel av energien en bensinbil bruker på den samme veien, fordi en bensinmotor gjør mesteparten av energien om til varme.

Men heller ikke det er gratis. Batteriet i bilen er laget av metaller fra gruver, og strømmen må komme fra et sted. Spørsmålet er hver gang det samme: Hva får vi, hva koster det, og hvem betaler?`,
    { gjor: "**Rollespill for fire til seks.** Et tenkt fjell i kommunen skal kanskje få ti vindturbiner. Velg hver deres rolle: ordfører, reineier, ansatt i kraftselskapet, 16-åring som er opptatt av klima, hytteeier, fugleforsker.\n\n1. Bruk ti minutter på å finne to fakta og ett argument for rollen din. Skriv ned kilden.\n2. Hold en høring. Alle får to minutter. Ingen avbryter.\n3. Ordføreren stiller ett spørsmål til hver.\n4. Bytt rolle med den du er mest *uenig* med, og gjenta argumentet deres så godt du kan.\n5. Skriv hver for dere: Hva ville du bestemt, og hva var det sterkeste argumentet mot?", navn: "Gjør dette: Høring om et fjell" }
  ], oppg: [
    { grad: 1, sp: "Sorter kildene i fornybare og ikke-fornybare: naturgass, bølger, uran, vind, kull, jordvarme.", svar: "Fornybare: bølger, vind, jordvarme. Ikke-fornybare: naturgass, uran, kull." },
    { grad: 2, sp: "Sett leddene i riktig rekkefølge for et vannkraftverk: turbin, transformator, magasin, generator, rør, hus.", svar: "Magasin, rør, turbin, generator, transformator, hus." },
    { grad: 3, sp: "En familie bruker 16 000 kWh i året. Hvor mye karbondioksid gir det hvis all strømmen kommer fra kull (1000 g/kWh), og hvis alt kommer fra vannkraft (11 g/kWh)?", svar: "Kull: 16 000 · 1000 g = 16 000 000 g = 16 tonn. Vannkraft: 16 000 · 11 = 176 000 g = 176 kg." },
    { grad: 3, sp: "Finn én lokal og én global virkning av å åpne en gruve for metaller til elbilbatterier. Den ene skal være positiv.", svar: "For eksempel: Lokalt kan gruva forurense vann, lage støv og ødelegge natur (negativt), men også gi arbeidsplasser (positivt). Globalt kan metallene gjøre det mulig å bytte ut bensinbiler og kutte utslipp av karbondioksid (positivt)." },
    { grad: 4, sp: "Avfallet i Camp Century ble liggende fordi folk regnet med at snøen ville gjemme det for alltid. Hvilken *modell* av isen bygde de på, og hvorfor kan vi ikke stole på den lenger? Hvem mener du bør rydde opp, og hvorfor er det vanskelig å bli enige?", svar: "De bygde på en modell der det alltid snør mer enn det smelter, slik at avfallet synker dypere. Den forutsetter at klimaet er uendret, og det er det ikke. Det finnes flere mulige svar på hvem som bør rydde: USA, som laget avfallet, Danmark, som ga tillatelsen, eller flere sammen. Det er vanskelig fordi avtalene er gamle, fordi det er dyrt, og fordi problemet først blir synlig om mange tiår. Grønlenderne, som ble minst spurt, er de som bor der." },
    { grad: 5, sp: "«Norge har nok ren strøm. Derfor har det ingen betydning for klimaet hvor mye vi bruker.» Drøft utsagnet. Bruk minst to tall fra kapitlet.", svar: "Det er riktig at norsk strøm gir små utslipp: rundt 90 prosent er vannkraft (2025), med omtrent 11 g CO₂ per kWh. Men Norge er koblet til andre land med kabler. Strøm vi ikke bruker, kan erstatte strøm fra gass (430 g) eller kull (1000 g) der, eller drive biler og fabrikker som nå bruker olje. Mer forbruk krever også flere kraftverk, og det går ut over natur lokalt. Et godt svar nevner også motargumentet: Strøm som erstatter bensin, kan gjøre det riktig å bruke *mer* strøm. Konklusjonen avhenger av hva strømmen brukes til." }
  ] },

  { navn: "Test deg selv", km: "KM13864 KM13865", inn: [
    `I et energiregnskap er det lett å velge feil formel. Begynn med å spørre hva du vet, og hva du skal finne. Enheten avslører nesten alltid svaret.`,
    { tab: [["Du skal finne …", "Enhet", "Bruk"], ["strøm, spenning, motstand", "A, V, Ω", "$U=R\\cdot I$"], ["hvor fort energien brukes", "W", "$P=U\\cdot I$"], ["hvor mye som er brukt", "Wh, kWh, J", "$E=P\\cdot t$"], ["hvor lenge det varer", "timer, dager", "$t=E:P$"], ["spenning ut av transformator", "V", "$\\frac{U_2}{U_1}=\\frac{N_2}{N_1}$"]], t: "Hvilken formel?" },
    { eks: "Nødpeilesenderen har et batteri på 18 Wh. Når den slås på, bruker den 0,75 W. Den gir 5 V. Hvor lenge varer den, og hvor stor er strømmen?", navn: "Mønstersvar: to spørsmål, to formler", los: ["**Hva vet jeg?** $E=18$ Wh, $P=0,75$ W, $U=5$ V.", "**Hvor lenge:** $t=\\frac{E}{P}=\\frac{18}{0,75}=24$ timer. Det er derfor den ikke skal slås på før den trengs.", "**Hvor stor strøm:** $P=U\\cdot I$ gir $I=\\frac{P}{U}=\\frac{0,75}{5}=0,15$ A, altså 150 mA.", "**Rimelig?** Den bruker nesten fire ganger så mye som sporsenderen. Den skal nå lenger og må rope høyere."] },
    `### Tilbake til grafen

Her er alle seks tallene Grete har fått, tegnet som punkter. De ligger ikke helt på linje. Noen dager var det litt skyer, andre dager ble det tatt flere bilder. Slik er ekte data. Men retningen er ikke til å ta feil av.`,
    { f: batterigraf(), t: "Energien i batteriet hver kveld. Legg en linjal langs punktene." },
    { eks: "Batteriet falt fra 54 til 25 Wh på fem dager. Hvor mye er det per dag, og stemmer det med budsjettet?", los: ["Endringen er $25-54=-29$ Wh.", "Per dag: $\\frac{-29}{5}=-5,8$ Wh.", "Budsjettet sa 10 Wh inn og 16 Wh ut, altså −6 Wh per dag. Det stemmer godt.", "To helt ulike veier, én gjennom grafen og én gjennom apparatene, ga nesten samme svar. Da kan Grete stole på modellen."] },
    { les: "Basens bok", av: "Florø, torsdag 14. mai", tekst: "De har slått av kameraet. Amir sier det ikke hjelper stort. En wattime om dagen.\n\nTi inn, seksten ut. Jeg var telegrafist i førti år og har aldri tenkt på strøm som noe man kan telle på fingrene.\n\nKristi himmelfart i dag, og snart 17. mai. De har flagg med, selvsagt. Det veier 30 gram, og Ragnhild har klaget på hvert av dem." },
    `Et raskt overslag er den beste vakta mot regnefeil. Før du bruker formelen, gjetter du omtrent hva svaret bør bli. Et lite apparat trekker mye mindre enn én ampere fra et batteri. En vannkoker trekker nesten ti ampere fra stikkontakten. En husholdning bruker titusenvis av kilowattimer i året, ikke millioner. Får du at sporsenderen trekker 40 ampere, har du glemt å gjøre om fra milliampere. Da er det ikke noe galt med fysikken din, bare med et komma, og det finner du fordi du visste hva du ventet. Den vanen er verdt mer enn formelen.

### Prognose 3: Når blir de stille?

Nå skal du gjøre det samme som Grete. Lag en prognose for når batteriet er tomt, og sporsenderen og telefonen stanser. Skriv dag, dato og omtrentlig tidspunkt på døgnet, og si hvor sikker du er. Bruk de fire leddene.

Tenk særlig på forbeholdet. Hva kan få det til å skje *tidligere* enn linja sier? Hva kan få det til å skje senere? Og det viktigste: Hva bør Grete gjøre hvis de blir stille på den dagen du har regnet ut, og hva bør hun gjøre hvis det skjer to dager før?`
  ], oppg: [
    { grad: 1, sp: "Hvilken enhet passer?\n\na) Batteriet til en elbil rommer 60 …\n\nb) Mikrobølgeovnen er på 800 …\n\nc) Sikringen tåler 10 …", svar: "a) kWh, b) W, c) A" },
    { grad: 2, sp: "En pære på 12 V har motstanden 24 Ω. Finn strømmen, effekten og hvor mye energi den bruker på fem timer.", svar: "I = 12 : 24 = 0,5 A. P = 12 · 0,5 = 6 W. E = 6 · 5 = 30 Wh." },
    { grad: 3, sp: "To like varmetråder på 20 Ω kan kobles til 10 V i serie eller i parallell. Hvilken kobling gir mest varme? Regn ut effekten i begge tilfellene.", svar: "Serie: R = 40 Ω, I = 0,25 A, P = 10 · 0,25 = 2,5 W. Parallell: hver får 10 V, I = 0,5 A i hver, 1 A til sammen, P = 10 · 1 = 10 W. Parallell gir fire ganger så mye varme." },
    { grad: 3, sp: "Finn feilen: «Transformatoren gjør 230 V om til 23 V. Da får vi en tidel av energien, og resten er spart.»", svar: "Energien blir ikke mindre. Når spenningen blir en tidel, kan strømmen bli ti ganger så stor, og effekten er nesten den samme. Transformatoren sparer ingenting, den endrer bare forholdet mellom spenning og strøm. (Litt går tapt som varme.)" },
    { grad: 4, sp: "Skriv prognose 3 med fire ledd: Når er batteriet tomt?", svar: "For eksempel: Data: 25 Wh etter dag 18, og det har falt 5,8 Wh om dagen. Modell: Rett linje, fordi forbruket og ladingen er omtrent like hver dag. Svar: 25 : 5,8 ≈ 4,3 dager. Batteriet er tomt natt til dag 23, altså natt til tirsdag 19. mai, trolig mellom søndag 17. og onsdag 20. mai. Forbehold: Overskyet vær eller en kald natt kan gi stans tidligere, fordi et kaldt batteri ikke får gitt fra seg det siste. Sparing og mye sol kan gi en dag ekstra. Råd: Blir de stille rundt mandag kveld, er det ventet. Blir de stille lørdag, er det ikke batteriet, og da er det mer alvorlig. Regelen om 24 timer gjelder uansett." },
    { grad: 5, sp: "En kommune kan bruke 100 millioner kroner på ett av disse: tre vindturbiner, solceller på alle skolene, eller isolering av alle kommunale bygg. Hvilke spørsmål må besvares før noen kan velge? Lag en liste med minst seks, og del dem i lokale og globale, og i fakta og verdier.", svar: "For eksempel: Hvor mange kWh gir eller sparer hvert tiltak i året, og hvor lenge varer det? (fakta) Når på året kommer strømmen? (fakta, lokalt) Hvilken natur blir berørt? (fakta, lokalt) Hvor store utslipp gir produksjonen av utstyret? (fakta, globalt) Hvilke utslipp blir det mindre av, og hvor? (fakta, globalt) Hvor mye er et urørt fjell verdt? (verdier, lokalt) Skal pengene gå til det som gir mest strøm, eller det som gir best inneklima for barna? (verdier, lokalt) Hvor stort ansvar har en liten kommune for hele jorda? (verdier, globalt)" }
  ] }
  ],
  samf: trekretser(),
  sam: ["Strøm er ladninger som flytter seg. Spenningen dytter, motstanden bremser: $U=R\\cdot I$.", "I serie er strømmen lik og spenningen delt. I parallell får alle hele spenningen, og strømmen deler seg.", "Effekt er hvor fort energien brukes: $P=U\\cdot I$. Energi er hvor mye: $E=P\\cdot t$.", "kW er fart, kWh er mengde.", "Strøm lager magnetfelt. Et magnetfelt som *endrer seg*, lager spenning.", "Høy spenning gir liten strøm og lite tap i kraftlinjene.", "Alle energikilder har virkninger, lokalt og globalt. Fornybar betyr ikke uten ulemper.", "Elektrisk arbeid i hus gjøres av elektriker. Blir noen skadet av strøm: Bryt strømmen, og ring 113."]
}
]];
}
