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
  + strek("M84 76V44M74 52H94M562 72V40M552 48H572", KULL, 3) + strek("M74 52Q320 268 552 48", KULL, 1.8) + strek("M94 52Q330 262 572 48", KULL, 1.8) + pil(150, 238, 210, 238, "#fff", 0) + strek("M206 200V188M440 200V188M206 194H440", "#12304a", 2) + TX(323, 186, "5376 m", { s: 19 }) + TX(30, 240, "kraftverket", { s: 17, a: "start", f: "#fff" }) + TX(610, 240, "Nuuk", { s: 17, a: "end", f: "#fff" }) + P("M296 212l10 10h30l12 -10Z", "#d8472f", 1.8), "To fjell på hver sin side av en fjord. Kraftledninger henger i ett eneste spenn på 5376 meter over fjorden, fra kraftverket til Nuuk", 620);
const co2 = () => { const l = [["kull", 1000], ["gass", 430], ["sol", 37], ["vind", 12], ["vann", 11], ["kjerne", 5]], k = .42; return fig(600, 268, l.map(([n, v], i) => TX(66, 26 + i * 43, n, { s: 18, a: "end" }) + R(80, 6 + i * 43, Math.max(3, v * k), 30, v > 100 ? "#6b6f76" : "#6fae85", 3, 2) + TX(80 + Math.max(3, v * k) + 12, 27 + i * 43, tall(v) + (i ? "" : " gram"), { s: 18, a: "start" })).join(""), "Søyler for gram karbondioksid per kilowattime: kull 1000, gass 430, sol 37, vind 12, vann 11 og kjernekraft 5", 560); };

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
    { f: vannrenne(), t: "Batteriet er pumpa. Pæra er møllehjulet. Vannet blir ikke brukt opp, det går rundt." },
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
    { eks: "To motstander på 10 Ω og 20 Ω er koblet i serie til 9 V. Finn strømmen og spenningen over hver av dem.", f: F.krets({ serie: [{ t: "motstand", r: 10, navn: "R1", verdi: true }, { t: "motstand", r: 20, navn: "R2", verdi: true }], spenning: 9, maks: 400 }), los: ["Motstanden til sammen: $R=10+20=30$ Ω.", "Strømmen: $I=\\frac{9}{30}=0,3$ A. Den er lik gjennom begge.", "Spenningen over hver: $U_1=10\\cdot 0,3=3$ V og $U_2=20\\cdot 0,3=6$ V.", "Kontroll: $3+6=9$ V, akkurat det batteriet gir. Den største motstanden får mest."] },
    { eks: "Mobilen (10 Ω) og hodelykta (40 Ω) lades samtidig fra batteriet på 5 V, i parallell. Hvor stor strøm må batteriet gi?", f: F.krets({ parallell: [{ t: "motstand", r: 10, navn: "mobil", verdi: true }, { t: "motstand", r: 40, navn: "lykt", verdi: true }], spenning: 5, maks: 400 }), los: ["Mobilen får hele spenningen: $I_1=\\frac{5}{10}=0,5$ A.", "Det gjør hodelykta også: $I_2=\\frac{5}{40}=0,125$ A.", "Til sammen: $I=0,5+0,125=0,625$ A.", "Motstanden til sammen er $\\frac{5}{0,625}=8$ Ω. Det er *mindre* enn begge hver for seg. En ekstra vei gjør det alltid lettere å komme fram, slik en ekstra kasse gjør det i butikken."] },
    `### Slik finner du feilen

En krets som ikke virker, kan granskes slik en lege undersøker en pasient. Amir gjør det i denne rekkefølgen:

1. Er kilden i orden? Mål spenningen over batteriet.
2. Mål spenningen over hver del mens kretsen er koblet til. Er det null volt over alt unntatt ett sted, og hele spenningen *der*, har du funnet bruddet.
3. Koble fra, og mål motstanden over den delen. Et brudd gir uendelig motstand.

Over venstre halvdel av panelet måler han 6 V. Over høyre måler han 0. Så måler han celle for celle til han finner den ene. Å lodde den på isen lar seg ikke gjøre, men nå vet han at det ikke er *hans* feil, og at resten av anlegget er friskt.

### Hjemme hos deg

I huset er alt koblet i parallell. Derfor får hvert apparat 230 V, og derfor går kjøleskapet selv om du slår av lyset. Men parallellkobling har en bakside: Hvert apparat du kobler til, legger sin strøm til de andres. Alt sammen går gjennom de samme ledningene i veggen, og de blir varme.

Derfor har hver kurs en **sikring**. Blir strømmen for stor, bryter den kretsen. En **jordfeilbryter** gjør noe annet: Den sammenligner strømmen ut med strømmen tilbake. Mangler det noe, går strømmen kanskje gjennom et menneske, og den slår av på et øyeblikk.`,
    { eks: "En kurs har en sikring på 16 A. Kan vannkokeren (8,7 A), varmeovnen (5,2 A) og hårføneren (7,8 A) stå på samtidig?", los: ["De er koblet i parallell, så strømmene legges sammen: $8,7+5,2+7,8=21,7$ A.", "Det er mer enn 16 A. Sikringen slår av etter en stund.", "Vannkokeren og ovnen alene gir 13,9 A, og det går bra. En større sikring er *ikke* løsningen. Da ville ledningene i veggen blitt for varme før den slo av."] },
    { regel: "- Elektrisk arbeid i hus gjøres av en registrert elektriker. Det er loven, og det er for å hindre brann.\n- Koble aldri skjøteledninger etter hverandre, og dekk aldri til en ovn.\n- Har noen fått strøm i seg: *Bryt strømmen først*, så du ikke får den i deg selv. Ring 113.", navn: "Strøm hjemme" },
    { gjor: "**Du trenger:** en knappcelle CR2032 (3 V), tre røde lysdioder, aluminiumsfolie klippet i strimler, limbånd og papp.\n\n1. Klem en lysdiode over knappcella, med det lange beinet mot pluss. Lyser den?\n2. Bygg en parallellkobling på pappen: to strimler av folie fra batteriet, og diodene som trinn i en stige mellom dem.\n3. Bygg en seriekobling med to dioder etter hverandre. Hva skjer nå?\n4. Lag et brudd i hver krets, og beskriv forskjellen.\n\n**Forklar:** En rød lysdiode trenger omtrent 1,8 V for å lyse. Hvor mye trenger to i serie? Hvor mye trenger to i parallell?\n\n**Sikkerhet:** Knappceller er livsfarlige å svelge. Hold dem unna små barn og dyr, og lever dem til gjenvinning. Har noen svelget en: Ring 113.", navn: "Forsøk: Stigen og rekka" }
  ], oppg: [
    { grad: 1, sp: "Serie eller parallell?\n\na) Lysene slukker alle når ett ryker.\n\nb) Stikkontaktene på kjøkkenet.\n\nc) Batteriene i en lommelykt, der det ene ligger etter det andre.", svar: "a) serie, b) parallell, c) serie" },
    { grad: 2, sp: "Tre like pærer på 5 Ω er koblet i serie til 6 V.\n\na) Hva er motstanden til sammen?\n\nb) Hvor stor er strømmen?\n\nc) Hvor stor er spenningen over hver pære?", svar: "a) 15 Ω, b) 6 : 15 = 0,4 A, c) 5 · 0,4 = 2 V" },
    { grad: 3, sp: "Regn ut strømmen i hver gren, strømmen fra batteriet og motstanden til sammen.", f: F.krets({ parallell: [{ t: "motstand", r: 20, navn: "R1", verdi: true }, { t: "motstand", r: 5, navn: "R2", verdi: true }], spenning: 5, maks: 380 }), svar: "I gjennom R1: 5 : 20 = 0,25 A. Gjennom R2: 5 : 5 = 1 A. Til sammen 1,25 A. Motstanden er 5 : 1,25 = 4 Ω." },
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
    { tab: [["Apparat", "Effekt (W)", "Timer per døgn", "Energi (Wh)"], ["sporsender", "0,2", "24", "4,8"], ["satellittelefon", "2", "2", "4,0"], ["mobil med kart", "1", "3", "3,0"], ["blodsukkermåler, pumpe", "0,06", "24", "1,4"], ["hodelykter", "0,6", "2", "1,2"], ["kamera", "2", "0,5", "1,0"], ["temperaturlogger", "0,025", "24", "0,6"], ["**til sammen**", "", "", "**16,0**"]], t: "Energibudsjettet for ett døgn." },
    { f: budsjett(), t: "Før stormen gikk de 4 wattimer i pluss hver dag. Nå går de 6 i minus." },
    `Hver halvdel av panelet gir i snitt 10 Wh om dagen. Det er lite, for sola står lavt, panelet ligger flatt på pulken, og Amir kan bare lade når batteriet er varmt nok.

Kan de kutte? Det diskuterer de i teltet tirsdag. Blodsukkermåleren er utenfor diskusjon. Kameraet kan legges bort. Men hva med sporsenderen? Den er den største posten, og den er samtidig det eneste som viser Grete hvor de er hver time av døgnet. Ragnhild vil slå den av om natta. Hedda vil heller kutte telefonen. De blir enige om å la den stå på, fordi den er det som ville ledet hjelpen fram.

Et budsjett kan regnes ut. Hva som er viktigst, må noen bestemme.`,
    { feil: "«Laderen er på 20 kWh.» «Vi brukte 3 kW i går.»", rett: "kW er hvor *fort*, som farten på en bil. kWh er hvor *mye*, som strekningen. En lader har en effekt: 20 W. Et forbruk er en energi: 3 kWh." },
    `### Hva koster det hjemme?

Hjemme kommer regningen i kroner. I 2025 betalte norske husholdninger i snitt omtrent 1,25 kroner per kilowattime, med nettleie, avgifter og støtte regnet med.`,
    { eks: "Hva koster en dusj på ti minutter når vannet varmes med 20 kW? Hvor mange ganger kan du lade en mobil (0,015 kWh) for den samme energien?", los: ["Tiden i timer: 10 minutter er $\\frac{10}{60}=\\frac{1}{6}$ time.", "Energien: $20\\cdot \\frac{1}{6}\\approx 3,3$ kWh.", "Prisen: $3,3\\cdot 1,25\\approx 4,10$ kr.", "Mobilen: $3,3:0,015=220$ ganger. Å varme vann koster mye. Å drive elektronikk koster lite."] },
    `### Virkningsgrad

Energi blir aldri borte, men noe av den havner der du ikke vil ha den. **Virkningsgraden** er den delen som gjør nytte: nyttig energi delt på tilført energi. En glødepære gjorde omtrent 5 prosent av strømmen om til lys og resten til varme. En LED-pære klarer 40 prosent eller mer.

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
