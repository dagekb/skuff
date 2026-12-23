/* Matte 9, kapittel 6: Beskriv data. Tegnesakene og tallene i rammen står i matte-9.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-9"].hj;

// Sammendraget: navnene på delene i et boksplott
const NAVNEBOKS = () => { const X = [44, 156, 250, 376, 474], y = 74, kl = (a, b, y, t, f) => L(a, y, b, y, { f }) + L(a, y - 6, a, y + 6, { f }) + L(b, y - 6, b, y + 6, { f }) + tx((a + b) / 2, y + 20, t, { s: 15.5, f });
  return svg(520, 206, L(X[0], y, X[1], y) + L(X[3], y, X[4], y) + L(X[0], y - 11, X[0], y + 11) + L(X[4], y - 11, X[4], y + 11) + R(X[1], y - 22, X[3] - X[1], 44, "bla", { o: .3 }) + L(X[2], y - 22, X[2], y + 22, { b: 4 })
    + [["minst"], ["nedre", "kvartil"], ["median"], ["øvre", "kvartil"], ["størst"]].map((t, i) => t.map((q, j) => F.tx(X[i], 40 - (t.length - 1 - j) * 17, q, { s: 15.5 })).join("")).join("")
    + [0, 1, 2, 3].map(i => tx((X[i] + X[i + 1]) / 2, i % 3 ? y + 5 : y + 24, "en firedel", { s: 14.5, v: 600 })).join("")
    + kl(X[1], X[3], 126, "kvartilbredde", "gronn") + kl(X[0], X[4], 172, "variasjonsbredde", "oransje"), "Boksplott med navn på delene: minst, nedre kvartil, median, øvre kvartil og størst. Hver del har en firedel av verdiene. Kvartilbredden er boksen, variasjonsbredden er hele bredden", 560); };
BOKER["matte-9"].mer = [...(BOKER["matte-9"].mer || []), () => [
{ navn: "Beskriv data", laer: [
    "Finne gjennomsnitt, median og typetall, også fra en frekvenstabell",
    "Velge det sentralmålet som passer, og si hvorfor",
    "Finne variasjonsbredde, kvartiler og kvartilbredde",
    "Lage og lese boksplott, og bruke dem til å sammenlikne grupper",
    "Forutsi hva som skjer med tallene når alle verdiene endres likt"],
  inn: [
    { les: "Bilag 6: Fyrjournalen", av: "Gråskallen fyr, lørdag 20. juni 1959. Ført av fyrvokter Peder Holm", tekst: D`Vind NV, laber bris. Regatta fra Tangnes. Elleve seil rundet, klokkeslett:

      13.07 · 13.10 · 13.15 · 13.18 · 13.24 · 13.28 · 13.33 · 13.37 · 13.45 · 13.53 · 14.00

      Første båt «Havørn». Fra kl. 13.50 skodde, tåkelur i gang. Seilnummer på siste båt ikke lest.

      *I margen, med blyant:* «Kontrollert. Alle de andre tidene er i orden. K. S.»` },
    D`Elleve tall på en linje. De ser ikke ut til å si noe særlig. Slik er det med de fleste data: Først når du ordner dem, regner ut noen få nøkkeltall og tegner dem, begynner de å fortelle. I dette kapitlet lærer du å beskrive en bunke tall med to spørsmål: Hvor er midten? Og hvor spredt er de?`],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Sentralmål", ferd: ["m9-sentralmaal"], antall: [1, 1, 0, 1, 0], inn: [
      D`Et **sentralmål** er ett tall som skal stå for alle. Du kjenner tre fra før.

      - **Gjennomsnittet** er summen delt på antallet. Det er det hver ville fått hvis alt ble delt likt.
      - **Medianen** er tallet i midten når alle står i rekkefølge. Er det to i midten, tar du gjennomsnittet av dem.
      - **Typetallet** er verdien det er flest av.

      Fem personer har vært på kino 1, 2, 2, 3 og 12 ganger i år. Tenk deg at tallinja er en huske, og at hvert tall er et lodd. Gjennomsnittet er stedet der huska balanserer. Medianen er loddet i midten av rekka.`,
      { f: prikker([1, 2, 2, 3, 12], 0, 13, 1, { merk: [[2, "median 2", "gronn", -26], [4, "gjennomsnitt 4", "rod", 34]] }), t: "Ett lodd langt ute flytter balansepunktet. Det i midten blir stående." },
      D`Summen er 20, og $20:5=4$. Men ingen har vært på kino fire ganger, og fire av de fem har vært der sjeldnere. Gjennomsnittet er regnet riktig, og det forteller likevel ikke hva som er vanlig. Det gjør medianen.`,
      { regel: D`- Er tallene noenlunde jevnt fordelt, passer *gjennomsnittet*. Det bruker alle verdiene.
        - Er noen få tall svært store eller små, sier *medianen* mer om hva som er vanlig.
        - Kan verdiene ikke legges sammen (farger, merker, skostørrelser i butikken), bruker du *typetallet*.`, navn: "Hvilket passer?" },
      { eks: D`I 2025 var gjennomsnittslønna for heltidsansatte i Norge 64 650 kr i måneden. Medianen var 57 970 kr. Hvordan kan de være så forskjellige, og hvilken bør en avis bruke når den skal skrive om «vanlig lønn»? (Kilde: SSB, tabell 11418)`, los: [
        D`Medianen betyr at halvparten tjente mindre enn 57 970 kr, og halvparten mer.`,
        D`Noen få tjener svært mye og drar gjennomsnittet opp. Ingen tjener like langt *under*, for lønna kan ikke bli mindre enn null.`,
        D`Derfor tjener de fleste mindre enn gjennomsnittet. Skal avisa si noe om hva som er vanlig, bør den bruke medianen. Skal den regne ut hvor mye alle tjener til sammen, er det gjennomsnittet som duger.`] },
      D`### Når verdiene står i en tabell
      I en liten gjestehavn noterte de hvor mange båter som kom hver dag i juni (oppdiktede tall). En slik tabell kalles en **frekvenstabell**, og frekvensen er antall dager.`,
      { f: ark([["Båter", "Dager", "Produkt"], ["0", "4", "=A2*B2"], ["1", "7", "=A3*B3"], ["2", "9", "=A4*B4"], ["3", "6", "=A5*B5"], ["4", "3", "=A6*B6"], ["8", "1", "=A7*B7"], ["Sum", "=SUM(B2:B7)", "=SUM(C2:C7)"]], ["C8"]), t: "Kolonne C viser 0, 7, 18, 18, 12 og 8. Summene er 30 dager og 63 båter." },
      { eks: D`Finn gjennomsnitt, median og typetall for gjestehavna.`, los: [
        D`Gjennomsnitt: $\frac{63}{30}=2,1$ båter per dag. Vi deler på antall *dager*, ikke på antall rader.`,
        D`Median: Det er 30 dager, så midten ligger mellom dag 15 og 16 i sortert rekke. De første $4+7=11$ dagene har 0 eller 1. Dag 12 til 20 har 2. Medianen er 2.`,
        D`Typetallet er 2, for det er flest dager med to båter. (Det er *ikke* 9. Ni er frekvensen.)`] },
      { feil: D`Medianen av 7, 3, 9, 12, 4 er 9, for det står i midten.`, rett: D`Tallene må sorteres først: 3, 4, 7, 9, 12. Medianen er 7.` },
      { visste: D`En katt har i gjennomsnitt litt under fire bein, for noen har mistet et. Nesten alle katter har altså flere bein enn gjennomsnittet. Typetallet og medianen er fire.` }
    ], oppg: [
      O(1, D`Finn gjennomsnitt, median og typetall: 6, 2, 9, 2, 11.`, D`Gjennomsnitt $30:5=6$, median 6, typetall 2.`),
      O(2, D`Finn medianen av fyrjournalens klokkeslett. Hvorfor er det lettere å finne enn gjennomsnittet?`, D`13.28, det sjette av elleve. De står alt i rekkefølge, så du trenger bare å telle.`),
      O(2, D`Ti personer på en buss er i gjennomsnitt 20 år. En til på 42 år går på. Hva blir gjennomsnittet?`, D`$\frac{10\cdot 20+42}{11}=\frac{242}{11}=22$ år.`),
      O(3, D`Finn fem hele tall med gjennomsnitt 10, median 8 og typetall 7.`, D`For eksempel 7, 7, 8, 10, 18. Summen må være 50, to av dem må være 7, og det midterste 8.`),
      O(3, D`En gruppe på 20 personer har snittkarakter 4,2 og en på 30 personer har 3,7. Noen sier at snittet for alle er 3,95. Hva er galt, og hva er riktig?`, D`Gruppene er ikke like store. $\frac{20\cdot 4,2+30\cdot 3,7}{50}=\frac{195}{50}=3,9$.`),
      O(4, D`En bedrift har ni ansatte. Lederen tjener 140 000 kr i måneden, og de åtte andre mellom 38 000 og 46 000 kr. I en stillingsannonse skriver de «snittlønn over 50 000 kr». Kan det være sant? Er det greit?`, D`Ja, for eksempel $\frac{140\,000+8\cdot 42\,000}{9}\approx 52\,900$ kr. Det er sant, men misvisende, for ingen nyansatt kommer til å tjene det. Medianen ville ligget rundt 42 000 kr.`),
      O(4, D`Kan gjennomsnittet være mindre enn alle tallene unntatt ett? Kan det være mindre enn alle? Begrunn.`, D`Ja, for eksempel 0, 10, 10, 10 med gjennomsnitt 7,5. Det kan aldri være mindre enn alle, for da ville summen blitt for liten. Balansepunktet må ligge mellom loddene.`),
      O(5, D`Et fly har plass til 180. I år er gjennomsnittet 153 passasjerer. Selskapet sier at de kunne klart seg med et fly for 160. Hvilke tall ville du bedt om før du svarte?`, D`Fordelingen, ikke bare gjennomsnittet: medianen, det største tallet og hvor mange turer som hadde over 160. Er halvparten av turene helt fulle og resten halvtomme, må mange stå igjen på bakken med det lille flyet.`)
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Spredningsmål", ferd: ["m9-spredning"], antall: [1, 0, 1, 0, 0], inn: [
      D`To busser er notert med forsinkelse i minutter åtte dager på rad:`,
      { tab: [["Buss", "Forsinkelser, sortert", "Snitt"], ["Linje 1", "3, 4, 4, 5, 5, 5, 6, 8", "5"], ["Linje 2", "0, 0, 1, 2, 3, 8, 11, 15", "5"]] },
      D`Begge er i gjennomsnitt fem minutter for seine. Likevel er de helt ulike å være passasjer på. Linje 1 kan du planlegge etter. Linje 2 kan du ikke stole på. Forskjellen er **spredningen**, og et sentralmål sier ingenting om den.

      Det enkleste spredningsmålet er **variasjonsbredden**: det største tallet minus det minste. Linje 1 har $8-3=5$, linje 2 har $15-0=15$. Den er lett å finne, men den bruker bare de to ytterste tallene. Ett uvanlig tall er nok til å ødelegge den.

      ### Kvartilene
      Derfor finnes et mål som ser på midten i stedet. Medianen deler de sorterte tallene i to halvdeler. Del hver halvdel i to igjen, så har du fire like store deler.`,
      { regel: D`- **Nedre kvartil** ($Q_1$) er medianen i den nederste halvdelen.
        - **Øvre kvartil** ($Q_3$) er medianen i den øverste halvdelen.
        - **Kvartilbredden** er $Q_3-Q_1$. Der ligger den midterste halvdelen av tallene.

        Er det et oddetall med verdier, er ikke medianen selv med i noen av halvdelene.`, navn: "Kvartiler" },
      { eks: D`Finn kvartilbredden for de to busslinjene.`, los: [
        D`Linje 1: Nederste halvdel er 3, 4, 4, 5. $Q_1=4$. Øverste er 5, 5, 6, 8. $Q_3=5,5$. Kvartilbredden er 1,5 minutter.`,
        D`Linje 2: 0, 0, 1, 2 gir $Q_1=0,5$. 3, 8, 11, 15 gir $Q_3=9,5$. Kvartilbredden er 9 minutter.`,
        D`Den midterste halvdelen av dagene er altså seks ganger så spredt på linje 2.`] },
      { eks: D`Skriv om fyrjournalen til minutter etter den første båten: 0, 3, 8, 11, 17, 21, 26, 30, 38, 46, 53. Finn median, kvartiler, kvartilbredde og variasjonsbredde.`, los: [
        D`Elleve tall: Nummer seks er medianen, 21.`,
        D`Fem tall på hver side: 0, 3, **8**, 11, 17 og 26, 30, **38**, 46, 53. $Q_1=8$ og $Q_3=38$.`,
        D`Kvartilbredde: $38-8=30$ minutter. Variasjonsbredde: 53 minutter.`] },
      D`Med mange tall lar du en maskin gjøre det. I Python betyr **tall[:halv]** de første tallene i lista, så mange som **halv** sier. **tall[-halv:]** betyr de siste.`,
      { f: kode(["def median(l):", "    n = len(l)", "    if n % 2 == 1:", "        return l[n // 2]", "    return (l[n // 2 - 1] + l[n // 2]) / 2", "", "tall = sorted([0, 3, 8, 11, 17, 21, 26, 30, 38, 46, 53])", "halv = len(tall) // 2", "print(median(tall))", "print(median(tall[:halv]), median(tall[-halv:]))"], { ut: ["21", "8 38"] }), t: "Regneark har egne funksjoner for kvartiler. De kan gi litt andre svar, for det finnes flere måter å dele på når antallet ikke går opp." },
      D`### Når alle tallene endres likt
      Sett at bussens klokke går fem minutter feil, så alle forsinkelsene skulle vært fem minutter lengre. Da flytter gjennomsnittet, medianen og kvartilene seg fem minutter. Men *avstanden* mellom dem er den samme. Spredningen endres ikke når du legger til det samme tallet på alle.

      Ganger du alle med det samme tallet, for eksempel når du gjør minutter om til sekunder, ganges både sentralmålene og spredningsmålene.`,
      { feil: D`Kvartilbredden er stor, så tallene er store.`, rett: D`Spredning sier bare hvor langt det er mellom tallene. 1001, 1002 og 1003 er store og har liten spredning.` }
    ], oppg: [
      O(1, D`Finn variasjonsbredden og kvartilbredden: 2, 5, 6, 9, 10, 14, 15, 21.`, D`Variasjonsbredde 19. $Q_1=5,5$, $\;Q_3=14,5$, kvartilbredde 9.`),
      O(2, D`Finn medianen og kvartilene: 12, 7, 19, 8, 15, 10, 31.`, D`Sortert: 7, 8, 10, 12, 15, 19, 31. Median 12, $\;Q_1=8$, $\;Q_3=19$.`),
      O(2, D`I 2025 var nedre kvartil for månedslønna til heltidsansatte 47 850 kr, og øvre kvartil 72 500 kr (SSB, tabell 11418). Finn kvartilbredden, og forklar hva de tre tallene sier.`, D`24 650 kr. En firedel tjente under 47 850 kr, en firedel over 72 500 kr, og den midterste halvdelen lå mellom.`),
      O(3, D`Alle på en arbeidsplass får 1500 kr mer i måneden. Hva skjer med medianen, variasjonsbredden og kvartilbredden? Hva om alle i stedet får 4 % mer?`, D`1500 kr til alle: Medianen øker med 1500, spredningen er uendret. 4 % til alle: Alt ganges med 1,04, så forskjellene øker også med 4 %.`),
      O(3, D`Et sett har variasjonsbredde 0. Hva vet du om tallene? Hva om *kvartilbredden* er 0?`, D`Variasjonsbredde 0: Alle er like. Kvartilbredde 0: De fleste i midten er like, men de ytterste kan være noe annet, for eksempel 1, 5, 5, 5, 5, 5, 5, 40.`),
      O(4, D`Lag to sett med åtte tall som har samme median og samme variasjonsbredde, men der kvartilbredden er 2 i det ene og 16 i det andre.`, D`For eksempel 0, 9, 9, 10, 10, 11, 11, 20 (median 10, bredde 20, $Q_1=9$, $\;Q_3=11$) og 0, 2, 2, 10, 10, 18, 18, 20 ($Q_1=2$, $\;Q_3=18$).`),
      O(4, D`En kule ruller ned den samme rennen ti ganger, og to personer tar tiden med hver sin stoppeklokke. Den ene har stor spredning og riktig gjennomsnitt. Den andre har liten spredning, men alle tidene er 0,3 sekunder for lange. Hvem er best å bruke? Hvem er lettest å rette opp?`, D`Den andre er lettest å rette: Trekk fra 0,3 s på alle. Slik feil er *lik* hver gang. Den første gir riktig svar bare når du tar gjennomsnittet av mange målinger. En enkelt måling fra den første er lite verdt.`),
      O(5, D`Mål noe tretti ganger: hvor langt du kaster en ball av papir, eller hvor fort du fanger en linjal. Gjør det med venstre og høyre hånd. Finn median og kvartilbredde for begge. Er forskjellen mellom hendene stor sammenliknet med spredningen?`, D`Åpen oppgave. Er forskjellen mellom medianene mye mindre enn kvartilbredden, kan den fort være tilfeldig. Er den større, er det trolig en virkelig forskjell.`)
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Boksplott", ferd: ["m9-boksplott"], antall: [1, 0, 1, 1, 0], inn: [
      D`Fem tall er nok til å tegne et godt bilde av en stor bunke data: det minste, nedre kvartil, medianen, øvre kvartil og det største. Figuren kalles et **boksplott**. Her er fyrjournalen:`,
      { f: boks([["", [0, 8, 21, 38, 53], "bla"]], 0, 60, 10, { merk: true, enhet: "minutter etter første båt" }) },
      { regel: D`- Boksen går fra $Q_1$ til $Q_3$. Den er like bred som kvartilbredden og rommer den midterste halvdelen.
        - Streken i boksen er medianen.
        - Strekene ut til sidene går til det minste og det største tallet.
        - Hver av de fire delene har omtrent *en firedel av tallene*.`, navn: "Slik leser du et boksplott" },
      D`Det siste punktet er det folk oftest bommer på. En lang del betyr *ikke* mange tall. Den betyr at tallene ligger spredt. Er en del kort, ligger like mange tall tett sammen. I journalen er den venstre streken kortest: De første båtene kom tett, og etterpå ble det lengre mellom dem.`,
      { eks: D`Et vennelag trente på å fange en linjal. Så mange centimeter falt den: 14, 9, 22, 17, 11, 19, 12, 16, 25, 13. Lag boksplottet.`, f: boks([["", [9, 12, 15, 19, 25], "oransje"]], 5, 30, 5, { merk: true, enhet: "cm" }), los: [
        D`Sorter: 9, 11, 12, 13, 14, 16, 17, 19, 22, 25.`,
        D`Median: $\frac{14+16}{2}=15$. Nederste halvdel: 9, 11, **12**, 13, 14. Øverste: 16, 17, **19**, 22, 25.`,
        D`Fem tall: 9, 12, 15, 19, 25. Tegn en tallinje i riktige avstander, sett av de fem, og tegn boksen.`] },
      D`### Boksplott er best når du sammenlikner
      Skal du seile, betyr vinden alt. Her er middelvinden hver dag på Utsira fyr i juni og i oktober 2026:`,
      { f: boks([["Juni", [2.8, 5.1, 6.55, 8.8, 13.3], "gul"], ["Oktober", [3.2, 6.1, 9.6, 11.9, 17.4], "bla"]], 0, 20, 5, { enhet: "m/s" }), t: "Middelvind per døgn, Utsira fyr. Kilde: Meteorologisk institutt, yr.no." },
      { eks: D`Laber bris slutter ved 8 m/s. Hva sier figuren om sjansen for en rolig dag i de to månedene?`, los: [
        D`I juni er medianen 6,55 m/s. Mer enn halvparten av dagene hadde under 8 m/s.`,
        D`I oktober er medianen 9,6 m/s. Færre enn halvparten av dagene var under 8.`,
        D`Dessuten er boksen bredere i oktober ($11,9-6,1=5,8$ mot $8,8-5,1=3,7$), så været er vanskeligere å planlegge etter.`,
        D`Hva figuren *ikke* sier: hvilke dager det gjaldt, om det blåste mest om natta, og om 2026 var et vanlig år.`] },
      D`Før du sammenlikner to boksplott, bør du sjekke at de er tegnet over samme tallinje. Se så på medianene, og deretter på boksene. Overlapper boksene mye, er gruppene ganske like, selv om medianene er forskjellige.`,
      { feil: D`Den høyre delen av boksen er lengst, så der er det flest tall.`, rett: D`Det er like mange, en firedel. De ligger bare lenger fra hverandre.` },
      { tenk: D`Kan medianen ligge helt i kanten av boksen? Kan boksen mangle den ene streken ut til siden?`, svar: D`Ja. I 1, 5, 5, 5, 5, 9, 10, 12 er både $Q_1$ og medianen 5. Er det minste tallet lik $Q_1$, får boksen ingen strek til venstre. Det betyr at minst en firedel av tallene er like.` }
    ], oppg: [
      O(1, D`Lag boksplott av tallene 4, 6, 7, 10, 12, 15, 16, 20.`, D`Minst 4, $\;Q_1=6,5$, median 11, $\;Q_3=15,5$, størst 20.`),
      O(2, D`Hva er medianen, kvartilbredden og variasjonsbredden?`, D`Median 30, kvartilbredde $45-25=20$, variasjonsbredde $60-10=50$.`, { f: boks([["", [10, 25, 30, 45, 60], "gronn"]], 0, 70, 10), bred: false }),
      O(3, D`Boksplottene viser tiden to personer bruker på samme sudokutype, 40 ganger hver. Hvem er vanligvis raskest? Hvem har den beste enkelttiden? Omtrent hvor mange av tidene til A er under 8 minutter? Hvem ville du satset på hvis det gjelder å bli ferdig innen 14 minutter?`, D`B er vanligvis raskest (median 10 mot 11). A har den beste tiden (4 mot 7 minutter). Omtrent 10 av tidene til A er under 8, en firedel av 40. B har øvre kvartil 12 og klarer 14 minutter mer enn tre av fire ganger. A har øvre kvartil 15 og klarer det sjeldnere.`, { f: boks([["A", [4, 8, 11, 15, 22], "bla"], ["B", [7, 9, 10, 12, 18], "oransje"]], 0, 25, 5, { enhet: "minutter" }), bred: true }),
      O(3, D`Et boksplott viser svømmetidene til 48 personer. Nedre kvartil er 62 sekunder og øvre kvartil 80 sekunder. Omtrent hvor mange svømte på mellom 62 og 80 sekunder? Hvor mange brukte mer enn 80?`, D`Omtrent 24, den midterste halvdelen. Omtrent 12.`),
      O(4, D`Lag et tallsett med åtte tall som passer til boksplottet 2, 4, 9, 11, 20 (minst, nedre kvartil, median, øvre kvartil, størst). Finnes det flere?`, D`For eksempel 2, 4, 4, 8, 10, 10, 12, 20. Ja, mange. Boksplottet bestemmer ikke alle tallene.`),
      O(4, D`Fyrjournalen er tegnet med juryens klokke. Hvordan ville boksplottet sett ut hvis fyrvokteren hadde skrevet alle tidene ti minutter for sent? Hva ville vært likt?`, D`Hele figuren ville flyttet seg ti minutter langs tallinja. Boksen, strekene og alle bredder ville vært nøyaktig de samme. Derfor kan du ikke oppdage en slik feil ved å se på spredningen.`),
      O(5, D`To skoler vil vise at de har de beste resultatene. Den ene viser gjennomsnittet, den andre et boksplott. Hva kan skjules i et gjennomsnitt, og hva kan skjules i et boksplott? Lag et eksempel på hver.`, D`Gjennomsnittet skjuler spredningen: 3, 3, 3, 3 og 1, 1, 5, 5 er like. Boksplottet skjuler hvor mange som er målt, og om det er to klumper: 1, 1, 1, 1, 9, 9, 9, 9 får en boks fra 1 til 9, enda ingen ligger i midten.`)
    ] },
/* ---------------------------------------------------------------- 6D */
  { navn: "Test deg selv", inn: [
      D`Sentralmålet og spredningen svarer på hvert sitt spørsmål, og begge må være med når du skal velge. Her er et eksempel der det beste gjennomsnittet ikke alltid gir det beste valget.`,
      { eks: D`To merker batterier er prøvd ni ganger hver. Levetid i timer (oppdiktet):
        P: 18, 20, 21, 21, 22, 23, 23, 24, 26 og Q: 9, 14, 19, 24, 25, 27, 29, 30, 30. Hvilket bør du velge?`, f: boks([["P", [18, 20.5, 22, 23.5, 26], "bla"], ["Q", [9, 16.5, 25, 29.5, 30], "oransje"]], 5, 35, 5, { enhet: "timer" }), los: [
        D`P: gjennomsnitt $\frac{198}{9}=22$, median 22, kvartilbredde $23,5-20,5=3$.`,
        D`Q: gjennomsnitt $\frac{207}{9}=23$, median 25, kvartilbredde $29,5-16,5=13$.`,
        D`Q varer lengst både etter gjennomsnittet og medianen. Til en leke er det et godt valg.`,
        D`Til en hodelykt på fjellet er P bedre. Du kan regne med minst 18 timer, mens Q en gang ga opp etter 9. Svaret avhenger av hva som skjer hvis du er uheldig.`] },
      D`### Protokollen, linje 6
      Sand har skrevet i margen: *Alle de andre tidene er i orden.*

      Da må vi gjøre med de andre det juryen gjorde med «Terna». Starten gikk kl. 10.00, og fyret er 24 nautiske mil unna. Vi tar den første, den midterste og den siste båten. Vannlinjene står i resultatlista.`,
      { tab: [["Båt", "Tid til fyret", "Fart", "Skrogfart"], ["Nr. 1, 9,00 m", "187 min", "7,7 knop", "7,3 knop"], ["Nr. 6, 7,84 m", "208 min", "6,9 knop", "6,8 knop"], ["Nr. 11, 5,76 m", "240 min", "6,0 knop", "5,8 knop"]], t: "Farten er 24 nm delt på tiden. Skrogfarten er 2,43 ganger kvadratrota av vannlinja." },
      D`Alle tre er for raske. Den verste er ikke «Terna». Det er «Havørn», båten til regattasjefen. Skriv *holder ikke*.

      Har én båt en umulig tid, er det rimelig å mistenke båten. Har *alle* det, er det dumt å mistenke båtene. Da er det noe de har felles. En feil som er lik for alle, flytter hele rekka og rører ikke spredningen. Derfor så tidene så ryddige ut i journalen.

      Juryens feil er ikke at de regnet galt. De regnet bare på den ene båten de alt hadde bestemt seg for. En test som bare brukes på dem du mistenker, vil alltid finne noe å henge seg opp i. Hvis du vil vite om et resultat er uvanlig, må du vite hvordan de vanlige ser ut. Skriv i margen: *Let etter noe som gjelder alle elleve.*

      ### Før du begynner
      - Sorter før du finner median og kvartiler.
      - I en frekvenstabell deler du på summen av frekvensene.
      - Oddetall: Medianen er ikke med i noen av halvdelene.
      - Hver del av et boksplott har like mange tall, uansett bredde.`
    ], oppg: [
      O(1, D`Finn gjennomsnitt, median, typetall og variasjonsbredde: 5, 8, 8, 10, 14.`, D`9, 8, 8 og 9.`),
      O(1, D`Hvilket sentralmål bruker en skobutikk når den skal bestemme hvilken størrelse den må ha flest av?`, D`Typetallet.`),
      O(2, D`Terningen er kastet 20 ganger. Finn gjennomsnitt og median.`, D`Ganger du øyne med kast og legger sammen, får du 73. $73:20=3,65$. Kast 10 og 11 i sortert rekke er begge 4, så medianen er 4.`, { f: tabell([["Øyne", "1", "2", "3", "4", "5", "6"], ["Kast", "2", "3", "4", "5", "3", "3"]]), bred: true }),
      O(2, D`Finn kvartilbredden: 3, 4, 8, 9, 13, 15, 16, 22, 40.`, D`Median 13. $Q_1=\frac{4+8}{2}=6$, $\;Q_3=\frac{16+22}{2}=19$. Kvartilbredde 13.`),
      O(3, D`Du har 4,5 i snitt på fire prøver. Hva må du få på den femte for at snittet skal bli 4,6? Kan snittet bli 5?`, D`$5\cdot 4,6-18=5$. For 5 i snitt må du få $25-18=7$, og det går ikke.`),
      O(3, D`Skriv om fyrjournalen til minutter etter start kl. 10.00. Finn median og kvartilbredde uten å regne på nytt.`, D`Første båt er 187 minutter etter start. Medianen er $187+21=208$. Kvartilbredden er fortsatt 30.`),
      O(4, D`En avis skriver: «Halvparten av norske heltidsansatte tjener mindre enn medianlønna. Skandale!» Hva er galt med overskriften?`, D`Slik er det alltid. Medianen er *definert* som tallet med halvparten på hver side. Det sier ingenting om lønna er høy eller lav, eller om forskjellene er store.`),
      O(4, D`Et sett med 11 tall har median 20. Så blir det største tallet strøket. Kan medianen bli større? Kan den bli mindre? Kan den være uendret?`, D`Den kan ikke bli større. Med ti tall er medianen gjennomsnittet av nummer 5 og 6 i den gamle rekka. Nummer 6 var 20, og nummer 5 er 20 eller mindre. Den blir altså mindre eller uendret.`),
      O(5, D`Finn et datasett som gjelder stedet der du bor, hos SSB, Yr eller kommunen. Lag boksplott for to grupper eller to år, og skriv fem setninger om det: to om midten, to om spredningen og en om hva figuren ikke viser.`, D`Åpen oppgave. Ta med kilde, år og hvor mange tall det er. Den siste setningen er den viktigste.`)
    ] }
  ],
  samf: NAVNEBOKS(),
  sam: [
    D`Gjennomsnittet er summen delt på antallet. Medianen er tallet i midten når alt er sortert. Typetallet er det det er flest av.`,
    D`Noen få svært store eller små tall flytter gjennomsnittet mye og medianen lite.`,
    D`Variasjonsbredden er størst minus minst. Kvartilbredden er $Q_3-Q_1$ og viser den midterste halvdelen.`,
    D`Et boksplott viser fem tall. Hver av de fire delene har omtrent en firedel av verdiene.`,
    D`Legger du det samme til alle tallene, flytter midten seg, men spredningen er uendret.`,
    D`En feil som er lik i alle målingene, kan ikke ses på spredningen.`] }
]];
}
