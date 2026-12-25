/* Fysikk 1, kapittel 11. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 11 ---------- */
const rigg = () => fig(640, 360, R(0, 0, 640, 360, "#f6f4ee", 0, 0) + R(170, 96, 470, 14, "#b98f5e", 0, 2.2) + R(560, 110, 16, 232, "#b98f5e", 0, 2.2) + strek("M0 342H640", S, 3) + R(212, 52, 84, 44, "#8b96a0", 5, 2.4) + TX(254, 80, "motor", { s: 17 }) + R(196, 70, 16, 8, "#5b636b", 0, 1.6) + R(150, 52, 46, 44, "#e9d3a6", 4, 2.2) + strek("M150 74V238", S, 2.2) + R(132, 238, 36, 40, "#5d666f", 4, 2.4) + TX(178, 266, "0,50 kg", { s: 18, a: "start" }) + maalpil(84, 82, 84, 338, S, 2.4) + TX(72, 216, "1,00 m", { s: 18, a: "end" }) + pil(118, 206, 118, 268, BLA, 4) + strek("M296 60H380V32H430M296 90H520V32H470", ROD, 2.6) + R(430, 22, 40, 20, "#fff", 2, 2.4) + TX(450, 15, "10,0 Ω", { s: 18 }) + strek("M405 32V67H436M464 67H495V32", ROD, 2.2) + C(450, 67, 14, "#fff", 2.4) + TX(450, 73, "V", { s: 17 }) + TX(330, 206, "Loddet faller jevnt og drar\nmotoren rundt. Da virker\nden som generator.", { s: 18, a: "start", v: 500 }).replace(/x="330"/g, 'x="290"'), "Et lodd henger i en snor som er viklet på en spole på akselen til en liten motor. Når loddet synker 1,00 meter, driver det motoren rundt, og strømmen går gjennom en motstand på 10,0 ohm. Et voltmeter måler spenningen");
const effgraf = () => diagram({ b: 600, h: 340, x: [0, 7, 1], y: [0, 3, .5], xn: "energi loddet gir fra seg, mgh (J)", yn: "elektrisk energi (J)", serier: [{ p: [[.978, 0], [6.6, .4452 * 6.6 - .4354]], f: BLA, w: 2.8 }, { p: [[0, 0], [3, 3]], f: GRA, w: 2.2, stiplet: true }, { p: [[1.96, .43], [2.94, .87], [3.92, 1.3], [4.91, 1.82], [5.89, 2.14]], f: S, punkt: true, linje: false }], ekstra: (X, Y) => TX(X(3.15), Y(2.72), "uten tap", { s: 18, a: "start", f: "#5d666f", halo: "#fff" }) + TX(X(4.2), Y(.72), "stigningstall 0,45", { s: 18, a: "start", f: BLA, halo: "#fff" }) + C(X(.978), Y(0), 5, "#fff", 2.2) + TX(X(1.75), Y(.09), "0,98 J", { s: 18, a: "start", halo: "#fff" }) + pil(X(1.7), Y(.13), X(1.12), Y(.04), S, 2.2), alt: "Elektrisk energi mot energien loddet gir fra seg. Fem målepunkter ligger på en rett linje med stigningstall 0,45 som krysser den vannrette aksen ved 0,98 joule" });
const temakart = () => { const N = [[112, 62, "krefter", "jevn fart: hva\nholder igjen?"], [528, 62, "energi", "mgh inn,\nPt ut"], [112, 252, "kretser", "U²/R i\nmotstanden"], [528, 252, "usikkerhet", "tid, spenning,\ngjentak"], [320, 300, "samfunn", "vannkraft, malmtoget"]]; return fig(640, 350, N.map(([x, y]) => strek(`M320 156L${x} ${y}`, GRA, 3)).join("") + E(320, 156, 118, 46, "#fbf0d8", 2.6) + TX(320, 150, "Energi lagret\ni høyde", { s: 20 }) + N.map(([x, y, a, b]) => { const h = b.includes("\n") ? 88 : 64, B = 204; return R(x - B / 2, y - h / 2, B, h, "#e7eff7", 10, 2.2) + TX(x, y - h / 2 + 26, a, { s: 19 }) + TX(x, y - h / 2 + 49, b, { s: 17.5, v: 500 }); }).join(""), "Tankekart for temaet energi lagret i høyde, med grenene krefter, energi, kretser, usikkerhet og samfunn"); };
const jernveien = () => { const L = [["13,8 mrd. år siden", "Hydrogen blir til i big bang.", "#cfe0f2"], ["i milliarder av år", "Stjerner lager tyngre stoffer av det.", "#f5c542"], ["på sekunder", "Eksplosjoner lager nikkel-56.", "#e8743b"], ["på måneder", "Nikkelet blir til jern.", "#d9b38c"], ["4,6 mrd. år siden", "En sky av gass og støv blir til sola og jorda.", "#9cc4e4"], ["1,9 mrd. år siden", "Jernet samles til malm i Kiruna.", "#6b5a52"], ["i dag", "Toget ruller mot havet.", "#7b4a3a"]]; return fig(640, L.length * 60 + 4, strek(`M226 30V${L.length * 60 - 30}`, S, 3) + L.map(([a, b, f], i) => C(226, 30 + i * 60, 14, f, 2.4) + TX(200, 37 + i * 60, a, { s: 18, a: "end" }) + TX(254, 37 + i * 60, b, { s: 18, a: "start", v: 500 })).join(""), "Veien til jernet i sju trinn: hydrogen fra big bang, stjerner, eksplosjoner som lager nikkel-56, nikkelet blir til jern, sola og jorda dannes, jernet samles til malm, og toget ruller"); };
const trapp = () => { const L = [["resultatet ditt", "#cfe0f2"], ["videre i faget", "#b5d3ec"], ["hvor modellen slutter", "#f5dfa6"], ["noe du ikke har lært", "#efc98a"]]; return fig(640, 240, L.map(([n, f], i) => R(8 + i * 156, 168 - i * 44, 156, 66 + i * 44, f, 0, 2.2) + TX(86 + i * 156, 158 - i * 44, `spørsmål ${i + 1}`, { s: 17.5, v: 500 }) + TX(86 + i * 156, 196 - i * 44, n.replace(/ (?=\S+$)/, "\n"), { s: 18 })).join(""), "En trapp med fire trinn: resultatet ditt, videre i faget, hvor modellen slutter, og noe du ikke har lært"); };
const samfig11 = () => samfig([
  { t: "Før", f: "#e7eff7", u: TX(16, 72, "tema, mål, spørsmål", { s: 18, a: "start", v: 500 }) + TX(16, 106, "risiko og reserveplan", { s: 18, a: "start", v: 500 }) + TX(16, 140, "prøv alt utstyret én gang", { s: 18, a: "start", v: 500 }) },
  { t: "Under", f: "#e7eff7", u: TX(16, 72, "si hva du venter", { s: 18, a: "start", v: 500 }) + TX(16, 106, "mål, gjenta, tegn", { s: 18, a: "start", v: 500 }) + TX(16, 140, "si hva tallet betyr", { s: 18, a: "start", v: 500 }) },
  { t: "I samtalen", f: "#fbf0d8", u: TX(16, 72, "fysikken først, så formelen", { s: 18, a: "start", v: 500 }) + TX(16, 106, "tenk høyt når du er usikker", { s: 18, a: "start", v: 500 }) + TX(16, 140, "si hvor modellen slutter", { s: 18, a: "start", v: 500 }) },
  { t: "Gjennom hele faget", f: "#fbf0d8", u: TX(16, 72, "energien er bevart", { s: 19, a: "start" }) + TX(16, 106, "krefter endrer fart", { s: 18, a: "start", v: 500 }) + TX(16, 140, "en måling avgjør", { s: 18, a: "start", v: 500 }) }
], "Fire ruter: før, under, i samtalen og gjennom hele faget");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Hele faget", f: rigg(),
  laer: ["forberede deg til en muntlig-praktisk eksamen i fysikk", "gjennomføre et forsøk fra plan til konklusjon", "snakke fysikk, også når du er usikker", "bruke hele faget på ett spørsmål"],
  inn: [
    `Fysikk er ikke ti kapitler. Det er noen få ideer som går igjen: Krefter endrer fart, energi er bevart, varme går fra varmt til kaldt, og en måling avgjør. Dette kapitlet setter dem sammen. Først ser vi på hvordan du blir vurdert, så gjør vi et forsøk fra start til slutt, og så skal du høre hvordan en samtale om det kan gå.

Til slutt skylder boka deg et svar.`
  ],
  del: [
  { navn: "Forberedelsen", km: "KM5137 KM5136 KM5134", inn: [
    `I Fysikk 1 får du én standpunktkarakter. I tillegg *kan* du trekkes ut til eksamen, og den er **muntlig-praktisk med forberedelsesdel**. Den lages og sensureres lokalt. Det finnes altså ingen skriftlig eksamen i faget.

Ordene er viktige. *Muntlig* betyr at du skal kunne forklare, svare og diskutere. *Praktisk* betyr at du skal gjøre noe, som regel et forsøk eller en demonstrasjon. *Forberedelsesdel* betyr at du får en oppgave eller et tema på forhånd og kan planlegge. Hvor lang tid du har, hva du får bruke, og hvordan dagen er lagt opp, får du vite av læreren din. Reglene kan endres, og de som gjelder nå, står hos Utdanningsdirektoratet (udir.no).

### Hva de ser etter

Karakteren settes etter kompetansemålene i læreplanen. De som hører på, er altså ikke ute etter om du husker en formel. De vil vite om du kan *bruke* fysikk:`,
    { tab: [["De spør seg", "Det viser du ved å"], ["Forstår kandidaten begrepene?", "forklare med egne ord før formelen kommer"], ["Henger det sammen?", "koble forsøket til andre deler av faget"], ["Er arbeidet systematisk?", "ha en plan, gjenta målinger, holde ett og ett forhold fast"], ["Kan resultatet vurderes?", "oppgi usikkerhet og si hva som er mest usikkert"], ["Kjenner kandidaten grensene?", "si når modellen ikke lenger gjelder"]], t: "Fem spørsmål det lønner seg å svare på før noen stiller dem." },
    `### Fra tema til plan

Sett at temaet er **«Energi lagret i høyde»**. Mange begynner å skrive ned alt de vet. Det er bedre å begynne med å lete etter *forbindelser*, for det er dem samtalen kommer til å følge.`,
    { f: temakart(), t: "Et tankekart for ett tema. Hver gren er en vei samtalen kan ta, og for hver av dem bør du ha ett eksempel klart." },
    `Så velger du noe du kan *måle*. Et godt forsøk til eksamen har fire egenskaper:

- **Det svarer på et spørsmål.** «Hvor mye av energien blir til strøm?» er bedre enn «Vi ser på en motor».
- **Det er enkelt nok til å lykkes** med hendene dine, på den tida du har.
- **Det gir tall** som kan bli en graf, helst en rett linje.
- **Det bommer på en lærerik måte.** Et forsøk uten avvik gir deg lite å snakke om.`,
    { eks: "Lag en plan for et forsøk om temaet «Energi lagret i høyde».", navn: "En plan på én side", los: [
      "**Spørsmål:** Hvor stor del av energien til et lodd som synker, kan en liten motor gjøre om til elektrisk energi? Avhenger det av hvor tungt loddet er?",
      "**Hypotese:** Virkningsgraden øker med lasten, for friksjonen i motoren er omtrent den samme hver gang.",
      "**Metode:** Loddet drar motoren rundt mens det synker 1,00 m. Mål spenningen over en kjent motstand, og tida.",
      "**Formler:** Inn: $E_p = mgh$. Ut: $E = \\frac{U^2}{R} \\cdot t$. Grafen er ut mot inn.",
      "**Varierer:** massen, 0,20–0,60 kg. **Holder fast:** høyden, motstanden, motoren og snora.",
      "**Risiko:** Loddet kan falle på føtter. Pute på gulvet, sko på, og ingen hender under.",
      "**Reserve:** En tabell med egne målinger fra øvingen, i tilfelle noe ryker på dagen.",
      "**Rimelig?** Loddet på 0,50 kg gir 4,9 J. En liten motor er ikke god, så noen joule ut er det vi kan vente."] },
    `### Uka før

Det som virker best, er kjedelig: Gjør forsøket *helt* minst én gang, med det samme utstyret. Forklar det så høyt for noen som ikke tar fysikk. Der du stopper opp, er det hull. Skriv ned tre spørsmål du håper ikke kommer, og finn ut hva du ville svart. De kommer ofte.

Lag ett ark med stikkord, hvis det er lov. Skriv overskrifter og tall du trenger, ikke hele setninger. Den som leser opp, mister kontakten med dem som hører på.`,
    { feil: "Å velge det mest imponerende forsøket.", rett: "Velg det du forstår best. Et lodd i en snor, forklart helt til bunns, er bedre enn et avansert apparat du bare kan betjene." },
    { tenk: "Hvorfor er det lurt å si hypotesen *før* du måler, også når du alt vet svaret fra øvingen?", svar: "Da viser du hvordan fysikk virker: En modell gir en forutsigelse, og målingen prøver den. Det gjør også avviket interessant i stedet for pinlig." }
  ], oppg: [
    { grad: 2, sp: "Velg ett av temaene «Bevegelse med luftmotstand», «Varmekapasitet» og «Stråling». Lag et tankekart med minst fire grener, og skriv ett eksempel ved hver.", svar: "Eksempel for varmekapasitet: energi ($Q = cm\\Delta T$), kretser ($Pt$ fra varmeren), usikkerhet (tap til lufta, grafen forlenges tilbake), samfunn (hav som lagrer varme, varmtvannstank). Hver gren skal kunne kobles til de andre." },
    { grad: 3, sp: "En elev skriver: «Spørsmål: Hvordan virker en pendel?» Skriv om til et spørsmål som kan besvares med en graf, og si hva som skal varieres og holdes fast.", svar: "«Hvordan avhenger svingetida av lengden på snora?» Varier lengden. Hold massen og utslaget fast, og hold utslaget lite. Tegn $T^2$ mot lengden: En rett linje gjennom origo støtter modellen." },
    { grad: 4, sp: "Skriv en plan på én side, etter mønsteret i eksemplet, for temaet «Virkningsgrad». Velg et annet forsøk enn det med motoren.", svar: "For eksempel vannkoker eller kokeplate: spørsmål, hypotese, metode, formler for inn ($Pt$) og ut ($cm\\Delta T$), hva som varieres (vannmengden), hva som holdes fast, risiko (skålding) og reserve.\nSjekk planen mot de fire egenskapene i teksten." }
  ] },
  { navn: "Forsøket", km: "KM5137 KM5131 KM5126 KM5132", inn: [
    `I kapittel 6 fikk du i oppgave å planlegge et forsøk der en motor løfter et lodd. Nå skal det gå baklengs. Loddet synker, og motoren blir en **generator**. Det er malmtoget i miniatyr: en last på vei ned, en motor som holder igjen, og strøm ut.

### Utstyr og risiko

Dette trengs: en liten likestrømsmotor med gir og en spole på akselen, snor, lodd fra 0,20 til 0,60 kg, en motstand på 10,0 Ω, et voltmeter, stoppeklokke og meterstokk. Spenningen er bare noen få volt og ufarlig. Det farlige er loddet: Legg en pute under, og hold føttene unna.

### Målingene

Loddet blir sluppet, og etter noen centimeter faller det med *jevn* fart. Da er summen av kreftene null, som i 3A, og nesten ingenting av energien går til fart. Gruppa leser av spenningen midt i fallet og måler tida for 1,00 m. Hver måling er gjort fem ganger, og tabellen viser snittet. Rekkefølgen på loddene er stokket, så en motor som blir varm underveis, ikke lager et falskt mønster.`,
    { tab: [["Masse", "Spenning", "Tid", "Ut (J)", "Virkningsgrad"], ["0,20 kg", "0,72 V", "8,3 s", "0,43", "22 %"], ["0,30 kg", "1,46 V", "4,1 s", "0,87", "30 %"], ["0,40 kg", "2,19 V", "2,7 s", "1,30", "33 %"], ["0,50 kg", "2,94 V", "2,1 s", "1,82", "37 %"], ["0,60 kg", "3,66 V", "1,6 s", "2,14", "36 %"]], t: "Eksempel på målinger, laget for boka. Virkningsgraden er energien ut delt på mgh. Med en annen motor blir tallene andre, men mønsteret likt." },
    { eks: "Vis hvordan raden for 0,50 kg er regnet ut, og finn usikkerheten. De fem tidene var 2,2, 2,0, 2,1, 2,1 og 2,1 s. Spenningen svingte med ±0,05 V.", navn: "Én rad i tabellen", los: [
      "**Inn:** $E_p = 0{,}50 \\cdot 9{,}81 \\cdot 1{,}00\\text{ J} = 4{,}91\\text{ J}$",
      "**Ut:** $E = \\frac{U^2}{R} \\cdot t = \\frac{2{,}94^2}{10{,}0} \\cdot 2{,}1\\text{ J} = 1{,}82\\text{ J}$",
      "**Virkningsgrad:** $\\eta = \\frac{1{,}82}{4{,}91} = 0{,}37$",
      "**Usikkerhet i tida:** $\\frac{2{,}2 - 2{,}0}{2}\\text{ s} = 0{,}1\\text{ s}$, som er 4,8 %.",
      "**Usikkerhet i spenningen:** 1,7 %. Den er i andre potens og teller dobbelt, altså 3,4 %.",
      "**Samlet:** omtrent 8 %. Svaret er $\\eta = 0{,}37 \\pm 0{,}03$.",
      "**Rimelig?** Ja. Små motorer med gir er dårlige generatorer. Det viktigste er at usikkerheten er mye mindre enn forskjellen mellom 22 % og 37 %. Hypotesen står."] },
    `### Grafen sier mer enn tabellen`,
    { f: effgraf(), t: "Energien ut mot energien inn. Den stiplede linja viser hvordan det ville vært uten tap." },
    `Punktene ligger på en rett linje:

$$E_{\\text{ut}} = 0{,}45 \\cdot E_p - 0{,}44\\text{ J}$$

Den kan leses slik: Når loddet gir 1 J mer, kommer det 0,45 J mer ut. Men linja går *ikke* gjennom origo. Den treffer null ved 0,98 J. Så mye går med til å overvinne den faste friksjonen i motor og gir, uansett last. Resten av tapet øker med lasten, for det er strøm som varmer opp viklingene i motoren, slik du så i 7C.

Nå kan modellen prøves på noe som ikke er målt. Et lodd på 0,10 kg gir $0{,}10 \\cdot 9{,}81 \\cdot 1{,}00\\text{ J} = 0{,}98\\text{ J}$, og er altså akkurat på grensen til ikke å klare å drive motoren. Gruppa hengte det på, og det ble hengende. Det er den mest overbevisende delen av hele forsøket, for linja var tegnet *før* de prøvde.

### Avvik og feilkilder

En liste over alt som kan gå galt, er ikke en vurdering. Ta de to eller tre som betyr mest, si hvilken vei de trekker, og regn på dem hvis du kan. Da ser du ofte at noe du var bekymret for, ikke betyr noe:

- **Det siste punktet ligger under linja.** Tida på 1,6 s er kort, og reaksjonstida betyr mye. En film av fallet ville vært bedre.
- **Farten er ikke jevn helt fra start.** På de første centimetrene går litt av energien til å få opp farten. Med 0,50 kg er sluttfarten 0,5 m/s, og bevegelsesenergien $\\frac{1}{2} \\cdot 0{,}50 \\cdot 0{,}5^2\\text{ J} = 0{,}06\\text{ J}$, vel én prosent. Det kan gruppa se bort fra.
- **Motstanden blir varm.** Med over 1 W kan resistansen endre seg litt.

### Konklusjon

Motoren gjorde 22–37 % av energien til loddet om til elektrisk energi. Virkningsgraden økte med lasten fordi en del av tapet er fast. *Det samme gjelder toget:* Motoren i et lokomotiv er mange tusen ganger større, og de faste tapene blir små i forhold. Der er virkningsgraden 89 %.`,
    { snakk: "Dere skal gjøre forsøket om igjen, men har bare lov til å forbedre én ting. Hva velger dere, og hvordan kan dere vise at det hjalp?" },
    { tenk: "Hva skjer med farten til loddet hvis du kobler fra motstanden, slik at det ikke går strøm?", svar: "Det faller mye fortere. Uten strøm er det nesten ingenting som holder igjen, bare friksjonen. Det er strømmen som bremser. Slik virker også den elektriske bremsen på toget: Uten et sted å sende strømmen blir det ingen bremsekraft." }
  ], oppg: [
    { grad: 2, sp: "Kontroller raden for 0,30 kg i tabellen: energien inn, energien ut og virkningsgraden.", svar: "Inn: $0{,}30 \\cdot 9{,}81 \\cdot 1{,}00 = 2{,}94$ J\nUt: $\\frac{1{,}46^2}{10{,}0} \\cdot 4{,}1 = 0{,}87$ J\n$\\eta = 0{,}30$" },
    { grad: 3, sp: "Hvor stor er bremsekraften fra motoren og giret på loddet på 0,50 kg mens det synker med jevn fart? Hvor stor effekt gir loddet fra seg, og hvor stor effekt når fram til motstanden?", svar: "Jevn fart: kraften er lik tyngden, 4,9 N.\nInn: $\\frac{4{,}91}{2{,}1} = 2{,}3$ W\nUt: $\\frac{2{,}94^2}{10{,}0} = 0{,}86$ W" },
    { grad: 4, sp: "Bruk linja til å forutsi virkningsgraden for et lodd på 1,0 kg. Hvor høy kan den bli ifølge modellen, og hvorfor bør du ikke stole på den for svært tunge lodd?", svar: "$E_p = 9{,}81$ J. $E = 0{,}45 \\cdot 9{,}81 - 0{,}44 = 3{,}97$ J, og $\\eta = 0{,}40$.\nFor store lodd nærmer den seg 0,45.\nMen det er langt utenfor målingene. Loddet faller fort, strømmen blir stor, og motoren blir varm. Da øker resistansen og tapet, og linja bøyer av." },
    { grad: 5, sp: "Noen vil lagre strøm fra vindkraft ved å løfte betongblokker og senke dem igjen. Bruk forsøket og det du vet, til å vurdere ideen. En husholdning bruker 40 kWh i døgnet. Hvor stor masse må løftes 50 m for å dekke det, med 80 % virkningsgrad på vei ned?", svar: "$m = \\frac{E}{\\eta gh} = \\frac{40 \\cdot 3{,}6 \\cdot 10^6}{0{,}80 \\cdot 9{,}81 \\cdot 50}$\n$= 3{,}7 \\cdot 10^5$ kg, 370 tonn til ett døgn i ett hus.\nStore maskiner kan ha høy virkningsgrad, så det er ikke tapet som er problemet, men at tyngden gir så lite energi per kilo. Et vannmagasin gjør det samme med millioner av tonn og ferdig bygget landskap. Et godt svar nevner også batterier." }
  ] },
  { navn: "Samtalen", km: "KM5126 KM5131 KM5132 KM5136 KM5137", inn: [
    `Etter forsøket kommer samtalen. Den begynner gjerne med det du har gjort, og beveger seg så utover i faget. Spørsmålene blir vanskeligere til du ikke lenger kan svare. Det er meningen. Den som stiller dem, leter etter hvor langt du kommer, ikke etter hva du ikke kan.`,
    { f: trapp(), t: "Slik beveger samtalen seg ofte. Det øverste trinnet er med for å se hva du gjør når du ikke vet svaret." },
    `Under er fire spørsmål, med et middels og et godt svar på hvert. Alle svarene er *riktige* nok til at en medelev ville nikket. Forskjellen ligger et annet sted.

### Spørsmål 1: resultatet

*«Du fikk 37 prosent. Er det et godt resultat?»*`,
    { les: "Middels svar", tekst: "Nei, det er ganske dårlig, for det betyr at 63 prosent ble borte. Det er på grunn av friksjon og varme. Kanskje jeg gjorde noe feil også." },
    { les: "Godt svar", tekst: "Ingenting ble borte, men 63 prosent ble til varme i giret, i motoren og litt i lufta. For en så liten motor er det omtrent som ventet. Resultatet er 0,37 pluss minus 0,03, så jeg er ganske sikker på at det er mer enn de 22 prosentene jeg fikk med det letteste loddet. Grafen viser hvorfor: Omtrent 1 joule går med uansett, og det merkes mest når det er lite energi inn." },
    `Det gode svaret sier hvor energien ble av, sammenligner med noe, oppgir usikkerhet og peker på grafen. «Kanskje jeg gjorde noe feil» er ikke en feilkilde. En feilkilde har et navn og en retning.

### Spørsmål 2: videre i faget

*«Hvis du sendte strømmen til en vannkoker i stedet, hvor mye varmere kunne loddet ditt gjort en kopp vann?»*`,
    { les: "Middels svar", tekst: "Da bruker man Q er lik c ganger m ganger delta T. Men jeg vet ikke hvor mye vann det er, så det går ikke an å regne ut." },
    { les: "Godt svar", tekst: "Sett at koppen har 2 desiliter, altså 0,2 kilo. Jeg fikk 1,8 joule. For å varme vannet én grad trengs 4180 ganger 0,2, omtrent 800 joule. Så det blir rundt to tusendels grad. Jeg måtte sluppet loddet over fire hundre ganger for å få én grad. Det sier noe om hvor lite energi det er i høyde sammenlignet med varme. Det er det samme vi så med fossen: Vannet blir bare et par grader varmere av å falle flere hundre meter." },
    `Mangler det et tall, så *anslå* det, og si at du gjør det. Hoderegning med ett siffer er nok. Det gode svaret bruker også resultatet til å si noe om fysikken.

### Spørsmål 3: grensene

*«Kunne vi brukt den samme regningen på et lodd som faller fritt, uten motor?»*`,
    { les: "Middels svar", tekst: "Ja, for energien er bevart uansett. Da blir mgh til en halv m v i andre." },
    { les: "Godt svar", tekst: "Energiregningen ja, men ikke antakelsen om jevn fart. Her holdt motoren igjen med en kraft som var like stor som tyngden, så nesten alt gikk ut som strøm og varme. Uten motor er tyngden alene, og da blir energien til bevegelsesenergi. Etter én meter er farten omtrent 4,4 meter i sekundet. Faller det langt nok, må vi ha med luftmotstanden, og da er det ikke nok med energi. Da måtte jeg brukt små tidssteg, for kraften endrer seg med farten." },
    `Begge har rett om energien. Men spørsmålet handlet om *forutsetninger*, og det gode svaret finner den som må byttes ut. Så går det ett skritt lenger, til neste modell.

### Spørsmål 4: noe du ikke kan

*«Hvorfor virker en motor som generator når den dras rundt?»*

Det hører hjemme i Fysikk 2. Spørsmålet kan komme likevel, for å se hva du gjør.`,
    { les: "Middels svar", tekst: "Det vet jeg ikke. Det har vi ikke lært." },
    { les: "Godt svar", tekst: "Selve mekanismen har jeg ikke lært ennå. Jeg vet at det har med magneter og ledninger som beveger seg å gjøre. Men jeg kan si hva energien krever: Når det går strøm i motstanden, må noen gjøre et arbeid, og det er loddet. Derfor må motoren holde igjen når den gir strøm. Det stemmer med at loddet falt mye fortere da jeg koblet fra motstanden." },
    `Det siste svaret er kanskje det beste av alle. Det skiller tydelig mellom det du vet, det du har hørt og det du kan slutte deg til. Energibevaring er et sterkt verktøy nettopp fordi den gjelder også der du ikke kjenner detaljene.

### Mens du snakker

- **Fysikken først, formelen etterpå.** «Energien til loddet blir til strøm og varme» før «mgh er lik…».
- **Pek på det du har.** Grafen, oppsettet og tallene er der for å brukes.
- **Tenk høyt.** Er du usikker, si hva du prøver: «Jeg vil finne effekten, og da trenger jeg tida.»
- **Rett deg selv.** «Nei, vent, det var i kelvin» er et godt tegn, ikke et dårlig.
- **Be om å få spørsmålet igjen** hvis du ikke forstod det. Det koster ingenting.`,
    { eks: "Sensoren sier: «En elbil på 1900 kg kjører ned fra 600 meter. Batteriet får 2,0 kWh. Er det rimelig?» Vis hvordan du tenker høyt.", navn: "Et overslag underveis", los: [
      "**Si hva du leter etter:** «Jeg vil sammenligne det batteriet får, med energien bilen hadde i høyden.»",
      "**Overslag:** $mgh \\approx 2000 \\cdot 10 \\cdot 600\\text{ J} = 12\\text{ MJ}$, og 1 kWh er 3,6 MJ. Da er det litt over 3 kWh.",
      "**Sammenlign:** 2,0 av 3,3 er rundt 60 %.",
      "**Vurder:** «Resten går til luftmotstand og rulling, og litt til varme i motoren. Så 60 % virker rimelig. Hadde det vært 95 %, ville jeg ikke trodd på det.»",
      "**Kontroll:** Nøyaktig regning gir $1900 \\cdot 9{,}81 \\cdot 600\\text{ J} = 11{,}2\\text{ MJ} = 3{,}1\\text{ kWh}$ og 64 %. Overslaget holdt."] },
    { tenk: "Du oppdager midt i samtalen at et av tallene på arket ditt er galt. Hva gjør du?", svar: "Si det med en gang, og forklar hvordan du ser det: «Dette tallet kan ikke stemme, for da ville virkningsgraden vært over 100 prosent.» Å finne sin egen feil er god fysikk." }
  ], oppg: [
    { grad: 3, sp: "Skriv et middels og et godt svar på spørsmålet: «Hvorfor ble ikke temperaturen i vannet så høy som du regnet ut?»", svar: "Middels: Det var varmetap og målefeil.\nGodt: Noe av energien varmet kjelen og lufta i stedet for vannet. Det vises på grafen: Den stiger slakere enn beregnet hele veien, og mer jo varmere det blir. Hadde det vært en tilfeldig feil, ville punktene ligget på begge sider av linja." },
    { grad: 4, sp: "Lag tre oppfølgingsspørsmål til forsøket med motoren: ett om krefter, ett om kretser og ett om klima. Skriv stikkord til et godt svar på hvert.", svar: "Eksempler:\nKrefter: «Tegn kreftene på loddet.» Snordrag opp, tyngde ned, like store ved jevn fart.\nKretser: «Hva hadde skjedd med 100 Ω?» Mindre strøm, mindre bremsekraft, loddet faller fortere.\nKlima: «Kan vi lagre vindkraft slik?» Lite energi per kilo, vannmagasin er bedre." },
    { grad: 5, sp: "Ta et forsøk du selv har gjort i år. Skriv ut samtalen slik du tror den ville gått: fem spørsmål som blir vanskeligere og vanskeligere, og svarene dine. Merk hvert svar med hva det bygger på: måling, modell eller antakelse.", svar: "Vurder deg selv:\nHar minst to svar et tall med usikkerhet?\nGår minst ett spørsmål over i et annet kapittel?\nEr det minst ett sted der du sier hvor modellen slutter å gjelde?\nEr det siste spørsmålet noe du ikke kan svare helt på, og viser svaret hvordan du ville funnet det ut?" }
  ] },
  { navn: "Test deg selv", km: "KM5125 KM5127 KM5128 KM5129 KM5130 KM5133 KM5134 KM5135", inn: [
    `Her er oppgaver som ikke bryr seg om kapittelgrensene. Før du regner, spør: Hvilken av de store ideene er dette?

### Fem ideer som løser det meste`,
    { tab: [["Idé", "Kjennetegn", "Kapittel"], ["$\\Sigma F = ma$", "krefter, akselerasjon, jevn fart", "2, 3 og 5"], ["energien er bevart", "før og etter, fart, høyde, varme", "4, 6 og 8"], ["bevegelsesmengden er bevart", "støt, noe skilles eller henger sammen", "4"], ["ladning og energi i kretsen", "strøm, spenning, effekt", "7"], ["inn er lik ut", "strålingsbalanse, sluttemperatur, grensefart", "5, 8 og 9"]], t: "Mange oppgaver trenger to av dem. Da er svaret fra den første det du setter inn i den andre." },
    `### Vanlige feller

- **Formelen før figuren.** Tegn først. De fleste feil med krefter og fortegn viser seg der.
- **Enheter som ikke passer.** km/h, minutter, gram, celsius, nanometer og kWh skal gjøres om før du setter inn.
- **For mange siffer.** Svaret blir ikke bedre enn det dårligste tallet du startet med.
- **«Energien ble borte.»** Den ble aldri borte. Si hvor den ble av, og hvor mye som havnet hvert sted.
- **Ingen kontroll.** Bruk ti sekunder på å spørre om svaret er rimelig.`,
    { eks: "En stein fra verdensrommet med masse 2,0 kg treffer atmosfæren med 15 km/s og stopper nesten helt opp i lufta.\n\na) Hvor stor energi har den?\n\nb) Hadde all energien gått til å varme steinen ($c = 800$ J/(kg·K)), hvor varm ville den blitt?\n\nc) Hvorfor lyser den, og hvorfor kan den likevel lande hel?", navn: "Et stjerneskudd, tre kapitler", los: [
      "**a) Bevegelsesenergi:** $E_k = \\frac{1}{2} \\cdot 2{,}0 \\cdot (15 \\cdot 10^3)^2\\text{ J} = 2{,}3 \\cdot 10^8\\text{ J}$, omtrent 63 kWh.",
      "**b) Varme:** $\\Delta T = \\frac{E}{cm} = \\frac{2{,}25 \\cdot 10^8}{800 \\cdot 2{,}0}\\text{ K} = 1{,}4 \\cdot 10^5\\text{ K}$. Det er over tjue ganger så varmt som overflaten på sola.",
      "**Vurder modellen:** Steinen ville fordampet lenge før. Altså *kan ikke* all energien ha gått til den. Det meste går til lufta foran, som presses sammen og blir glødende.",
      "**c) Lyset** kommer fra varm luft og fordampet stein. Noe er stråling fra en varm gass, og noe er spektrallinjer fra grunnstoffene i steinen, så vi kan lese av hva den er laget av. Ytterlaget smelter og blåses bort og tar med seg varmen. Stein leder varme dårlig, så kjernen kan være kald når den lander.",
      "**Rimelig?** Meteoritter som er plukket opp like etter at de falt, har vært kjølige eller lunkne. Modellen i b) var gal, men den viste oss *hva* som måtte være galt."] },
    `Eksemplet er typisk for faget. Et umulig svar er ikke en blindvei. Det forteller at en antakelse må bort.

### Når du står fast

Alle står fast. Forskjellen er hva man gjør etterpå. Prøv dette, i denne rekkefølgen:

1. **Les oppgaven én gang til, og skriv ned hva som er oppgitt**, med symbol og enhet. Et tall du ikke har brukt, er ofte et hint.
2. **Tegn.** En bakke, en krets, en energistrøm, en planet med piler inn og ut. Halvparten av oppgavene løser seg der.
3. **Spør hva som er bevart.** Er svaret «energien», skriv opp hva den er før og hva den er etter.
4. **Prøv et ytterpunkt.** Hva om massen var null, eller bakken loddrett? Da vet du ofte svaret, og kan sjekke formelen mot det.
5. **Se på enhetene.** Skal svaret bli i meter per sekund, og du har joule og kilogram, så må det en rot til et sted.

Hjelper ingenting, så legg oppgaven bort og gå videre. Skriv en linje om hvor du sto fast. Det er den linja du skal spørre læreren din om, og den er mer verdt enn ti oppgaver du alt kan.

### Tre setninger å ta med videre

*En modell er god nok når den svarer på spørsmålet ditt.* Du har regnet på et tog som om det var ett punkt, og på en atmosfære som om den var ett lag, og fått svar som stemmer.

*Et tall uten usikkerhet er bare halve svaret.* Det gjelder svingetida til en pendel og klimafølsomheten til en planet.

*Naturen er lik overalt.* Lovene vi fant med lodd og fjær, gjelder for toget, for sola og for en kollisjon 130 millioner lysår unna.`
  ], oppg: [
    { grad: 2, sp: "Hvilken idé fra tabellen løser hver av disse?\na) To skøyteløpere dytter hverandre fra hverandre.\nb) En fallskjermhopper når jevn fart.\nc) En isbit smelter i saft.\nd) En lampe lyser svakere når en til kobles i serie.", svar: "a) Bevegelsesmengden er bevart.\nb) $\\Sigma F = 0$, eller inn lik ut.\nc) Energien er bevart: avgitt varme er lik mottatt.\nd) Ladning og energi i kretsen." },
    { grad: 3, sp: "En heis på 1200 kg løftes 30 m på 20 s med jevn fart. Motoren tar 28 A ved 690 V.\na) Hvor stor er virkningsgraden?\nb) Så får heisen en motvekt på 900 kg. Hvor mye energi sparer den per tur opp?", svar: "a) Ut: $\\frac{1200 \\cdot 9{,}81 \\cdot 30}{20} = 17{,}7$ kW\nInn: $690 \\cdot 28 = 19{,}3$ kW\n$\\eta = 0{,}91$\nb) Motvekten gir $900 \\cdot 9{,}81 \\cdot 30 = 265$ kJ, tre firedeler av løftet." },
    { grad: 4, sp: "En satellitt er en svart kule. Den går rundt jorda, der sola gir 1361 W/m².\na) Hvilken temperatur får den i sola?\nb) Etter to timer i skygge er den kaldere. Hvilken størrelse avgjør hvor *fort* den kjølner?\nc) Hvorfor pakkes satellitter i blank folie?", svar: "a) $\\frac{1361}{4} = \\sigma T^4$ gir $278$ K, altså 5 °C (uten stråling fra jorda).\nb) Varmekapasiteten $cm$ sammenlignet med overflaten. En stor, tung satellitt kjølner sakte.\nc) Folien tar opp lite sollys og stråler lite ut. Da svinger temperaturen mindre." },
    { grad: 4, sp: "Skriv et program (eller en plan for et program) som følger en stein på 2,0 kg ned gjennom lufta med tidssteg. Hvilke størrelser må oppdateres i hvert steg, og hva er annerledes enn i kapittel 5 når den kommer fra 100 km høyde?", svar: "Oppdater fart, sted og tid: $a = \\frac{\\Sigma F}{m}$, $v + a\\Delta t$, $s + v\\Delta t$.\nNytt: Luftas tetthet endrer seg med høyden, så $k$ i $kv^2$ må regnes ut på nytt i hvert steg. Massen minker når stein fordamper. Farten er så stor at steglengden må være liten når lufta blir tett." },
    { grad: 5, sp: "«Uten friksjon ville verden vært bedre.» Drøft påstanden med eksempler fra minst fire kapitler. Skill mellom tilfeller der friksjonen er et tap, og der den er en forutsetning.", svar: "Tap: varme i lagre og bremser (4, 6), lavere virkningsgrad (6).\nForutsetning: Hjul og føtter trenger friksjon for å få fart (3). Uten den kunne lokomotivet verken trekke eller bremse, og ingen haug ville ligget i ro.\nLuftmotstand gjør fallskjerm og regndråper mulige (5). Friksjon gir også varme vi vil ha: fyrstikker, slipestein (8).\nEt godt svar konkluderer med at det kommer an på *hvor*: lite i lageret, mye mot skinnen." }
  ] },
  { navn: "Det andre spørsmålet", km: "KM5127 KM5128 KM5132 KM5136", inn: [
    `I kapittel 1 stod det to spørsmål. Det første, om energien, fikk svar i kapittel 6. Det andre har ventet: I vognene ligger det over fire tusen tonn jern. Hvor kom det fra?

Vi går baklengs. For hvert sted spør vi det samme: Ble jernet *laget* her, eller var det her fra før?

### Kiruna

Hovednivået i gruva ligger 1365 meter under toppen av malmen, slik den stakk opp av fjellet før gruvedriften begynte. Det gir oss en overraskelse før vi har begynt. Malmen må heises opp, og heisene går på strøm. Den skal mer enn én kilometer opp. Bare for én kilometer og lasten i ett tog trengs minst $6489 \\cdot 10^3 \\cdot 9{,}81 \\cdot 1000\\text{ J}$, som er 17 700 kWh. Fra grensa og ned til Narvik ga lasten og toget fra seg 10 800 kWh. *Høyden* som lager strøm på vei til havet, er altså kjøpt og betalt i gruva. Energien er bevart, også når regnestykket begynner et annet sted enn vi trodde.

Men jernet? Malmen er rundt 1,9 milliarder år gammel og henger sammen med vulkaner. Geologene er ikke enige om hvor mye som kom rett fra smeltet stein, og hvor mye som ble fraktet av varmt vann. Uansett ble jernet bare *samlet* her. Det var i jorda fra før. For å lage jern av lettere grunnstoffer må kjerner smelte sammen, og så varmt er det ikke noe sted inne i planeten.

### Sola

Jorda ble til for 4,6 milliarder år siden av den samme skyen som sola. Kan sola ha laget jernet? Se på spekteret i begynnelsen av kapittel 10 en gang til. Den tynne, mørke streken ved 527 nm er jern. Det er tusenvis av slike i sollyset. Det *er* jern i sola.

Men sola har ikke laget det. I sentrum er det 15,7 millioner kelvin, akkurat nok til å gjøre hydrogen til helium. For å komme til jern trengs det flere *milliarder*. Jernet var i skyen allerede. Vi må lenger bak.

### En tung stjerne

Nå står vi ved toppen på kurven i 10C. I en stjerne som er mer enn åtte ganger så tung som sola, går fusjonen videre, trinn for trinn: karbon, neon, oksygen, silisium. Hvert av dem gir mye mindre energi enn hydrogenet ga, og det går fortere og fortere. Ved jern og nikkel er det stopp.`,
    { f: F.bilde("fusjonstjerne", { navn: true }), t: "En tung stjerne rett før slutten. Lagene er ikke i riktig målestokk: De innerste er mye mindre." },
    `Det er svaret på *hvorfor det er så mye* av det. Jern er endestasjonen. Kjernene er så fast bundet som de kan bli, og derfor hoper de seg opp der.

Likevel er vi ikke i mål. Når kjernen i stjernen faller sammen, blir jernet i midten med ned i nøytronstjernen eller det sorte hullet. Det slipper aldri ut. Det jernet som *kommer* ut, blir laget i selve eksplosjonen, i lagene like utenfor, der sjokkbølgen varmer silisium og oksygen til milliarder av grader i noen sekunder.

### En død stjerne

Halvparten av jernet, kanskje litt mer, kommer fra et annet sted, og det er mer uventet. En hvit dverg er en utbrent stjerne, på størrelse med jorda. Går den i bane rundt en annen stjerne, kan den stjele gass fra den, eller de to kan støte sammen. Blir det nok, starter fusjonen igjen. Sola demper seg selv ved å utvide seg når den blir varmere (10C). Det gjør ikke en hvit dverg, for den er så tett at trykket nesten ikke følger temperaturen. Fusjonen løper løpsk, og på sekunder er hele stjernen borte. Astronomene kaller det en **supernova av type Ia**. En eneste slik eksplosjon sender ut jern tilsvarende rundt 0,6 solmasser. Det er nok til 270 tusen milliarder milliarder malmtog.`,
    { f: F.bilde("nukleosyntese", { navn: true }), t: "Der den siste ruten i tabellen fra 10D hører hjemme: eksploderende hvite dverger, og eksplosjonene til de tunge stjernene." },
    `### Det var ikke jern

Det som blir laget i eksplosjonen, er ikke engang jern. Det er **nikkel-56**, med 28 protoner og 28 nøytroner: fjorten heliumkjerner, om du vil. Kjernen er radioaktiv. Etter seks dager er halvparten blitt til kobolt-56. Etter 77 dager til er halvparten av koboltet blitt til jern-56, og det er stabilt.

Det er denne omdanningen som får en supernova til å lyse i månedsvis etter at eksplosjonen er over. Lyset avtar i takt med koboltet, og astronomene har målt det mange ganger. Når vi ser en supernova svinne, ser vi jern bli til.`,
    { eks: "Hvor mye energi ble frigjort da jernet i ett tog ble laget, regnet helt fra hydrogen? Regn med 4350 tonn jern. En kjerne av jern-56 er laget av det som en gang var 56 hydrogenatomer (1,00783 u). Jern-56 veier 55,93494 u.", navn: "Regnestykket for én last", los: [
      "**Massesvinn for én kjerne:** $56 \\cdot 1{,}00783\\text{ u} - 55{,}93494\\text{ u} = 0{,}50354\\text{ u}$",
      "**Per kilo jern:** $\\frac{0{,}50354}{55{,}93494} = 0{,}00900$. Ni gram masse er blitt til energi for hvert kilo.",
      "**For hele lasten:** $0{,}00900 \\cdot 4{,}35 \\cdot 10^6\\text{ kg} = 3{,}9 \\cdot 10^4\\text{ kg}$",
      "**Energien:** $E = 3{,}9 \\cdot 10^4 \\cdot (3{,}00 \\cdot 10^8)^2\\text{ J} = 3{,}5 \\cdot 10^{21}\\text{ J}$",
      "**Rimelig?** Menneskeheten bruker omtrent $6 \\cdot 10^{20}$ J i året. Å lage jernet i ett tog frigjorde altså like mye energi som hele verden bruker på nesten seks år. Det er 90 milliarder ganger så mye som energien toget har i høyden over Narvik. Den energien er for lengst borte som stjernelys."] },
    { f: jernveien(), t: "Svaret, forfra. Tidspunktene øverst og nederst er godt kjent. Hvor mange stjerner jernet i akkurat denne lasten har vært innom, vet ingen." },
    { tenk: "Kan vi være sikre på alt dette, når ingen var der?", svar: "Ikke like sikre på alt. At det er jern i sola, er målt. At jern-56 er en av de fastest bundne kjernene, er målt. At supernovaer lyser i takt med kobolt som blir til jern, er målt. Hvor stor del som kom fra hver type, er et anslag fra modeller, og det kan bli endret. Det er slik et godt svar i fysikk ser ut." },
    { les: "Togets regnskap, siste side", tekst: `**Energien:** To turer, nesten samme last, 4026 kWh forskjell. Den ene føreren slo av strømmen, lot toget rulle og bremset med motorene. Den andre trakk lenger og brukte klossene mer. Resten av energien ble til varme, og varmen er på vei ut i rommet som infrarødt lys.

**Jernet:** Det begynte som hydrogen. Det ble smeltet sammen i stjerner, slynget ut som nikkel, ble til jern på noen måneder, drev rundt i milliarder av år, havnet i en sky som ble til en planet, ble samlet til malm i et landskap av vulkaner, sprengt løs, heist opp og lagt i en vogn.

**Åpent:** Hvor mange stjerner. Hvilke. Og hva jernet skal brukes til nå.` },
    `Du har rundt fire gram av det i kroppen. Toget har over fire tusen tonn. Begge deler har vært gjennom en stjerne først.`
  ], oppg: [
    { grad: 3, sp: "Nikkel-56 har en halveringstid på 6 dager. Hvor stor del er igjen etter:\na) 12 dager\nb) 30 dager\n\nHvorfor lyser supernovaen likevel lenge etter det?", svar: "a) $\\frac{1}{4}$\nb) Fem halveringer: $\\frac{1}{32}$, 3 %\nNikkelet er blitt til kobolt-56, som har en halveringstid på 77 dager og gir energi mens det blir til jern." },
    { grad: 4, sp: "Regn ut energien per kilo når 14 heliumkjerner (4,00260 u) blir til én jern-56 (55,93494 u). Sammenlign med tallet fra hydrogen, og bruk bindingskurven til å forklare forskjellen.", svar: "$\\Delta m = 0{,}1015$ u\n$\\frac{0{,}1015}{55{,}93} = 0{,}00181$\n$E = 1{,}6 \\cdot 10^{14}$ J per kilo, bare en femdel av $8{,}1 \\cdot 10^{14}$ J fra hydrogen.\nDet største spranget på kurven er fra hydrogen til helium. Derfor lever en stjerne det meste av livet på det, og har dårlig tid etterpå." },
    { grad: 5, sp: "Velg en gjenstand i rommet. Følg én del av den, et stoff eller energien det tok å lage den, så langt bakover du kan. Bruk minst fire kapitler, regn ut minst ett tall, og merk hva du vet, hva du antar, og hva du måtte slå opp.", svar: "Her finnes det ingen fasit. Se etter om hvert steg svarer på «laget her, eller her fra før?», om tallet har enhet og en rimelighetsvurdering, og om det er tydelig hva som er kunnskap og hva som er gjetning." }
  ] }
  ],
  sam: ["Fysikk 1 har én standpunktkarakter. Du kan trekkes ut til en lokal, muntlig-praktisk eksamen med forberedelsesdel.", "Et godt forsøk svarer på ett spørsmål, gir tall som kan bli en graf, og har en usikkerhet du kan begrunne.", "Et godt svar går fra fysikk til formel, bruker det du har målt, og sier hvor modellen slutter å gjelde.", "Er du usikker, si hva du vet, hva du antar, og hva energibevaring krever.", "Fem ideer løser det meste: krefter endrer fart, energien er bevart, bevegelsesmengden er bevart, ladning og energi i kretsen, og inn er lik ut.", "Grunnstoffer blir laget i stjerner og eksplosjoner. Jern er endestasjonen for fusjon."],
  samf: samfig11() }
]];
}
