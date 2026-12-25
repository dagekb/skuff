/* Fysikk 2, kapittel 9. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 9 ---------- */
const parabol = (x, y, v, s = 1, f = "#dfe5ea") => G(x, y, s, G(0, -26, 1, P("M-24 -8Q0 20 24 -8Z", f, 2.2) + strek("M0 4V-16", S, 2) + C(0, -18, 3, S, 0), v) + P("M-10 0L0 -26L10 0Z", "#a7b0ba", 2));
const antenner = (x, y, n = 7) => seri(n, i => strek(`M${x + (i - (n - 1) / 2) * 9} ${y}v-14m-5 0l10 6m0 -6l-10 6`, S, 1.6));
const aapning9 = () => { const id = "f9a", q = terning(9); return fig(640, 312, `<defs><clipPath id="${id}"><rect width="640" height="312" rx="10"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fe08a" stop-opacity="0"/><stop offset=".8" stop-color="#4fe08a" stop-opacity=".8"/><stop offset="1" stop-color="#4fe08a" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#${id})">` + R(0, 0, 640, 312, "#0e1a30", 10, 0) + seri(36, () => C(q() * 640, q() * 170, .9 + q(), "#fff", 0)) + seri(44, i => { const x = 90 + i * 11, H = 90 + q() * 26; return `<rect x="${x}" y="${rd(150 + 14 * Math.sin(i * .24) - H)}" width="12.5" height="${rd(H)}" fill="url(#${id}g)"/>`; }) + P("M150 262L300 96L352 96L190 262Z", "#ffe08a", 0, S, 'opacity=".25"') + P("M320 262L306 96L350 96L356 262Z", "#ffe08a", 0, S, 'opacity=".25"') + P("M480 262L306 96L352 96L520 262Z", "#ffe08a", 0, S, 'opacity=".25"') + P("M0 262H640V320H0Z", "#dfe6ec", 0) + antenner(170, 262) + antenner(338, 262, 9) + antenner(500, 262) + pil(338, 236, 330, 130, "#ff9d5c", 4) + "</g>" + TX(100, 292, "Kaiseniemi, Sverige", { s: 18.5 }) + TX(338, 292, "Skibotn, Norge", { s: 18.5 }) + TX(538, 292, "Karesuvanto, Finland", { s: 18.5 }) + TX(20, 40, "Tre stasjoner ser på\ndet samme stedet.", { s: 19, a: "start", f: "#fff" }), "EISCAT 3D: antenner i Skibotn i Norge sender radiobølger opp i nordlyset. Antenner i Kaiseniemi i Sverige, Skibotn og Karesuvanto i Finland tar imot ekkoet fra tre vinkler", 620); };
const ehtF = () => fig(620, 236, kloden(130, 118, 92, {}) + seri(4, i => C([62, 92, 176, 206][i], [96, 176, 60, 150][i], 7, ROD, 2)) + strek("M62 96L206 150M92 176L176 60", "#fff", 2.4, 'stroke-dasharray="6 5"') + TX(130, 230, "et teleskop på 10 700 km", { s: 18 }) + C(470, 96, 84, "#120c14", 0) + C(470, 96, 46, "none", 20, "#e2793a") + C(470, 96, 46, "none", 8, "#ffd27a") + strek("M424 96h92", "#fff", 2, 'stroke-dasharray="4 4"') + TX(470, 82, "42 µas", { s: 18, f: "#fff" }) + TX(470, 212, "gass rundt et sort hull", { s: 18 }), "Til venstre jordkloden med fire radioteleskoper bundet sammen av stiplede linjer. Til høyre en lysende ring rundt et mørkt område. Ringen er 42 mikrobuesekunder i diameter", 560);
const alphaF = () => { const X = v => 310 + v * 190; return fig(620, 170, strek("M60 96H580", S, 2.4) + seri(5, i => strek(`M${X(-1 + i * .5)} 90v12`, S, 2) + TX(X(-1 + i * .5), 126, ["−1", "−0,5", "0", "0,5", "1"][i], { s: 18, v: 500 })) + strek(`M${X(1)} 34V96`, GRONN, 3) + TX(X(1), 24, "faller som stoff", { s: 18, f: "#2f7a4a" }) + strek(`M${X(-1)} 34V96`, ROD, 3) + TX(X(-1) + 10, 24, "faller oppover", { s: 18, f: ROD }) + strek(`M${X(.75 - .206)} 66H${X(.75 + .206)}M${X(.75 - .206)} 58v16M${X(.75 + .206)} 58v16`, KULL, 3) + C(X(.75), 66, 7, KULL, 0) + TX(X(.45), 72, "målt", { s: 18, a: "end" }) + TX(310, 158, "akselerasjon, målt i g nedover", { s: 18, v: 500 }), "Tallinje fra minus en til en. Målingen er 0,75 pluss minus 0,21. Den passer med 1 og ligger langt fra minus 1", 560); };
const provF = () => fig(620, 300, R(96, 20, 34, 250, "#c9835a", 3, 2.4) + R(103, 22, 20, 246, "#f4e3d6", 2, 0) + R(105, 108, 16, 26, "#c4402f", 2, 1.8) + R(105, 121, 16, 13, "#4a7fc0", 0, 1.4) + pil(113, 140, 113, 178, ORANSJE, 4) + TX(142, 170, "v", { s: 20, a: "start", i: true, f: ORANSJE }) + [66, 220].map(y => seri(5, i => strek(`M92 ${y + i * 4}h42`, "#8a4a1e", 3)) + strek(`M134 ${y + 8}H300`, "#8a4a1e", 2)).join("") + maalpil(66, 74, 66, 228) + TX(56, 156, "0,80 m", { s: 18, a: "end" }).replace('x="56"', 'x="58"') + R(300, 40, 300, 216, "#fff", 6, 2) + strek("M330 160H580", GRA, 1.6) + strek("M330 160h40c6 0 8 -46 14 -46s8 46 12 46s6 34 12 34s6 -34 12 -34h64c6 0 8 -46 14 -46s8 46 12 46s6 34 12 34s6 -34 12 -34h30", BLA, 3) + maalpil(384, 222, 488, 222) + TX(436, 246, "tida t", { s: 18 }) + TX(450, 66, "spenningen fra spolene", { s: 18, v: 500 }), "Et loddrett kobberrør med en magnet som faller. To spoler er viklet rundt røret 0,80 meter fra hverandre og koblet til en logger. Skjermen viser to spenningspulser med tida t mellom", 580);
const gvF = () => { const m = [9.8, 12.3, 14.8, 17.3, 19.8]; return diagram({ b: 580, h: 340, x: [0, 25, 5], y: [-.05, .4, .1].map((v, i) => i ? v : 0), xn: "masse (g)", yn: "fart (m/s)", serier: [{ p: [[1.72, 0], [21.8, .01704 * 21.8 - .0294]], f: ORANSJE, stiplet: true }, { p: m.map((x, i) => [x, [.138, .180, .226, .258, .312][i]]), f: ORANSJE, linje: false, punkt: true, navn: "runde 1", sted: [18.6, .2] }, { p: [[0, 0], [21.8, .01648 * 21.8]], f: BLA }, { p: m.map((x, i) => [x, [.161, .204, .242, .284, .327][i]]), f: BLA, linje: false, punkt: true, navn: "runde 2", sted: [11.4, .27] }], alt: "Farten mot massen i to runder. Runde 1 gir en linje som skjærer masseaksen ved 1,7 gram. Runde 2 gir en linje gjennom origo" }); };
const levF = () => { const k = f => { let h = 565, t = 0; const p = [[0, 565]]; while (h > 200) { h -= .009 * f * Math.exp((565 - h) / 65) * 10; t += 10; if (t % 100 === 0 || h <= 200) p.push([t / 365, Math.max(h, 200)]); } return p; }; return diagram({ b: 580, h: 320, x: [0, 40, 10], y: [0, 600, 200], xn: "år fra desember 2026", yn: "høyde (km)", serier: [{ p: k(2), f: ROD, navn: "dobbelt", sted: [4.6, 250] }, { p: k(1), f: KULL, navn: "som nå", sted: [14.8, 250] }, { p: k(.5), f: BLA, navn: "halvparten", sted: [32.2, 250] }], alt: "Høyden til FramSat-1 mot tida med tre antakelser om lufta. Den holder seg nesten på samme høyde i mange år og faller så bratt etter 10, 20 eller 40 år" }); };
const samfig9 = () => samfig([
  { t: "Hvorfor sammen?", f: "#e7eff7", u: TX(16, 76, "større, dyrere, flere vinkler", { s: 18, a: "start", v: 500 }) + TX(16, 106, "deler data og kunnskap", { s: 18, a: "start", v: 500 }) + TX(16, 136, "kontrollerer hverandre", { s: 18, a: "start", v: 500 }) },
  { t: "Tilfeldig feil", f: "#e7eff7", u: TX(16, 78, "√B  og  1/√n", { s: 21, a: "start", f: ROD }) + TX(16, 112, "Mer data hjelper.", { s: 18, a: "start", v: 500 }) + TX(16, 142, "Oppdagelse: fem σ", { s: 18, a: "start", v: 500 }) },
  { t: "Systematisk feil", f: "#fbf0d8", u: TX(16, 78, "Mer data hjelper ikke.", { s: 18, a: "start", v: 500 }) + TX(16, 108, "Et annet forsøk hjelper.", { s: 18, a: "start", v: 500 }) + strek("M190 160L290 126M190 172L290 138", ORANSJE, 3) },
  { t: "Problemstilling", f: "#fbf0d8", u: TX(16, 76, "Hvordan avhenger", { s: 18.5, a: "start" }) + TX(16, 104, "y av x?", { s: 18.5, a: "start" }) + TX(16, 138, "Endre én ting om gangen.", { s: 18, a: "start", v: 500 }) },
  { t: "Rett linje", f: "#eaf4ec", u: strek("M190 160V70M190 160H296", S, 2.2) + strek("M190 160L288 82", ROD, 3) + TX(16, 84, "Tegn det som", { s: 18, a: "start", v: 500 }) + TX(16, 110, "skal bli lineært.", { s: 18, a: "start", v: 500 }) + TX(16, 144, "Gjennom origo?", { s: 18, a: "start", v: 500 }) },
  { t: "Konklusjon", f: "#eaf4ec", u: TX(16, 78, "Svar på spørsmålet.", { s: 18, a: "start", v: 500 }) + TX(16, 108, "Si hvor sikkert det er,", { s: 18, a: "start", v: 500 }) + TX(16, 138, "og hva det ikke viser.", { s: 18, a: "start", v: 500 }) }
], "Seks ruter: hvorfor samarbeide, tilfeldige feil, systematiske feil, problemstilling, rett linje og konklusjon");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Å finne ut noe nytt", f: aapning9(),
  laer: ["presentere ny viten i fysikk som er kommet av internasjonalt samarbeid", "vurdere hvor sikkert et resultat er, med standardavvik", "drøfte hva samarbeid bidrar med, og hva det koster", "lage en problemstilling som kan besvares", "gjennomføre og videreutvikle et eget prosjekt og presentere det ærlig"],
  inn: [
    r`I 1910 dro Carl Størmer til Bossekop i Alta med kameraer og en telefonlinje. Han ville vite hvor høyt nordlyset er. Da måtte to personer fotografere det samme lyset i det samme øyeblikket, noen kilometer fra hverandre. Ingen kunne gjort det alene.

I dag står det tre felter med antenner på hver sin side av to landegrenser og gjør det samme. De heter EISCAT 3D. Spørsmålet er det samme som i 1910. Telefonen er blitt bedre.

Åtte kapitler har handlet om det andre har funnet ut. Dette handler om hvordan man gjør det: først når tusen mennesker gjør det sammen, og så når du gjør det.`
  ],
  del: [
  { navn: "Når tusen forskere har rett", ferd: ["fy2-forskning"], km: "KM5115", antall: [1, 1, 1, 1, 1], inn: [
    r`Hvorfor skrives noen fysikkartikler av over tusen personer? Av og til fordi det er dyrt. Oftere fordi naturen krever det.

**EISCAT 3D** sender radiobølger opp i nordlyset fra Skibotn i Troms og lytter etter ekkoet fra elektronene der oppe. Ekkoet har litt forskjøvet frekvens, og det gir farten. Men bare den delen av farten som peker mot antennen! Skal du ha hele fartsvektoren, trenger du tre retninger. Derfor står det også antenner i Kaiseniemi i Sverige og Karesuvanto i Finland. Det er vektorregningen fra kapittel 1, med over 200 antenneenheter ute på noen jorder. I desember 2026 er anlegget ikke i full drift.

Fra Andøya kommer raketter til det samme lyset. 11. mars 2026 skjøt Universitetet i Oslo opp en forskningsrakett som gikk rett inn i starten på et nordlysutbrudd, 304 kilometer opp. Radaren ser et stort område lenge. Raketten ser ett sted i noen minutter, men veldig nøye. De trenger hverandre.`,
    { tab: [["Hvem", "Hva trengs", "Resultat"], ["LHC ved CERN", "27 km magnetring", "Higgs-bosonet, 2012"], ["LIGO og Virgo", "detektorer langt fra hverandre", "gravitasjons\u00adbølger, 2015"], ["Event Horizon Telescope", "et teleskop på størrelse med jorda", "bilde av et sort hull, 2019"], ["IceCube", "en kubikk\u00adkilometer is", "nøytrinoer fra fjerne galakser"], ["ALPHA ved CERN", "fanget antihydrogen", "antistoff faller ned, 2023"]], t: "Fem samarbeid og hva de fant." },
    r`### Et teleskop på størrelse med jorda

Et teleskop kan ikke skille detaljer som er mindre enn vinkelen $\theta \approx \frac{\lambda}{D}$, der $D$ er diameteren. Det er bølger som bøyes, det samme som gjorde spalten uskarp i kapittel 8. Skal du se et sort hull 55 millioner lysår unna med radiobølger på 1,3 mm, må $D$ være like stor som jorda. Det finnes ikke noe slikt teleskop. Men man kan ha åtte små på seks steder, la dem ta opp samtidig med atomklokker, og regne dem sammen etterpå. Harddiskene ble sendt med fly. De fra Sørpolen måtte vente til vinteren der var over.`,
    { f: ehtF(), t: "Teleskopene i 2017 var spredt fra Europa til Sørpolen." },
    { eks: r`Ringen i bildet av det sorte hullet i galaksen M87 har vinkeldiameteren 42 mikrobuesekunder, altså $2,04 \cdot 10^{-10}$ rad. Avstanden er $5,2 \cdot 10^{23}$ m. a) Holder oppløsningen når $D = 10\,700$ km? b) Etter Einsteins teori er skyggen av et sort hull omtrent 5,2 ganger så bred som Schwarzschildradien $r_S = \frac{2GM}{c^2}$. Anslå massen.`, navn: "Vei et sort hull", los: [
      r`**a)** $\frac{\lambda}{D} = \frac{1,3 \cdot 10^{-3}}{1,07 \cdot 10^7} = 1,2 \cdot 10^{-10}$. Det er litt over halvparten av ringen, så den kan så vidt skilles fra en flekk.`,
      r`**b) Bredden:** $d = \theta r = 2,04 \cdot 10^{-10} \cdot 5,2 \cdot 10^{23}\text{ m} = 1,06 \cdot 10^{14}\text{ m}$. **Radien:** $r_S = \frac{d}{5,2} = 2,0 \cdot 10^{13}\text{ m}$.`,
      r`**Massen:** $M = \frac{r_Sc^2}{2G} = \frac{2,0 \cdot 10^{13} \cdot (3,00 \cdot 10^8)^2}{2 \cdot 6,67 \cdot 10^{-11}}\text{ kg} = 1,4 \cdot 10^{40}\text{ kg}$, sju milliarder ganger sola.`,
      r`**Rimelig?** Gruppa bak bildet fikk 6,5 milliarder, med usikkerhet på 0,7. Stjernene som går i bane rundt hullet, gir omtrent det samme. To helt ulike metoder er enige, og *det* er det sterke argumentet, ikke bildet.`] },
    r`### Hvor sikkert er sikkert?

Venter du $B$ hendelser av kjente grunner, svinger tallet med omtrent $\sqrt{B}$ fra gang til gang. Det er standardavviket $\sigma$. Partikkelfysikerne har en streng regel: Under tre $\sigma$ er det ingenting å snakke om. Over tre er det «et tegn». Først ved **fem** $\sigma$ er det en oppdagelse. Sjansen for at en ren tilfeldighet gir fem $\sigma$ oppover, er omtrent 1 til 3,5 millioner.

Hvorfor så strengt? Fordi de leter på tusen steder samtidig. Kaster du nok mynter, får du til slutt ti kron på rad.`,
    { f: alphaF(), t: "Faller antistoff ned eller opp? ALPHA ved CERN slapp antihydrogen i 2023 og målte 0,75 ± 0,21 ganger g." },
    { eks: r`Hvor mange standardavvik er målingen til ALPHA fra a) å falle som vanlig stoff ($1,00g$) og b) å falle oppover ($-1,00g$)? Hva kan man si?`, navn: "Ned er ned", los: [
      r`**a)** $\frac{1,00 - 0,75}{0,21} = 1,2$. Det er innenfor det som er vanlig.`,
      r`**b)** $\frac{0,75 + 1,00}{0,21} = 8,3$. Det er utelukket.`,
      r`**Konklusjon:** Antistoff faller ned. Om det faller *nøyaktig* like fort som stoff, vet vi ikke ennå. Det trengs flere målinger for det.`,
      r`**Rimelig?** En dårlig konklusjon ville vært «antistoff faller 25 % saktere». Det sier ikke tallene.`] },
    r`Mer data gjør de tilfeldige feilene mindre, med $\frac{1}{\sqrt{n}}$. Men en *systematisk* feil blir der. I 2011 målte et stort samarbeid at nøytrinoer fra CERN kom 60 nanosekunder for tidlig fram til Italia. Det var fortere enn lyset, og omtrent seks $\sigma$. Forskerne fant ingen feil, la alt på bordet og ba andre lete. Noen måneder senere viste det seg at en fiberoptisk kabel ikke var skrudd helt inn. Andre forsøk målte om igjen og fikk lysfarten.

Folk lo litt. De burde ha klappet. Slik ser det ut når det virker: Man melder det man måler, sier hvor sikkert det er, og lar andre prøve å felle det.

### Hva det koster

Samarbeid gir mer enn penger. Det gir flere vinkler, flere øyne på de samme dataene og resultater som ingen enkelt gruppe eier. Ulempene er like virkelige:

- **Tid:** Fusjonsreaktoren ITER i Frankrike bygges av over 30 land. Den skulle opprinnelig vært i drift for lenge siden. Etter planen skal den prøve med tritium i 2039.
- **Politikk:** Tre områder i Europa vil ha **Einstein-teleskopet**, den neste store detektoren for gravitasjonsbølger. Avgjørelsen er ventet i 2027. Og i 2024 avsluttet CERN det meste av samarbeidet med Russland på grunn av krigen i Ukraina.
- **Kontroll:** Når det finnes bare én maskin i verden, hvem skal da gjenta forsøket? LHC løste det med to detektorer og to grupper som ikke fikk se hverandres tall før de var ferdige.`
  ], oppg: [
    { grad: 2, sp: r`Et samarbeid venter 2500 hendelser og teller 2640. Hvor mange standardavvik er det? Hva kan de si offentlig?`, svar: r`$\sqrt{2500} = 50$, og $\frac{140}{50} = 2,8$ standardavvik. De kan si at de ser et lite avvik som må følges opp. Det er ikke engang «et tegn» etter regelen.` },
    { grad: 3, sp: r`Avviket i forrige oppgave er ekte, og alt vokser i takt når det samles mer data. Hvor mange ganger så mye data trengs for å komme til fem standardavvik?`, svar: r`Overskuddet vokser med $n$ og standardavviket med $\sqrt{n}$, så antall standardavvik vokser med $\sqrt{n}$. $\left(\frac{5}{2,8}\right)^2 = 3,2$ ganger så mye data.` },
    { grad: 4, sp: r`To gravitasjonsbølgedetektorer står 3000 km fra hverandre. a) Hva er den største tidsforskjellen signalet kan ha? b) Signalet kommer 7 ms tidligere til den ene. Hvilken vinkel har retningen med linja mellom dem? c) Hvorfor hjelper det å ha en tredje detektor i Italia?`, svar: r`a) $\frac{3,0 \cdot 10^6}{3,00 \cdot 10^8} = 10$ ms. b) $\cos\theta = \frac{7}{10}$ gir $\theta = 46°$. c) Med to detektorer kan kilden ligge hvor som helst på en ring på himmelen (alle retninger med 46° til linja). En tredje gir en ny ring, og kilden må ligge der ringene krysser hverandre. I tillegg kan den bekrefte at signalet er ekte.` },
    { grad: 5, sp: r`«Pengene som brukes på CERN og Einstein-teleskopet, burde heller gå til forskning på klima og sykdom.» Drøft påstanden på omtrent en halv side. Bruk fysikk, og få fram minst to argumenter på hver side.`, svar: r`Eksempler på det som bør være med. For påstanden: Penger og dyktige folk er begrenset. Resultatene fra partikkelfysikk har ofte ingen direkte nytte på mange tiår. Mot: Teknologien kommer andre til gode (kraftige magneter i MR, strålebehandling, webben ble laget på CERN). Forståelse har gitt nytte ingen så for seg: relativitet i satellittnavigasjon, kvantefysikk i all elektronikk. Felles prosjekter lærer land å samarbeide. En god drøfting sier også hva som er fakta, og hva som er verdivalg, og at det ikke nødvendigvis er de samme pengene.` }
  ] },
  { navn: "Ditt eget prosjekt", ferd: ["fy2-prosjekt"], km: "KM5123 KM5117", antall: [1, 1, 1, 1, 1], inn: [
    r`Nå er det din tur. Du skal velge en problemstilling selv, undersøke den og presentere det du fant. Den kan være praktisk eller teoretisk. Her får du ett helt eksempel av hver sort. Tallene i det praktiske er laget for boka, men de er laget slik ekte tall ville sett ut, med alt som går galt.

### 1. Fra «jeg lurer på» til et spørsmål

*Magneten i kobberrøret faller sakte. Kan den falle så sakte at den stopper?* Det er en god ting å lure på, men det er ikke et spørsmål du kan måle deg fram til. Gjør det om til «hvordan avhenger $y$ av $x$»:

**Problemstilling:** Hvordan avhenger farten til en magnet i et kobberrør av massen?`,
    { tab: [["For vidt", "Bedre"], ["Hvordan virker induksjon?", "Hvordan avhenger spenningen av farten til magneten?"], ["Er nordlyset farlig?", "Hvor stor strøm gir et felt på 4 V/km i en ledning på 100 km?"], ["Hvordan flyr raketter?", "Hvor mye høyere går en vannrakett når trykket dobles?"]], t: "Et godt spørsmål har en størrelse du endrer, og en du måler eller regner ut." },
    r`### 2. Modellen først

Bruk det du kan, *før* du måler. Fra kapittel 6: Bremsekraften kommer av induserte strømmer og er proporsjonal med farten, $F = bv$. Når farten er konstant, er summen av kreftene null:

$$mg = bv \Rightarrow v = \frac{g}{b}m$$

Det er en **forutsigelse** du kan ta feil av. Farten skal være proporsjonal med massen, og grafen skal være en rett linje gjennom origo. Går den ikke det, er noe galt, enten med modellen eller med målingene. Begge deler er interessant.

### 3. Plan

- **Endres:** massen. Magneten er den samme hele tida (ellers endrer du også bremsingen). Den får en papirhylse med leire i.
- **Måles:** tida gjennom røret, tre ganger for hver masse.
- **Holdes likt:** rør, magnet, retning og temperatur.
- **Risiko:** Sterke magneter klemmer fingre og ødelegger kort. Hold dem unna alle som har pacemaker.`,
    { eks: r`Runde 1: Røret er 1,00 m, og tida tas med mobil. Massene er 9,8, 12,3, 14,8, 17,3 og 19,8 g. Snittet av tidene er 7,23, 5,57, 4,43, 3,87 og 3,20 s. Finn fartene, og sammenlign med modellen.`, navn: "Runde 1", los: [
      r`**Fart:** $v = \frac{1,00}{t}$ gir 0,138, 0,180, 0,226, 0,258 og 0,312 m/s.`,
      r`**Regresjon** ($m$ i gram): $v = 0,0170m - 0,029$. Usikkerheten i konstantleddet er 0,010.`,
      r`**Mot modellen:** Linja er rett, men konstantleddet er tre standardavvik fra null. Den skjærer masseaksen ved 1,7 g. Det ser ut som om magneten mangler 1,7 gram.`,
      r`**Tolkning:** Noe holder igjen med en fast kraft på $0,0017 \cdot 9,81\text{ N} = 17\text{ mN}$. Papirhylsa gnir mot røret.`] },
    r`Her er fristelsen: å si at «feilen skyldes måleusikkerhet» og gå hjem. Men 17 mN er ikke tilfeldig støy. Det er en systematisk feil, og du vet hvilken vei den trekker. Da kan du gjøre noe med den.

### 4. Videreutvikle

Runde 2 endrer tre ting, og hver av dem har en grunn. Hylsa blir smalere og røret henges i lodd, så den ikke gnir. To spoler rundt røret, koblet til en logger, tar tida mellom to merker 0,80 m fra hverandre. Dermed er det ingen reaksjonstid, og starten er ikke med.`,
    { f: provF(), t: "Magneten melder fra selv når den går gjennom spolene. Det er induksjon, brukt til å måle induksjon." },
    { eks: r`Runde 2: Tidene over 0,80 m er i snitt 4,97, 3,92, 3,30, 2,82 og 2,45 s for de samme massene. Finn $b$ med usikkerhet. Regresjonen gir $v = 0,01648m - 0,0003$ ($m$ i gram), og usikkerheten i stigningstallet er 0,00019.`, navn: "Runde 2", los: [
      r`**Fart:** 0,161, 0,204, 0,242, 0,284 og 0,327 m/s. Usikkerheten i konstantleddet er 0,003, så det passer med null.`,
      r`**Stigningstallet** er $\frac{g}{b}$ i SI: $16,48\text{ (m/s)/kg}$. $b = \frac{9,81}{16,48}\text{ kg/s} = 0,595\text{ kg/s}$.`,
      r`**Usikkerhet:** Den relative er $\frac{0,00019}{0,01648} = 1,2\,\%$. $b = (0,595 \pm 0,007)\text{ kg/s}$.`,
      r`**Rimelig?** Kontroller med ett punkt: $\frac{0,0098 \cdot 9,81}{0,161} = 0,597$. Stemmer.`] },
    { f: gvF(), t: "De to rundene i samme diagram. Forskjellen er fysikk, ikke slurv." },
    r`### 5. Konklusjon

*Farten til magneten er proporsjonal med massen, innenfor en usikkerhet på omtrent 1 %, for masser mellom 9,8 og 19,8 g. Det støtter at bremsekraften er proporsjonal med farten. $b = (0,595 \pm 0,007)$ kg/s for dette røret og denne magneten.*

Den svarer på spørsmålet, sier hvor sikkert svaret er, og sier hvor det gjelder. Og den svarer på det vi lurte på i starten: Farten blir null bare når massen er null. Ingenting kan henge stille i et kobberrør.

### Et prosjekt uten utstyr

**Problemstilling:** Når faller FramSat-1 ned? I kapittel 3 fant vi at den synker 9 meter i døgnet. Lufta blir tettere nedover. Regn med at den blir $e \approx 2,7$ ganger tettere for hver 65 km. Da synker satellitten $9 \cdot e^{(565-h)/65}$ meter i døgnet i høyden $h$.`,
    { f: kode(`from math import exp

H = 65                      # km
for f in [0.5, 1, 2]:       # luftas tetthet mot nå
    h, t = 565, 0           # km og døgn
    while h > 200:
        h = h - 0.009*f*exp((565 - h)/H)*10
        t = t + 10
    print(f, ":", round(t/365, 1), "år")`, `0.5 : 39.5 år
1 : 19.8 år
2 : 9.9 år`), t: "Under 200 km er resten gjort på noen dager." },
    { f: levF(), t: "Ingenting ser ut til å skje, og så skjer alt på en gang." },
    r`Hva er svaret? *Ikke* «om 19,8 år». Sola er mer aktiv i noen år enn i andre, og da varmes lufta opp og sveller. Tettheten i 565 km kan endre seg med en faktor ti i løpet av elleve år. Et ærlig svar er «mellom 10 og 40 år, trolig omtrent 20». Den viktigste konklusjonen er en annen: Usikkerheten kommer nesten bare fra sola. Vil du vite det bedre, må du ikke lage et bedre program. Du må forstå sola.

### Å si hvor det kommer fra

Oppgi kildene dine. Bruker du en KI-tjeneste til å skrive kode eller foreslå feilkilder, sier du det, og du kontrollerer det den sier. Den kan ikke ha sett røret ditt.`
  ], oppg: [
    { grad: 2, sp: r`Gjør om til problemstillinger som kan undersøkes: a) «Hvor bra er solceller?» b) «Hvorfor tar det så lang tid å lade mobilen trådløst?» c) «Er jorda rund?»`, svar: r`Eksempler: a) Hvordan avhenger effekten til et solcellepanel av vinkelen mot lyset? b) Hvordan avhenger den overførte effekten av avstanden mellom spolene? c) Hvor stor er jordradien, målt fra skyggelengden to steder på samme lengdegrad?` },
    { grad: 3, sp: r`Hva må du tegne langs aksene for å få en rett linje, og hva forteller stigningstallet? a) Grensefarten $v$ til muffinsformer med masse $m$, der $mg = kv^2$. b) Feltet $B$ fra en ledning i avstanden $r$. c) Omløpstida $T$ til Jupiters måner med baneradius $r$.`, svar: r`a) $v^2$ mot $m$. Stigningstall $\frac{g}{k}$. b) $B$ mot $\frac{1}{r}$. Stigningstall $\frac{\mu_0I}{2\pi}$. c) $T^2$ mot $r^3$. Stigningstall $\frac{4\pi^2}{GM}$, så du kan veie Jupiter.` },
    { grad: 4, sp: r`En gruppe undersøker spenningen fra en spole når en magnet slippes gjennom fra ulike høyder. De tegner toppspenningen mot høyden og får en krum kurve. a) Foreslå en modell. b) Hva bør de tegne i stedet? c) Linja de får, skjærer den loddrette aksen litt *over* null. Foreslå en grunn og en måte å prøve den på.`, svar: r`a) Farten i spolen er $v = \sqrt{2gh}$, og spenningen er proporsjonal med farten: $U = c\sqrt{h}$. b) $U$ mot $\sqrt{h}$ (eller $U^2$ mot $h$). c) Høyden kan være målt til feil sted: Magneten faller litt lenger enn de tror, for eksempel fordi toppspenningen kommer når midten av magneten er ved kanten av spolen. Tegn $U^2$ mot $h$. Er det en fast feil i høyden, blir linja rett, og skjæringen med høydeaksen gir feilen.` },
    { grad: 5, sp: r`Noen foreslår at bremsekraften i kobberrøret er proporsjonal med $v^2$. a) Hvilken sammenheng ville det gitt mellom $v$ og $m$? b) Bruk målingene fra runde 2 for den letteste og den tyngste magneten til å avgjøre hvilken modell som passer best. Tida har usikkerheten 0,03 s.`, svar: r`a) $mg = kv^2$ gir at $v$ er proporsjonal med $\sqrt{m}$.
b) Masseforholdet er $\frac{19,8}{9,8} = 2,02$. Modell 1 gir fartsforholdet 2,02, og modell 2 gir $\sqrt{2,02} = 1,42$. Målt: $\frac{4,97}{2,45} = 2,03$. Relativ usikkerhet: $\frac{0,03}{4,97} + \frac{0,03}{2,45} = 1,8\,\%$, altså $2,03 \pm 0,04$. Det passer med den første modellen og utelukker den andre.` }
  ] },
  { navn: "Test deg selv", km: "KM5115 KM5123 KM5117", inn: [
    r`Dette kapitlet har få formler. Det prøves på en annen måte enn de andre: Du skal *presentere* og *vurdere*. Mange gjør den første delen og glemmer den andre.

### Fire spørsmål til all ny viten

1. **Hva fant de?** Én setning uten fagord først, og så den samme med.
2. **Hvordan vet de det?** Hva ble målt, og hva er regnet ut fra målingen?
3. **Hvor sikkert er det?** Tall, usikkerhet, og hvem som har kontrollert.
4. **Hva gjorde samarbeidet?** Hva ville vært umulig uten, og hva kostet det?

Det siste spørsmålet er halve kompetansemålet. «Det er bra å samarbeide» er ikke et svar. «Med to detektorer visste man bare at kilden lå et sted på en ring på himmelen, og den tredje gjorde ringen til en flekk» er et svar.`,
    { snakk: r`*«Presenter et resultat i fysikk fra de siste tjue årene, og vurder hva internasjonalt samarbeid hadde å si.»* Snakk i to minutter før du leser videre.` },
    { les: "Middels svar", tekst: r`I 2017 oppdaget LIGO at to nøytronstjerner kolliderte. Det var en veldig viktig oppdagelse. LIGO er en stor detektor i USA som måler gravitasjonsbølger, som Einstein forutsa. Mange land samarbeidet, og det er bra fordi man da får mer penger og flere kan hjelpe til. Oppdagelsen viser at Einstein hadde rett.` },
    { les: "Godt svar", tekst: r`17. august 2017 smeltet to nøytronstjerner sammen, 130 millioner lysår unna. Vi merket det som en strekning av rommet på mindre enn en tusendel av en protonbredde, i to detektorer i USA. En tredje i Italia merket nesten ingenting, og også det sa noe om retningen. 1,7 sekunder etter så en satellitt et glimt av gammastråling.

Sammenligningen mellom detektorene fortalte omtrent hvor på himmelen det var. Rundt sytti teleskoper lette, og etter omtrent elleve timer fant et av dem et nytt lyspunkt i en galakse der. Fargen på lyset viste at det ble laget tunge grunnstoffer, trolig også gull.

Hvor sikkert er det? Gravitasjonsbølgene, gammaglimtet og lyset er målt av grupper som ikke er avhengige av hverandre, og de peker på samme sted og samme tid. Det er mye sterkere enn én måling, uansett hvor nøyaktig. Hvor *mye* gull det ble, er derimot svært usikkert. Det avhenger av modeller.

Samarbeidet var helt nødvendig. Uten den tredje detektoren hadde søkeområdet vært mye større, og uten en avtale om å varsle hverandre med en gang ville glimtet vært borte før noen fikk snudd et teleskop. Prisen er at tusenvis av forskere deler æren, og at få kan kontrollere hele kjeden selv.` },
    r`Det middels svaret er ikke feil, men det kunne handlet om hva som helst. Det sier at samarbeid er bra. Det gode viser *hvordan* det var bra, og skiller mellom det som er sikkert, og det som ikke er det.

### Rapporten på én side

En leser skal finne svaret på et halvt minutt. Rekkefølgen er problemstilling, modell, metode, graf med usikkerhet, konklusjon. Skill mellom tre typer setninger:

- **Resultat:** «Tida var 4,97 s.» Det målte du.
- **Tolkning:** «Hylsa gnir mot røret.» Det tror du, og du har en grunn.
- **Feilkilde:** «Røret var ikke loddrett.» Det kan ha påvirket svaret, og du sier hvilken vei.

«Menneskelig svikt» er ikke en feilkilde. Det er en unnskyldning. Si hva mennesket gjorde.`,
    { feil: r`Mange skriver en lang liste med feilkilder til slutt, uten tall og uten retning.`, rett: r`Ta med de to viktigste. Si omtrent hvor store de er, hvilken vei de trekker, og hva du ville gjort for å bli kvitt dem.` },
    { eks: r`En gruppe måler $g$ med pendel og får $(9,62 \pm 0,05)\text{ m/s}^2$. De skriver: «Avviket skyldes luftmotstand og måleusikkerhet.» Vurder konklusjonen.`, navn: "En konklusjon under lupen", los: [
      r`**Avviket:** $\frac{9,81 - 9,62}{0,05} = 3,8$ standardavvik. Det er for mye til å være tilfeldig, så «måleusikkerhet» holder ikke.`,
      r`**Luftmotstanden** endrer svingetida svært lite. Den gjør først og fremst utslagene mindre. Den er en dårlig forklaring.`,
      r`**Bedre:** $g = \frac{4\pi^2L}{T^2}$. For å få 2 % for lav $g$ må $L$ være 2 % for kort. Målte de snora bare til *toppen* av loddet? Med $L = 0,80$ m er 2 % det samme som 1,6 cm, omtrent radien til et lodd.`,
      r`**Hva nå?** Mål til midten av loddet og gjør det på nytt, eller varier $L$ og tegn $T^2$ mot $L$. Da påvirker en fast feil i lengden bare skjæringen, ikke stigningstallet.`] },
    { f: F.bilde("cern", { navn: true }), t: "Prøv de fire spørsmålene på denne: Hva fant de, hvordan, hvor sikkert, og hva gjorde samarbeidet?" },
    logg(9, r`Bremsekraften fra induksjon er proporsjonal med farten. En ting i ro blir ikke bremset. Ingenting kan holdes stille på den måten.`, r`Den som faller, er det enkelt å gjøre rede for. Den som står stille på stranda, er den vi ikke har forklart. Nå har vi også en måte å prøve en forklaring på: Hva forutsier den, og hvordan kan den være feil?`, r`Bare å sette det sammen.`)
  ], oppg: [
    { grad: 2, sp: r`Er dette et resultat, en tolkning eller en feilkilde? a) «Spenningen var 0,42 V.» b) «Fluksen endret seg raskere fordi magneten hadde større fart.» c) «Mobilen startet lydopptaket 0,1 s for sent hver gang.»`, svar: r`a) Resultat. b) Tolkning. c) Feilkilde (systematisk: Alle tidene blir like mye for korte).` },
    { grad: 3, sp: r`To grupper måler Plancks konstant og får $(6,4 \pm 0,2) \cdot 10^{-34}$ J·s og $(6,9 \pm 0,1) \cdot 10^{-34}$ J·s. Hvem er mest nøyaktig? Hvem er nærmest den riktige verdien, målt i egne standardavvik? Hvem har trolig en systematisk feil?`, svar: r`Den andre har minst usikkerhet. Avvikene fra 6,63 er $\frac{0,23}{0,2} = 1,2$ og $\frac{0,27}{0,1} = 2,7$ standardavvik. Den første gruppa har et resultat som passer. Den andre har målt presist, men trolig noe systematisk feil, eller for lav anslått usikkerhet.` },
    { grad: 4, sp: r`Programmet for FramSat-1 regner med steg på 10 døgn. a) Hvordan kan du undersøke om steget er lite nok? b) Du bruker $H = 55$ km og $H = 75$ km i stedet og får 16,8 og 22,7 år (med samme luft som nå). Hva betyr mest for svaret, $H$ eller solaktiviteten?`, svar: r`a) Kjør en gang til med halvt steg (5 døgn). Endrer svaret seg lite sammenlignet med de andre usikkerhetene, er steget lite nok. b) $H$ endrer svaret med omtrent 3 år hver vei (15 %). Dobbel eller halv tetthet gir 10 og 40 år. Solaktiviteten betyr mest.` },
    { grad: 5, sp: r`Lag en plan på omtrent en side for et eget prosjekt fra et av disse temaene: vannrakett, dossert sving med lekebil, trådløs lading, lysdioder, fallskjerm, syklotronmodell i Python. Ta med problemstilling, modell med forutsigelse, variabler, hva du tegner, risiko, og hva du vil gjøre i runde 2 hvis forutsigelsen ikke slår til.`, svar: r`Sjekk planen din: Er det én størrelse som endres og én som måles? Følger forutsigelsen av en modell du kan skrive som formel? Blir grafen en rett linje hvis modellen stemmer? Har du minst fem verdier og flere målinger av hver? Vet du hvilken feil som er størst? Sier runde 2 noe om *den* feilen, og ikke bare «måle flere ganger»?` }
  ] }
  ],
  sam: ["Store samarbeid gir målinger ingen kan gjøre alene: flere vinkler, større utstyr og kontroll fra uavhengige grupper.", "Tilfeldig variasjon er omtrent $\\sqrt{B}$. En oppdagelse i partikkelfysikk krever fem standardavvik.", "Mer data gjør tilfeldige feil mindre, men ikke systematiske. De blir funnet når andre måler på en annen måte.", "En god problemstilling spør hvordan én størrelse avhenger av en annen, og en modell gir en forutsigelse som kan være feil.", "Tegn det modellen sier skal bli en rett linje. Skjæringen med aksen avslører ofte en systematisk feil.", "Konklusjonen svarer på spørsmålet, sier hvor sikkert svaret er, og ikke mer enn dataene viser."],
  samf: samfig9() }
]];

}
