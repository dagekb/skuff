/* Matte 8, kapittel 3: Faktorer og brøk. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
const prikker = (l, s = 17) => { let x = 10, u = ""; const H = Math.max(...l.map(q => q[1])) * s; l.forEach(([b, h, t, f]) => { for (let i = 0; i < b; i++) for (let j = 0; j < h; j++) u += C(x + (i + .5) * s, 6 + H - (j + .5) * s, 5.6, f || "bla", { w: 1.4 }); u += F.tx(x + b * s / 2, H + 30, t, { s: 15 }); x += b * s + 30; }); return svg(x - 18, H + 40, u, "Prikker lagt i rektangler", Math.min(560, (x - 18) * 1.15)); };
// To tall som to overlappende ringer med primfaktorene i
const ringer = (a, b, va, fe, vb) => svg(380, 172, C(140, 92, 74, "bla", { o: .2 }) + C(240, 92, 74, "oransje", { o: .2 }) + F.tx(60, 22, a, { s: 19, f: "bla" }) + F.tx(320, 22, b, { s: 19, f: "oransje" }) + va.map((t, i) => F.tx(104, 98 + (i - (va.length - 1) / 2) * 27, t, { s: 19 })).join("") + fe.map((t, i) => F.tx(190, 98 + (i - (fe.length - 1) / 2) * 27, t, { s: 19 })).join("") + vb.map((t, i) => F.tx(276, 98 + (i - (vb.length - 1) / 2) * 27, t, { s: 19 })).join(""), `Primfaktorene i ${a} og ${b}. Felles: ${fe.join(", ")}`, 430);
// En stripe delt i n like deler der noen er fylt
const brokstripe = (l, { b = 400, h = 30 } = {}) => { let y = 4, u = ""; l.forEach(([t, n, f, navn]) => { const w = (b - 70) / n; for (let i = 0; i < n; i++) u += R(4 + i * w, y, w, h, i < t ? f : "none", { o: .38, w: 1.6 }); u += F.tx(b - 34, y + h / 2 + 6, navn || t + "/" + n, { s: 17 }); y += h + 10; }); return svg(b, y - 4, u, "Striper delt i like store deler", 460); };
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Faktorer og brøk", laer: [
    "Dele et tall opp i primtall, og vite når du er ferdig",
    "Finne største felles faktor og minste felles multiplum, og se hvilken av dem en situasjon trenger",
    "Regne med alle fire regneartene med brøk, og forklare hvorfor reglene virker",
    "Bruke primfaktorene til å forkorte og til å finne den minste fellesnevneren"],
  inn: [D`I uke 7 krangler gjengen om gulvet. Runa vil ha scene. Marte vil ha verksted. Idris vil ha en kafé som tjener penger, og Jonatan vil ha et sted der det er stille. Alle vil ha mest.

    Runa legger fram et kompromiss og måler det opp med tape. «Verkstedet får en tredel. Scenen får en firedel. Kafeen får en sjettedel, og den stille sonen en åttedel. Det som er igjen, blir gang og lager.» Jonatan spør det han alltid spør om. Hvordan vet hun at det er noe igjen?

    For å svare må de kunne legge sammen brøker med fire ulike nevnere, og da lønner det seg å vite hva tallene er bygget av.`],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "Primtallsfaktorisering", ferd: ["m8-primfaktor"], antall: [1, 1, 1, 0, 0], inn: [
      D`Tolv stoler kan stå i rader på flere måter: $3\cdot 4$, $2\cdot 6$ eller $1\cdot 12$. Med sju stoler finnes bare én lang rad. Tall som ganges sammen, heter **faktorer**. 12 har faktorene 1, 2, 3, 4, 6 og 12, mens 7 bare har 1 og 7.

      Et tall som har **nøyaktig to** faktorer, 1 og seg selv, er et **primtall**. De første er 2, 3, 5, 7, 11, 13, 17 og 19. Tallet 1 er ikke med, for det har bare én faktor. Tall med flere enn to faktorer kalles sammensatte.`,
      { f: prikker([[4, 3, "3 · 4"], [6, 2, "2 · 6"], [7, 1, "7 går bare slik", "oransje"]]), t: "12 stoler kan danne rektangler. 7 stoler kan bare stå på én rad." },
      D`### Å dele til det stopper
      Alle hele tall over 1 er enten primtall eller kan skrives som primtall ganget sammen. Å finne dem heter å **primtallsfaktorisere**. Du deler så lenge det går, og et **faktortre** holder orden på delene. Når alle grenene ender i primtall, er du ferdig.`,
      { rad: [{ f: tre([60, 2, [30, 2, [15, 3, 5]]]), t: "60 delt med det minste primtallet hver gang" }, { f: tre([60, [6, 2, 3], [10, 2, 5]]), t: "60 delt i 6 og 10 først" }], t: "Ulike trær, samme primtall: 2, 2, 3 og 5." },
      D`De to trærne ser forskjellige ut, men ringene nederst er de samme. Slik er det for alle tall. Et tall har bare **én** primtallsfaktorisering når du ser bort fra rekkefølgen. Den er tallets oppskrift. Det er også grunnen til at man har blitt enige om at 1 ikke er et primtall: Hvis det var det, kunne du slenge på så mange enere du ville, og oppskriften ville ikke lenger vært entydig.`,
      { eks: D`Primtallsfaktoriser arealet av gulvet, 432.`, los: [
        D`Vi vet at $432=24\cdot 18$. Da kan vi faktorisere de to tallene hver for seg.`,
        D`$24=2\cdot 2\cdot 2\cdot 3=2^3\cdot 3$ og $18=2\cdot 3\cdot 3=2\cdot 3^2$.`,
        { t: D`Samlet: $432=2^3\cdot 3\cdot 2\cdot 3^2=2^4\cdot 3^3$. Kontroll: $16\cdot 27=432$.`, f: tre([432, [24, 2, [12, 2, [6, 2, 3]]], [18, 2, [9, 3, 3]]], { w: 42 }) }] },
      { tab: [["Går opp når", "Eksempel: 432"], ["2: siste siffer er et partall", "2 er et partall. Ja"], ["3: 3 går opp i summen av sifrene", "$4+3+2=9$. Ja"], ["5: siste siffer er 0 eller 5", "Nei"], ["9: 9 går opp i summen av sifrene", "$4+3+2=9$. Ja"]], t: "Snarveier når du leter etter faktorer." },
      D`### Hvorfor virker regelen for 3?
      Skriv 432 som $4\cdot 100+3\cdot 10+2$. Nå er 100 én mer enn 99, og 10 én mer enn 9:

      $$432=4\cdot 99+3\cdot 9+(4+3+2)$$

      De to første leddene kan alltid deles på 3 (og på 9), for det kan 99 og 9. Derfor avgjør bare det siste, og det er summen av sifrene. Med andre sifre blir regnestykket det samme.`,
      { regel: D`Å **primtallsfaktorisere** er å skrive et tall som et produkt av bare primtall:

        $$60=2\cdot 2\cdot 3\cdot 5=2^2\cdot 3\cdot 5$$

        Du kan starte hvor du vil. Primtallene blir de samme.`, navn: "Primtallsfaktorisering" },
      { eks: D`Er 239 et primtall?`, los: [
        D`Vi må prøve om noe primtall går opp. 239 er et oddetall, siste siffer er 9, og $2+3+9=14$. Da er 2, 3 og 5 ute.`,
        D`7: $7\cdot 34=238$, nei. 11: $11\cdot 21=231$, nei. 13: $13\cdot 18=234$, nei.`,
        D`Kan vi stoppe her? Neste primtall er 17, og $17\cdot 17=289$ er for stort. Skulle 17 vært en faktor, måtte den andre faktoren vært mindre enn 17, og alle de er prøvd.`,
        D`Altså er 239 et primtall. Du trenger bare prøve opp til kvadratroten av tallet, her $\sqrt{239}\approx 15,5$.`] },
      { feil: D`$36=4\cdot 9$, så primfaktorene i 36 er 4 og 9.`, rett: D`Regnestykket er riktig, men 4 og 9 er ikke primtall. Fortsett: $36=2\cdot 2\cdot 3\cdot 3=2^2\cdot 3^2$. Kontroller alltid at hver faktor bare kan deles på 1 og seg selv.` },
      D`### Idris angriper stolpen
      Kanskje tallene på stolpen skjuler primtall? Idris tar dem for seg ett for ett: $956=2^2\cdot 239$, $1056=2^5\cdot 3\cdot 11$, $824=2^3\cdot 103$, $160=2^5\cdot 5$. Han holder på en hel kveld. Det eneste han finner, er at nesten alle er partall. 0 kan ikke faktoriseres i det hele tatt.

      «Blindvei», skriver han i boka si. Det er ikke bortkastet. Nå vet de én ting tallene *ikke* er.`
    ], oppg: [
      O(1, D`Hvilke av tallene er primtall? $\;1$, $\;2$, $\;9$, $\;11$, $\;15$, $\;23$, $\;27$, $\;31$`, D`2, 11, 23 og 31.`),
      O(1, abc(D`Primtallsfaktoriser.`, "20", "42", "54"), svar(D`$2^2\cdot 5$`, D`$2\cdot 3\cdot 7$`, D`$2\cdot 3^3$`)),
      O(2, D`Faktortreet er ikke ferdig. Hvilke tall skal stå på de tomme plassene A, B og C?`, D`A er 21 ($84:4$), B er 2 ($4=2\cdot 2$) og C er 3 ($21=7\cdot 3$).`, { f: svg(250, 176, L(125, 34, 70, 66) + L(125, 34, 180, 66) + L(62, 88, 40, 122) + L(68, 88, 92, 122) + L(177, 88, 158, 122) + L(184, 88, 208, 122) + F.tx(125, 28, "84", { s: 19 }) + F.tx(65, 84, "4", { s: 19 }) + F.tx(181, 84, "A", { s: 19, f: "rod" }) + [["B", 38, "rod"], ["2", 94, "gronn"], ["7", 156, "gronn"], ["C", 210, "rod"]].map(([t, x, f]) => C(x, 138, 16, f, { o: .16 }) + F.tx(x, 144, t, { s: 17, f })).join(""), "Faktortre for 84 med tre tomme plasser", 270) }),
      O(2, D`Bruk snarveiene, ikke kalkulator: Hvilke av tallene 2, 3, 5 og 9 går opp i 7245? Hva med 6408?`, D`7245: summen av sifrene er 18, så 3 og 9 går opp. Siste siffer er 5, så 5 går opp. 2 går ikke opp. 6408: 2, 3 og 9 går opp (summen er 18), men ikke 5.`),
      O(3, D`$n=2^3\cdot 3\cdot 5^2$. Hvor stort er $n$? Er $n$ delelig med 15? Med 16? Svar på de to siste uten å regne ut $n$.`, D`$n=8\cdot 3\cdot 25=600$. Delelig med 15, ja, for $15=3\cdot 5$ og begge er med. Delelig med 16, nei, for $16=2^4$, og $n$ har bare tre toere.`),
      O(3, D`Er 221 et primtall? Vis hva du prøvde.`, D`Nei. 2, 3, 5, 7 og 11 går ikke opp, men $13\cdot 17=221$. Du må prøve opp til $\sqrt{221}\approx 14,9$, altså til og med 13.`),
      O(4, D`Hvor mange faktorer har $36=2^2\cdot 3^2$? Finn dem ved å velge hvor mange toere (0, 1 eller 2) og hvor mange treere du tar med. Bruk samme idé på 432.`, D`Tre valg for toerne og tre for treerne gir $3\cdot 3=9$ faktorer: 1, 2, 3, 4, 6, 9, 12, 18 og 36. $432=2^4\cdot 3^3$ gir $5\cdot 4=20$ faktorer.`),
      O(4, D`Et tall har et oddetall antall faktorer. Hva slags tall er det? Undersøk tallene fra 1 til 25, og forklar hvorfor.`, D`Kvadrattallene: 1, 4, 9, 16 og 25. Faktorer kommer i par, som 3 og 8 i 24. I et kvadrattall er det ett par der begge er like, som 4 og 4 i 16, og da telles tallet bare én gang.`),
      O(5, D`Ta et tresifret tall og skriv det to ganger etter hverandre, for eksempel 257 257. Forklar hvorfor det nye tallet alltid kan deles på 7, 11 og 13.`, D`$257\,257=257\cdot 1000+257=257\cdot 1001$, og $1001=7\cdot 11\cdot 13$. Slik blir det med alle tresifrede tall.`),
      O(5, D`Tenk deg at du ganger sammen alle primtallene opp til 13 og legger til 1: $2\cdot 3\cdot 5\cdot 7\cdot 11\cdot 13+1=30\,031$. Kan 2, 3, 5, 7, 11 eller 13 gå opp i dette tallet? Hva forteller det om påstanden «13 er det største primtallet»?`, D`Nei. Deler du på et av dem, blir det alltid 1 til rest. Men 30 031 må ha *en* primfaktor, og den må være større enn 13. ($30\,031=59\cdot 509$.) Det samme trikset virker uansett hvor mange primtall du starter med. Derfor finnes det ikke noe største primtall. Det viste Euklid for over 2200 år siden.`)
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Største felles faktor og minste felles multiplum", ferd: ["m8-sffmfm"], antall: [1, 1, 1, 1, 0], inn: [
      D`Runa vil tegne et rutenett på gulvet, så det blir lett å måle opp soner. Rutene skal være kvadrater, alle like store, og de må gå opp både langs siden på 24 m og langs siden på 18 m. Hvor store kan de være?

      1 m går. 2 m går. 3 m går. 4 m går opp i 24, men ikke i 18. Siden i ruta må være en faktor i *begge* tallene.`,
      { f: hall({ soner: false, rute: 6 }), t: "Den største ruta som går opp, er 6 m x 6 m. Det blir tolv ruter." },
      D`Faktorene i 24 er 1, 2, 3, 4, 6, 8, 12 og 24. Faktorene i 18 er 1, 2, 3, 6, 9 og 18. Felles er 1, 2, 3 og 6. Den største er 6, og den kalles **største felles faktor**, forkortet **sff**.

      ### Når to rytmer møtes
      Bandet øver hver fjerde dag. Verkstedet har åpent hver sjette dag. I dag er det begge deler, og ingen hørte et ord. Når skjer det igjen?

      Bandet: om 4, 8, **12**, 16, 20, **24** dager. Verkstedet: om 6, **12**, 18, **24** dager. Første treff er om 12 dager. Tallene i en gangetabell heter **multipler**, og 12 er **minste felles multiplum**, **mfm**, av 4 og 6.`,
      { f: linje(0, 25, { steg: 1, vis: 4, hopp: [0, 1, 2, 3, 4, 5].map(i => [4 * i, 4 * i + 4, "", "bla"]), merk: [0, 6, 12, 18, 24].map(v => [v, "oransje"]), b: 460, alt: "Tallinje der hopp på fire og prikker for hver sjette møtes på 12 og 24" }), t: "Blå hopp: bandet. Oransje prikker: verkstedet. De treffer samme dag etter 12 og 24 dager." },
      D`### Med primfaktorer
      For små tall går det greit å skrive lister. For 84 og 360 blir de lange. Da er det bedre å se på hva tallene er bygget av.`,
      { eks: D`Finn sff og mfm for 24 og 18 med primfaktorer.`, los: [
        { t: D`$24=2\cdot 2\cdot 2\cdot 3$ og $18=2\cdot 3\cdot 3$. Legg faktorene i to ringer, med de felles i midten.`, f: ringer("24", "18", ["2", "2"], ["2", "3"], ["3"]) },
        D`**sff** er det de har felles: $2\cdot 3=6$.`,
        D`**mfm** må ha plass til begge tallene. Gang alt i figuren én gang: $2\cdot 2\cdot 2\cdot 3\cdot 3=72$.`,
        D`Kontroll: $72:24=3$ og $72:18=4$. Begge går opp, og 3 og 4 har ingen felles faktor, så det finnes ikke noe mindre.`] },
      D`Legg merke til en ting til: $6\cdot 72=432$, og $24\cdot 18=432$. Det er ikke tilfeldig, og du kan se det i ringene. Ganger du 24 med 18, tar du med de felles faktorene to ganger. mfm tar dem med én gang, og sff er de som manglet.`,
      { regel: D`Skriv tallene som primfaktorer.

        - **sff** får med det som er *felles*: den laveste potensen av hvert primtall som er i begge.
        - **mfm** får med *nok* til begge: den høyeste potensen av hvert primtall som er i minst ett av dem.
        - For to tall $a$ og $b$ er sff ganget med mfm alltid lik $a\cdot b$.`, navn: "sff og mfm" },
      { tab: [["sff passer når …", "mfm passer når …"], ["noe skal deles opp i like deler", "noe gjentas til det passer sammen"], ["du vil ha den største biten uten rest", "du vil vite når det skjer samtidig igjen"], ["svaret er høyst så stort som det minste tallet", "svaret er minst så stort som det største tallet"]], t: "Spør først: Skal svaret være mindre eller større enn tallene?" },
      { eks: D`Pølser selges i pakker på 8 og lomper i pakker på 10. Hvor mange pakker av hver må kafeen kjøpe for å få like mange?`, los: [
        D`Antallet må være med i både 8-gangen og 10-gangen, og det skal gjentas. Altså mfm.`,
        D`$8=2^3$ og $10=2\cdot 5$. Den høyeste potensen av hver er $2^3$ og $5$: $\text{mfm}=8\cdot 5=40$.`,
        D`$40:8=5$ pakker pølser og $40:10=4$ pakker lomper.`] },
      { feil: D`Minste felles multiplum av 6 og 8 er $6\cdot 8=48$.`, rett: D`48 er et *felles* multiplum, men ikke det *minste*. 6 og 8 har en toer felles, og i 48 er den tatt med to ganger. $6=2\cdot 3$ og $8=2^3$ gir $2^3\cdot 3=24$. Produktet er bare riktig når tallene ikke har noen felles faktor, som 4 og 9.` },
      { tenk: D`Hva er sff av 7 og 28? Hva er mfm? Hva gjelder alltid når det ene tallet går opp i det andre?`, svar: D`sff er 7 og mfm er 28. Når det minste tallet går opp i det største, er sff det minste tallet og mfm det største.` }
    ], oppg: [
      O(1, abc(D`Finn største felles faktor.`, "12 og 20", "15 og 45", "8 og 9"), svar("4", "15", "1")),
      O(1, abc(D`Finn minste felles multiplum.`, "3 og 5", "4 og 10", "6 og 12"), svar("15", "20", "12")),
      O(2, D`Bruk primfaktorer, og finn både sff og mfm for 36 og 60.`, D`$36=2^2\cdot 3^2$ og $60=2^2\cdot 3\cdot 5$. sff er $2^2\cdot 3=12$, og mfm er $2^2\cdot 3^2\cdot 5=180$.`),
      O(2, abc(D`Trenger du sff eller mfm? Du skal ikke regne.`, "To klokker slår hvert 8. og hvert 14. minutt. Når slår de samtidig igjen?", "30 boller og 24 kaker skal fordeles på like fat uten rester. Hvor mange fat kan det høyst bli?", "Fliser på 20 cm og 25 cm legges i to rader. Når blir skjøtene rett over hverandre?"), svar("mfm", "sff", "mfm")),
      O(3, D`En buss går hvert 12. minutt og en annen hvert 15. minutt. De går samtidig klokka 15.00. Når skjer det igjen? På bussen sitter en som har 42 epler og 63 plommer og vil dele dem i flest mulig like poser. Hvor mange poser blir det, og hva er i hver?`, D`mfm av 12 og 15 er 60, så det skjer klokka 16.00. sff av 42 og 63 er 21, så det blir 21 poser med 2 epler og 3 plommer i hver.`),
      O(3, D`To tall har sff 4 og mfm 60. Det ene er 12. Hva er det andre?`, D`Produktet av tallene er $4\cdot 60=240$, så det andre er $240:12=20$.`),
      O(4, D`Tre lamper blinker hvert 6., 8. og 9. sekund. De blinker samtidig nå. Hvor mange ganger til blinker alle tre samtidig i løpet av en time?`, D`$6=2\cdot 3$, $8=2^3$ og $9=3^2$, så mfm er $2^3\cdot 3^2=72$ sekunder. $3600:72=50$ ganger.`),
      O(4, D`Finn to tall mellom 20 og 50 som har sff 12. Finnes det flere par? Forklar hvordan du er sikker på at du har alle.`, D`Begge må være i 12-gangen: 24, 36 eller 48. 24 og 36 har sff 12. 36 og 48 har også sff 12. 24 og 48 har sff 24, så det paret faller ut. Det er altså to par.`),
      O(5, D`Slik kan du finne sff uten primfaktorer: Klipp det største kvadratet du kan av rektangelet, og gjenta med resten til det ikke er noe igjen. Figuren viser 24 x 18. Prøv metoden med 84 og 60, og skriv hvor stort det siste kvadratet blir. Hvorfor er det siste kvadratet sff?`, D`$84-60=24$, $\;60-24-24=12$, $\;24-12-12=0$. Siste kvadrat er 12, og sff er 12. En felles faktor i to tall går også opp i differansen mellom dem. Derfor er alle felles faktorer med hele veien ned, og det siste kvadratet går opp i alle de andre. (Metoden kalles Euklids algoritme.)`, { f: svg(290, 206, R(6, 6, 180, 180, "bla") + [0, 1, 2].map(i => R(186, 6 + i * 60, 60, 60, "oransje")).join("") + F.tx(96, 102, "18 x 18", { s: 18 }) + [0, 1, 2].map(i => F.tx(216, 42 + i * 60, "6 x 6", { s: 16 })).join("") + F.tx(126, 203, "24", { s: 16, f: "rod" }) + F.tx(266, 102, "18", { s: 16, f: "rod" }), "Et rektangel på 24 ganger 18 delt i ett kvadrat på 18 og tre kvadrater på 6", 330) }),
      O(5, D`Kikader av noen arter kommer opp av bakken bare hvert 13. eller hvert 17. år. Tenk deg en fiende som har gode år hvert 4. år. Hvor ofte faller de gode årene sammen med kikadeår på 12, 13 og 17 år? Hvorfor kan primtall være lurt for kikadene?`, D`12 og 4: hvert 12. år, altså hver eneste gang. 13 og 4: hvert 52. år. 17 og 4: hvert 68. år. Et primtall har ingen felles faktor med kortere rytmer, så mfm blir så stor som mulig. (Forskere har foreslått dette som forklaring, men det er ikke bevist.)`)
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "Regne med brøk", ferd: ["m8-brok"], antall: [1, 0, 1, 1, 0], inn: [
      D`Nå kan vi svare Jonatan. Planen til Runa er $\frac{1}{3}+\frac{1}{4}+\frac{1}{6}+\frac{1}{8}$ av gulvet. En tredel og en firedel kan ikke telles sammen direkte, for delene er ulike i størrelse. Det er som å legge sammen 3 euro og 4 kroner og få 7 av noe.

      Vi må dele gulvet i biter som passer for alle. Tallet må være i gangetabellen til 3, 4, 6 og 8. mfm av dem er 24.`,
      { f: brokstripe([[8, 24, "bla", "1/3"], [6, 24, "oransje", "1/4"], [4, 24, "gronn", "1/6"], [3, 24, "lilla", "1/8"]]), t: "Alle fire brøkene målt i 24-deler: 8, 6, 4 og 3 biter." },
      { eks: D`Hvor stor del av gulvet er brukt, og hvor mange kvadratmeter er igjen til gang og lager?`, los: [
        D`Utvid til 24-deler: $\frac{1}{3}+\frac{1}{4}+\frac{1}{6}+\frac{1}{8}=\frac{8}{24}+\frac{6}{24}+\frac{4}{24}+\frac{3}{24}=\frac{21}{24}$.`,
        D`Forkort med 3: $\frac{21}{24}=\frac{7}{8}$. Det er mindre enn 1, så planen får plass.`,
        D`Igjen er $1-\frac{7}{8}=\frac{1}{8}$.`,
        D`$\frac{1}{8}$ av 432 er $432:8=54$. Det er altså 54 m² igjen.`] },
      { f: hall({ areal: true }), t: "Soneplanen fra uke 7. Kontroll: 144 + 108 + 72 + 54 + 54 = 432." },
      { regel: D`**Pluss og minus:** Finn en fellesnevner, utvid, og regn med tellerne. Nevneren blir stående, for den forteller bare hvor store delene er.

        $$\frac{a}{c}+\frac{b}{c}=\frac{a+b}{c}$$`, navn: "Legge sammen og trekke fra" },
      D`### Å gange er å ta en del av en del
      $\frac{2}{3}$ av scenen skal males svart, og av det svarte skal $\frac{4}{5}$ ha to strøk. Hvor stor del av scenen får to strøk? Vi deler et rektangel i 3 rader og 5 kolonner. Da er det 15 like ruter, og 8 av dem er med:`,
      { f: (() => { let u = ""; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) u += R(60 + i * 42, 30 + j * 34, 42, 34, i < 4 && j < 2 ? "bla" : j < 2 || i < 4 ? "gul" : "none", { o: i < 4 && j < 2 ? .5 : .2, w: 1.6 }); return svg(290, 140, u + F.tx(144, 20, "4/5", { s: 17, f: "rod" }) + F.tx(34, 70, "2/3", { s: 17, f: "gronn" }), "Et rektangel med 15 ruter der 8 er fylt", 330); })(), t: D`$\frac{2}{3}\cdot\frac{4}{5}=\frac{2\cdot 4}{3\cdot 5}=\frac{8}{15}$` },
      { regel: D`**Gange:** Teller ganger teller, nevner ganger nevner.

        $$\frac{a}{b}\cdot\frac{c}{d}=\frac{a\cdot c}{b\cdot d}$$`, navn: "Gange brøker" },
      D`### Hvorfor snur vi når vi deler?
      Å dele er å spørre: Hvor mange ganger får jeg plass til den? $3:\frac{1}{2}$ er antall halve i 3, og det er 6.

      Hva med $\frac{3}{4}:\frac{2}{5}$? Gjør begge om til samme nevner: $\frac{15}{20}:\frac{8}{20}$. Nå er alle bitene like store, og da er spørsmålet bare hvor mange ganger 8 biter får plass i 15 biter. Svaret er $15:8=\frac{15}{8}$. Nevneren forsvant.

      Se hvor 15 og 8 kom fra: $15=3\cdot 5$ og $8=4\cdot 2$. Det er nøyaktig det du får av $\frac{3}{4}\cdot\frac{5}{2}$. Å snu den siste brøken er altså en snarvei forbi fellesnevneren.`,
      { regel: D`**Dele:** Snu den *siste* brøken, og gang.

        $$\frac{a}{b}:\frac{c}{d}=\frac{a}{b}\cdot\frac{d}{c}$$`, navn: "Dele brøker" },
      { eks: D`Kafeen har 9 liter saft og glass som tar $\frac{3}{10}$ liter. Hvor mange glass blir det? Hvor mange blir det hvis hvert glass bare fylles $\frac{2}{3}$?`, los: [
        D`$9:\frac{3}{10}=9\cdot\frac{10}{3}=\frac{90}{3}=30$ glass.`,
        D`I et glass som er fylt $\frac{2}{3}$, er det $\frac{2}{3}\cdot\frac{3}{10}=\frac{6}{30}=\frac{1}{5}$ liter.`,
        D`$9:\frac{1}{5}=9\cdot 5=45$ glass.`,
        D`Rimelig? Mindre i hvert glass skal gi flere glass. Å dele på en brøk under 1 gir alltid et *større* tall enn du startet med.`] },
      { feil: D`$\frac{1}{2}+\frac{1}{3}=\frac{2}{5}$`, rett: D`$\frac{2}{5}$ er mindre enn $\frac{1}{2}$. Summen kan ikke være mindre enn det ene leddet. Nevnerne skal ikke legges sammen: $\frac{3}{6}+\frac{2}{6}=\frac{5}{6}$.` },
      D`Blandede tall, som $2\frac{1}{2}$, gjør du om til én brøk før du ganger eller deler: $2\frac{1}{2}=\frac{5}{2}$. Og rekkefølgen er som ellers. Gange og dele går foran pluss og minus.`,
      { eks: D`Regn ut $\frac{1}{2}+\frac{1}{3}\cdot\frac{3}{4}$.`, los: [
        D`Gange først: $\frac{1}{3}\cdot\frac{3}{4}=\frac{3}{12}=\frac{1}{4}$.`,
        D`$\frac{1}{2}+\frac{1}{4}=\frac{2}{4}+\frac{1}{4}=\frac{3}{4}$.`] }
    ], oppg: [
      O(1, abc(D`Regn ut.`, D`$\frac{2}{7}+\frac{3}{7}$`, D`$\frac{1}{2}+\frac{1}{4}$`, D`$\frac{5}{6}-\frac{1}{3}$`), svar(D`$\frac{5}{7}$`, D`$\frac{3}{4}$`, D`$\frac{3}{6}=\frac{1}{2}$`)),
      O(1, abc(D`Regn ut.`, D`$\frac{1}{2}\cdot\frac{3}{5}$`, D`$4:\frac{1}{3}$`, D`$\frac{2}{3}\cdot 6$`), svar(D`$\frac{3}{10}$`, "12", "4")),
      O(2, abc(D`Regn ut, og forkort svaret.`, D`$\frac{3}{4}+\frac{5}{6}$`, D`$\frac{4}{9}\cdot\frac{3}{8}$`, D`$\frac{5}{6}:\frac{5}{3}$`), svar(D`$\frac{9}{12}+\frac{10}{12}=\frac{19}{12}$`, D`$\frac{12}{72}=\frac{1}{6}$`, D`$\frac{5}{6}\cdot\frac{3}{5}=\frac{1}{2}$`)),
      O(2, D`Verkstedet er $\frac{1}{3}$ av hallen. $\frac{1}{4}$ av verkstedet skal ha en trebenk. Hvor stor del av hele hallen er det, og hvor mange kvadratmeter?`, D`$\frac{1}{4}\cdot\frac{1}{3}=\frac{1}{12}$ av hallen. $432:12=36$ m². (Eller $144:4=36$.)`),
      O(3, abc(D`Regn ut.`, D`$2\frac{1}{4}-1\frac{2}{3}$`, D`$1\frac{1}{2}\cdot 2\frac{2}{3}$`, D`$\frac{3}{4}-\frac{1}{2}:\frac{4}{3}$`), svar(D`$\frac{27}{12}-\frac{20}{12}=\frac{7}{12}$`, D`$\frac{3}{2}\cdot\frac{8}{3}=4$`, D`$\frac{3}{4}-\frac{3}{8}=\frac{3}{8}$`)),
      O(3, D`En planke er $3\frac{3}{4}$ m. Hvor mange hyller på $\frac{5}{8}$ m kan sages ut? Hvor mye blir til overs?`, D`$\frac{15}{4}:\frac{5}{8}=\frac{15}{4}\cdot\frac{8}{5}=6$ hyller, og ingenting til overs.`),
      O(4, D`Lag en fortelling fra hverdagen som passer til $\frac{3}{4}:\frac{1}{8}$, og en som passer til $\frac{3}{4}\cdot\frac{1}{8}$. Regn ut begge.`, D`For eksempel: «En flaske har $\frac{3}{4}$ liter saus. Hvor mange porsjoner på $\frac{1}{8}$ liter blir det?» Svaret er 6. «$\frac{3}{4}$ av en åttedel av jordet er pløyd. Hvor stor del er det?» Svaret er $\frac{3}{32}$.`),
      O(4, D`En elev skriver $\frac{2}{5}:\frac{4}{5}=\frac{5}{2}\cdot\frac{4}{5}=2$. Hvordan ser du med en gang at svaret ikke kan stemme? Finn feilen.`, D`$\frac{2}{5}$ er halvparten av $\frac{4}{5}$, så svaret må være mindre enn 1. Eleven snudde den første brøken i stedet for den siste. Riktig er $\frac{2}{5}\cdot\frac{5}{4}=\frac{1}{2}$.`),
      O(5, D`Regn ut $\frac{1}{1\cdot 2}+\frac{1}{2\cdot 3}$, så $\frac{1}{1\cdot 2}+\frac{1}{2\cdot 3}+\frac{1}{3\cdot 4}$, og fortsett med ett ledd til. Hva tror du summen blir med 99 ledd? Bruk at $\frac{1}{2\cdot 3}=\frac{1}{2}-\frac{1}{3}$ til å forklare det.`, D`Summene er $\frac{2}{3}$, $\frac{3}{4}$ og $\frac{4}{5}$. Med 99 ledd blir det $\frac{99}{100}$. Hvert ledd kan skrives som en differanse: $(1-\frac{1}{2})+(\frac{1}{2}-\frac{1}{3})+(\frac{1}{3}-\frac{1}{4})+\ldots$ Alt i midten stryker hverandre, og $1-\frac{1}{100}$ er igjen.`),
      O(5, D`Er påstanden sann alltid, noen ganger eller aldri? «Legger du 1 til både telleren og nevneren i en brøk, blir brøken større.» Undersøk brøker under 1, over 1 og lik 1.`, D`Noen ganger. For brøker under 1 blir den større: $\frac{2}{3}$ blir $\frac{3}{4}$. For brøker over 1 blir den mindre: $\frac{3}{2}$ blir $\frac{4}{3}$. For brøker lik 1 blir den uendret. Brøken flytter seg alltid nærmere 1. (Teller og nevner er positive tall.)`)
    ] },
/* ---------------------------------------------------------------- 3D */
  { navn: "Bruk faktorene i brøk", ferd: ["m8-brokfaktor"], antall: 1, inn: [
      D`Du kan alt som trengs for å regne med brøk. Dette avsnittet handler om å slippe store tall underveis. Verktøyet er primfaktorene.

      ### Forkorte helt ned
      Å **forkorte** er å dele teller og nevner på samme tall. Brøken blir like stor, men bitene blir større og færre. $\frac{18}{24}$ og $\frac{3}{4}$ er like mye. Med primfaktorer ser du hele forkortingen på en gang: Faktorer som står både over og under, blir til 1.`,
      { f: brokstripe([[18, 24, "bla"], [3, 4, "bla"]]), t: "18 av 24 små biter er like mye som 3 av 4 store. Seks og seks biter er slått sammen til én." },
      { eks: D`Forkort $\frac{84}{126}$ så mye som mulig.`, los: [
        D`$84=2\cdot 2\cdot 3\cdot 7$ og $126=2\cdot 3\cdot 3\cdot 7$.`,
        D`$\frac{84}{126}=\frac{2\cdot 2\cdot 3\cdot 7}{2\cdot 3\cdot 3\cdot 7}$. Stryk 2, 3 og 7 både over og under.`,
        D`Igjen står $\frac{2}{3}$. Det vi strøk, er $2\cdot 3\cdot 7=42$, altså sff av 84 og 126.`,
        D`Du kan også forkorte litt om gangen: $\frac{84}{126}=\frac{42}{63}=\frac{6}{9}=\frac{2}{3}$. Da må du bare være sikker på at du ikke stopper for tidlig.`] },
      D`### Stryk før du ganger
      Når brøker ganges, havner alt på samme brøkstrek. Da kan en faktor i den *ene* telleren strykes mot en faktor i den *andre* nevneren.`,
      { eks: D`Regn ut $\frac{14}{15}\cdot\frac{25}{21}$.`, los: [
        D`Uten forkorting: $\frac{350}{315}$, og så må den forkortes. Det er mye arbeid for ingenting.`,
        D`Med faktorer: $\frac{14\cdot 25}{15\cdot 21}=\frac{2\cdot 7\cdot 5\cdot 5}{3\cdot 5\cdot 3\cdot 7}$.`,
        D`Stryk 7 og én 5: $\frac{2\cdot 5}{3\cdot 3}=\frac{10}{9}$.`] },
      { feil: D`$\frac{6+5}{6}=5$, for 6 kan strykes over og under.`, rett: D`$\frac{6+5}{6}=\frac{11}{6}$, og det er litt under 2. Bare **faktorer** kan strykes, altså tall som er ganget inn. Her er 6 et **ledd**, lagt sammen med 5. Skal du stryke, må du dele *hele* telleren: $\frac{6\cdot 5}{6}=5$ er riktig, for der er 6 en faktor.` },
      D`### Den minste fellesnevneren
      Fellesnevneren kan være et hvilket som helst felles multiplum av nevnerne. Å gange nevnerne med hverandre virker alltid. Men bruker du mfm, blir tallene minst mulig.`,
      { eks: D`Regn ut $\frac{7}{24}+\frac{5}{36}$.`, los: [
        D`$24=2^3\cdot 3$ og $36=2^2\cdot 3^2$. mfm er $2^3\cdot 3^2=72$. (Produktet ville vært 864.)`,
        D`72 er $24\cdot 3$ og $36\cdot 2$. Utvid: $\frac{7\cdot 3}{72}+\frac{5\cdot 2}{72}=\frac{21}{72}+\frac{10}{72}=\frac{31}{72}$.`,
        D`31 er et primtall og går ikke opp i 72, så brøken er forkortet så mye den kan.`] },
      { regel: D`- **Forkorte:** Stryk faktorer som står både i telleren og i nevneren. Aldri ledd.
        - **Gange:** Stryk først, gang etterpå.
        - **Dele:** Snu den siste brøken, stryk, og gang.
        - **Legge sammen:** Bruk mfm av nevnerne som fellesnevner.`, navn: "Faktorene gjør jobben" },
      { eks: D`Et løp er delt i etapper. Idris løper $\frac{5}{12}$ av strekningen, Marte $\frac{3}{8}$ og Runa resten. Hvor stor del løper Runa? Løpet er 7,2 km. Hvor langt løper hver av dem?`, los: [
        D`$12=2^2\cdot 3$ og $8=2^3$ gir fellesnevner $2^3\cdot 3=24$.`,
        D`$\frac{5}{12}+\frac{3}{8}=\frac{10}{24}+\frac{9}{24}=\frac{19}{24}$. Runa løper $1-\frac{19}{24}=\frac{5}{24}$.`,
        D`En 24-del av 7,2 km er 0,3 km. Idris: $10\cdot 0,3=3$ km. Marte: $9\cdot 0,3=2,7$ km. Runa: $5\cdot 0,3=1,5$ km.`,
        D`Kontroll: $3+2,7+1,5=7,2$.`] },
      { tenk: D`Når er produktet av nevnerne også den minste fellesnevneren?`, svar: D`Når nevnerne ikke har noen felles primfaktor, altså når sff er 1. For $\frac{1}{8}$ og $\frac{1}{15}$ er det $8\cdot 15=120$. For $\frac{1}{8}$ og $\frac{1}{12}$ er det 24, ikke 96.` },
      D`Senere skal du gjøre det samme med bokstaver i telleren og nevneren. Da kommer du ikke i mål med en vanlig kalkulator, men reglene er de samme. $\frac{6x}{9x}$ forkortes på samme måte som $\frac{6\cdot 7}{9\cdot 7}$, så lenge $x$ ikke er null.`
    ], oppg: [
      O(1, abc(D`Forkort så mye som mulig.`, D`$\frac{12}{18}$`, D`$\frac{45}{60}$`, D`$\frac{2\cdot 3\cdot 11}{3\cdot 5\cdot 11}$`), svar(D`$\frac{2}{3}$`, D`$\frac{3}{4}$`, D`$\frac{2}{5}$`)),
      O(1, abc(D`Hva er den minste fellesnevneren?`, D`$\frac{1}{4}$ og $\frac{1}{10}$`, D`$\frac{1}{9}$ og $\frac{1}{6}$`, D`$\frac{1}{5}$ og $\frac{1}{7}$`), svar("20", "18", "35")),
      O(2, abc(D`Stryk før du ganger.`, D`$\frac{9}{10}\cdot\frac{5}{12}$`, D`$\frac{8}{21}\cdot\frac{7}{16}$`, D`$\frac{4}{15}:\frac{8}{9}$`), svar(D`$\frac{3}{8}$`, D`$\frac{1}{6}$`, D`$\frac{4}{15}\cdot\frac{9}{8}=\frac{3}{10}$`)),
      O(2, abc(D`Regn ut med den minste fellesnevneren.`, D`$\frac{5}{18}+\frac{7}{12}$`, D`$\frac{11}{20}-\frac{4}{15}$`), svar(D`$\frac{10}{36}+\frac{21}{36}=\frac{31}{36}$`, D`$\frac{33}{60}-\frac{16}{60}=\frac{17}{60}$`)),
      O(3, D`Finn feilen, og regn riktig: $\;\frac{4+10}{4+5}=\frac{10}{5}=2$.`, D`4 er strøket, men det er et ledd, ikke en faktor. Riktig er $\frac{14}{9}$.`),
      O(3, D`Scenen er $\frac{1}{4}$ av hallen, og $\frac{2}{9}$ av scenen er bakrom. Kafeen er $\frac{1}{6}$ av hallen, og $\frac{1}{4}$ av den er kjøkken. Hvilket er størst, bakrommet eller kjøkkenet? Svar med brøk og med kvadratmeter.`, D`Bakrommet: $\frac{2}{9}\cdot\frac{1}{4}=\frac{1}{18}$ av hallen, altså 24 m². Kjøkkenet: $\frac{1}{4}\cdot\frac{1}{6}=\frac{1}{24}$, altså 18 m². Bakrommet er størst.`),
      O(4, D`Regn ut $\frac{1}{2}\cdot\frac{2}{3}\cdot\frac{3}{4}\cdot\ldots\cdot\frac{99}{100}$ uten kalkulator. Forklar hva som skjer.`, D`Svaret er $\frac{1}{100}$. Hver teller strykes mot nevneren i brøken foran. Bare den første telleren, 1, og den siste nevneren, 100, er igjen.`),
      O(4, D`Finn to brøker med ulike nevnere, begge over 10, som blir nøyaktig $\frac{1}{2}$ til sammen. Forklar hvordan du fant dem.`, D`For eksempel $\frac{5}{12}+\frac{1}{12}$ gir $\frac{1}{2}$, men der er nevnerne like. Forkort eller utvid den ene, for eksempel $\frac{5}{12}+\frac{2}{24}=\frac{1}{2}$. Et annet par er $\frac{7}{18}+\frac{4}{36}=\frac{1}{2}$. En trygg måte er å velge en brøk under en halv og regne ut hva som mangler.`),
      O(5, D`$\frac{a}{b}$ er en brøk som er forkortet så mye som mulig. Er da $\frac{a^2}{b^2}$ også forkortet så mye som mulig? Prøv, og forklar med primfaktorer.`, D`Ja. $\frac{4}{9}$ kommer fra $\frac{2}{3}$, og $\frac{100}{441}$ fra $\frac{10}{21}$. Når $a$ og $b$ ikke har noen felles primfaktor, får de det ikke av å bli ganget med seg selv, for da kommer det bare flere av de samme primtallene.`),
      O(5, D`En uendelig hotellgang males slik: Først males halve veggen. Så males halvparten av det som er igjen, så halvparten av det igjen. Hvor stor del er malt etter 3, 4 og 10 runder? Blir veggen noen gang ferdig?`, D`$\frac{7}{8}$, $\frac{15}{16}$ og $\frac{1023}{1024}$. Etter $n$ runder er $\frac{1}{2^n}$ umalt. Det blir så lite du vil, men aldri null.`)
    ] },
/* ---------------------------------------------------------------- 3E */
  { navn: "Test deg selv", km: "KM13298", inn: [
      D`### Fire like uenige
      Planen er vedtatt med tre mot én. Runa måtte gi fra seg to stolrader, og hun er ikke blid. Jonatan foreslår at de tester planen før de maler streker på gulvet. «Avtalen sier høyst 120 personer. Får alle plass hvis alle sonene er fulle?»

      Ingen av dem vet hvor mye plass folk trenger, så de setter opp egne tall: Ved et bord i kafeen vil de ha $1\frac{1}{2}$ m² per person. I verkstedet må hver ha $4\frac{1}{2}$ m² for å kunne svinge en hammer. Den stille sonen skal ha 3 m² per person.`,
      { eks: D`Hvor mange får plass i kafeen, verkstedet og den stille sonen til sammen? Hvor mange kan da stå foran scenen før hallen er full?`, los: [
        D`Kafeen: $72:1\frac{1}{2}=72:\frac{3}{2}=72\cdot\frac{2}{3}=48$ personer.`,
        D`Verkstedet: $144:4\frac{1}{2}=144:\frac{9}{2}=144\cdot\frac{2}{9}=32$ personer.`,
        D`Den stille sonen: $54:3=18$ personer.`,
        D`Til sammen $48+32+18=98$. Avtalen tillater 120, så bare $120-98=22$ kan stå ved scenen når alt annet er fullt.`,
        D`Konklusjon: Det er avtalen som setter grensen, ikke gulvet. På konsertkvelder må verkstedet være stengt.`] },
      D`Legg merke til at regnestykket er enkelt, men at svaret ikke er nyttig før noen sier hva det betyr. Tallet 98 er ikke et råd. Det er setningen etterpå som er det. Når en oppgave slutter med «hva vil du anbefale?», er det den setningen som er svaret, og den skal vise til tallene du har regnet ut på veien dit.

      ### Slik angriper du en brøkoppgave
      Mange feil med brøk kommer av at man begynner å regne før man har sett på tallene. Gå gjennom dette først:

      - **Hva spør oppgaven om?** «En del av» er gange. «Hvor mange ganger» er dele. «Til sammen» og «igjen» er pluss og minus.
      - **Omtrent hvor stort blir svaret?** $\frac{7}{8}+\frac{11}{12}$ må bli litt under 2, for begge er nesten 1.
      - **Er det noe å stryke?** Se etter felles faktorer på tvers av brøkstreken før du ganger.
      - **Trenger du en fellesnevner?** Bare for pluss, minus og sammenligning. Aldri for gange.

      Når du er ferdig, setter du svaret inn i oppgaven igjen. Deler av noe helt må bli høyst 1 til sammen. Brøker av 432 m² må bli høyst 432 m².`,
      { f: brokstripe([[7, 8, "bla"], [11, 12, "oransje"]]), t: "7/8 mangler en åttedel på å bli en hel. 11/12 mangler bare en tolvdel. Hvem er størst, kan du se uten å regne." }
    ], oppg: [
      O(1, D`Primtallsfaktoriser 90.`, D`$2\cdot 3^2\cdot 5$`),
      O(1, D`Regn ut $\frac{3}{5}+\frac{3}{10}$.`, D`$\frac{9}{10}$`),
      O(2, D`Hva er størst, $\frac{5}{8}$ eller $\frac{7}{12}$? Bruk den minste fellesnevneren.`, D`$\frac{15}{24}$ mot $\frac{14}{24}$, så $\frac{5}{8}$ er størst.`),
      O(2, D`En rampe på 2,40 m skal ha merker for hver 15. cm og lys for hver 20. cm, begge målt fra starten. Hvor faller et merke og et lys på samme sted?`, D`mfm av 15 og 20 er 60. De faller sammen ved 60, 120, 180 og 240 cm (og i starten).`),
      O(3, D`Regn ut $\left(\frac{1}{2}-\frac{1}{5}\right):\frac{9}{10}$.`, D`$\frac{3}{10}\cdot\frac{10}{9}=\frac{1}{3}$`),
      O(3, D`96 ungdommer og 56 yngre barn skal deles i like lag, med like mange av hver aldersgruppe på hvert lag. Hvor mange lag kan det høyst bli, og hvem er på hvert lag?`, D`sff av 96 og 56 er 8. Det blir 8 lag med 12 ungdommer og 7 yngre barn på hvert.`),
      O(4, D`Tenk deg at du får lov til å endre én av brøkene i soneplanen ($\frac{1}{3}$, $\frac{1}{4}$, $\frac{1}{6}$, $\frac{1}{8}$) slik at gang og lager blir nøyaktig $\frac{1}{12}$ av hallen. Finn minst to forslag.`, D`Lageret er $\frac{1}{8}=\frac{3}{24}$ og skal bli $\frac{2}{24}$, så én sone må øke med $\frac{1}{24}$. For eksempel kan verkstedet bli $\frac{9}{24}=\frac{3}{8}$, scenen $\frac{7}{24}$, kafeen $\frac{5}{24}$ eller den stille sonen $\frac{4}{24}=\frac{1}{6}$.`),
      O(4, D`Et tall er delelig med både 6 og 4. Må det da være delelig med 24? Forklar med primfaktorer.`, D`Nei. 12 er delelig med begge, men ikke med 24. Tallet må ha to toere og én treer, for $6=2\cdot 3$ og $4=2^2$. 24 krever tre toere. Det tallet *må* være delelig med, er mfm, altså 12.`),
      O(5, D`$1=\frac{1}{2}+\frac{1}{3}+\frac{1}{6}$. Skriv 1 som en sum av fire ulike brøker som alle har 1 i telleren. Klarer du med fem?`, D`For eksempel: $\frac{1}{2}+\frac{1}{4}+\frac{1}{6}+\frac{1}{12}$ og $\frac{1}{2}+\frac{1}{3}+\frac{1}{8}+\frac{1}{24}$. Med fem: $\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{12}+\frac{1}{24}$. Et nyttig triks er å bytte ut én brøk med to: $\frac{1}{6}=\frac{1}{8}+\frac{1}{24}$.`),
      O(5, D`Lag en sammensatt oppgave om en skole, en kantine eller et lag, der man må bruke både sff eller mfm og regning med brøk. Skriv fasit, og la en annen prøve den.`, D`Åpen oppgave. Sjekk at svaret går opp, at alle tallene er rimelige, og at det virkelig trengs både en felles faktor (eller et felles multiplum) og en brøk for å løse den.`)
    ] }
  ],
  samf: `<div style="display:flex;flex-wrap:wrap;gap:.6em 1.6em;align-items:center;justify-content:center;width:100%"><div style="width:9.5em">${tre([60, [4, 2, 2], [15, 3, 5]])}</div><div style="width:9.5em">${tre([84, [4, 2, 2], [21, 3, 7]])}</div><div style="width:20em;max-width:100%">${inni(ringer("60", "84", ["5"], ["2", "2", "3"], ["7"]).replace(/viewBox="0 0 380 172"/, 'viewBox="0 0 380 230"'), tx(190, 194, "sff = 2 · 2 · 3 = 12", { s: 18 }) + tx(190, 220, "mfm = 12 · 5 · 7 = 420", { s: 18 }))}</div></div>`,
  sam: [
    D`Et primtall har nøyaktig to faktorer. Alle andre hele tall over 1 kan skrives som et produkt av primtall, på bare én måte.`,
    D`sff er det tallene har felles. Den bruker du når noe skal deles likt. mfm er det første tallet begge går opp i. Den bruker du når noe gjentar seg.`,
    D`Pluss og minus krever fellesnevner. Gange er teller ganger teller og nevner ganger nevner. Når du deler, snur du den siste brøken og ganger.`,
    D`Bare faktorer kan strykes, aldri ledd. Stryk før du ganger.`,
    D`mfm av nevnerne er den minste fellesnevneren.`,
    D`Gjør et overslag: Er svaret over eller under 1? Skal det være større eller mindre enn tallet du startet med?`] }
]];
}
