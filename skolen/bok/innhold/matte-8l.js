/* Matte 8, kapittel 12: Sannsynlighet og statistikk. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
// Tabell med summen av to terninger. test(sum) sier hvilke ruter som får farge
const TERN = (test, farge = "oransje") => { const s = 40, x0 = 58, y0 = 54; let u = tx(x0 + 3 * s, 16, "Terning 1", { s: 15, f: "graa" }) + `<g transform="rotate(-90 14 ${y0 + 3 * s})">${tx(14, y0 + 3 * s, "Terning 2", { s: 15, f: "graa" })}</g>`; for (let i = 0; i < 6; i++) { u += tx(x0 + i * s + s / 2, 44, i + 1, { s: 16, f: "bla" }) + tx(40, y0 + i * s + 26, i + 1, { s: 16, f: "bla" }); for (let j = 0; j < 6; j++) u += R(x0 + i * s, y0 + j * s, s, s, test(i + j + 2) ? farge : "var(--kort)", { o: test(i + j + 2) ? .5 : 1, w: 1.4 }) + tx(x0 + i * s + s / 2, y0 + j * s + 26, i + j + 2, { s: 16 }); } return svg(310, 304, u, "Tabell over summen av to terninger", 360); };
// Skala fra 0 til 1
const SKALA = () => { const X = p => 40 + p * 340; let s = L(40, 50, 380, 50, { b: 3 }); [[0, "0", "umulig"], [.25, "0,25", ""], [.5, "0,5", "like stor sjanse"], [.75, "0,75", ""], [1, "1", "helt sikkert"]].forEach(([p, t, n]) => { s += L(X(p), 42, X(p), 58, { b: 2.4 }) + tx(X(p), 32, t, { s: 16, f: "bla" }) + (n ? tx(X(p), 80, n, { s: 15 }) : ""); }); return svg(420, 92, s, "Tallinje fra 0, umulig, til 1, helt sikkert", 480); };
// Lykkehjul med like store felter
const HJUL = f => { const n = f.length, c = 100, r = 88, p = a => `${n1(c + r * Math.sin(a))} ${n1(c - r * Math.cos(a))}`; return svg(200, 206, f.map((x, i) => P(`M${c} ${c}L${p(i * 2 * Math.PI / n)}A${r} ${r} 0 0 1 ${p((i + 1) * 2 * Math.PI / n)}z`, x || "var(--kort)", { o: x ? .65 : 1, w: 1.8 })).join("") + C(c, c, 7, "ink"), `Lykkehjul med ${n} like store felter`, 230); };
// Andel spiss opp etter mange kast med en tegnestift (tenkte tall)
const STIFT = [[10, .8], [20, .7], [40, .55], [60, .567], [80, .625], [100, .64], [150, .593], [200, .605], [300, .62], [400, .6125], [500, .612]];
// To søyler med akse som starter på et valgfritt tall
const AKSE = (fra, til, steg) => { const Y = v => 176 - (v - fra) / (til - fra) * 150; let s = ""; for (let v = fra; v <= til; v += steg) s += L(44, Y(v), 192, Y(v), { b: 1, f: "graa" }) + tx(38, Y(v) + 5, v, { s: 14.5, a: "end" }); [["Uke 20", 120, 62], ["Uke 30", 144, 134]].forEach(([n, v, x]) => { s += R(x, Y(v), 44, 176 - Y(v), "bla", { o: .55 }) + tx(x + 22, 198, n, { s: 14.5 }); }); return svg(200, 206, s + L(44, 176, 192, 176), "To søyler, 120 og 144, på en akse som starter på " + fra, 260); };
// Snittet av hallen med lys inn og platene merket
const SNITT2 = () => { const m = 16, x0 = 18, X = v => x0 + v * m, Y = v => 196 - v * m; let s = R(X(0), Y(4.2), 24 * m, 4.2 * m, "var(--kort)", { w: 2.2 }); for (let i = 0; i < 6; i++) s += P(`M${X(4 * i)} ${Y(4.2)}V${Y(6.5)}L${X(4 * i + 4)} ${Y(4.2)}z`, "gul", { o: .5, w: 2.2 }) + L(X(4 * i), Y(4.2), X(4 * i), Y(6.5), { b: 6, f: "bla" }); for (let i = 1; i < 6; i++) s += L(X(4 * i) - 34, Y(6.5) - 26, X(4 * i) - 3, Y(5.6), { pil: true, f: "oransje", b: 2 }); s += L(X(0), Y(4.2), X(24), Y(4.2), { b: 5, f: "graa" }) + tx(X(12), 40, "lys fra nord", { s: 16, f: "oransje" }) + tx(X(12), Y(4.2) + 24, "grå plater", { s: 16, f: "graa" }) + tx(X(12), Y(.7), "hallen", { s: 16 }) ; return svg(420, 206, s, "Snitt gjennom hallen. Over de grå platene er det seks trekanter med en loddrett glassflate hver. Lyset kommer inn der og stoppes av platene", 520); };
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Sannsynlighet og statistikk", laer: [
    "Regne ut sannsynligheter når alle utfall er like sannsynlige",
    "Bruke mange forsøk til å anslå en sannsynlighet",
    "Velge mellom gjennomsnitt, median og typetall, og begrunne valget",
    "Avsløre diagrammer og undersøkelser som gir feil inntrykk",
    "Ta et valg når tallene er usikre"],
  inn: [D`Uke 35. Om tre uker skal budsjettet leveres. Det er fullt av tall ingen kan vite sikkert: Hvor mange blir medlemmer til neste år? Blir alle seks utleiekveldene brukt? «Vi gjetter jo», sier Marte.

    «Ja», sier Jonatan. «Men noen gjetninger er bedre enn andre.» Dette kapitlet handler om forskjellen.`],
  del: [
/* ---------------------------------------------------------------- 12A */
  { navn: "Sannsynlighet", ferd: ["m8-sannsynlighet"], antall: [1, 1, 0, 0, 0], inn: [
      D`**Sannsynligheten** for noe er et tall mellom 0 og 1 som sier hvor stor sjansen er. 0 betyr umulig, og 1 betyr helt sikkert. Den kan også skrives som brøk eller prosent: $\frac{1}{4}=0,25=25\,\%$.`,
      { f: SKALA() },
      D`### Når alt er like sannsynlig
      Kaster du en vanlig terning, kan seks ting skje. De kalles **utfall**, og ingen av dem er mer sannsynlig enn de andre. Vil du vite sjansen for å få 5 eller 6, teller du: To av seks utfall er slik du ønsker, altså $\frac{2}{6}=\frac{1}{3}$. Det du er ute etter, kalles en **hendelse**, og utfallene som passer, kalles **gunstige**. De fire andre utfallene gir sjansen for at det *ikke* skjer: $\frac{4}{6}=\frac{2}{3}$. Til sammen blir det alltid 1.`,
      { regel: D`Når alle utfallene er like sannsynlige:

        $$P=\frac{\text{antall gunstige utfall}}{\text{antall mulige utfall}}$$

        Sannsynligheten for at noe *ikke* skjer, er $1-P$.`, navn: "Gunstige over mulige" },
      { eks: D`Du kaster to terninger og legger sammen. Hva er sannsynligheten for å få minst 10?`, f: TERN(s => s >= 10), los: [
        D`Tegn en tabell med alle utfallene. Det er $6\cdot 6=36$, og de er like sannsynlige.`,
        D`Seks av dem gir 10, 11 eller 12. Sannsynligheten er $\frac{6}{36}=\frac{1}{6}$.`,
        D`Sannsynligheten for *under* 10 er da $1-\frac{1}{6}=\frac{5}{6}$. Du slipper å telle de tretti andre rutene.`] },
      { feil: D`Summen av to terninger kan bli 2, 3, 4 og så videre til 12. Det er elleve muligheter, så sannsynligheten for 12 er $\frac{1}{11}$.`, rett: D`De elleve summene er *ikke* like sannsynlige. 12 får du bare på én måte (6 og 6), mens 7 får du på seks. Sannsynligheten for 12 er $\frac{1}{36}$.` },
      D`### Når du må prøve
      Hva er sannsynligheten for at en tegnestift lander med spissen opp? Den er ikke jevn som en terning, og vi kan ikke regne det ut ved å telle. Da må vi kaste, mange ganger, og regne ut den **relative frekvensen**: antall ganger det skjedde, delt på antall forsøk.`,
      { f: graf({ x: [0, 500], y: [0, 1], stegY: .25, steg: 100, h: 230, b: 420, xnavn: "kast", ynavn: "", f: [], punkt: STIFT.map(([x, y]) => ({ x, y, farge: "bla" })), linje: STIFT.slice(1).map(([x, y], i) => ({ x1: STIFT[i][0], y1: STIFT[i][1], x2: x, y2: y, farge: "bla" })) }), t: "Relativ frekvens for «spissen opp» i en lang rekke kast. Tallene er tenkt, men forsøk ser slik ut." },
      D`I starten svinger det kraftig. Etter hvert legger det seg til ro rundt 0,61. Det kalles **de store talls lov**: Jo flere forsøk, desto nærmere kommer den relative frekvensen som regel den sanne sannsynligheten.

      Loven sier derimot *ikke* at tilfeldigheter jevner seg ut med vilje. Har du fått fire kron på rad, er sjansen for kron neste gang fortsatt $\frac{1}{2}$. Mynten husker ingenting. Det er de mange neste kastene som drukner de fire første.`,
      { eks: D`Et lykkehjul har tolv like store felter: ett gult, tre blå og åtte uten farge. Gult gir hovedpremie, blått gir en liten premie. Hva er sannsynligheten for å vinne *noe*? Omtrent hvor mange premier av hvert slag må de ha klare hvis hjulet skal snurres 240 ganger?`, f: HJUL(["gul", "", "", "bla", "", "", "bla", "", "", "bla", "", ""]), los: [
        D`Gunstige felter: $1+3=4$ av 12. Sannsynligheten er $\frac{4}{12}=\frac{1}{3}$.`,
        D`Hovedpremier: $\frac{1}{12}\cdot 240=20$. Små premier: $\frac{3}{12}\cdot 240=60$.`,
        D`Det er det vi *forventer*. Det kan bli 16 eller 25 hovedpremier, så det er lurt å ha noen ekstra.`] }
    ], oppg: [
      O(1, abc(D`Du kaster en vanlig terning. Hva er sannsynligheten for hver av disse hendelsene?`, "Du får 4.", "Du får mer enn 4.", "Du får 7.", "Du får et tall under 7."), svar(D`$\frac{1}{6}$`, D`$\frac{2}{6}=\frac{1}{3}$`, "0", "1")),
      O(1, D`Sannsynligheten for at bussen er forsinket, er 0,15. Hva er sannsynligheten for at den *ikke* er det?`, D`0,85`),
      O(2, D`I en skål ligger 5 røde, 3 grønne og 12 gule kuler. Du trekker én uten å se. Hva er sannsynligheten for grønn? For ikke gul? Svar i prosent.`, D`$\frac{3}{20}=15\,\%$, og $\frac{8}{20}=40\,\%$.`),
      O(3, D`Bruk tabellen med to terninger. Hva er sannsynligheten for sum 7, for sum 4 eller mindre, og for at summen er et partall?`, D`$\frac{6}{36}=\frac{1}{6}$, $\;\frac{6}{36}=\frac{1}{6}$, og $\frac{18}{36}=\frac{1}{2}$.`),
      O(3, D`En basketspiller har truffet på 72 av 90 straffekast. Anslå sannsynligheten for treff på neste. Hvor mange treff bør vi vente på 25 kast?`, D`$\frac{72}{90}=0,8$, og $0,8\cdot 25=20$ treff.`),
      O(4, D`Programmet slår to terninger 10 000 ganger. **random.randint(1, 6)** gir et tilfeldig helt tall fra 1 til og med 6. Hva teller det, og omtrent hvilket tall skriver det ut?`, D`Det teller hvor ofte de to terningene viser *det samme*, og skriver ut den relative frekvensen. Seks av 36 utfall er like, så tallet blir omtrent $\frac{1}{6}\approx 0,167$, litt ulikt hver gang.`, { bred: true, f: kode(["import random", "antall = 0", "for i in range(10000):", "    a = random.randint(1, 6)", "    b = random.randint(1, 6)", "    if a == b:", "        antall = antall + 1", "print(antall / 10000)"]) }),
      O(4, D`Hver runde på lykkehjulet i eksempelet koster 30 kr. Hovedpremien er verdt 240 kr, og en liten premie 20 kr. Hvor mye bør arrangøren vente å sitte igjen med etter 240 runder? Hva må prisen være for at det skal gå i null i det lange løp?`, D`Inn: $240\cdot 30=7200$ kr. Ut: $20\cdot 240+60\cdot 20=6000$ kr. Igjen: 1200 kr. I null: $6000:240=25$ kr per runde.`),
      O(4, D`Et hjul har like mange røde og svarte felter. «Det har stoppet på rødt sju ganger på rad», sier Jonas. «Nå *må* det bli svart.» Forklar hva som er galt, uten å bruke ordet «sannsynlighet».`, D`Hjulet husker ikke hva som har skjedd. Hver runde er helt ny og har de samme feltene som før. Sju røde er uvanlig, men når det alt har skjedd, sier det ingenting om neste.`),
      O(5, D`To spillere kaster hver sin terning. A vinner hvis produktet blir et partall, B hvis det blir et oddetall. Er spillet rettferdig? Endre reglene så det blir det, og begrunn at det virker.`, D`Produktet er odde bare når begge er odde: $3\cdot 3=9$ av 36. A vinner i 75 % av tilfellene. Rettferdig blir det for eksempel hvis de bruker *summen*: 18 av 36 er partall. Eller B kan få tre poeng når B vinner, og A ett.`)
    ] },
/* ---------------------------------------------------------------- 12B */
  { navn: "Statistikk", ferd: ["m8-statistikk"], antall: [1, 0, 1, 0, 1], inn: [
      D`Hver kveld teller Jonatan hvor mange som er innom hallen. Her er ti kvelder på rad:

      34, 41, 38, 36, 118, 40, 37, 39, 41, 36

      Hvor mange kommer «vanligvis»? Det finnes tre måter å svare på.`,
      { regel: D`- **Gjennomsnittet:** Legg sammen alle verdiene, og del på hvor mange de er.
        - **Medianen:** Sett verdiene i rekkefølge, og finn den i midten. Er det to i midten, tar du gjennomsnittet av dem.
        - **Typetallet:** Verdien som er med flest ganger. Det kan være flere.
        - **Variasjonsbredden** sier hvor spredt tallene er: største minus minste verdi.`, navn: "Tre mål på midten og ett på spredning" },
      { eks: D`Finn alle fire for tallene til Jonatan. Hvilket mål beskriver en vanlig kveld best?`, los: [
        D`Summen er 460, og gjennomsnittet er $460:10=46$.`,
        D`I rekkefølge: 34, 36, 36, 37, **38, 39**, 40, 41, 41, 118. Medianen er $\frac{38+39}{2}=38,5$.`,
        D`Typetall: 36 og 41, som begge er med to ganger. Variasjonsbredde: $118-34=84$.`,
        D`Ni av ti kvelder var det 41 eller færre. Likevel sier gjennomsnittet 46. Det er konserten med 118 som drar det opp. Medianen beskriver en vanlig kveld best.`] },
      D`En verdi som ligger langt fra de andre, kalles en **utligger**. Den flytter gjennomsnittet mye, men medianen nesten ikke. Det betyr ikke at gjennomsnittet er dårligere. Skal du kjøpe toalettpapir til hele året, er det *summen* som teller, og da er det gjennomsnittet du trenger. Skal du bestille flest T-skjorter i den størrelsen som selger mest, trenger du typetallet.

      ### Mange like tall
      Er det mange verdier, samler vi dem i en **frekvenstabell**. **Frekvensen** er hvor mange ganger verdien er med.`,
      { eks: D`30 medlemmer svarte på hvor mange dager i uka de bruker hallen. Finn gjennomsnittet og medianen.`, f: tabell([["Dager", "1", "2", "3", "4", "5"], ["Antall", "8", "11", "6", "3", "2"]]), los: [
        D`Elleve personer svarte 2. De bidrar med $11\cdot 2=22$ dager, ikke 2.`,
        D`Alle dagene: $8\cdot 1+11\cdot 2+6\cdot 3+3\cdot 4+2\cdot 5=70$.`,
        D`Gjennomsnitt: $\frac{70}{30}\approx 2,3$ dager.`,
        D`Median: Det er 30 svar, så midten er nummer 15 og 16. De åtte første svarte 1, og de elleve neste svarte 2. Både nummer 15 og 16 er altså 2, og medianen er 2.`] },
      { feil: D`Gjennomsnittet er $\frac{1+2+3+4+5}{5}=3$ dager.`, rett: D`Da teller du hvert *alternativ* én gang, som om like mange hadde svart på alle. Du må gange med frekvensen og dele på antall personer.` },
      D`### Riktige tall, feil inntrykk
      Her er medlemstallet i uke 20 og uke 30, tegnet to ganger:`,
      { rad: [{ f: AKSE(110, 150, 10), t: "Aksen starter på 110." }, { f: AKSE(0, 160, 40), t: "Aksen starter på 0." }] },
      D`Alle tallene er riktige i begge. Men til venstre ser det ut som en tredobling, fordi øyet sammenligner høydene på søylene. I et søylediagram bør aksen derfor starte på 0. I en linjegraf kan den starte et annet sted, så lenge det er tydelig.

      Spør også hvem som er spurt. Gruppen som svarer på en undersøkelse, kalles et **utvalg**. Spør du de tretti som tilfeldigvis er i hallen en fredag kveld, får du vite mye om dem som er der ofte, og lite om dem som sluttet å komme. Et godt utvalg ligner på hele gruppen du vil vite noe om.`
    ], oppg: [
      O(1, abc(D`Tallene er 4, 9, 6, 4 og 7. Regn ut de fire målene.`, "Gjennomsnittet", "Medianen", "Typetallet", "Variasjonsbredden"), svar("6", "6", "4", "5")),
      O(2, D`Finn medianen av 12, 7, 15, 9, 20 og 10.`, D`I rekkefølge: 7, 9, 10, 12, 15, 20. Medianen er $\frac{10+12}{2}=11$.`),
      O(2, D`Gjennomsnittet av fire tall er 8. Tre av dem er 5, 9 og 11. Finn det siste.`, D`Summen må være 32, så det siste er $32-25=7$.`),
      O(3, D`Finn gjennomsnitt, median og typetall for antall mål per kamp.`, D`Kamper: 20. Mål: $0\cdot 4+1\cdot 6+2\cdot 5+3\cdot 3+4\cdot 2=33$. Gjennomsnitt: 1,65. Medianen er 1,5, for kamp nummer 10 har 1 mål og nummer 11 har 2. Typetallet er 1.`, { bred: true, f: tabell([["Mål", "0", "1", "2", "3", "4"], ["Kamper", "4", "6", "5", "3", "2"]]) }),
      O(3, D`Ni ansatte tjener 450 000 kr hver i året. Sjefen tjener 1 950 000. Finn gjennomsnitt og median. Hvilket tall bør stå i en annonse om «vanlig lønn hos oss», og hvorfor?`, D`Gjennomsnittet er 600 000 kr og medianen 450 000 kr. Medianen er ærligst, for ingen av de ansatte tjener 600 000.`),
      O(4, D`Finn fem hele tall med gjennomsnitt 6, median 5 og typetall 4. Finnes det flere svar?`, D`For eksempel 4, 4, 5, 8, 9. Summen må være 30, de to minste er 4, og den midterste er 5. De to siste må da ha sum 17, være ulike og større enn 5: 6 og 11, 7 og 10, eller 8 og 9.`),
      O(4, D`Avisa skriver: «Tre av fire ungdommer vil ha lengre åpningstid.» Nederst med små bokstaver står det at 8 personer ble spurt, utenfor hallen, klokka ti om kvelden. Skriv tre innvendinger, og foreslå en bedre undersøkelse.`, D`Utvalget er svært lite (6 av 8), det består av dem som alt er ute sent, og det sies ikke hva alternativet var. Bedre: Trekk for eksempel 60 tilfeldige elever fra klasselistene, og still et nøytralt spørsmål med flere svaralternativer.`),
      O(5, D`Kan alle i en klasse bortsett fra én ligge *over* gjennomsnittet på en prøve? Kan mer enn halvparten ligge over medianen? Vis med et eksempel, eller forklar hvorfor det er umulig.`, D`Ja: Får én elev 2 poeng og resten 20, ligger alle de andre over gjennomsnittet. Nei: Medianen deler lista på midten, så høyst halvparten kan ligge over den.`),
      O(5, D`Lag to diagrammer av de samme tallene: 48, 50, 53 og 55 solgte billetter fire uker på rad. Det ene skal gi inntrykk av kjempevekst, det andre av at ingenting skjer. Begge skal ha riktige tall. Skriv under hva du gjorde.`, D`Åpen oppgave. Vekst: La aksen starte på 45. Stillstand: La aksen gå fra 0 til 500. Den ærligste starter på 0 og slutter litt over 55, og oppgir at økningen er 7 billetter, altså omtrent 15 %.`)
    ] },
/* ---------------------------------------------------------------- 12C */
  { navn: "Test deg selv", inn: [
      D`### Tallet som mangler
      Uke 37. Det er 150 medlemmer nå. Idris setter opp budsjettet for neste hallår en siste gang.`,
      { eks: D`Bruk formelen $I=120m+13\,100$. Hvor mye mangler det når utgiftene er 36 000 kr? Hvor mange prosent av utgiftene til lys svarer det til?`, los: [
        D`$I=120\cdot 150+13\,100=18\,000+13\,100=31\,100$ kr.`,
        D`Det mangler $36\,000-31\,100=4900$ kr.`,
        D`Lyset koster 10 800 kr, og $\frac{4900}{10\,800}\approx 0,454$. Får de bort 45,4 % av lysutgiftene, går det akkurat i null.`] },
      { f: stang([{ navn: "Ut", d: [[10800, "lys", "gul"], [25200, "alt annet", "graa"]] }, { navn: "Inn", d: [[18000, "kontingent", "bla"], [9900, "utleie", "oransje"], [3200, "", "gronn"], [4900, "4900", "var(--kort)"]] }], { b: 460 }), t: "Budsjettet uten støtte. Den grønne delen er kafeen, og den siste, uten farge, er det som mangler." },
      D`«Eller 41 medlemmer til», sier Runa. «Før fredag.»

      Idris har regnet på alt annet også. Setter de opp prisen i kafeen, selger de mindre. Kutter de vedlikeholdet, går verktøyet i stykker, og da blir det dyrere neste år. Utleien står alt på det meste avtalen tillater. Uansett hvor han begynner, ender han på den samme linja i budsjettet: lyset. Der er pengene. Men et lys man trenger, kan man ikke skru av.

      Da tar Jonatan fram blokka. Hele året har han skrevet ned ting som ikke stemmer. Nå leser han dem høyt, i rekkefølge:

      - **Uke 1:** Elleve tall på en stolpe. «Siste mønster · 14 tråder.»
      - **Uke 6:** Torunn husker at det var så lyst her at hun måtte knipe øynene sammen. Hun er født i 1969.
      - **Uke 15:** Hallen har ikke ett vindu. Hvem bygger en fabrikk uten vinduer?
      - **Uke 20:** Midt på dagen, med sol og snø ute, er det mørkt som i en kjeller her inne.
      - **Uke 27:** Hvert tall er en rad i et bånd, og radene blir bokstaver.
      - **Uke 30:** Regnet lyder lyst og hardt over platene, og ikke som på et vanlig tak.
      - **Uke 33:** Seks trekanter på en tegning. En yttervegg som er 2,3 meter høyere enn rommet innenfor.

      «Hver for seg kan alt være tilfeldig», sier Jonatan. «Men alt på en gang?»

      Du vet nå like mye som dem, og du har alt du trenger. Stopp her. Skriv ned hva du tror, og hva du bygger det på. Svaret står i neste del.

      ### Før du begynner
      - Er alle utfallene like sannsynlige? Bare da kan du telle gunstige og mulige.
      - «Minst én» er ofte lettest å finne gjennom det motsatte.
      - Sett tallene i rekkefølge før du finner medianen.
      - Se på aksen før du ser på søylene.

      Kontroller til slutt med fornuften. En sannsynlighet over 1 er alltid feil. Et gjennomsnitt må ligge mellom den minste og den største verdien. Og et svar med fire desimaler er ikke riktigere enn anslaget det bygger på.`
    ], oppg: [
      O(1, D`Lappene 1 til 20 ligger i en hatt. Hva er sannsynligheten for å trekke et tall som er delelig med 5?`, D`5, 10, 15 og 20: $\frac{4}{20}=\frac{1}{5}=20\,\%$`),
      O(1, D`Finn gjennomsnitt og median av 3, 8, 10, 11 og 13.`, D`9 og 10`),
      O(2, D`To mynter kastes. Skriv alle utfallene. Hva er sannsynligheten for én av hver?`, D`KK, KM, MK og MM. $\frac{2}{4}=\frac{1}{2}$.`),
      O(2, D`En maskin lager skruer. Av 400 skruer var 6 defekte. Hvor mange defekte bør du vente i en eske med 1000?`, D`$\frac{6}{400}=0,015$, og $0,015\cdot 1000=15$.`),
      O(3, D`En klasse på 20 har gjennomsnittet 14 poeng på en prøve. En annen klasse på 30 har gjennomsnittet 19. Hva er gjennomsnittet for alle 50?`, D`$\frac{20\cdot 14+30\cdot 19}{50}=\frac{850}{50}=17$ poeng. (Ikke 16,5, for den største klassen teller mest.)`),
      O(3, D`Du trekker ett kort fra en vanlig kortstokk med 52 kort. Hva er sannsynligheten for et hjerterkort *eller* et ess? Pass på et kort som er begge deler.`, D`13 hjerter og 3 ess til: $\frac{16}{52}=\frac{4}{13}\approx 31\,\%$.`),
      O(4, D`Tre mynter kastes. Hva er sannsynligheten for minst én mynt som viser kron? Løs oppgaven på to måter.`, D`Telle: 7 av 8 utfall har minst én kron. Motsatt: Bare MMM har ingen, så $1-\frac{1}{8}=\frac{7}{8}$.`),
      O(4, D`Uten konsertkvelden var det 34, 41, 38, 36, 40, 37, 39, 41 og 36 i hallen. Regn ut gjennomsnitt og median uten den. Hvilket av de to målene endret seg mest, og hvorfor?`, D`Gjennomsnittet er $342:9=38$, ned fra 46. Medianen er 38, ned fra 38,5. Gjennomsnittet bruker *størrelsen* på utliggeren, medianen bare plassen dens i rekken.`),
      O(5, D`Jonatan har sju punkter på lista. Anta at hvert av dem er en tilfeldighet med sannsynlighet $\frac{1}{2}$, og at de ikke har noe med hverandre å gjøre. Hva er sannsynligheten for at alle sju er tilfeldige? Tenk på sju myntkast. Er antakelsene gode?`, D`Sju myntkast har $2^7=128$ like sannsynlige utfall, så svaret er $\frac{1}{128}\approx 0,8\,\%$. Men $\frac{1}{2}$ er tatt ut av lufta, og tingene kan godt ha en felles årsak. Det er nettopp det Jonatan mistenker. Tallet er altså ikke et bevis, bare en grunn til å lete.`),
      O(5, D`Planlegg en undersøkelse på skolen om noe du lurer på. Skriv spørsmålet, hvem du vil spørre og hvordan de velges, hvilket mål på midten du vil bruke, og hvordan diagrammet skal se ut. Hva kan gå galt?`, D`Åpen oppgave. Se etter et tilfeldig utvalg, et spørsmål som ikke peker mot et bestemt svar, et mål som passer til tallene, og en akse som starter på 0.`)
    ] },
/* ---------------------------------------------------------------- 12D */
  { navn: "Siste uke", km: "KM13301 KM13305 KM13306", inn: [
      D`Her er alle elleve tallene, skrevet som rader i et bånd på 14 tråder:`,
      { f: vev(STOLPE.map(biter), { s: 24, tal: STOLPE }), t: "Hver fylt rute er en toerpotens i tallet til venstre." },
      D`«SE OPP», leser Marte. «Det er en advarsel! Men mot hva? Vevstolen er jo borte.»

      Jonatan ser på lista si. «Hva om det ikke er en advarsel?» sier han. «Hva om hun bare mente det?»

      Og så ser de opp.

      ### Det som var over
      Torunn henter stigen selv, for ingen andre får gå i den. Over lageret finnes en luke i platene. Hun skyver den til side, stikker hodet opp og blir stående helt stille. «Det er lyst her oppe», sier hun til slutt.

      Trekantene på tegningen er taket. Seks rader på tvers av hallen, hver med en skrå side og en loddrett. De loddrette sidene er av glass, og alle vender mot nord.`,
      { f: SNITT2(), t: "Over de grå platene er det et tak av seks trekanter. Lyset kommer inn gjennom de loddrette flatene." },
      D`Resten finner de i kommunens arkiv. Fabrikken *hadde* vinduer, bare ikke i veggene. Vinteren 1973–74 ble olje dyrt over hele verden, og eierne ville spare på varmen. I 1974 hengte de grå plater under taket og satte opp lamper i stedet. I 1996 lekket taket. Kommunen, som eide bygget da, la et nytt med tettere glass. Ingen tenkte på platene. Fra gata er det umulig å se noe, for den rette langveggen dekker trekantene, og gavlen mot nord står rett ut i elva.

      Solveig vevde fem år under lamper. Den siste dagen vevde hun et bånd og skrev oppskriften på stolpen. Selve båndet henger fortsatt der hun bandt det: rundt en bjelke over platene. Bare den som alt har gjort det som står på båndet, får se det.`,
      { visste: D`Tak med rader av loddrette glassflater kalles sagtak, fordi de ligner tennene på en sag. De ble vanlige i engelske veverier på 1800-tallet. Glasset vender bort fra middagssola, altså mot nord her hos oss. Da blir lyset jevnt i hele rommet, uten blending og skarpe skygger.` },
      D`### Hvor mye er dagslyset verdt?
      Tas platene ned, kan lampene være av når det er lyst nok. Men hvor ofte er det? Hallen er åpen 30 timer i uka, mest om ettermiddagen. Gjengen bruker tabeller over når sola går ned, og trekker fra for gråvær, skumring og snø på glasset. De deler hallåret i fire deler på ti uker, altså 300 timer i hver.`,
      { eks: D`Hvor stor andel av åpningstiden kan lampene være av? Hvor mye sparer det?`, f: tabell([["Uker", "Dagslys", "Timer uten lamper"], ["1–10", "70 %", "210"], ["11–20", "5 %", "15"], ["21–30", "30 %", "90"], ["31–40", "95 %", "285"], ["Til sammen", "?", "600"]]), los: [
        D`600 av 1200 timer er $\frac{600}{1200}=50\,\%$. Siden delene er like lange, er det også gjennomsnittet av prosentene: $\frac{70+5+30+95}{4}=50$.`,
        D`Halve lysutgiften er $0,50\cdot 10\,800=5400$ kr.`,
        D`Uten dagslys manglet det 4900 kr. Nå blir det $-4900+5400=500$ kr i pluss.`] },
      D`Fem hundre kroner. Marte vil feire. Jonatan spør det han alltid spør om: «Hvordan vet du det?»

      Det gjør de ikke. 50 % er et *anslag*. Derfor regner de ut hva som skjer om det er feil. Er andelen $p$, blir resultatet $R=10\,800p-4900$. Det er en lineær funksjon.`,
      { f: graf({ x: [30, 70], y: [-2000, 3000], stegY: 1000, steg: 10, h: 250, b: 420, xnavn: "%", ynavn: "", f: [{ f: x => 108 * x - 4900, farge: "bla" }], punkt: [{ x: 50, y: 500, farge: "gronn" }, { x: 45.37, y: 0, farge: "rod" }] }), t: "Resultatet i kroner for ulike andeler dagslys. Grønn prikk: anslaget. Rød prikk: null." },
      { eks: D`Hvor mye dagslys må de *minst* ha for å gå i null?`, los: [
        D`$10\,800p-4900\geq 0$ gir $p\geq \frac{4900}{10\,800}\approx 0,454$, altså minst 45,4 %.`,
        D`Er andelen 45 %, blir resultatet $10\,800\cdot 0,45-4900=-40$ kr. Er den 55 %, blir det $10\,800\cdot 0,55-4900=1040$ kr.`,
        D`Anslaget tåler altså å være litt over fire prosentpoeng for høyt, men ikke mer.`] },
      D`### Å bestemme seg uten å vite
      I uke 38 legger de fram budsjettet: 31 100 kr inn og 30 600 kr ut. Under står alle antakelsene, og hva som skjer hvis hver av dem svikter. Mister de for eksempel fem medlemmer, blir det 600 kr mindre inn, og overskuddet er borte. Derfor har de også en reserveplan: Da kutter de 5 % på materialer.

      «Er dere sikre på at det går?» spør de fra kommunen.

      «Nei», sier Idris. «Men vi vet hvor usikre vi er.»

      Kommunen sier ja. Platene blir undersøkt først, for plater fra den tiden kan inneholde asbest, som er farlig å puste inn. Disse gjør ikke det. I uke 40 kommer det folk som kan slikt, og tar dem ned, rad for rad. Runa sitter på gulvet og tegner hallen på nytt. Hun har holdt på i tre timer før noen kommer på at lampene ikke er skrudd på.

      Én ting finner de aldri ut: Var beskjeden en hilsen til den som kom etterpå, eller en klage til eierne? «Mor sa sjelden noe rett ut», sier Torunn. «Men hun likte folk som regnet etter.»`
    ], oppg: [
      O(1, D`Lampene brukte 180 kWh i uka. Hvor mye bruker de i gjennomsnitt når de er av halve tiden? Hvor mye blir det på 40 uker?`, D`90 kWh i uka, og $90\cdot 40=3600$ kWh.`),
      O(1, D`Bruk $R=10\,800p-4900$. Hva blir resultatet hvis andelen dagslys er 60 %?`, D`$10\,800\cdot 0,60-4900=1580$ kr`),
      O(2, D`Hvor mange medlemmer må det minst være for at budsjettet skal gå i null, når utgiftene er 30 600 kr? Bruk $I=120m+13\,100$.`, D`$120m+13\,100\geq 30\,600$ gir $m\geq 145,8$, altså 146 medlemmer.`),
      O(2, D`I uke 11–20 kan lampene bare være av 5 % av de 300 timene. Hva koster lyset i disse ukene? Lampene er på til sammen 6 kW, og strømmen koster 1,50 kr per kWh.`, D`95 % av 300 er 285 timer. $285\cdot 6\cdot 1,50=2565$ kr.`),
      O(3, D`Hva skriver programmet ut? Hva betyr tallene, og mellom hvilke to linjer ligger grensen for å gå i null?`, D`30 -1660, 40 -580, 50 500, 60 1580 og 70 2660. Det er andelen dagslys i prosent og resultatet i kroner. Grensen er mellom 40 og 50.`, { f: kode(["for p in range(30, 71, 10):", "    print(p, 108 * p - 4900)"]) }),
      O(3, D`Hver tråd er enten løftet eller ikke. Da kan det lages $2^{14}$ ulike rader på et bånd med 14 tråder. Hvor mange er det? Hvor mange ulike bånd med elleve rader finnes det? Skriv svaret som en potens.`, D`$2^{14}=16\,384$. Hver av de elleve radene kan velges fritt, så det finnes $(2^{14})^{11}=2^{154}$ ulike bånd.`),
      O(4, D`Tenk deg at hallen hadde åpent 40 timer i uka i uke 11–20 og bare 20 timer i uka i uke 31–40. Andelen dagslys i hver del er som før. Hvor stor andel av åpningstiden er lampene av nå? Går budsjettet i null?`, D`Timer uten lamper: $210+20+90+190=510$ av 1200, altså 42,5 %. Det sparer 4590 kr, og budsjettet går 310 kr i minus. Gjennomsnittet av prosentene gjelder bare når delene er like store.`),
      O(4, D`Anta at strømprisen stiger fra 1,50 til 2 kr per kWh. Hva ville lyset ha kostet uten dagslys? Hvor mye er dagslyset verdt da? Går budsjettet fortsatt i pluss? Forklar hva som er overraskende.`, D`Uten dagslys: $7200\cdot 2=14\,400$ kr. Dagslyset sparer halvparten, 7200 kr, altså mer enn før. Men utgiftene til lys er også 7200 kr i stedet for 5400. Resultatet blir $500-1800=-1300$ kr. Dagslyset blir mer verdt, og budsjettet blir likevel dårligere.`),
      O(4, D`Platene ble satt opp for å spare varme, og kommunen betaler oppvarmingen. Hva bør kommunen undersøke og regne på før platene tas ned? Skriv minst tre spørsmål, og si hvilke tall som trengs for å svare.`, D`For eksempel: Hvor mye mer varme går ut gjennom glasset enn gjennom platene, og hva koster det? Hva koster det å ta ned platene og flytte lampene? Tåler hallen sola om sommeren? Man trenger blant annet energibruk før og etter, strømpris og tilbud fra et firma.`),
      O(5, D`Skriv brevet til kommunen, høyst én side. Det skal ha et budsjett som går opp, en begrunnelse for anslaget om dagslys, minst to antakelser, og en setning om hva dere gjør hvis en av dem er feil.`, D`Åpen oppgave. Et godt brev har riktig sum (31 100 kr inn, 30 600 kr ut), sier tydelig hva som er målt og hva som er anslått, og bruker prosent og prosentpoeng riktig.`),
      O(5, D`Under tallene til Solveig har Runa skrevet sine egne. Overskriften er «Nytt mønster · 15 tråder», og tallene er 29 269, 9557, 10 086, 9557 og 9557. Hva står det?`, D`Radene er XXX..X..X.X.X.X, .X..X.X.X.X.X.X, .X..XXX.XX..XX. og så to som er lik den andre. Det står TAKK.`)
    ] }
  ],
  sam: [
    D`Når alle utfallene er like sannsynlige, er sannsynligheten antall gunstige delt på antall mulige. Sannsynligheten for det motsatte er $1-P$.`,
    D`Relativ frekvens er antall treff delt på antall forsøk. Jo flere forsøk, desto nærmere kommer den som regel sannsynligheten.`,
    D`Gjennomsnittet påvirkes av utliggere. Medianen gjør det nesten ikke. Typetallet er verdien som er med flest ganger.`,
    D`I en frekvenstabell må du gange hver verdi med frekvensen før du legger sammen.`,
    D`Se på aksen, utvalget og hvem som har laget diagrammet, før du tror på det.`,
    D`Et anslag er mer verdt når du også sier hvor mye det tåler å være feil.`] }
]];
}
