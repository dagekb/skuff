/* Matte 7, kapittel 7: Statistikk. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, linjedia, soyledia, hundre, forklart, MESS, STAAL, BLEKK, STEIN } = BOKER["matte-7"].h;
// Prikkdiagram: verdier på en tallinje, én prikk per måling
const prikker = (l, { fra, til, steg, vis = steg, b = 520, f = "bla", merk = {}, alt = "Prikkdiagram", enhet = "" } = {}) => { const X = v => 26 + (v - fra) / (til - fra) * (b - 52), n = {}, topp = Math.max(...Object.values(l.reduce((a, v) => (a[v] = (a[v] || 0) + 1, a), {}))), y = 20 + topp * 15; let u = L(10, y, b - 10, y, { b: 2.4 }); for (let i = 0; i <= Math.round((til - fra) / steg); i++) { const v = Math.round((fra + i * steg) * 1e4) / 1e4, s = Math.abs((v - fra) / vis - Math.round((v - fra) / vis)) < 1e-6; u += L(X(v), y, X(v), y + (s ? 8 : 5), { b: 1.8 }) + (s ? TX(X(v), y + 25, tall(v), { s: 14 }) : ""); } l.forEach(v => { n[v] = (n[v] || 0) + 1; u += C(X(v), y - 10 - (n[v] - 1) * 15, 6.4, merk[v] || f, { w: 1.5 }); }); return svg(b, y + (enhet ? 46 : 32), u + (enhet ? TX(b / 2, y + 43, enhet, { s: 13 }) : ""), alt, b); };
const PEND = [60.1, 59.8, 60, 60.3, 59.9, 59.6, 60.4, 58, 60.2, 59.9, 60, 60.1, 59.9, 60, 60.1, 60.2, 59.7, 60.3, 60, 59.8];
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Statistikk",
  f: svg(640, 270, `<rect width="640" height="270" rx="12" fill="#e9dfcc"/><rect y="216" width="640" height="54" fill="#b89b72"/>` + R(210, 0, 220, 18, STEIN, { k: BLEKK, w: 2 }) + L(320, 18, 356, 186, { b: 6 }) + `<path d="M320 18L284 186" stroke="${BLEKK}" stroke-width="2" stroke-dasharray="6 6"/><path d="M288 206q32 12 64 0" stroke="${BLEKK}" stroke-width="2" stroke-dasharray="5 5" fill="none"/>` + `<ellipse cx="358" cy="194" rx="30" ry="24" fill="${MESS}" stroke="${BLEKK}" stroke-width="3"/><ellipse cx="350" cy="187" rx="9" ry="6" fill="#fff" opacity=".5"/>` + R(56, 96, 116, 88, "#fff", { k: BLEKK, w: 3, r: 6 }) + [0, 1, 2, 3, 4].map(i => F.tx(68, 116 + i * 15, ["Eira", "Vetle", "Nadia", "Birk", ""][i], { s: 12, a: "start", f: BLEKK }) + (i < 4 ? `<path d="M108 ${112 + i * 15}h${[50, 42, 54, 48][i]}" stroke="#7d8597" stroke-width="3" stroke-dasharray="9 4"/>` : "")).join("") + G(500, 150, 1, `<circle cx="0" cy="0" r="52" fill="#fff" stroke="${BLEKK}" stroke-width="6"/><rect x="-9" y="-74" width="18" height="18" rx="3" fill="${STAAL}" stroke="${BLEKK}" stroke-width="3"/>` + F.tx(0, 10, "60,1", { s: 32, f: BLEKK, v: 800 }) + F.tx(0, 30, "sekunder", { s: 12, f: BLEKK })), "Den store pendelen svinger fram og tilbake. En stoppeklokke viser 60,1 sekunder, og en tavle er full av målinger", 640),
  laer: ["Samle, sortere og rydde data, og lage frekvenstabeller", "Finne typetall, median, gjennomsnitt og variasjonsbredde", "Velge det sentralmålet som passer, og kjenne igjen uteliggere", "Velge riktig diagram, og avsløre diagrammer som lurer deg"],
  inn: [
`Bare fire forklaringer står igjen, og en av dem er Terjes: Pendelen svinger for sakte. Pendelen er hjertet i uret. Hvis den bommer, bommer alt.

– Da tar vi tida på den, sier Vetle. – Seksti slag skal ta seksti sekunder.

Han måler. 59,6 sekunder. Han måler en gang til. 60,4. Og så 58,0.

– Den er ødelagt! Den går forskjellig hver gang!

– Eller så er det *du* som måler forskjellig hver gang, sier Eira.

Alle målinger spriker litt. Kunsten er å finne ut hva som er sant likevel. Det handler statistikk om.`
  ],
  del: [
  { navn: "Samle og sortere data", ferd: ["m7-logge"], km: "KM13290", antall: 1,
    inn: [
`Data er opplysninger du har samlet. De er sjelden pene når de kommer. Du må samle dem på samme måte hver gang, skrive dem ned med en gang, og sortere dem slik at andre kan lese dem.

### Fra rot til frekvenstabell

De fire spurte 25 elever: «Hvor mange ganger så du på tårnuret i går?» Svarene kom slik:

0, 2, 1, 3, 0, 1, 1, 2, 5, 1, 0, 2, 1, 4, 1, 2, 0, 3, 1, 2, 1, 0, 2, 1, 3

Ingen ser noe av det. Men sett en strek for hvert svar, og tell. Antallet kalles **frekvensen**. Deler du frekvensen på hvor mange som svarte, får du den **relative frekvensen**. Den skrives ofte i prosent, og med den kan du sammenligne grupper av ulik størrelse.`,
      { tab: [["Antall ganger", "Tellestreker", "Frekvens", "Relativ frekvens"], ["0", "|\u0336|\u0336|\u0336|\u0336", "5", "20 %"], ["1", "|\u0336|\u0336|\u0336|\u0336 ||||", "9", "36 %"], ["2", "|\u0336|\u0336|\u0336|\u0336 |", "6", "24 %"], ["3", "|||", "3", "12 %"], ["4", "|", "1", "4 %"], ["5", "|", "1", "4 %"], ["Sum", "", "25", "100 %"]], t: "Frekvensene skal bli like mange som svarene, og prosentene skal bli 100 til sammen." },
      { eks: "Hvor kommer 36 % fra?", los: ["9 av 25 elever så på uret én gang.", "$\\frac{9}{25} = \\frac{36}{100}$ = **36 %**.", "Kontroll av hele tabellen: 5 + 9 + 6 + 3 + 1 + 1 = 25."] },
`### Grupper i intervaller

Birk tok tida på 20 elever som gikk de 112 trinnene opp i tårnet. Svarene i sekunder:

62, 75, 58, 91, 84, 70, 66, 103, 79, 88, 72, 95, 81, 69, 77, 110, 64, 86, 73, 98

Her er nesten alle tallene forskjellige, så en vanlig frekvenstabell blir bare ettall. Da deler vi inn i **intervaller**. To regler gjelder: Intervallene skal være **like brede**, og de skal **ikke overlappe**. Hvis det står 60–70 og 70–80, hvor skal 70 da?`,
      { rad: [{ f: F.tabell([["Sekunder", "Antall"], ["50–59", "1"], ["60–69", "4"], ["70–79", "6"], ["80–89", "4"], ["90–99", "3"], ["100–109", "1"], ["110–119", "1"]]), t: "20 tider i sju intervaller." }, { f: soyledia([["50", 1], ["60", 4], ["70", 6], ["80", 4], ["90", 3], ["100", 1], ["110", 1]], { max: 7, steg: 1, b: 300, h: 220, alt: "Søylediagram over tidene. Flest i intervallet 70 til 79 sekunder" }), t: "Tallet under søylen viser hvor intervallet begynner." }] },
`### Rydde i data

Noen ganger er det feil i dataene. Står det at en elev brukte 7 sekunder på 112 trinn, er det umulig. Kanskje mangler det et siffer. Da skal du ikke bare gjette på 70. Spør, mål på nytt, eller stryk målingen og **skriv at du har gjort det**.

Skal du sortere en tabell, må **hele raden** følge med. Sorterer du bare tidene og lar navnene stå, har alle fått feil tid.`,
      { regel: "- Mål og spør på **samme måte** hver gang.\n- Skriv enheten, og skriv når og hvor.\n- Sjekk at frekvensene til sammen er lik antallet målinger.\n- Intervaller: like brede, uten overlapping, og alle målingene skal ha en plass.\n- Aldri endre et tall uten å si fra.", navn: "Gode data" },
      { feil: "«Jeg spurte vennene mine. 90 % av ungdommer liker klatring.»", rett: "Vennene dine er ikke et tilfeldig utvalg av ungdommer, særlig ikke hvis dere møttes i klatrehallen. Du må si **hvem** du har spurt, og hvor mange." }
    ],
    oppg: [
      O(1, "Skostørrelsene i en gruppe er 37, 39, 38, 37, 41, 38, 37, 40, 38, 37. Lag en frekvenstabell. Hvor mange er det i gruppa?", "37: 4   38: 3   39: 1   40: 1   41: 1. Til sammen 10."),
      O(2, "Legg til relativ frekvens i prosent i tabellen du laget over skostørrelsene.", "40 %, 30 %, 10 %, 10 % og 10 %. Til sammen 100 %."),
      O(2, "Hva er galt med disse intervallene for alder?\na) 0–10, 10–20, 20–30\nb) 0–9, 10–19, 20–49, 50–59\nc) 0–9, 10–19, 21–30", "a) De overlapper: 10 og 20 hører til to steder.   b) De er ikke like brede.   c) 20 har ingen plass."),
      O(3, "Alderen til 18 besøkende i tårnet: 8, 34, 41, 12, 67, 9, 36, 72, 11, 38, 45, 7, 29, 61, 10, 33, 58, 13. Lag en tabell med intervallene 0⁠–⁠19, 20⁠–⁠39, 40⁠–⁠59 og 60⁠–⁠79. Hvilket intervall har flest?", "0–19: 7   20–39: 5   40–59: 3   60–79: 3. Til sammen 18. Flest i 0–19."),
      O(3, "To klasser svarte på om de hadde sett på tårnuret. I 7A svarte 15 av 25 ja. I 7B svarte 12 av 16 ja. Hvilken klasse hadde høyest relativ frekvens?", "7B: 75 % mot 60 % i 7A, selv om det var flere som svarte ja i 7A."),
      O(4, "Tabellen viser reisevei i kilometer. Sorter den etter avstand, fra kortest til lengst.\n\nAsk 4,2 · Bea 0,9 · Cato 12,5 · Dina 3,8 · Even 0,85\n\nEn elev fikk rekkefølgen Even, Bea, Cato, Dina, Ask. Hva har skjedd?", "Even 0,85 · Bea 0,9 · Dina 3,8 · Ask 4,2 · Cato 12,5. Eleven har nok sett på det første sifferet: 12,5 kom før 3,8 fordi 1 kommer før 3. Tallene er sortert som tekst."),
      O(4, "I et skjema står det at en elev er 1,52 cm høy, en er 163 cm, og en er 15 cm. Hva tror du har skjedd med hver av dem? Hva gjør du?", "1,52 cm er trolig meter (152 cm). 163 cm ser riktig ut. 15 cm mangler trolig et siffer, men vi vet ikke hvilket. Spør eller mål på nytt. Er det ikke mulig, stryker du målingen og sier fra."),
      O(5, "Du vil finne ut hvor lenge folk i din kommune sover. Skriv en plan: Hvem spør du, hvor mange, hvilket spørsmål stiller du, og hvordan sorterer du svarene? Nevn to ting som kan gjøre svarene misvisende.", "For eksempel: Trekk 100 tilfeldige i ulik alder, spør «Når la du deg i går, og når sto du opp i dag?», og sorter i intervaller på en halv time. Misvisende kan være at folk husker feil, at én dag ikke er typisk, at de som sover lite, ikke orker å svare, eller at du bare spør folk du kjenner.", { linjer: 5 })
    ] },

  { navn: "Typetall, median og gjennomsnitt", ferd: ["m7-statistikk"], km: "KM13289", antall: 1,
    inn: [
`Hvor lang tid bruker «en vanlig elev» opp trappa? Tjue tall er for mange å huske. Vi vil ha **ett** tall som forteller hvor midten er. Det finnes tre måter å velge det på, og vi kaller dem **sentralmål**.

La oss begynne med noe mindre. Fem dager solgte Nadia så mange merker: 7, 3, 12, 3, 10.

### Typetallet: det vanligste

**Typetallet** er verdien det er flest av. Her er det 3, for det står to ganger. Noen ganger er det to typetall, eller ingen.

### Medianen: den midterste

Still tallene i rekkefølge: 3, 3, **7**, 10, 12. Den som står i midten, er **medianen**: 7. Like mange dager var dårligere og bedre. Er det et partall antall, står det to i midten, og da tar vi tallet midt mellom dem.

### Gjennomsnittet: jevnt fordelt

Hvor mange merker hadde hun solgt per dag hvis hun solgte like mange hver dag? Legg sammen alt, og del på antall dager: (7 + 3 + 12 + 3 + 10) : 5 = 35 : 5 = 7. Det er **gjennomsnittet**.`,
      { f: svg(520, 176, [7, 3, 12, 3, 10].map((v, i) => { let u = ""; for (let k = 0; k < v; k++) u += R(24 + i * 44, 140 - (k + 1) * 10.5, 34, 10.5, k >= 7 ? "rod" : "bla", { o: .55, w: 1.2 }); for (let k = 0; k < 7; k++) u += R(294 + i * 44, 140 - (k + 1) * 10.5, 34, 10.5, k >= v ? "rod" : "bla", { o: .55, w: 1.2 }); return u + TX(41 + i * 44, 158, String(v), { v: 700 }) + TX(311 + i * 44, 158, "7", { v: 700 }); }).join("") + L(14, 140 - 73.5, 512, 140 - 73.5, { f: "gronn", b: 2.4, stiplet: true }) + L(248, 120, 282, 120, { pil: true, b: 3 }) + L(14, 140, 512, 140, { b: 2 }), "Til venstre fem søyler med 7, 3, 12, 3 og 10 klosser. Til høyre er klossene flyttet så alle søylene har 7", 540), t: "Klossene over streken fyller hullene under streken. Gjennomsnittet jevner ut." },
`### Variasjonsbredden: hvor mye det spriker

Medianen og gjennomsnittet ble 7 begge to. Men de sier ingenting om hvor **ulike** dagene var. **Variasjonsbredden** er forskjellen mellom det største og det minste: 12 − 3 = 9. Den er ikke et sentralmål, men et mål på spredning.`,
      { regel: "- **Typetall:** Det er flest av.\n- **Median:** Det midterste når tallene står i rekkefølge.\n- **Gjennomsnitt:** Summen delt på antallet.\n- **Variasjonsbredde:** Største minus minste.", navn: "Fire mål" },
      { eks: "Finn medianen av tidene 62, 75, 58, 91, 84 og 70.", los: ["Sorter: 58, 62, 70, 75, 84, 91.", "Det er seks tall. De to midterste er 70 og 75.", "Midt mellom dem er (70 + 75) : 2 = **72,5 sekunder**."] },
      { eks: "Bruk frekvenstabellen i 7A. Hvor mange ganger så elevene på uret i gjennomsnitt, og hva er medianen?", los: ["0 ganger teller fem ganger, 1 teller ni ganger, og så videre: 0 · 5 + 1 · 9 + 2 · 6 + 3 · 3 + 4 · 1 + 5 · 1 = 39.", "39 : 25 = **1,56 ganger**. Gjennomsnittet trenger ikke være et tall som finnes i lista.", "Medianen er nummer 13 av 25. De fem første er 0, og de ni neste er 1. Nummer 13 er altså **1**."] },
      { eks: "Eira har fått 14, 11 og 17 poeng på tre prøver. Hva må hun få på den fjerde for at snittet skal bli 15?", los: ["Fire prøver med snitt 15 er 4 · 15 = 60 poeng til sammen.", "Hun har 14 + 11 + 17 = 42. Hun trenger 60 − 42 = **18 poeng**."] },
      { feil: "«Medianen av 7, 3, 12, 3, 10 er 12, for 12 står i midten.»", rett: "Du må **sortere** først: 3, 3, 7, 10, 12. Medianen er **7**." }
    ],
    oppg: [
      O(1, "Finn typetall, median og variasjonsbredde.\na) 4, 9, 4, 6, 7\nb) 21, 18, 25, 18, 30, 22, 18", "a) typetall 4, median 6, variasjonsbredde 5   b) typetall 18, median 21, variasjonsbredde 12"),
      O(1, "Finn gjennomsnittet.\na) 6, 8, 10\nb) 12, 15, 9, 4\nc) 2,5   3,5   6", "a) 8   b) 10   c) 4"),
      O(2, "Temperaturen kl. 8 gjennom en uke var −3, 1, 4, −2, 0, 5 og 2 grader. Finn medianen og gjennomsnittet.", "Sortert: −3, −2, 0, 1, 2, 4, 5. Medianen er 1. Summen er 7, så gjennomsnittet er 7 : 7 = 1."),
      O(3, "Bruk de 20 trappetidene i 7A. Finn medianen og variasjonsbredden.", "Sortert er nummer 10 og 11 lik 77 og 79. Medianen er 78 sekunder. Variasjonsbredden er 110 − 58 = 52 sekunder."),
      O(3, "Tabellen viser antall søsken i en klasse. Finn typetallet, medianen og gjennomsnittet.", "Typetall 1. Det er 20 elever, og nummer 10 og 11 er begge 1, så medianen er 1. Summen er 0 · 4 + 1 · 9 + 2 · 5 + 3 · 2 = 25, og 25 : 20 = 1,25.", { f: F.tabell([["Søsken", "0", "1", "2", "3"], ["Antall elever", "4", "9", "5", "2"]]) }),
      O(3, "Gjennomsnittet av fem tall er 12. Fire av dem er 9, 15, 8 og 13. Hva er det femte?", "60 − 45 = 15"),
      O(4, "Lag en liste med sju tall der typetallet er 4, medianen er 6 og variasjonsbredden er 9.", "Flere svar, for eksempel 2, 4, 4, 6, 8, 9, 11."),
      O(4, "Ti elever på et lag er i gjennomsnitt 150 cm høye. En ny spiller på 172 cm kommer med. Hva blir gjennomsnittet nå?", "(1500 + 172) : 11 = 152 cm"),
      O(5, "I en gruppe på 12 er gjennomsnittsalderen 11 år. I en annen på 8 er den 16 år. Vetle sier at snittet for alle er 13,5 år. Hva er galt, og hva er riktig?", "Gruppene er ikke like store. Summen er 12 · 11 + 8 · 16 = 132 + 128 = 260, og 260 : 20 = 13 år."),
      O(5, "Fem positive hele tall har gjennomsnitt 6, median 5 og typetall 4. Hva er det største tallet som kan være med? Vis hvordan du tenker.", "Summen er 30. Medianen 5 er nummer tre, og de to minste må være 4 og 4 for at 4 skal være typetallet. Da er det 30 − 13 = 17 til de to største. Det ene må være minst 5. Hvis det er 5, er det to femmere og to firere, og da er ikke 4 alene om å være typetall. Med 6 blir det største 11: 4, 4, 5, 6, 11.")
    ] },

  { navn: "Hvilket sentralmål passer?", ferd: ["m7-sentralmaal"], km: "KM13289", antall: 1,
    inn: [
`Åtte personer går opp i tårnet en tirsdag: 11, 12, 12, 13, 11, 12, 13 og 91 år. Den siste er Anton. Gjennomsnittsalderen er 175 : 8 ≈ 21,9 år.

Det er ikke galt regnet. Men ingen i gruppa er i nærheten av 22 år! Et tall som ligger langt unna alle de andre, kalles en **uteligger**. Den drar gjennomsnittet med seg. Medianen bryr seg ikke. Den er 12 år, om Anton er 91 eller 191.`,
      { f: prikker([11, 11, 12, 12, 12, 13, 13, 91], { fra: 0, til: 100, steg: 10, vis: 20, merk: { 91: "rod" }, enhet: "alder i år", alt: "Prikkdiagram. Sju prikker ligger mellom 11 og 13 år, og én ligger på 91" }), t: "Sju prikker ligger tett. Den åttende ligger langt unna og drar gjennomsnittet mot seg." },
`### Velg etter hva du skal bruke det til`,
      { tab: [["Mål", "Passer når", "Eksempel"], ["Typetall", "du skal vite hva som er vanligst, eller svarene ikke er tall", "Hvilken skostørrelse bør butikken ha mest av?"], ["Median", "det finnes uteliggere, og du vil vite hva som er midt på", "Hva tjener folk i kommunen?"], ["Gjennomsnitt", "tallene er ganske jevne, eller du trenger å regne videre med summen", "Hvor mye koster lunsj per elev?"]] },
      { eks: "Fem hus i en gate er solgt for 2,1, 2,3, 2,4, 2,6 og 9,6 millioner kroner. Megleren skriver: «Boliger her koster i snitt 3,8 millioner.» Er det en god beskrivelse?", los: ["Gjennomsnittet er 19 : 5 = 3,8. Regningen stemmer.", "Men fire av fem hus kostet under 2,7 millioner. Det dyre huset drar snittet opp.", "Medianen, **2,4 millioner**, sier mer om hva et vanlig hus koster."] },
`### Skal uteliggeren bort?

Det kommer an på **hvorfor** den er der. Er den en målefeil, kan du stryke den og si fra. Er den sann, skal den være med. Anton var i tårnet. Ingen kan stryke Anton.`,
      { feil: "«Det tallet passer ikke, så jeg tar det bort. Da blir snittet finere.»", rett: "Du må ha en **grunn** som ikke handler om at svaret ble annerledes enn du ønsket. «Han telte feil» er en grunn. «Den passer dårlig» er det ikke." },
      { regel: "Oppgi gjerne to mål. Er **median og gjennomsnitt nesten like**, ligger tallene som regel omtrent likt til begge sider for midten. Er de **langt fra hverandre**, er det noen få verdier som trekker. Da må du se på selve dataene.", navn: "Tips" },
      { snakk: "Sjefen i et firma sier at «snittlønna hos oss er 700 000 kr». De ansatte sier at «de fleste her tjener under 500 000 kr». Kan begge ha rett? Lag et eksempel med fem ansatte." }
    ],
    oppg: [
      O(1, "Hvilket tall er uteliggeren?\na) 14, 15, 13, 48, 16\nb) 102, 98, 7, 105, 99", "a) 48   b) 7"),
      O(2, "Hvilket sentralmål passer best? Begrunn kort.\na) Hvilken pizza skal vi bestille mest av til festen?\nb) Hvor lang tid bruker elever i Norge til skolen?\nc) Hvor mye regn faller det per dag i oktober?", "a) Typetall, for svarene er ikke tall.   b) Median, for noen få har veldig lang vei.   c) Gjennomsnitt, for da får du hele månedens regn ved å gange med 31."),
      O(3, "Ukelønn i kroner for seks ungdommer: 100, 120, 100, 150, 130, 900.\na) Finn gjennomsnitt, median og typetall.\nb) Hvilket mål vil den som får 100 kr, bruke når de forhandler med foreldrene? Hvilket er ærligst?", "a) 250, 125 og 100   b) Gjennomsnittet, for 250 høres mest ut. Medianen forteller best hva som er vanlig."),
      O(3, "Sju hoppere hopper 3,1, 3,3, 2,9, 3,2, 3,0, 3,1 og 0,8 m. Den siste snublet. Regn ut snittet med og uten det siste hoppet. Hva ville du oppgitt?", "Med: 19,4 : 7 ≈ 2,77 m. Uten: 18,6 : 6 = 3,1 m. Medianen er 3,1 m med alle hoppene, så den er et godt valg."),
      O(4, "Finn seks tall der gjennomsnittet er mer enn dobbelt så stort som medianen.", "For eksempel 1, 1, 2, 2, 3, 27. Snittet er 6 og medianen 2."),
      O(4, "En lærer sier: «Halvparten av elevene fikk under gjennomsnittet.» Må det alltid være slik? Finn et eksempel der bare én av fem er under.", "Nei. Det gjelder medianen, ikke snittet. For eksempel 10, 10, 10, 10 og 5: Snittet er 9, og bare én er under."),
      O(4, "Gjennomsnittet av fem målinger er 20. Så oppdager du at en av dem ble skrevet som 35, men skulle vært 25.\na) Hva er det riktige gjennomsnittet?\nb) Kan du vite om medianen endrer seg?", "a) Summen blir 90, så snittet er 18.   b) Nei, ikke uten å se tallene. Hvis medianen er under 25, endrer den seg ikke."),
      O(5, "Finn data selv: Noter hvor mange minutter du er på skjermen hver dag i en uke, eller hvor mange trinn du går. Regn ut alle tre sentralmålene og variasjonsbredden, og skriv hvilket mål som beskriver uka best.", "Kontroller med en annen. Er det en dag som skiller seg ut, er medianen ofte best.", { linjer: 4 })
    ] },

  { navn: "Diagrammer som forklarer og diagrammer som lurer", ferd: ["m7-diagram"], km: "KM13290", antall: 1,
    inn: [
`Et diagram er et bilde av tallene. Det riktige diagrammet gjør at leseren ser det viktigste på et sekund. Spør deg selv: Hva skal det fortelle?`,
      { rad: [{ f: soyledia([["kulda", 80], ["vinden", 50], ["pendel", 40], ["hjul", 20]], { max: 80, steg: 20, b: 270, h: 200, alt: "Søylediagram med fire svar" }), t: "**Søylediagram:** Sammenligne grupper." }, { f: linjedia(["ma", "ti", "on", "to", "fr"], [[[195, 146, 98, 49, 0], "rod"]], { min: 0, max: 200, steg: 50, b: 270, h: 200, alt: "Linjediagram som synker jevnt" }), t: "**Linjediagram:** Vise endring over tid." }] },
`Et **sektordiagram** (kakediagram) viser deler av et hele. Det er fint når det er få deler, og når de til sammen er 100 %. Skal du tegne det selv, må prosentene gjøres om til grader. Hele sirkelen er 360°, så 1 % er 3,6°.`,
      { eks: "I undersøkelsen svarte 40 % kulda, 25 % vinden, 20 % pendelen, 10 % et hjul og 5 % vet ikke. Hvor store blir vinklene?", f: F.sektor([["kulda", 40, "bla"], ["vinden", 25, "turkis"], ["pendelen", 20, "oransje"], ["et hjul", 10, "rod"], ["vet ikke", 5, "graa"]], { s: 190, vis: v => Math.round(v * 3.6) + "°", forklaring: true }), los: ["40 % av 360° er 0,40 · 360 = 144°.", "De andre blir 90°, 72°, 36° og 18°.", "Kontroll: 144 + 90 + 72 + 36 + 18 = 360."] },
`### Den samme sannheten to ganger

Her er tapet fem døgn på rad, tegnet to ganger. Tallene er de samme: 49, 48, 49, 49 og 49 minutter.`,
      { rad: [{ f: linjedia(["1", "2", "3", "4", "5"], [[[49, 48, 49, 49, 49], "rod"]], { min: 47.5, max: 49.5, steg: .5, b: 270, h: 200, alt: "Linjediagram der aksen går fra 47,5 til 49,5. Linja gjør et stort dykk" }), t: "«Uret går helt vilt!»" }, { f: linjedia(["1", "2", "3", "4", "5"], [[[49, 48, 49, 49, 49], "bla"]], { min: 0, max: 60, steg: 10, b: 270, h: 200, alt: "Linjediagram der aksen går fra 0 til 60. Linja er nesten flat" }), t: "«Uret taper like mye hver dag.»" }] },
`Ingen av dem er direkte feil. Men det første skjuler at aksen starter på 47,5. For **søyler** er det ekstra ille å kutte aksen, for da leser vi lengden på søylen som selve tallet.`,
      { regel: "**Sjekk før du stoler på et diagram**\n- Starter aksen på 0? Hvis ikke, er det sagt tydelig?\n- Er det like langt mellom tallene på aksen?\n- Er noe tegnet både bredere og høyere, så det ser for stort ut?\n- Hvem har laget det, og hva vil de at du skal tro?", navn: "Sjekkliste" },
      { eks: "En avis tegner en pengesekk for 2025 og en dobbelt så høy og dobbelt så bred sekk for 2026. Beløpet er doblet. Hva er galt?", f: svg(300, 140, [[50, 1], [180, 2]].map(([x, s]) => G(x, 124, s * .5, `<path d="M-34 0q-22 -44 14 -78l-8 -16h56l-8 16q36 34 14 78z" fill="${FARGE.gul}" stroke="${BLEKK}" stroke-width="${4 / s}"/>` + F.tx(0, -26, "kr", { s: 30, f: BLEKK }))).join("") + TX(50, 138, "2025", { s: 14 }) + TX(180, 138, "2026", { s: 14 }), "To pengesekker. Den for 2026 er dobbelt så høy og dobbelt så bred som den for 2025", 300), los: ["Sekken er dobbelt så høy **og** dobbelt så bred. Da er arealet 2 · 2 = 4 ganger så stort.", "Øyet ser en firedobling, men tallet er bare doblet.", "Riktig ville vært to like brede søyler, eller én sekk og to like store sekker."] },
      { feil: "«Jeg lager linjediagram over hva slags kjæledyr folk har.»", rett: "Mellom katt og hund er det ingen «halvveis», så en strek mellom dem betyr ingenting. Bruk **søyler**. Linjer passer når det som står nederst, er tid eller noe annet som endrer seg jevnt." }
    ],
    oppg: [
      O(1, "Hvilket diagram passer best?\na) Høyden til en baby gjennom det første året.\nb) Hvor mange elever som går, sykler og tar buss.\nc) Hvor stor del av ukepengene som går til godteri, klær og sparing.", "a) Linjediagram   b) Søylediagram   c) Sektordiagram"),
      O(2, "Tegn et søylediagram over skostørrelsene i denne tabellen. Husk navn på aksene.", "Fem søyler med høydene 4, 3, 1, 1 og 1. Skostørrelse nederst og antall på den loddrette aksen, som starter på 0.", { f: F.tabell([["Størrelse", "37", "38", "39", "40", "41"], ["Antall", "4", "3", "1", "1", "1"]]) }),
      O(2, "Diagrammet viser antall besøkende i tårnet.\na) Hvilken dag kom det flest?\nb) Mellom hvilke dager økte det mest?\nc) Hvor mange kom til sammen?", "a) Lørdag (40)   b) Fra fredag til lørdag (18 flere)   c) 12 + 9 + 15 + 14 + 22 + 40 + 31 = 143", { f: linjedia(["ma", "ti", "on", "to", "fr", "lø", "sø"], [[[12, 9, 15, 14, 22, 40, 31], "bla"]], { min: 0, max: 40, steg: 5, b: 440, h: 230, alt: "Linjediagram over besøkende: mandag 12, tirsdag 9, onsdag 15, torsdag 14, fredag 22, lørdag 40, søndag 31" }), bred: true }),
      O(3, "Regn ut vinklene til et sektordiagram: Av 24 elever går 12, 8 sykler og 4 tar buss.", "180°, 120° og 60°. Én elev er 360 : 24 = 15°."),
      O(3, "Tegn sektordiagrammet fra oppgaven over med passer og gradskive. Radien kan være 4 cm.", "Tre sektorer på 180°, 120° og 60°. Til sammen 360°."),
      O(4, "En butikk reklamerer: «Se hvor mye billigere vi er!» Hva vil de at du skal tro? Hvor mange prosent billigere er de egentlig?", "Det ser ut som om butikken er mindre enn halvparten så dyr. Men 400 kr mot 420 kr er 20 : 420 ≈ 4,8 % billigere. Aksen starter på 390.", { f: soyledia([["oss", 400, "gronn"], ["dem", 420, "rod"]], { min: 390, max: 425, steg: 5, b: 250, h: 210, alt: "Søylediagram der aksen starter på 390. Oss 400, dem 420" }) }),
      O(4, "Finn et diagram i en avis eller på nettet. Bruk sjekklista. Er det ærlig laget? Tegn det om hvis det ikke er det.", "Se etter hvor aksen starter, om avstandene er like, og om figurene er forstørret i to retninger.", { linjer: 3 }),
      O(5, "I et sektordiagram er sektoren for «hund» 54° og sektoren for «katt» 81°. Det var 9 flere som svarte katt enn hund.\na) Hvor mange prosent svarte hund?\nb) Hvor mange svarte til sammen?", "a) 54 : 360 = 15 %   b) 27° er 9 personer, så 3° er én person. 360 : 3 = 120 personer.")
    ] },

  { navn: "Loggboka: Er det pendelen?", ferd: [], km: "KM13289 KM13290",
    inn: [
`Alle fire tar tida på 60 slag, fem ganger hver. Er pendelen riktig, skal det ta 60 sekunder. Men hva hvis Terje har rett?

Uret går med 96,6 % av riktig fart. Hvis det er pendelen sin skyld, må 60 slag ta **lengre** tid: 60 : 0,966 ≈ 62,1 sekunder. Nå vet de hva de skal se etter, **før** de begynner å måle. Er svaret 60 eller 62?\n\nDe passer på å gjøre det likt hver gang: samme stoppeklokke, samme sted å stå, og alle starter når loddet er lengst til venstre. Den som måler, får ikke se de andres tall før alle er ferdige. Ellers er det lett å bli påvirket.`,
      { tab: [["Eira", "60,1", "59,8", "60,0", "60,3", "59,9"], ["Vetle", "59,6", "60,4", "58,0", "60,2", "59,9"], ["Nadia", "60,0", "60,1", "59,9", "60,0", "60,1"], ["Birk", "60,2", "59,7", "60,3", "60,0", "59,8"]], t: "Tjue målinger av 60 slag, i sekunder." },
      { f: prikker(PEND, { fra: 57.5, til: 62.5, steg: .5, vis: 1, b: 560, merk: { 58: "rod" }, enhet: "sekunder for 60 slag", alt: "Prikkdiagram over de tjue målingene. Nesten alle ligger mellom 59,6 og 60,4. Én ligger på 58,0" }), t: "Nesten alle prikkene ligger tett rundt 60. Ingen er i nærheten av 62,1." },
      { eks: "Finn gjennomsnittet. Skal 58,0 være med?", los: ["Alle tjue: Summen er 1198,3, og 1198,3 : 20 ≈ **59,9 sekunder**.", "58,0 er en uteligger. Vetle innrømmer at han mistet tellingen og stoppet etter 58 slag. Det er en god grunn til å stryke den.", "Uten den: 1140,3 : 19 ≈ **60,0 sekunder**. Medianen er 60,0 enten den er med eller ikke."] },
      LOGG("Torsdag 8. oktober", `**Forklaring 2: Pendelen.**

**Hvis det er pendelen,** må 60 slag ta omtrent 62,1 sekunder.

**Tallene sier:** Snittet er 60,0 sekunder, og den lengste målingen er 60,4.

**Kan vi ta feil?** Hver måling kan bomme med noen tideler, for det tar litt tid å trykke på knappen. Derfor tok vi også tida på **600** slag. Bommer vi med tre tideler da, betyr det ti ganger mindre for hvert slag. Vi fikk 600,2 sekunder.

**Vi mener:** Pendelen er helt i orden. Strøket. Terje så skuffet ut, men så ble han nysgjerrig.`)
    ],
    oppg: [
      O(2, "Finn typetallet i de tjue målingene.", "60,0 (fire ganger)"),
      O(3, "Regn ut gjennomsnittet og variasjonsbredden for hver av de fire. Hvem måler jevnest?", "Eira: 60,02 og 0,5. Vetle: 59,62 og 2,4. Nadia: 60,02 og 0,2. Birk: 60,0 og 0,6. Nadia måler jevnest."),
      O(4, "Lag en egen pendel: en snor med noe tungt i enden, 25 cm fra festet til midten av loddet. Ta tida på 60 slag (én vei er ett slag), fem ganger. Finn median og gjennomsnitt. Prøv så med 100 cm. Hva skjer?", "Med 25 cm tar 60 slag omtrent 30 sekunder, og med 100 cm omtrent 60 sekunder. Pendelen må være fire ganger så lang for å gå halvparten så fort."),
      O(4, "600 slag tok 600,2 sekunder. Tenk deg at pendelen virkelig er så mye for treg.\na) Hvor mange sekunder ville uret tape på et døgn, med 86 400 slag?\nb) Kan det forklare at uret taper 48,8 minutter?", "a) 86 400 : 600 = 144, og 144 · 0,2 = 28,8 sekunder.   b) Nei. 48,8 minutter er 2928 sekunder, omtrent hundre ganger så mye."),
      O(5, "Hvorfor blir målingen bedre når de tar tida på 600 slag i stedet for 60? Regn ut hvor mange prosent feil en bom på 0,3 sekunder er i hvert tilfelle.", "0,3 : 60 = 0,5 % og 0,3 : 600 = 0,05 %. Feilen fra å trykke på knappen er like stor, men den er en mye mindre del av en lang måling.")
    ] }
  ],
  samf: forklart([1, 2, 3]),
  sam: ["Samle data på samme måte hver gang. Frekvens er antallet, og relativ frekvens er andelen, ofte i prosent.", "Intervaller skal være like brede og ikke overlappe.", "Typetall er det vanligste, median er det midterste i sortert rekkefølge, og gjennomsnitt er summen delt på antallet.", "Uteliggere drar gjennomsnittet med seg, men ikke medianen. Stryk bare målinger når du har en god grunn, og si fra.", "Søyler sammenligner, linjer viser endring, og sektorer viser deler av et hele. Sjekk alltid hvor aksen starter.", "60 slag tar 60,0 sekunder i gjennomsnitt. Forklaring 2, pendelen, er strøket."] }
])];
}
