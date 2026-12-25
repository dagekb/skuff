/* Fysikk 2, kapittel 10. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 10 ---------- */
const slutt10 = (sv) => { const q = terning(31), id = "f10" + (sv ? "b" : "a"); return fig(640, 330, `<defs><clipPath id="${id}"><rect width="640" height="330" rx="10"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fe08a" stop-opacity="0"/><stop offset=".85" stop-color="#4fe08a" stop-opacity=".75"/><stop offset="1" stop-color="#4fe08a" stop-opacity="0"/></linearGradient></defs><g clip-path="url(#${id})">` + R(0, 0, 640, 330, "#0e1a30", 10, 0) + seri(50, () => C(q() * 640, q() * 220, .9 + q(), "#fff", 0)) + seri(38, i => { const H = 60 + q() * 22; return `<rect x="${330 + i * 8.4}" y="${rd(176 + 10 * Math.sin(i * .26) - H)}" width="10" height="${rd(H)}" fill="url(#${id}g)"/>`; }) + strek("M-20 128Q300 -4 660 118", "#ffffff", 1.8, 'stroke-dasharray="3 8" opacity=".7"') + satF(214, 60, 1.1) + P("M0 270L80 234L150 262L240 206L300 252L360 236L430 262L520 250L640 268V330H0Z", "#1b2a3d", 0) + P("M0 284H640V340H0Z", "#c7b48c", 0) + folkF(330, 296, 1.7, "#0b1220") + (sv ? pil(214, 74, 226, 118, "#ff9d5c", 4) + TX(240, 122, "faller", { s: 20, a: "start", f: "#ffb98a" }) + pil(362, 296, 362, 226, "#6fe09a", 5) + TX(376, 250, "holdes oppe", { s: 20, a: "start", f: "#a9f0c4" }) : "") + "</g>", sv ? "En person på stranda og en satellitt på himmelen. Satellitten faller. Personen holdes oppe av en kraft fra bakken" : "En person på stranda ser opp på nordlyset. En satellitt går over himmelen", 620); };
const kast10 = () => fig(560, 250, P("M0 60H130V214H0Z", "#cbb897", 2.4) + strek("M130 214H540", S, 2.4) + C(130, 48, 11, "#e8a13a", 2.2) + pil(144, 48, 214, 48, ORANSJE, 4.4) + TX(180, 34, "15 m/s", { s: 18.5, f: ORANSJE }) + strek("M" + Array.from({ length: 25 }, (_, i) => { const t = i / 24 * 2; return rd(130 + 15 * t * 9.6) + " " + rd(48 + 5 * t * t * 7.8); }).join("L"), ORANSJE, 2.6, 'stroke-dasharray="7 6"') + maalpil(112, 60, 112, 214) + TX(100, 142, "20 m", { s: 18.5, a: "end" }) + maalpil(130, 232, 418, 232) + TX(274, 226, "d", { s: 20, i: true, halo: "#fff" }), "En ball kastes vannrett med 15 meter per sekund fra en kant 20 meter over bakken og lander i avstanden d", 500);
const fluksG = sv => sv ? diagram({ b: 560, h: 270, x: [0, 6, 1], y: [-200, 200, 100], xn: "tid (ms)", yn: "spenning (V)", serier: [{ p: [[0, -100], [2, -100]], f: GRONN, w: 4 }, { p: [[2, 0], [4, 0]], f: GRONN, w: 4 }, { p: [[4, 200], [5, 200]], f: GRONN, w: 4 }, { p: [[5, 0], [6, 0]], f: GRONN, w: 4 }], alt: "Spenningen: minus 100 volt fra 0 til 2 millisekunder, null fra 2 til 4, pluss 200 volt fra 4 til 5 og null etterpå" }) : diagram({ b: 560, h: 250, x: [0, 6, 1], y: [0, 4, 2], xn: "tid (ms)", yn: "fluks (mWb)", serier: [{ p: [[0, 0], [2, 4], [4, 4], [5, 0], [6, 0]], f: BLA, w: 4 }], alt: "Fluksen øker jevnt fra 0 til 4 milliweber på 2 millisekunder, er konstant til 4 millisekunder og faller til null på 1 millisekund" });
const nivaa10 = () => fig(400, 210, [[0, 180], [2, 90], [3, 45]].map(([e, y]) => strek(`M110 ${y}H300`, S, 3.4) + TX(98, y + 6, String(e), { s: 19, a: "end" })).join("") + TX(204, 22, "energi (eV)", { s: 18.5, v: 500 }), "Tre energinivåer på 0, 2 og 3 elektronvolt", 340);
const filt10 = () => fig(600, 240, R(40, 60, 190, 14, "#c4402f", 2, 2) + R(40, 150, 190, 14, "#4a7fc0", 2, 2) + TX(135, 48, "+", { s: 24, f: ROD }) + TX(135, 190, "−", { s: 24, f: BLA }) + [80, 135, 190].map(x => kryssF(x, 112, 9, BLA)).join("") + pil(4, 112, 40, 112, ORANSJE, 4) + strek("M44 112H262", ORANSJE, 2.4, 'stroke-dasharray="6 5"') + R(262, 20, 12, 84, "#a7b0ba", 0, 2) + R(262, 120, 12, 104, "#a7b0ba", 0, 2) + seri(4, i => seri(3, j => kryssF(330 + i * 66, 40 + j * 44, 8, BLA))) + strek("M274 112A48 48 0 0 0 274 16", ORANSJE, 3) + TX(420, 170, "bare magnetfelt", { s: 18.5, f: BLA }) + TX(420, 198, "diameter 2r", { s: 18.5, f: ORANSJE }) + TX(135, 226, "E og B på tvers", { s: 18.5 }), "Et ion går rett fram mellom to ladde plater der det også er magnetfelt inn i arket. Etter en åpning er det bare magnetfelt, og ionet går i en halvsirkel oppover", 560);
const coul10 = () => diagram({ b: 580, h: 340, x: [0, 700, 100], y: [0, 5, 1], xn: "1/r² (m⁻²)", yn: "kraft (mN)", serier: [{ p: [[0, 0], [680, 680 * .00692 + .0094]], f: ROD }, { p: [[100, .69], [156, 1.11], [278, 1.92], [400, 2.78], [625, 4.04]], f: KULL, linje: false, punkt: true }], ekstra: (X, Y) => TX(X(640), Y(3.42), "r = 4 cm", { s: 18, halo: "#fff" }), alt: "Kraften mot én delt på avstanden i annen. De fire første punktene ligger på en rett linje gjennom origo. Punktet for fire centimeter ligger litt under linja" });
const vektF = () => fig(560, 270, R(150, 206, 240, 44, "#dfe5ea", 6, 2.4) + R(210, 218, 120, 22, "#1f2b3a", 3, 0) + TX(270, 236, "+0,87 g", { s: 18, f: "#8df0b1" }) + R(180, 196, 180, 10, "#a7b0ba", 2, 2) + R(196, 130, 40, 66, "#c4402f", 3, 2.4) + R(304, 130, 40, 66, "#4a7fc0", 3, 2.4) + TX(216, 170, "N", { s: 22, f: "#fff" }) + TX(324, 170, "S", { s: 22, f: "#fff" }) + pil(240, 178, 300, 178, BLA, 3) + C(270, 146, 11, "#fff", 2.6, ROD) + C(270, 146, 4, ROD, 0) + pil(270, 130, 270, 66, GRONN, 4.4) + TX(284, 82, "F på ledningen", { s: 18.5, a: "start", f: GRONN }) + pil(410, 150, 410, 204, GRONN, 4.4) + TX(422, 184, "på magneten", { s: 18.5, a: "start", f: GRONN }) + TX(90, 150, "strøm ut\nav arket", { s: 18.5, f: ROD }) + TX(270, 40, "ledningen er festet i et stativ", { s: 18, v: 500 }), "En magnet med nordpol til venstre og sørpol til høyre står på en vekt. En ledning med strøm ut av arket går mellom polene og er festet i et stativ. Kraften på ledningen er oppover, og kraften på magneten er like stor nedover", 540);
const sandF = () => { return fig(620, 250, `<g opacity=".34">${C(110, 66, 58, "#4a7fc0", 0) + C(110, 154, 58, "#4a7fc0", 0)}</g>` + C(110, 66, 6, ROD, 1.4) + C(110, 154, 6, ROD, 1.4) + TX(110, 240, "to atomer nær hverandre", { s: 18 }) + TX(184, 72, "skoen din", { s: 18.5, a: "start" }) + TX(184, 160, "sanden", { s: 18.5, a: "start" }) + strek("M330 40V210M330 210H600", S, 2.2) + strek("M" + pkt(r => 20 * Math.pow(1 / r, 9) - 26 * Math.pow(1 / r, 4.5), .89, 2.6, 160).map(([a, b]) => [330 + (a - .7) * 135, 130 - b * 7].map(rd).join(" ")).join("L"), ROD, 3.6) + strek("M330 130H600", GRA, 1.4, 'stroke-dasharray="5 6"') + TX(338, 30, "energi", { s: 18.5, a: "start" }) + TX(600, 234, "avstand", { s: 18.5, a: "end" }) + TX(404, 66, "koster mye\nå komme nærmere", { s: 18, a: "start", f: ROD }), "Til venstre overlapper elektronskyene til to atomer. Til høyre stiger energien svært bratt når avstanden mellom atomene blir liten", 580); };
const samfig10 = () => samfig([
  { t: "Bevegelse", f: "#e7eff7", u: TX(16, 76, "x og y hver for seg", { s: 18, a: "start", v: 500 }) + TX(16, 108, "ΣF = mv²/r inn mot", { s: 19, a: "start" }) + TX(16, 136, "sentrum", { s: 19, a: "start" }) },
  { t: "Gravitasjon", f: "#e7eff7", u: TX(16, 76, "v = √(GM/r)", { s: 20, a: "start" }) + TX(16, 108, "E = −GMm/2r", { s: 20, a: "start" }) + TX(16, 142, "bane = fall", { s: 18, a: "start", v: 500 }) },
  { t: "Felt", f: "#fbf0d8", u: TX(16, 76, "F = qE,  F = qvB", { s: 20, a: "start" }) + TX(16, 110, "E gir energi, B gir sving", { s: 18, a: "start", v: 500 }) + TX(16, 144, "r = mv/qB", { s: 20, a: "start" }) },
  { t: "Induksjon", f: "#fbf0d8", u: TX(16, 80, "ε = −N ΔΦ/Δt", { s: 21, a: "start", f: ROD }) + TX(16, 114, "Lenz: motvirker endringen", { s: 18, a: "start", v: 500 }) },
  { t: "Relativitet", f: "#eaf4ec", u: TX(16, 76, "t = γt₀,  L = L₀/γ", { s: 20, a: "start" }) + TX(16, 110, "E = γmc²", { s: 20, a: "start" }) + TX(16, 144, "fritt fall er rett fram", { s: 18, a: "start", v: 500 }) },
  { t: "Kvante", f: "#eaf4ec", u: TX(16, 76, "E = hf,  λ = h/p", { s: 20, a: "start" }) + TX(16, 110, "Δx · Δp ≥ h/4π", { s: 20, a: "start" }) + TX(16, 144, "trangt koster energi", { s: 18, a: "start", v: 500 }) }
], "Hele faget i seks ruter: bevegelse, gravitasjon, felt, induksjon, relativitet og kvantefysikk");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Hele faget", f: slutt10(false),
  laer: ["se hvordan du blir vurdert i faget, og hva som skiller et godt svar fra et middels", "løse et helt øvingssett i to deler", "forberede deg til en muntlig-praktisk eksamen", "bruke hele faget på ett spørsmål"],
  inn: [
    r`Dette kapitlet har ingen ny fysikk. Det har et øvingssett på fem timer med fullstendige løsninger, et eksempel på en muntlig-praktisk eksamen, og svaret på spørsmålet boka begynte med.

Du *kan* bla rett til siste delkapittel. Men svaret er bare interessant for en som har prøvd selv.`
  ],
  del: [
  { navn: "Slik blir du vurdert", km: "KM5117 KM5120 KM5123", inn: [
    r`Du får én standpunktkarakter i Fysikk 2. Den settes av læreren din ut fra det du har vist gjennom året: prøver, rapporter, samtaler, programmer og prosjekter. I tillegg kan du bli trukket ut til eksamen. Den er enten **skriftlig**, laget av Utdanningsdirektoratet, eller **muntlig-praktisk** med en forberedelsesdel, laget lokalt.

Våren 2027 er den skriftlige eksamenen i to deler:

- **Del 1** varer i to timer. Du har bare skrivesaker og linjal.
- **Del 2** varer i tre timer. Da kan du ha egne notater på papir, trykte hjelpemidler og en enkel vitenskapelig kalkulator. Den kan ha røtter, logaritmer, sinus, cosinus, tangens og standardavvik, men ikke grafer, programmer eller likningsløser.

Datamaskin er ikke lov på noen av delene. Alt skrives på papir. Programmering og digitale verktøy er fortsatt en del av faget og av standpunktkarakteren, så du må kunne lese kode også uten å kjøre den. Reglene kan endres. Se på eksamensveiledningen på udir.no det året du skal opp, særlig hvilke formler som følger med, og hva som står om hjelpemidler. Der ligger det også tidligere oppgaver.

### Hva som skiller

Du har sett ett middels og ett godt svar i slutten av hvert kapittel. Forskjellen er nesten aldri at det gode er lengre. Den er denne:`,
    { tab: [["Middels", "Godt"], ["setter tall i en formel", "sier hvorfor formelen gjelder her"], ["regner tall fra første linje", "regner med symboler og setter inn til slutt"], ["gir et svar", "gir et svar, en enhet og en rimelighetssjekk"], ["«på grunn av måleusikkerhet»", "sier hvilken feil, hvor stor og hvilken vei"], ["nevner et begrep", "bruker det i en kjede av årsaker"]], t: "De samme fem forskjellene går igjen i alle kapitlene." },
    r`Regner du feil i a), men bruker svaret riktig i b), har du vist det b) spør etter. Skriv derfor alltid *noe* på b), også om du måtte gjette på a). Og får du et svar du ser er umulig, så skriv det: «Farten blir større enn lysfarten, så jeg har gjort en feil. Jeg tror den ligger i omregningen.» Det er fysikk.

### Uten kalkulator

Del 1 prøver om du forstår sammenhenger. Tre teknikker rekker langt:

- **Forhold.** «Radien blir fire ganger så stor. Hva skjer med farten?» $v = \sqrt{\frac{GM}{r}}$, så farten deles på 2. Du trenger verken $G$ eller $M$.
- **Tierpotenser for seg.** $\frac{8 \cdot 10^{-15}}{2 \cdot 10^{-19}} = 4 \cdot 10^4$. Regn tallene først og eksponentene etterpå.
- **Enheter.** Er du usikker på om det er $\frac{E}{B}$ eller $\frac{B}{E}$, så sjekk hva som blir m/s.

Her er de tre brukt på en oppgave av den typen som ofte kommer i del 1.`,
    { eks: r`Et proton akselereres fra ro over spenningen $U$ og går inn i et magnetfelt på tvers av farten. Radien i banen er 10 cm. Hva blir den hvis spenningen gjøres fire ganger så stor?`, navn: "Uten kalkulator", los: [
      r`**Middels:** «Farten øker, så radien blir større.» Det er sant, men det svarer ikke på hvor mye.`,
      r`**Godt:** Energien gir $qU = \frac{1}{2}mv^2$, så $v = \sqrt{\frac{2qU}{m}}$. I feltet er $r = \frac{mv}{qB}$.`,
      r`Fire ganger så stor $U$ gir dobbelt så stor $v$. Radien er proporsjonal med $v$, og alt annet er likt. **Radien blir 20 cm.**`,
      r`**Rimelig?** En raskere partikkel er vanskeligere å svinge, så banen skal bli videre. Ingen konstanter var nødvendige.`] },
    r`### Notatene dine

Notatene til del 2 er mest verdt mens du lager dem. Skriv dem selv, for hånd, og tenk på hva du faktisk bruker tid på å lete etter. Et godt ark har formler *med* forutsetninger, en figur av hver høyrehåndsregel, konstanter med enhet, én gjennomregnet oppgave av hver hovedtype og dine egne vanligste feil. En sammenligning av feltene er et godt sted å begynne:`,
    { tab: [["", "Gravitasjon", "Elektrisk", "Magnetisk"], ["virker på", "masse", "ladning", "ladning i fart"], ["styrke", "$g = \\frac{GM}{r^2}$", "$E = \\frac{k_eQ}{r^2}$", "$B = \\frac{\\mu_0I}{2\\pi r}$"], ["kraft", "$mg$", "$qE$", "$qvB$"], ["retning", "langs feltet", "langs feltet", "på tvers"], ["gjør arbeid", "ja", "ja", "nei"], ["fortegn", "bare tiltrekking", "begge deler", "to poler"]], t: "Feltstyrkene gjelder for en kule (eller punktladning) og en lang, rett ledning." },
    r`Lag en slik tabell for modellene også: Når kan du se bort fra lufta? Når må du regne relativistisk (over omtrent en tidel av lysfarten)? Når er noe så lite at bølgelengden betyr noe?

### Tida

Les hele settet først, i fem minutter. Begynn med det du kan. Sitter du fast i mer enn ti minutter, går du videre og kommer tilbake. Sett av de siste ti til å lese over: enheter, fortegn, gjeldende siffer og om du har svart på det det ble spurt om. Det siste er den vanligste måten å tape på.`
  ], oppg: [
    { grad: 1, sp: r`Hvilke av disse kan du ha med på del 2 våren 2027? a) En lærebok. b) En grafisk kalkulator. c) Egne håndskrevne notater. d) Mobilen i flymodus.`, svar: r`a) Ja, det er et trykt hjelpemiddel. b) Nei. c) Ja. d) Nei.` },
    { grad: 2, sp: r`Uten kalkulator: a) $\frac{6 \cdot 10^{-34} \cdot 3 \cdot 10^8}{6 \cdot 10^{-7}}$. b) $\sqrt{1,6 \cdot 10^{11}}$. c) Hvor mange elektronvolt er $8 \cdot 10^{-19}$ J?`, svar: r`a) $3 \cdot 10^{-19}$. b) $\sqrt{16 \cdot 10^{10}} = 4 \cdot 10^5$. c) $\frac{8}{1,6} = 5$ eV.` },
    { grad: 3, sp: r`Bruk forhold: Hva skjer med a) sentripetalakselerasjonen når farten dobles og radien halveres, b) kraften mellom to ladninger når begge ladningene og avstanden dobles, c) bølgelengden til et elektron når den kinetiske energien blir ni ganger så stor?`, svar: r`a) $\frac{v^2}{r}$ blir $\frac{4}{1/2} = 8$ ganger så stor. b) $\frac{2 \cdot 2}{2^2} = 1$, ingen endring. c) $p = \sqrt{2mE_k}$ blir 3 ganger så stor, så bølgelengden blir en tredjedel.` },
    { grad: 4, sp: r`Avgjør med enheter hvilket uttrykk som kan være riktig for tida en partikkel bruker på en runde i et magnetfelt: $\frac{2\pi m}{qB}$, $\frac{2\pi qB}{m}$ eller $\frac{2\pi mB}{q}$. (1 T = 1 N/(A·m).)`, svar: r`$qB$ har enheten $\text{C} \cdot \frac{\text{N}}{\text{A·m}} = \text{s} \cdot \frac{\text{N}}{\text{m}} = \text{s} \cdot \frac{\text{kg}}{\text{s}^2} = \frac{\text{kg}}{\text{s}}$. Da har $\frac{m}{qB}$ enheten s. Det er det første.` }
  ] },
  { navn: "Øvingssett, del 1", km: "KM5119 KM5124 KM5116 KM5138 KM5118 KM5120 KM5121 KM5122", inn: [
    r`Settet er laget for denne boka og dekker hele faget. Det er ikke hentet fra en eksamen.

**Tid:** to timer. **Hjelpemidler:** skrivesaker og linjal. Regn med $g = 10\text{ m/s}^2$ og se bort fra luftmotstand når ikke noe annet står. Del 1 har 40 poeng. Et ekte sett kan ha andre oppgavetyper og en annen fordeling. Løsningene kommer rett etter oppgavene, så ikke bla for langt.

### Oppgave 1. Korte svar (8 poeng)

Svar på hver med én linje regning eller én setning med begrunnelse.

**a)** En ball kastes på skrå. Hvor i banen er farten minst, og hva er akselerasjonen der?

**b)** En satellitt flyttes til en sirkelbane med fire ganger så stor radius. Hva skjer med farten og med omløpstida?

**c)** Ladningene $q$ og $4q$ er 3,0 m fra hverandre. Hvor er den elektriske feltstyrken null?

**d)** Et proton og en alfapartikkel kommer med samme fart vinkelrett inn i et magnetfelt. Hva er forholdet mellom radiene i banene?

**e)** Du skyver nordpolen på en stavmagnet mot en lukket kobberring som henger i en tråd. Hvilken vei beveger ringen seg, og hvorfor?

**f)** En transformator gjør om 230 V til 11,5 V. Apparatet trekker 2,0 A. Hvor stor er strømmen fra stikkontakten når tapene er små?

**g)** Et romskip går med farten $0,60c$. Hvor lang tid går det hos oss mens klokka om bord går 10 s?

**h)** Fotoner på 3,5 eV treffer et metall med løsrivningsarbeid 2,0 eV. Hva er stoppspenningen? Hva blir den når lyset gjøres dobbelt så sterkt?

### Oppgave 2. Fra kanten (5 poeng)`,
    { f: kast10() },
    r`En ball kastes vannrett ut fra en kant 20 m over bakken med 15 m/s.

**a)** Hvor lenge er den i lufta, og hvor langt fra kanten lander den?

**b)** Hvor stor er farten når den lander, og i hvilken retning går den?

**c)** Hva skjer med svarene i a) hvis startfarten dobles?

**d)** I virkeligheten er det luft. Forklar hvordan det påvirker de to svarene i a).

### Oppgave 3. Over toppen (5 poeng)

En bil på 1000 kg kjører over en bakketopp der veien er en del av en sirkel med radius 40 m.

**a)** Tegn kreftene på bilen på det høyeste punktet når farten er 10 m/s, og regn ut normalkraften.

**b)** Finn et uttrykk for den største farten bilen kan ha uten å miste kontakten med veien, og regn den ut.

**c)** Hva merker føreren akkurat ved den farten? Sammenlign med å være i en satellitt.

### Oppgave 4. Dråpen (5 poeng)

To vannrette plater er 4,0 cm fra hverandre, og spenningen mellom dem er 200 V. Den øverste er positiv. En oljedråpe på $1,6 \cdot 10^{-15}$ kg holder seg i ro.

**a)** Tegn feltlinjene og kreftene på dråpen. Hvilket fortegn har ladningen?

**b)** Hvor mange elementærladninger er det?

**c)** Platene trekkes raskt fra hverandre til 8,0 cm mens spenningen er den samme. Hva skjer med dråpen? Finn akselerasjonen.`,
    r`### Oppgave 5. Å slippe fri (5 poeng)

**a)** Bruk energibevaring til å vise at unnslipningsfarten fra en planet med masse $M$ og radius $R$ er $v = \sqrt{\frac{2GM}{R}}$. Skriv hvilke forutsetninger du bruker.

**b)** Hvorfor spiller ikke massen til det som skytes ut, noen rolle?

**c)** En annen planet har samme tetthet, men dobbelt så stor radius. Hvor mange ganger større er unnslipningsfarten?

### Oppgave 6. Fluksen endrer seg (4 poeng)

Grafen viser fluksen gjennom hver vinding i en spole med 50 vindinger.`,
    { f: fluksG(false) },
    r`**a)** Regn ut den induserte spenningen i hvert av tidsrommene, og tegn grafen av den.

**b)** Spolen kobles til en motstand på 20 Ω. Hvor mye energi blir til varme i alt?

**c)** Hvor kommer den energien fra?

### Oppgave 7. Et enkelt atom (4 poeng)

Et tenkt atom har bare tre energinivåer.`,
    { f: nivaa10() },
    r`**a)** Hvilke fotonenergier og bølgelengder kan atomet sende ut? Bruk $hc = 1240\text{ eV·nm}$. Hvilke er synlige?

**b)** Et *elektron* på 2,5 eV treffer atomet i grunntilstanden. Hva kan skje? Hva om det var et *foton* på 2,5 eV?

**c)** Forklar hvorfor et elektron som er stengt inne i et atom, ikke kan ha null kinetisk energi.

### Oppgave 8. Et program med en feil (4 poeng)

Programmet skal regne ut banen til en satellitt.`,
    { f: kode(`from math import sqrt

GM = 3.98e14
x, y = 7.0e6, 0
vx, vy = 0, 7540
dt = 10
for i in range(600):
    r = sqrt(x*x + y*y)
    ax = GM*x/(r*r*r)
    ay = GM*y/(r*r*r)
    vx = vx + ax*dt
    vy = vy + ay*dt
    x = x + vx*dt
    y = y + vy*dt`) },
    r`**a)** Hvor mange minutter av satellittens tid regner programmet på?

**b)** Det er en feil i to av linjene. Finn den, og forklar hvordan banen ville sett ut.

**c)** Etter at feilen er rettet: Foreslå to måter å kontrollere om resultatet er til å stole på.

**d)** En medelev flytter de to nederste linjene opp foran de to som regner ut farten. Hva skjer med energien til satellitten?`,

    r`### Løsninger til del 1

Løsningene er skrevet slik du bør skrive dem selv: kort, men med begrunnelsen på plass. Har du gjort det på en annen måte og fått det samme, er det like riktig. Ser du bare på svaret og tenker «det kunne jeg nesten», så gjør oppgaven en gang til om en uke uten å se.`,
    { eks: r`Korte svar`, navn: "Del 1, oppgave 1", los: [
      r`**a)** På toppen. Der er $v_y = 0$, og bare $v_x$ er igjen. Akselerasjonen er $10\text{ m/s}^2$ rett ned, som i hele banen.`,
      r`**b)** $v = \sqrt{\frac{GM}{r}}$ blir halvparten. $T = \frac{2\pi r}{v}$ blir $\frac{4}{1/2} = 8$ ganger så stor. (Det er Keplers tredje lov: $4^3 = 8^2$.)`,
      r`**c)** På linja mellom dem, i avstanden $x$ fra $q$: $\frac{q}{x^2} = \frac{4q}{(3,0-x)^2}$ gir $3,0 - x = 2x$ og $x = 1,0$ m. Der peker feltene mot hverandre og er like store.`,
      r`**d)** $r = \frac{mv}{qB}$. Alfapartikkelen har omtrent 4 ganger massen og 2 ganger ladningen, så radien er dobbelt så stor.`,
      r`**e)** Bort fra magneten. Fluksen gjennom ringen øker, og den induserte strømmen motvirker økningen (Lenz). Ringen blir en magnet med nordpolen mot magneten din.`,
      r`**f)** $P$ er omtrent lik på begge sider: $I = \frac{11,5 \cdot 2,0}{230}\text{ A} = 0,10\text{ A}$.`,
      r`**g)** $\gamma = \frac{1}{\sqrt{1-0,36}} = \frac{1}{0,8} = 1,25$. Hos oss går det 12,5 s.`,
      r`**h)** $E_k = 3,5\text{ eV} - 2,0\text{ eV} = 1,5\text{ eV}$, så $U_s = 1,5\text{ V}$. Den er den samme når lyset blir sterkere. Da kommer det flere elektroner, men hvert av dem får energi fra bare ett foton.`] },
    { eks: r`Fra kanten: 20 m over bakken, 15 m/s vannrett.`, navn: "Del 1, oppgave 2", los: [
      r`**a)** Loddrett: $h = \frac{1}{2}gt^2$, så $t = \sqrt{\frac{2h}{g}} = \sqrt{\frac{40}{10}}\text{ s} = 2,0\text{ s}$. Vannrett: $d = 15 \cdot 2,0\text{ m} = 30\text{ m}$.`,
      r`**b)** $v_y = gt = 20\text{ m/s}$ og $v_x = 15\text{ m/s}$. $v = \sqrt{15^2 + 20^2}\text{ m/s} = 25\text{ m/s}$. Vinkelen under vannrett har $\tan\alpha = \frac{20}{15} = \frac{4}{3}$, omtrent 53°.`,
      r`**c)** Tida er den samme, for den loddrette bevegelsen er ikke endret. Avstanden dobles til 60 m.`,
      r`**d)** Luftmotstanden virker mot farten. Den bremser den vannrette bevegelsen, så $d$ blir mindre enn 30 m. Den har også en loddrett del som peker oppover mens ballen faller, så tida blir litt lengre enn 2,0 s.`] },
    { eks: r`Over toppen: 1000 kg, radius 40 m.`, navn: "Del 1, oppgave 3", los: [
      r`**a)** To krefter: tyngden $G$ ned og normalkraften $N$ opp. Akselerasjonen peker mot sentrum, altså *ned*: $mg - N = \frac{mv^2}{r}$.`,
      r`$N = mg - \frac{mv^2}{r} = 10\,000\text{ N} - \frac{1000 \cdot 100}{40}\text{ N} = 7500\text{ N}$. Tegn $N$ kortere enn $G$.`,
      r`**b)** Bilen mister kontakten når $N = 0$: $mg = \frac{mv^2}{r}$ gir $v = \sqrt{gr} = \sqrt{400}\text{ m/s} = 20\text{ m/s}$. Massen har ingenting å si.`,
      r`**c)** Setet dytter ikke lenger, så føreren kjenner seg vektløs. Tyngdekraften er der fortsatt. Bilen, setet og føreren faller likt, akkurat som alt i en satellitt gjør hele tida.`] },
    { eks: r`Dråpen: 200 V, 4,0 cm, $1,6 \cdot 10^{-15}$ kg.`, navn: "Del 1, oppgave 4", los: [
      r`**a)** Feltet peker fra pluss til minus, altså rett ned, med parallelle linjer like langt fra hverandre. Tyngden peker ned. Den elektriske kraften må peke opp, mot feltet. Da er ladningen **negativ**.`,
      r`**b)** $E = \frac{U}{d} = \frac{200}{0,040}\text{ V/m} = 5000\text{ V/m}$. Likevekt gir $q = \frac{mg}{E} = \frac{1,6 \cdot 10^{-14}}{5000}\text{ C} = 3,2 \cdot 10^{-18}\text{ C}$. Det er $\frac{3,2 \cdot 10^{-18}}{1,6 \cdot 10^{-19}} = 20$ elementærladninger.`,
      r`**c)** Dobbel avstand gir halv feltstyrke og halv elektrisk kraft. Summen av kreftene er $mg - \frac{mg}{2} = \frac{mg}{2}$ nedover, så $a = \frac{g}{2} = 5\text{ m/s}^2$ nedover.`] },
    { eks: r`Å slippe fri: vis formelen, og sammenlign to planeter.`, navn: "Del 1, oppgave 5", los: [
      r`**a) Forutsetninger:** ingen atmosfære, ingen motor etter starten, planeten roterer ikke, og andre himmellegemer er langt unna. Da er $\frac{1}{2}mv^2 - \frac{GMm}{r}$ bevart.`,
      r`Uendelig langt unna er potensiell energi null. Den minste farten som holder, gir også null kinetisk energi der: $\frac{1}{2}mv^2 - \frac{GMm}{R} = 0$, og $v = \sqrt{\frac{2GM}{R}}$.`,
      r`**b)** Både kinetisk og potensiell energi er proporsjonale med $m$, så den forkortes. En tung ting trenger mer *energi*, men ikke mer *fart*.`,
      r`**c)** $M = \rho \cdot \frac{4}{3}\pi R^3$. Dobbel radius gir 8 ganger massen. $\frac{M}{R}$ blir 4 ganger så stor, og farten 2 ganger så stor.`] },
    { eks: r`Fluksen endrer seg: 50 vindinger, 20 Ω.`, navn: "Del 1, oppgave 6", f: fluksG(true), los: [
      r`**a)** 0–2 ms: $\varepsilon = -50 \cdot \frac{4 \cdot 10^{-3}}{2 \cdot 10^{-3}}\text{ V} = -100\text{ V}$. 2–4 ms: Fluksen er stor, men endrer seg ikke, så $\varepsilon = 0$. 4–5 ms: $\varepsilon = -50 \cdot \frac{-4 \cdot 10^{-3}}{1 \cdot 10^{-3}}\text{ V} = 200\text{ V}$. (Fortegnet viser bare at retningene er motsatte.)`,
      r`**b)** Effekten er $\frac{\varepsilon^2}{R}$: $\frac{100^2}{20}\text{ W} = 500\text{ W}$ i 2 ms gir 1,0 J. $\frac{200^2}{20}\text{ W} = 2000\text{ W}$ i 1 ms gir 2,0 J. Til sammen 3,0 J.`,
      r`**c)** Fra det som endrer fluksen. Er det en magnet som flyttes, må den dyttes mot en kraft (Lenz), og det arbeidet blir til varme i motstanden.`] },
    { eks: r`Et atom med nivåene 0, 2 og 3 eV.`, navn: "Del 1, oppgave 7", los: [
      r`**a)** Fra 3 til 0: 3 eV, $\frac{1240}{3}\text{ nm} \approx 413\text{ nm}$. Fra 2 til 0: 2 eV, 620 nm. Fra 3 til 2: 1 eV, 1240 nm. De to første er synlige (fiolett og oransjerød), den siste er infrarød.`,
      r`**b)** Elektronet kan løfte atomet til 2 eV og gå videre med 0,5 eV, eller støte uten å gi fra seg energi. Fotonet kan ikke deles. Det finnes ikke noe nivå på 2,5 eV, så det går rett gjennom.`,
      r`**c)** I atomet er posisjonen bestemt innenfor $\Delta x$, omtrent størrelsen på atomet. Da er $\Delta p \geq \frac{h}{4\pi\Delta x}$, som ikke er null. Var den kinetiske energien null, ville bevegelsesmengden vært nøyaktig null, og det bryter uskarphetsrelasjonen.`] },
    { eks: r`Et program med en feil`, navn: "Del 1, oppgave 8", los: [
      r`**a)** 600 steg på 10 s er 6000 s, altså 100 minutter.`,
      r`**b)** Det mangler minus i linjene for «ax» og «ay». Akselerasjonen skal peke *mot* sentrum, motsatt vei av $(x, y)$. Slik det står, dytter jorda satellitten fra seg. Den ville svingt utover og forsvunnet med økende fart.`,
      r`**c)** For eksempel: Regn ut energien $\frac{1}{2}v^2 - \frac{GM}{r}$ i hvert steg og se om den holder seg. Halver «dt» og se om svaret endrer seg. Eller sammenlign med formelen: Farten 7540 m/s er akkurat $\sqrt{\frac{GM}{r}}$ for $r = 7,0 \cdot 10^6$ m, så avstanden skal være konstant.`,
      r`**d)** Da flyttes satellitten med den *gamle* farten. Det er den vanlige Eulers metode. Den går litt for langt utover i hvert steg, og energien øker sakte. Banen blir en spiral utover. Rekkefølgen i programmet (Euler–Cromer) hindrer det.`] }
  ], oppg: [
    { grad: 3, sp: r`Lag en variant av oppgave 1b, 1d eller 6 med andre tall, og løs den uten kalkulator. Tallene skal gå opp.`, svar: r`Eksempel til 1b: Radien blir ni ganger så stor. Farten deles på 3, og omløpstida blir 27 ganger så stor. Kontroll: $9^3 = 27^2 = 729$.` },
    { grad: 4, sp: r`I oppgave 4c var spenningen den samme mens platene ble trukket fra hverandre. Tenk deg i stedet at platene er koblet *fra* spenningskilden, så *ladningen* på dem er den samme. Hva skjer med dråpen da?`, svar: r`Feltet mellom store plater avhenger bare av hvor tett ladningen sitter på dem, og det endrer seg ikke. $E$ er den samme, og dråpen blir hengende i ro. (Spenningen dobles, for $U = Ed$. Energien kommer fra den som trekker platene fra hverandre.)` }
  ] },
  { navn: "Øvingssett, del 2", km: "KM5117 KM5116 KM5138 KM5139 KM5122 KM5121", inn: [
    r`**Tid:** tre timer. **Hjelpemidler:** egne notater på papir, trykte hjelpemidler og enkel vitenskapelig kalkulator. Bruk $g = 9,81\text{ m/s}^2$ og verdiene til konstantene fra boka. Del 2 har 60 poeng.

### Oppgave 1. Opp en etasje (10 poeng)

En satellitt på 150 kg går i sirkelbane 500 km over bakken.

**a)** Finn banefarten og omløpstida.

**b)** Hvor mye energi per kilogram må til for å løfte satellitten fra ro på bakken og opp i denne banen? Se bort fra luftmotstand og jordrotasjon. Hvor stor del av energien blir kinetisk energi?

**c)** Satellitten skal flyttes til en sirkelbane 1200 km over bakken. Hvor mye energi må motoren tilføre?

**d)** Farten er *mindre* i den nye banen, enda motoren har tilført energi. Forklar hvordan det går an.

**e)** Hvor mye må farten øke for at satellitten skal slippe fri fra jorda når den er i den første banen?

### Oppgave 2. Hvem er på vei ut? (12 poeng)

Nordlyset slår løs ioner fra lufta, og noen av dem forsvinner ut i rommet. Et instrument i en satellitt sorterer dem. Først går ionene mellom to plater der det er både et elektrisk og et magnetisk felt. Bare de som har farten $1,20 \cdot 10^5$ m/s, går rett fram. Etter åpningen er det bare magnetfelt. Magnetfeltet er 0,250 T overalt.`,
    { f: filt10() },
    r`**a)** Avstanden mellom platene er 2,0 cm. Hvor stor må spenningen mellom dem være?

**b)** Forklar hvorfor ionene går i en sirkel etter åpningen, og hvorfor farten ikke endrer seg der. Vis at $r = \frac{mv}{qB}$.

**c)** Et ion med ladningen $+e$ treffer detektoren $(16,0 \pm 0,2)$ cm fra åpningen. Farten og magnetfeltet er kjent med 1 % usikkerhet hver. Finn massen med usikkerhet.

**d)** Er ionet nitrogen (14,0 u) eller oksygen (16,0 u)? Begrunn med usikkerheten.

**e)** Noen av oksygenionene har mistet *to* elektroner. Hvor treffer de?

### Oppgave 3. Et forsøk med to kuler (10 poeng)

To like metallkuler med radius 1,0 cm har fått samme ladning. Kraften mellom dem blir målt med en følsom vekt for ulike avstander $r$ mellom sentrene.`,
    { tab: [["$r$ (cm)", "$F$ (mN)"], ["4,0", "4,04"], ["5,0", "2,78"], ["6,0", "1,92"], ["8,0", "1,11"], ["10,0", "0,69"]], t: "Målingene er laget for boka." },
    r`**a)** Hva må du tegne langs aksene for å få en rett linje hvis Coulombs lov gjelder? Lag en tabell med tallene, og tegn grafen på papir.

**b)** Bruk grafen til å finne ladningen på kulene.

**c)** Ett av punktene passer dårligere enn de andre. Er det trolig en tilfeldig eller en systematisk feil? Forklar hva som kan ha skjedd.

**d)** Foreslå hvordan forsøket kan videreutvikles for å prøve forklaringen din.

### Oppgave 4. Vind på Sortland (10 poeng)

På Ånstadblåheia i Vesterålen står det vindturbiner med effekten 3,6 MW hver.

**a)** En liten modellgenerator har en spole med 200 vindinger og arealet 0,015 m² som roterer 50 ganger i sekundet i et magnetfelt på 0,30 T. Vis at spenningen er $\varepsilon = NBA\omega\sin\omega t$, og finn den største verdien.

**b)** Regn med at en turbin gir 690 V, som transformeres til 22 kV. Finn strømmen før og etter. (Regn som om det var én leder og $P = UI$.)

**c)** Kabelen ned fra fjellet har resistansen 1,5 Ω. Finn tapet i kabelen ved 22 kV. Hva sier det samme regnestykket ved 690 V, og hva betyr det svaret?

**d)** Når folk i Vesterålen skrur på ovnene, blir det tyngre for vinden å dreie turbinen. Forklar hvorfor med Lenz' lov og energibevaring.

### Oppgave 5. Å se et atom (10 poeng)

I et elektronmikroskop blir elektroner akselerert fra ro over 300 kV.

**a)** Vis at $\gamma = 1,59$, og finn farten.

**b)** Finn bølgelengden til elektronene.

**c)** Hvor stor feil hadde du gjort i b) om du regnet klassisk?

**d)** Forklar hvorfor man kan se enkeltatomer i et slikt mikroskop, men ikke i et vanlig lysmikroskop.

### Oppgave 6. Rett teksten (8 poeng)

En nettside skriver:`,
    { les: "Visste du at …", tekst: r`Satellittene går så høyt at jorda ikke trekker på dem lenger. Derfor er alt vektløst om bord. Klokkene i navigasjonssatellittene går saktere enn på jorda, fordi satellittene har så stor fart. Mobilen retter opp dette, ellers ville kartet vært noen kilometer feil etter et døgn. Rundt jorda ligger det et magnetfelt som gir partiklene fra sola fart, og når de treffer lufta over polene, lyser de grønt. Hvert atom har elektroner som går i faste baner, og når de bytter bane, kommer det lys.`, av: "Teksten er laget for boka" },
    r`**a)** Finn minst fire faglige feil, og skriv hva som er riktig. Bruk tall der du kan.

**b)** En av påstandene bygger på en virkning som er riktig, men glemmer en annen som er større og går motsatt vei. Hvilken, og hva mangler?`,
    r`### Løsninger til del 2`,

    { eks: r`Opp en etasje: 150 kg, fra 500 til 1200 km.`, navn: "Del 2, oppgave 1", los: [
      r`**a)** $r_1 = 6370\text{ km} + 500\text{ km} = 6,870 \cdot 10^6\text{ m}$. Tyngden er eneste kraft: $\frac{GMm}{r^2} = \frac{mv^2}{r}$ gir $v = \sqrt{\frac{GM}{r}} = \sqrt{\frac{3,98 \cdot 10^{14}}{6,870 \cdot 10^6}}\text{ m/s} = 7,61\text{ km/s}$. $T = \frac{2\pi r}{v} = 5,67 \cdot 10^3\text{ s} = 94,5\text{ min}$.`,
      r`**b)** I banen er energien per kilogram $-\frac{GM}{2r_1} = -29,0\text{ MJ/kg}$. På bakken er den $-\frac{GM}{R} = -62,5\text{ MJ/kg}$. Forskjellen er $33,5\text{ MJ/kg}$. Kinetisk: $\frac{1}{2}v^2 = 29,0\text{ MJ/kg}$, som er 86 %.`,
      r`**c)** $r_2 = 7,570 \cdot 10^6\text{ m}$. $\Delta E = \frac{GMm}{2}\left(\frac{1}{r_1} - \frac{1}{r_2}\right)$ $= 150 \cdot 2,68\text{ MJ} = 4,0 \cdot 10^8\text{ J}$.`,
      r`**d)** Når satellitten kommer høyere, øker den potensielle energien med *dobbelt* så mye som den kinetiske minker. Farten synker til 7,25 km/s, men summen øker. Motoren gir fart to ganger, og det meste av den blir brukt opp på veien oppover.`,
      r`**e)** Unnslipningsfarten er $\sqrt{2}$ ganger banefarten: $\sqrt{2} \cdot 7,61\text{ km/s} = 10,76\text{ km/s}$. Økningen er 3,15 km/s.`] },
    { eks: r`Hvem er på vei ut? $v = 1,20 \cdot 10^5$ m/s, $B = 0,250$ T.`, navn: "Del 2, oppgave 2", los: [
      r`**a)** Rett fram betyr at kreftene er like store: $qE = qvB$, så $E = vB = 3,00 \cdot 10^4\text{ V/m}$. $U = Ed = 3,00 \cdot 10^4 \cdot 0,020\text{ V} = 600\text{ V}$.`,
      r`**b)** Den magnetiske kraften står alltid vinkelrett på farten. Da gjør den ikke noe arbeid, og farten er konstant. En like stor kraft på tvers hele tida gir en sirkel: $qvB = \frac{mv^2}{r}$, så $r = \frac{mv}{qB}$.`,
      r`**c)** Ionet går en halvsirkel, så $r = 8,00\text{ cm}$. $m = \frac{qBr}{v} = \frac{1,60 \cdot 10^{-19} \cdot 0,250 \cdot 0,0800}{1,20 \cdot 10^5}\text{ kg} = 2,67 \cdot 10^{-26}\text{ kg} = 16,1\text{ u}$.`,
      r`**Usikkerhet:** Relativt er den $\frac{0,2}{16,0} + 0,01 + 0,01 = 3,3\,\%$, altså $m = (16,1 \pm 0,5)\text{ u}$.`,
      r`**d)** Oksygen. 16,0 u ligger inne i området. Nitrogen ligger fire usikkerheter unna.`,
      r`**e)** Massen er nesten den samme, og filteret slipper gjennom den samme farten uansett ladning. Dobbel ladning gir halv radius, så de treffer 8,0 cm fra åpningen.`] },
    { eks: r`Et forsøk med to kuler`, navn: "Del 2, oppgave 3", f: coul10(), los: [
      r`**a)** $F = k_e\frac{q^2}{r^2}$, så $F$ mot $\frac{1}{r^2}$ skal gi en rett linje gjennom origo. $\frac{1}{r^2}$: 625, 400, 278, 156 og 100 m⁻². Tegn linja etter de fire punktene som ligger på rekke.`,
      r`**b)** Stigningstallet er $\frac{(2,78 - 0,69) \cdot 10^{-3}}{400 - 100}\text{ N·m}^2$ $= 7,0 \cdot 10^{-6}\text{ N·m}^2$. Det er $k_eq^2$, så $q = \sqrt{\frac{7,0 \cdot 10^{-6}}{8,99 \cdot 10^9}}\text{ C} = 2,8 \cdot 10^{-8}\text{ C} = 28\text{ nC}$.`,
      r`**c)** Punktet for 4,0 cm ligger 7 % under linja (4,04 mot omtrent 4,35 mN). De andre ligger innenfor et par prosent, så dette er trolig **systematisk**. Coulombs lov gjelder for punktladninger. Når kulene er så nær hverandre at det bare er 2 cm mellom overflatene, dytter ladningene hverandre over på baksiden. Da er den virkelige avstanden større enn $r$, og kraften mindre.`,
      r`**d)** Mål flere avstander mellom 3 og 5 cm. Er forklaringen riktig, skal avviket øke jevnt når $r$ minker. Bruk også mindre kuler: Da skal avviket nesten forsvinne ved 4 cm. (Lekker det ladning mens man måler, gir det også for liten kraft. Mål 10 cm både først og sist for å utelukke det.)`] },
    { eks: r`Vind på Sortland`, navn: "Del 2, oppgave 4", los: [
      r`**a)** Vinkelen mellom feltet og normalen på spolen er $\omega t$. Fluksen gjennom hver vinding er $\Phi = BA\cos\omega t$. $\varepsilon = -N\Phi'(t) = NBA\omega\sin\omega t$. Den største verdien: $200 \cdot 0,30 \cdot 0,015 \cdot 2\pi \cdot 50\text{ V} = 2,8 \cdot 10^2\text{ V}$.`,
      r`**b)** $\frac{3,6 \cdot 10^6}{690}\text{ A} = 5,2\text{ kA}$ og $\frac{3,6 \cdot 10^6}{22\,000}\text{ A} = 164\text{ A}$.`,
      r`**c)** $P_{\text{tap}} = RI^2 = 1,5 \cdot 164^2\text{ W} = 40\text{ kW}$, omtrent 1 %. Ved 690 V: $1,5 \cdot 5217^2\text{ W} = 41\text{ MW}$, elleve ganger mer enn turbinen lager. Det er umulig. Svaret betyr at det ikke *går an* å sende så stor strøm gjennom kabelen med 690 V. Derfor står det en transformator ved hver turbin.`,
      r`**d)** Mer forbruk gir større strøm i spolene i generatoren. Den strømmen lager et magnetfelt som motvirker bevegelsen (Lenz), så det trengs et større moment for å holde farten. Slik må det være: Energien i ovnene kommer fra vinden, og da må vinden gjøre mer arbeid.`] },
    { eks: r`Å se et atom: elektroner over 300 kV.`, navn: "Del 2, oppgave 5", los: [
      r`**a)** Hvileenergien er $mc^2 = 9,11 \cdot 10^{-31} \cdot (3,00 \cdot 10^8)^2\text{ J} = 8,20 \cdot 10^{-14}\text{ J} = 0,512\text{ MeV}$. $E_k = (\gamma - 1)mc^2$, så $\gamma = 1 + \frac{0,300}{0,512} = 1,59$.`,
      r`$v = c\sqrt{1 - \frac{1}{\gamma^2}} = 0,776c = 2,33 \cdot 10^8\text{ m/s}$.`,
      r`**b)** $p = \gamma mv = 1,585 \cdot 9,11 \cdot 10^{-31} \cdot 2,33 \cdot 10^8\text{ kg·m/s} = 3,36 \cdot 10^{-22}\text{ kg·m/s}$. $\lambda = \frac{h}{p} = 1,97 \cdot 10^{-12}\text{ m}$, altså 2,0 pm.`,
      r`**c)** Klassisk: $\lambda = \frac{h}{\sqrt{2meU}} = 2,24\text{ pm}$, 14 % for mye. (Den klassiske farten ville dessuten vært $1,08c$.)`,
      r`**d)** Et mikroskop kan ikke vise detaljer som er mye mindre enn bølgelengden. Synlig lys har 400–700 nm, over tusen ganger mer enn avstanden mellom atomer, som er 0,2–0,3 nm. Bølgelengden til elektronene er hundre ganger mindre enn den.`] },
    { eks: r`Rett teksten`, navn: "Del 2, oppgave 6", los: [
      r`**a)** Fem feil: (1) Jorda trekker. I 500 km høyde er feltstyrken 8,4 N/kg, 86 % av den på bakken. Alt er vektløst fordi det er i fritt fall. (2) Klokkene i navigasjonssatellittene går *fortere*, omtrent 38 mikrosekunder i døgnet. (3) Et magnetfelt gir ikke partikler fart. Kraften står på tvers, så det endrer bare retningen. Energien kommer fra elektriske felt. (4) Det er ikke partiklene som lyser, men oksygen og nitrogen i lufta når de er truffet. Og det skjer mest i en ring rundt polene, ikke over dem. (5) Elektroner går ikke i baner. De har energinivåer, og lyset kommer når atomet går fra et høyt nivå til et lavere.`,
      r`**b)** Klokkene. Farten gjør at de går saktere, omtrent 7 mikrosekunder i døgnet. Men de er høyere oppe i tyngdefeltet, og det får dem til å gå 46 mikrosekunder *fortere*. Den andre virkningen vinner.`] },
    r`### Hvordan gikk det?

Ikke tell bare rette svar. Se på hver oppgave du ikke fikk til, og finn ut hvilken av disse det var:

- **Jeg visste ikke hvilken modell.** Da er det forståelsen som mangler. Les delkapitlet, men start med figurene.
- **Jeg visste det, men regnet feil.** Skriv flere mellomregninger, og ta med enhetene.
- **Jeg fikk det til, men brukte for lang tid.** Da er det mengdetrening. Ta oppgavene på Sterk i det kapitlet.
- **Jeg svarte på noe annet enn det som sto der.** Strek under verbet i oppgaven neste gang: *vis*, *forklar*, *finn*, *foreslå*.

Skriv feilene dine på notatarket. Det er de tre linjene du kommer til å ha mest nytte av.`
  ], oppg: [
    { grad: 3, sp: r`Velg to av dine egne feil i settet. Skriv for hver av dem hvilken av de fire typene det var, og hva som ville avslørt den mens du satt der.`, svar: r`Eksempel: «Jeg fikk 5,2 A i stedet for 5,2 kA i 4b. Regnefeil. En kontroll med $P = UI$ den andre veien ville gitt 3,6 kW og avslørt den.»` },
    { grad: 5, sp: r`En medelev løser 1c slik: «Potensiell energi øker med $mgh = 150 \cdot 9,81 \cdot 700\,000 = 1,0 \cdot 10^9$ J, så det er energien motoren må gi.» Finn begge feilene, og forklar hvorfor de trekker svaret samme vei.`, svar: r`Feil 1: $mgh$ gjelder bare når $g$ er nesten konstant. Mellom 500 og 1200 km er $g$ fra 8,4 til 6,9 N/kg, så den virkelige økningen er $GMm\left(\frac{1}{r_1} - \frac{1}{r_2}\right) = 8,0 \cdot 10^8$ J. Feil 2: Den kinetiske energien *minker* med $4,0 \cdot 10^8$ J, og den betaler halve regningen. Motoren må bare gi $4,0 \cdot 10^8$ J. Begge feilene gir et for stort svar, til sammen 2,6 ganger for mye.` }
  ] },
  { navn: "Muntlig-praktisk eksamen", km: "KM5117 KM5138 KM5115 KM5123", inn: [
    r`Ved en muntlig-praktisk eksamen får du et tema eller en oppgave på forhånd og tid til å forberede deg. Så gjør du noe praktisk, legger fram og snakker med læreren din og en sensor. Hvor lang tid du får, og hva du kan ha med, bestemmes lokalt. Spør læreren din. Det som blir vurdert, er det samme overalt: at du kan bruke fysikken, planlegge og gjennomføre noe trygt, tolke det du måler, og snakke om det.

Her er et tenkt eksempel. Tallene er laget for boka.

**Oppgaven:** *Undersøk kraften på en leder i et magnetfelt. Du får en magnet med to poler, en vekt som viser hundredels gram, en stiv kobberledning, en strømkilde, et amperemeter og et stativ.*`,
    { f: vektF(), t: "Vekta måler kraften på magneten, ikke på ledningen. Hvorfor kan den brukes likevel?" },
    r`### Forberedelsen

Bruk den i denne rekkefølgen:

1. **Modell:** $F = IlB$ når strømmen står vinkelrett på feltet. Kraften på magneten er motsatt og like stor (Newtons tredje lov).
2. **Forutsigelse:** Vekta endrer seg proporsjonalt med strømmen. Snur du strømmen, skifter endringen fortegn.
3. **Plan:** Nullstill vekta uten strøm. Øk $I$ i trinn på 1 A. Mål lengden på ledningen inne i feltet.
4. **Risiko:** Ledningen blir varm. Slå på strømmen bare mens du leser av.
5. **Sidespor:** Hva kan de spørre om videre? Motor, induksjon, nordlys, svevende tog. Tenk gjennom to av dem.`,
    { tab: [["$I$ (A)", "0", "1,0", "2,0", "3,0", "4,0", "5,0"], ["vekt (g)", "0,00", "0,44", "0,87", "1,28", "1,74", "2,17"]], t: "Endringen vekta viser. Lengden på ledningen i feltet er 5,0 cm." },
    { eks: r`Bruk målingene til å finne magnetfeltet mellom polene.`, navn: "Det du regner ut på stedet", los: [
      r`**Lineært?** Hver ampere gir omtrent 0,43 g. Regresjon gir $0,433\text{ g/A}$ og skjæring 0,00.`,
      r`**Kraft per ampere:** $0,433 \cdot 10^{-3} \cdot 9,81\text{ N/A} = 4,25 \cdot 10^{-3}\text{ N/A}$.`,
      r`**Felt:** $B = \frac{F}{Il} = \frac{4,25 \cdot 10^{-3}}{0,050}\text{ T} = 0,085\text{ T}$.`,
      r`**Rimelig?** Det er 1600 ganger jordfeltet, vanlig for en god skolemagnet. Den største usikkerheten er lengden: Feltet slutter ikke brått ved kanten av polene. Er $l$ usikker med 3 mm, er $B$ usikker med 6 %.`] },
    r`### Samtalen

Sensor peker på vekta og spør: *«Kraften virker på ledningen. Den er festet i stativet. Hvorfor endrer vekta seg?»*`,
    { les: "Middels svar", tekst: r`Fordi det går strøm i ledningen, og da blir det en kraft fra magnetfeltet. Høyrehåndsregelen viser retningen. Kraften gjør at magneten blir tyngre, og jo mer strøm, jo tyngre blir den.` },
    { les: "Godt svar", tekst: r`Magneten virker på ledningen med en kraft oppover. Etter Newtons tredje lov virker ledningen på magneten med en like stor kraft nedover. Magneten står på vekta, så normalkraften fra vekta må bli større for at magneten skal være i ro. Vekta viser den. Magneten er altså ikke blitt tyngre, for massen er den samme.

Jeg kontrollerte det ved å snu strømmen. Da viste vekta like mye mindre. Hadde det vært noe annet, for eksempel varm luft som steg, ville ikke endringen skiftet fortegn.` },
    r`Det gode svaret nevner begge kreftene, sier hvilket legeme de virker på, og har *prøvd* forklaringen. Det siste er det viktigste. Alle kan komme på en grunn. Den som sier «jeg snudde strømmen for å se om det stemte», har vist at grunnen holder. Legg også merke til at det retter opp en upresis setning («tyngre») uten å bli bedt om det.

**Sensor går videre:** *«Kan dette holde noe oppe?»* Her kan du vise bredde. Ja: Med stor nok strøm kan kraften på ledningen bli like stor som tyngden, og den svever. Med tallene over er kraften 21 mN ved 5 A, nok til å holde to gram. *«Hva skjer hvis du beveger ledningen selv, uten strømkilde?»* Da blir det indusert en spenning $Blv$. Er kretsen lukket, får du en strøm og en kraft som bremser hånda di.

Stopper du opp, så tenk høyt: «Jeg er usikker på retningen, men jeg vet at den må motvirke bevegelsen, ellers ville jeg fått energi gratis.» Det er et bedre svar enn et tilfeldig som er riktig.

### Spørsmål som ofte kommer

- Hvilken feil er størst, og hvordan vet du det?
- Hva ville du gjort annerledes med en dag til?
- Hvor ellers finner vi den samme fysikken?
- Når gjelder *ikke* modellen din?`,
    { snakk: r`Øv to og to. Den ene legger fram et forsøk fra boka i fire minutter. Den andre stiller de fire spørsmålene over, og ett til. Bytt.` }
  ], oppg: [
    { grad: 3, sp: r`I forsøket over vises 0,03 g på vekta også når strømmen er null. Hva gjør du? Hva skjer med verdien for $B$ hvis du ikke legger merke til det?`, svar: r`Nullstill vekta, eller trekk 0,03 g fra alle målingene. Finner du $B$ fra stigningstallet, betyr det ingenting, for alle punktene er flyttet like mye. Regner du $B$ fra ett punkt, blir den for stor (7 % for stor ved 1 A).` },
    { grad: 4, sp: r`Sensor spør: «Hva skjer hvis ledningen står på skrå mot feltet, med vinkelen 30°?» Svar som du ville gjort muntlig, og regn ut hva vekta viser ved 4,0 A. (Regn med at like mye av ledningen er i feltet.)`, svar: r`Bare den delen av strømmen som står vinkelrett på feltet, gir kraft: $F = IlB\sin\alpha$, og $\sin 30° = 0,5$. Vekta viser halvparten: 0,87 g. Ved 0° (langs feltet) ville den vist null.` },
    { grad: 5, sp: r`Velg ett forsøk fra boka. Lag en forberedelse på én side med de fem punktene over, og skriv fire spørsmål en sensor kunne stilt, med svar. Minst ett av spørsmålene skal gå til et annet kapittel.`, svar: r`Se etter: Er forutsigelsen skrevet før målingene? Er risikoen konkret? Går minst ett svar i flere ledd (årsak, følge, kontroll)? Er overgangen til det andre kapitlet fysikk, og ikke bare et ord som er likt?` }
  ] },
  { navn: "Hva holder deg oppe?", km: "KM5116 KM5138 KM5121 KM5122", inn: [
    r`Søndag 30. mars 2025 falt en rakett i havet utenfor Andøya. Halvannet år etter kom en ny opp, og satte fra seg en terning på ti centimeter som fortsatt går rundt. Hva holder den oppe?

Du har hatt svaret siden kapittel 3. *Ingenting.* Den faller. Den går så fort sidelengs at bakken krummer seg unna like fort som den faller. Kapittel 7 gikk lenger: Den som faller, går rett fram gjennom en krum romtid. Det trengs ingen forklaring på hvorfor noe faller. Det er slik ting går når ingenting er i veien.

Da har spørsmålet snudd seg. Det er ikke terningen som er rar. Det er personen på stranda.

### Den som ikke faller

Du står i sanden. Tyngden virker på deg akkurat som på satellitten, litt sterkere til og med. Men du faller ikke. Noe dytter deg oppover med 687 newton hvis du veier 70 kg, hele døgnet, uten motor og uten drivstoff. I ti kapitler har vi kalt det normalkraften og tegnet en pil. Hva *er* den?`,
    { f: sandF(), t: "To atomer kan komme nær hverandre, men ikke inn i hverandre." },
    r`Bitene har du:

- **Kapittel 4:** Krefter mellom ladninger er rundt $10^{39}$ ganger sterkere enn gravitasjonen mellom de samme partiklene. Det er nok av kraft. Men atomene er nøytrale, og nesten tomme. Hvorfor klemmes de ikke bare sammen?
- **Kapittel 8:** Fordi det koster energi å stenge et elektron inne. Jo mindre plass, jo større må den kinetiske energien være. Et atom har den størrelsen som gir lavest energi, og vil verken være større eller mindre.
- **Kapittel 8 igjen:** Og fordi to elektroner ikke kan være i samme tilstand. Når atomene i skoen din skyves inn i atomene i sanden, kan ikke elektronene dele plassene sine. Noen må opp i energi.

Skyver du atomene nærmere, stiger energien bratt. En energi som stiger når du går en vei, *er* en kraft den andre veien. Du kjente den igjen i kapittel 3: Tyngdekraften er helningen på en energikurve. Denne er bare mye brattere.

Elektronene flytter seg litt, slik at kjernene i skoen og kjernene i sanden får mindre mellom seg og frastøter hverandre. Kraften som når opp til deg, er altså **elektrisk**. Hvor ladningene kan være, er det **kvantefysikken** som bestemmer. (Bildet er forenklet. I skoen og i sandkornet er atomene også bundet til hverandre, men regnskapet er det samme.)`,
    { regel: r`Det som holder deg oppe, er elektriske krefter mellom atomer som ikke kan klemmes sammen, fordi elektroner er bølger, og fordi to av dem ikke kan være i samme tilstand.`, navn: "Svaret" },
    { eks: r`Du veier 70 kg og står på to sko med samlet areal 0,040 m². a) Hvor stort er trykket? b) Atomene ligger omtrent 0,25 nm fra hverandre. Hvor stor kraft må hvert atom under skoene bære, hvis vekten er jevnt fordelt? c) Sammenlign med den elektriske kraften på elektronet i et hydrogenatom.`, navn: "Hvor anstrengt er bakken?", los: [
      r`**a)** $p = \frac{mg}{A} = \frac{70 \cdot 9,81}{0,040}\text{ Pa} = 17\text{ kPa}$.`,
      r`**b)** Antall atomer i ett lag: $\frac{0,040}{(0,25 \cdot 10^{-9})^2} = 6,4 \cdot 10^{17}$. Hvert atom bærer $\frac{687}{6,4 \cdot 10^{17}}\text{ N} = 1,1 \cdot 10^{-15}\text{ N}$.`,
      r`**c)** $F = \frac{k_ee^2}{r^2} = \frac{8,99 \cdot 10^9 \cdot (1,60 \cdot 10^{-19})^2}{(5,3 \cdot 10^{-11})^2}\text{ N} = 8,2 \cdot 10^{-8}\text{ N}$, nesten 80 millioner ganger mer.`,
      r`**Rimelig?** Atomet merker deg knapt. (Sandkorn berører hverandre bare i noen få punkter, så der er kreftene mye større. Det er fortsatt god plass.) En meter tykk bergplate blir et par titusendels millimeter tynnere når du går på den. Det er *den* lille sammenpressingen som gir normalkraften.`] },
    r`### Hele veien ned

Under sanden er det fjell, og fjellet må også holdes oppe. Slik fortsetter det i 6370 kilometer. I jordas sentrum er trykket omtrent $3,6 \cdot 10^{11}$ Pa. Regn ut hvor mye energi per volum det koster å stenge inne elektronet i et atom, 13,6 eV i en kule med radius 0,1 nm, og du får omtrent $5 \cdot 10^{11}$ Pa. De to tallene er i samme størrelse. Det er ikke tilfeldig. En planet er en ball av atomer som så vidt klarer å holde seg selv oppe uten å bli knust.

Blir ballen mye tyngre, blir atomene knust. Da er det elektronene alene som holder, slik de gjør i Sirius B. Over omtrent 1,4 solmasser klarer ikke de det heller. Ender det i et sort hull, har noe endelig fått lov til å falle uten at noe holder imot.

### Hva holder den oppe, kapittel for kapittel`,
    { tab: [["Det som er oppe", "Hva holder det?"], ["raketten i 30 sekunder", "motoren"], ["FramSat-1", "ingenting, den faller"], ["oljedråpen", "elektrisk kraft"], ["stanga med strøm", "magnetisk kraft"], ["magneten i kobberrøret", "ingenting, den bremses"], ["elektronet i atomet", "det kan ikke synke lavere"], ["Sirius B", "Pauli-prinsippet"], ["du", "alt det siste til sammen"]], t: "Gravitasjonen er den svakeste kraften vi kjenner, og den eneste som aldri gir opp." },
    { f: slutt10(true), t: "Samme bilde som først i kapitlet. Nå med pilene på riktig sted." },
    r`### Etterpå

En gang, kanskje i 2040-årene, kommer FramSat-1 ned. Da har den falt i tjue år eller så. Lufta tar den på de siste kilometerne, og det blir en strek på himmelen som varer i noen sekunder. Har du flaks, står du på en strand og ser den.

Du kommer til å være den eneste av dere to som ikke faller. Nå vet du hva det krever: et felt som strekker seg uendelig langt, en konstant på $6,63 \cdot 10^{-34}$ J·s og omtrent $10^{18}$ atomer under skoene, som alle nekter.

Resten av fysikken handler om det vi ikke vet. Den listen sto i kapittel 8, og den er lang. Noen må finne ut av den. Det blir ikke gjort av noen som alt visste svaret.`
  ], oppg: [
    { grad: 3, sp: r`Forklar for en som ikke har hatt fysikk, hvorfor satellitten ikke trenger drivstoff for å holde seg oppe, mens et helikopter gjør det. Høyst seks setninger, ingen formler.`, svar: r`Eksempel: Satellitten holder seg ikke oppe, den faller. Den går bare så fort sidelengs at jorda krummer seg unna under den, så den bommer hele tida. Der oppe er det nesten ikke luft som bremser, så farten holder seg av seg selv. Helikopteret står nesten stille over bakken, så det må ha en kraft oppover hele tida for ikke å falle. Den får det ved å dytte luft nedover, og det koster energi hvert sekund. Bordet du sitter ved, holder kaffekoppen oppe uten drivstoff, for der flytter ingenting på seg.` },
    { grad: 4, sp: r`Tenk deg at Plancks konstant var halvparten så stor, og at alt annet var likt. Bruk sammenhengen fra kapittel 8 til å finne hva som ville skjedd med a) størrelsen på et hydrogenatom, b) bindingsenergien, c) fargene på lyset fra atomet.`, svar: r`Kinetisk energi er proporsjonal med $\frac{h^2}{r^2}$, og potensiell med $\frac{1}{r}$. a) $r$ er proporsjonal med $h^2$, så atomet blir fire ganger mindre. b) Energien er omtrent $-\frac{k_ee^2}{2r}$, så den blir fire ganger så stor (54 eV). c) Fotonenergiene blir fire ganger så store og $h$ halvparten så stor. $\lambda = \frac{hc}{E}$ blir åtte ganger kortere. Det synlige lyset fra hydrogen ville blitt ultrafiolett.` },
    { grad: 5, sp: r`Velg ett av temaene i boka og skriv en side som begynner med spørsmålet «Hva er det egentlig som skjer når …?» Bruk minst tre ulike kapitler, minst én utregning og én ting vi ikke vet.`, svar: r`Forslag: når nordlyset danser (elektriske felt, magnetfelt, fotoner, induksjon), når du bremser en elbil (sirkelbevegelse, induksjon, energi), når mobilen finner ut hvor den er (baner, relativitet, elektromagnetiske bølger), når sola skinner (gravitasjon, tunnelering, masse og energi). Sjekk at utregningen svarer på noe teksten spør om, og at «det vi ikke vet» er noe *ingen* vet, og ikke bare noe du ikke fant.` }
  ] }
  ],
  sam: ["Et godt svar sier hvilken modell som gjelder, hvorfor den gjelder, og om svaret er rimelig.", "Del 1 prøver forståelse uten hjelpemidler. Del 2 er med notater på papir og enkel kalkulator. Se udir.no for reglene det året du skal opp.", "En satellitt holdes ikke oppe. Den faller.", "Det som holder deg oppe, er elektriske krefter mellom atomer som ikke kan klemmes sammen, på grunn av uskarphet og Pauli-prinsippet."],
  samf: samfig10() }
]];

}
