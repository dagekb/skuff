/* Matte 8, kapittel 4: Mønstre. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
// Punkter på en sirkel med alle rette streker mellom dem
const sirkelkutt = ns => { let x = 0, u = ""; ns.forEach(n => { const cx = x + 56, cy = 58, r = 46, p = [...Array(n)].map((_, i) => { const v = -Math.PI / 2 + (i + (i % 2 ? .13 : 0)) * 2 * Math.PI / n; return [cx + r * Math.cos(v), cy + r * Math.sin(v)]; }); u += C(cx, cy, r, "gul", { o: .22, w: 2 }); for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) u += L(...p[i], ...p[j], { b: 1.5, f: "bla" }); p.forEach(q => { u += C(q[0], q[1], 4, "rod", { w: 1 }); }); u += F.tx(cx, 126, n + (n === 1 ? " punkt" : " punkter"), { s: 15 }); x += 116; }); return svg(x, 136, u, "Sirkler med " + ns.join(", ") + " punkter og alle rette streker mellom dem", 540); };
// Håndtrykk: n punkter i ring med streker
const hilsen = ns => { let x = 0, u = ""; ns.forEach(n => { const cx = x + 52, cy = 52, r = 38, p = [...Array(n)].map((_, i) => { const v = -Math.PI / 2 + i * 2 * Math.PI / n; return [cx + r * Math.cos(v), cy + r * Math.sin(v)]; }); for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) u += L(...p[i], ...p[j], { b: 2, f: "graa" }); p.forEach(q => { u += C(q[0], q[1], 7, "gronn", { w: 1.6 }); }); u += F.tx(cx, 122, n + " personer", { s: 15 }); x += 116; }); return svg(x, 132, u, "Personer i ring med en strek for hvert håndtrykk", 480); };
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Mønstre", laer: [
    "Beskrive en tallfølge med ord, og finne en formel for figur nummer n",
    "Se det samme mønsteret på flere måter, og vise at formlene er like",
    "Vise at en regel gjelder for alle tall, ikke bare for dem du har prøvd",
    "Velte en påstand med ett moteksempel"],
  inn: [D`I uke 9 kommer Torunn inn med en perm. Den lå på lageret og er full av mønstre: ruter, border og bånd, tegnet på rutepapir. Runa blar i en time.

    «Alle disse har en regel», sier hun. «Vet du regelen, kan du veve så langt du vil.» Marte ser på stolpen. Kanskje det er slik med tallene også? Kanskje 956, 1056, 824 følger en regel, og det bare gjelder å finne den.

    Å finne regler er en stor del av matematikken. Å vite når du *har* funnet en, og når du bare har sett et mønster som ikke er der, er en enda større del.`],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Tallfølger og figurtall", ferd: ["m8-tallfolger"], antall: [1, 1, 1, 1, 0], inn: [
      D`En **tallfølge** er tall i en bestemt rekkefølge. Hvert tall er et **ledd**. $5, 8, 11, 14, \ldots$ er en tallfølge, og prikkene betyr at den fortsetter.

      Du kan beskrive den på to måter. Den ene sier hvordan du går fra et ledd til det neste: *Start på 5, og legg til 3 hver gang.* Den er lett å se, men skal du ha ledd nummer 100, må du gjennom alle de 99 foran. Den andre sier hva som står på plass nummer $n$. Det er en **formel**, og den tar deg rett dit.`,
      { tab: [["Plass $n$", "1", "2", "3", "4", "$n$"], ["Ledd", "5", "8", "11", "14", "?"], [D`$3\cdot n$`, "3", "6", "9", "12", "$3n$"]], t: "Leddene øker med 3. Sammenlign derfor med 3-gangen. Alle ligger 2 over." },
      D`Når tallene øker med 3 hver gang, oppfører de seg som 3-gangen, bare forskjøvet. Leddet på plass $n$ er $3n$, og så legger vi til 2: Formelen er $3n+2$. Prøv den: $3\cdot 4+2=14$. Det stemmer. Ledd nummer 100 er $3\cdot 100+2=302$.

      En tallfølge som øker (eller minker) like mye hver gang, er **lineær**. Navnet kommer av at prikkene ligger på en rett linje når du tegner dem.`,
      { regel: D`Øker tallfølgen med $d$ hver gang, er ledd nummer $n$ lik

        $$d\cdot n+k$$

        Finn $k$ ved å se hvor mye ledd nummer 1 er større enn $d$. Prøv alltid formelen på et ledd du kjenner.`, navn: "Formel for lineære tallfølger" },
      { eks: D`Finn formelen for $20, 16, 12, 8, \ldots$ Hvilket ledd er $-40$?`, los: [
        D`Tallene minker med 4, så $d=-4$. Formelen begynner med $-4n$.`,
        D`For $n=1$ er $-4n=-4$, men leddet er 20. Vi må legge til 24. Formelen er $-4n+24$, eller $24-4n$.`,
        D`Prøv: $n=4$ gir $24-16=8$. Riktig.`,
        D`$24-4n=-40$ når $4n=64$, altså $n=16$. Ledd nummer 16 er $-40$.`] },
      D`### Tall som har form
      Noen tallfølger kommer av figurer. Kvadrattallene $1, 4, 9, 16$ er kvadrater av ruter, og ledd nummer $n$ er $n^2$. **Trekanttallene** er trapper: Trinn 1 har én rute, trinn 2 har to, og så videre.`,
      { f: rekkefig("trapp", [1, 2, 3, 4, 5], { under: n => String(n * (n + 1) / 2), luft: 26 }), t: "Trekanttallene: 1, 3, 6, 10, 15 …" },
      D`Økningen er 2, så 3, så 4. Den er ikke den samme hver gang, så dette er ikke en lineær tallfølge, og formelen for lineære følger virker ikke. Men figuren hjelper. Legg to like trapper mot hverandre:`,
      { f: rekkefig("dobbel", [2, 3, 4], { under: n => n + " · " + (n + 1), luft: 40 }), t: "To like trapper blir et rektangel som er n høyt og n + 1 bredt." },
      D`Rektangelet har $n\cdot(n+1)$ ruter, og trappa er halvparten. Trekanttall nummer $n$ er derfor

      $$\frac{n\cdot(n+1)}{2}$$

      Dermed vet du også hva $1+2+3+\ldots+100$ er, uten å legge sammen: $\frac{100\cdot 101}{2}=5050$.`,
      { visste: D`En berømt historie forteller at Carl Friedrich Gauss (1777–1855) fikk i oppgave på skolen å legge sammen tallene fra 1 til 100, og at han leverte svaret nesten med en gang. Historien er blitt fortalt på mange måter, og ingen vet helt hva som skjedde. Men metoden med par er ekte: $1+100=101$, $2+99=101$, og så videre. Det blir 50 par.` },
      { eks: D`Er tallene på stolpen en tallfølge med regel? De fire første er 956, 1056, 824 og 160.`, los: [
        D`Se på forskjellene: $1056-956=100$, $824-1056=-232$ og $160-824=-664$.`,
        D`De er ikke like, så følgen er ikke lineær. Er det et mønster i forskjellene? $100$, $-232$, $-664$. Forskjellen mellom dem er $-332$ og $-432$. Heller ikke noe.`,
        D`Kanskje er hvert tall ganget med noe? $1056:956\approx 1,10$, men $824:1056\approx 0,78$. Nei.`,
        D`Etter ti minutter stanser Marte. Det går alltid an å lage en innviklet formel som treffer noen få tall. Den sier ingenting hvis den ikke også treffer det neste.`] },
      { feil: D`Følgen $2, 4, 8, \ldots$ fortsetter med 16, for den dobles.`, rett: D`Det *kan* være riktig, men tre tall er for lite til å vite det. $2, 4, 8, 14, \ldots$ (øker med 2, 4, 6) starter likt. Når du skriver hva som kommer, må du også skrive hvilken regel du har brukt.` }
    ], oppg: [
      O(1, abc(D`Skriv de tre neste leddene, og si regelen med ord.`, D`$7, 11, 15, \ldots$`, D`$50, 43, 36, \ldots$`, D`$3, 6, 12, \ldots$`), svar("19, 23, 27: legg til 4.", "29, 22, 15: trekk fra 7.", "24, 48, 96: gang med 2. (Andre regler er mulige hvis du kan begrunne dem.)")),
      O(1, abc(D`Skriv de fire første leddene når ledd nummer $n$ er`, D`$2n+5$`, D`$10-3n$`, D`$n^2+1$`), svar("7, 9, 11, 13", D`7, 4, 1, $-2$`, "2, 5, 10, 17")),
      O(2, abc(D`Finn en formel for ledd nummer $n$.`, D`$6, 11, 16, 21, \ldots$`, D`$1, 8, 15, 22, \ldots$`, D`$30, 27, 24, 21, \ldots$`), svar(D`$5n+1$`, D`$7n-6$`, D`$33-3n$`)),
      O(2, D`Finn ledd nummer 40 i følgen $9, 13, 17, 21, \ldots$ Hvilken plass har tallet 201?`, D`Formelen er $4n+5$. Ledd 40 er 165. $4n+5=201$ gir $4n=196$ og $n=49$.`),
      O(3, D`Regn ut $1+2+3+\ldots+40$ med formelen for trekanttall. Bruk svaret til å finne $21+22+\ldots+40$.`, D`$\frac{40\cdot 41}{2}=820$. Summen fra 1 til 20 er $\frac{20\cdot 21}{2}=210$, så resten er $820-210=610$.`),
      O(3, D`I følgen $1, 1, 2, 3, 5, 8, \ldots$ er hvert ledd summen av de to foran. Finn de fire neste. Hvilke av de ti første leddene er partall? Forklar mønsteret.`, D`13, 21, 34 og 55. Partallene er 2, 8 og 34, altså hvert tredje ledd. Oddetall pluss oddetall gir partall, og så gir oddetall pluss partall oddetall to ganger. Deretter gjentar det seg.`),
      O(4, D`Legg sammen to trekanttall som kommer rett etter hverandre: $1+3$, $\;3+6$, $\;6+10$. Hva får du? Forklar med en figur hvorfor det alltid blir slik.`, D`4, 9 og 16, altså kvadrattall. En trapp med $n$ trinn og en med $n-1$ trinn passer sammen til et kvadrat med side $n$.`),
      O(4, D`En lineær tallfølge har ledd nummer 3 lik 17 og ledd nummer 7 lik 45. Finn formelen.`, D`På fire steg øker den med 28, altså 7 per steg. $7\cdot 3=21$, og leddet er 17, så formelen er $7n-4$. Kontroll: $7\cdot 7-4=45$.`),
      O(5, D`Lag tre ulike tallfølger som alle begynner med $1, 3$. Skriv regelen for hver av dem, og regn ut ledd nummer 6.`, D`For eksempel: $2n-1$ (oddetallene), der ledd 6 er 11. Trekanttallene, der ledd 6 er 21. «Gang med 3», altså $3^{n-1}$, der ledd 6 er 243.`),
      O(5, D`Hvor mange kvadrater finnes det i et rutenett på $4\cdot 4$? Tell også de som er $2\cdot 2$, $3\cdot 3$ og $4\cdot 4$. Finn et mønster ved å begynne med mindre rutenett.`, D`$1\cdot 1$: 1. $2\cdot 2$: $4+1=5$. $3\cdot 3$: $9+4+1=14$. $4\cdot 4$: $16+9+4+1=30$. Svaret er summen av kvadrattallene opp til og med $n^2$.`)
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Mønstre med figurer", ferd: ["m8-figurmonster"], antall: [1, 0, 0, 1, 0], inn: [
      D`I kafeen har gjengen tolv firkantede bord med plass til én stol på hver side. Står de hver for seg, er det $12\cdot 4=48$ plasser. Men til en lang middag settes de i rekke, og da forsvinner det plasser mellom bordene. Hvor mange får plass ved tolv bord på rad?`,
      { f: rekkefig("bord", [1, 2, 3, 4], { navn: n => n + " bord", under: n => (2 * n + 2) + " stoler", luft: 24 }), t: "Oransje stoler står langs sidene, røde i endene." },
      D`Du kan tegne tolv bord og telle. Det går, men du må begynne på nytt når noen vil ha tretten. Se heller på hva som er likt i alle figurene, og hva som skifter. Hvert bord har to stoler langs sidene. I tillegg er det alltid to i endene, uansett hvor langt bordet er. Med $n$ bord blir det

      $$2n+2$$

      For $n=12$ er det 26 stoler.`,
      { eks: D`En rekke med kvadrater er laget av fyrstikker. Finn en formel for antall fyrstikker i figur $n$. Hvor lang rekke får du av 100 fyrstikker?`, f: rekkefig("kvadrat", [1, 2, 3, 4], { under: n => String(3 * n + 1) }), los: [
        D`Den røde fyrstikken til venstre står alene. Så kommer tre blå for hvert kvadrat.`,
        D`Figur $n$ har $3n+1$ fyrstikker. Kontroll med figur 4: $3\cdot 4+1=13$.`,
        D`$3n+1=100$ gir $3n=99$ og $n=33$. Det går akkurat opp.`] },
      D`### Flere øyne, flere formler
      Idris ser figuren på en annen måte. Han teller det første kvadratet med fire fyrstikker, og så tre nye for hvert av de $n-1$ neste: $4+3(n-1)$. Runa teller fire i hvert kvadrat og trekker fra dem som er telt to ganger: $4n-(n-1)$. Hvem har rett?`,
      { eks: D`Vis at de tre formlene er like.`, los: [
        D`Idris: $4+3(n-1)=4+3n-3=3n+1$. Treeren er ganget inn i parentesen, som i kapittel 1.`,
        D`Runa: $4n-(n-1)=4n-n+1=3n+1$. Å trekke fra $n-1$ er å trekke fra $n$ og gi tilbake 1.`,
        D`Alle tre er samme uttrykk. Ulike måter å telle på må gi samme svar, og det er en god kontroll: Finner du to formler som *ikke* er like, har du telt feil i en av dem.`] },
      { regel: D`Slik finner du en formel for et figurmønster:

        1. Finn det som er **likt** i alle figurene, og det som **kommer til**.
        2. Skriv antallet for figur 1, 2 og 3 som regnestykker, ikke bare som svar.
        3. Bytt ut figurnummeret med $n$.
        4. **Prøv** formelen på en figur du kan telle.`, navn: "Fra figur til formel" },
      D`Punkt 2 er det viktigste. Skriver du bare 4, 7, 10, må du gjette. Skriver du $1+3\cdot 1$, $1+3\cdot 2$, $1+3\cdot 3$, står formelen der allerede.`,
      { eks: D`Heller legges rundt en rad med planter. Hvor mange heller trengs rundt $n$ planter? Tell på to måter.`, f: rekkefig("bed", [1, 2, 3], { navn: n => n + (n > 1 ? " planter" : " plante") }), los: [
        D`**Første måte:** Over og under hver plante er det en helle, altså $2n$. I hver ende er det tre heller, altså 6. Til sammen $2n+6$.`,
        D`**Andre måte:** Hele rektangelet er $n+2$ ruter langt og 3 høyt, altså $3(n+2)$ ruter. Trekk fra plantene: $3(n+2)-n=3n+6-n=2n+6$.`,
        D`Kontroll med $n=1$: $2+6=8$. Rundt én plante er det åtte heller. Stemmer.`] },
      { feil: D`Figur 10 har 31 fyrstikker, så figur 20 har 62.`, rett: D`Den ene fyrstikken i starten skal ikke dobles. Figur 20 har $3\cdot 20+1=61$. Bare når formelen er $a\cdot n$ uten noe ekstra ledd, gir dobbelt så stor figur dobbelt så mange.` },
      D`Ikke alle figurer vokser jevnt. I et kvadrat med ramme rundt øker rammen med fire ruter hver gang, men det *inni* øker med 3, 5, 7 og så videre. Se derfor alltid etter hvilken del av figuren du blir spurt om.`,
      { tenk: D`En formel sier $5n-2$ for antall pinner i figur $n$. Hvor mange pinner er det i figur 1, og hvor mange kommer til hver gang? Tegn eller beskriv et mønster som kan passe.`, svar: D`Figur 1 har 3 pinner, og det kommer til 5 hver gang. Det kan for eksempel være en trekant som får en femkant ved siden av seg, men der femkanten ikke deler noen side med den.` }
    ], oppg: [
      O(1, D`Trekanter på rad: Hvor mange fyrstikker er det i figur 5? Hvor mange kommer til for hver figur? Finn formelen.`, D`11. Det kommer til 2 hver gang. Formelen er $2n+1$.`, { f: rekkefig("trekant", [1, 2, 3, 4], { luft: 20, navn: n => String(n) }) }),
      O(1, D`Hvor mange stoler er det plass til ved 5, 9 og 20 bord på rad, slik kafeen setter dem?`, D`$2n+2$ gir 12, 20 og 42.`),
      O(2, D`Et mønster har 6, 10, 14 og 18 brikker i figur 1 til 4. Finn formelen, og regn ut figur 50. Finnes det en figur med nøyaktig 100 brikker?`, D`$4n+2$. Figur 50 har 202. $4n+2=100$ gir $n=24,5$, og det finnes ingen figur nummer 24,5. Altså nei.`),
      O(2, D`Finn en formel for antall ruter i kryss nummer $n$. Forklar hva hvert tall i formelen svarer til i figuren.`, D`$4n+1$. Ettallet er ruta i midten. 4 er antall armer, og $n$ er lengden på hver arm.`, { f: rekkefig("kryss", [1, 2, 3], { luft: 18 }), bred: true }),
      O(3, D`Rammen rundt et kvadrat med side $n$ er lilla. Finn antall lilla ruter i figur $n$ på to ulike måter, og vis at formlene er like.`, D`For eksempel: Fire sider med $n$ og fire hjørner gir $4n+4$. Eller: Hele kvadratet minus det inni, $(n+2)^2-n^2$. For $n=3$ gir begge 16. Eller $4(n+1)$, som er $4n+4$ når du ganger inn.`, { f: rekkefig("ramme", [1, 2, 3], { luft: 22 }), bred: true }),
      O(3, D`Kafeen setter tolv bord i *to* rekker med seks bord i hver. Rekkene står hver for seg, med gang imellom. Hvor mange plasser blir det? Sammenlign med én rekke og med alle bordene hver for seg. Når ville du valgt hva?`, D`Hver rekke gir $2\cdot 6+2=14$, til sammen 28 plasser. Én rekke gir 26, og løse bord gir 48. Skal mange sitte, er løse bord best. Skal alle sitte sammen, må du betale med plasser.`),
      O(4, D`Tre elever har laget formler for det samme mønsteret: $\;5+4(n-1)$, $\;\;4n+1$ og $\;\;2(2n+1)-1$. Hvem har rett hvis figur 1 har 5 og figur 2 har 9 brikker? Er noen av dem like?`, D`Alle tre har rett. $5+4n-4=4n+1$ og $4n+2-1=4n+1$. De har bare delt opp figuren på ulike måter.`),
      O(4, D`Tegn de tre første figurene i et mønster som har formelen $3n+4$. Vis med farger hvor $3n$ og 4 er.`, D`For eksempel: en kjerne på 4 ruter som er lik i alle figurene, og tre armer som blir én rute lengre hver gang. Figur 1 har 7, figur 2 har 10 og figur 3 har 13 ruter.`),
      O(5, D`Et stort kvadrat er bygget av $n\cdot n$ små kvadrater av fyrstikker, der naboer deler side. Hvor mange fyrstikker trengs for $n=1$, 2 og 3? Finn en formel. Hint: Tell de vannrette for seg.`, D`4, 12 og 24. Det er $n+1$ vannrette rader med $n$ fyrstikker i hver, og like mange loddrette: $2n(n+1)$.`),
      O(5, D`Noen vil ha et rektangel av bord, der bordene settes tett i $a$ rader og $b$ kolonner. Finn en formel for antall stoler rundt. Hvordan bør 12 bord settes for å gi flest plasser, og hvordan for å gi færrest?`, D`$2a+2b$. For 12 bord: $1\cdot 12$ gir 26, $2\cdot 6$ gir 16 og $3\cdot 4$ gir 14. Lang og smal gir flest, mest mulig kvadratisk gir færrest.`)
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Gjelder det alltid?", ferd: ["m8-generalisere"], antall: [1, 1, 1, 1, 0], inn: [
      D`Jonatan har et eksperiment til de andre. Sett punkter på en sirkel, og trekk alle de rette strekene mellom dem. Hvor mange felter blir sirkelen delt i?`,
      { f: sirkelkutt([1, 2, 3, 4, 5]), t: "Tell feltene: 1, 2, 4, 8 og 16." },
      D`«Det dobles», sier Marte. «Med seks punkter blir det 32.» De tegner, og teller, og teller en gang til. Det blir 31. (Det forutsetter at ikke tre streker går gjennom samme punkt. Da blir det enda færre.)

      Fem eksempler på rad stemte, og likevel var regelen feil. Det er derfor Jonatan alltid spør hvordan du vet det. Eksempler kan gi deg en god idé, men de kan ikke bevise at noe gjelder *alltid*.

      ### Å si noe om alle tall på en gang
      Å **generalisere** er å gå fra noen eksempler til en regel som gjelder for alle. Trikset er å regne med en bokstav som kan stå for hvilket som helst helt tall:`,
      { tab: [["Skrives", "Betyr", "Eksempel med $n=7$"], ["$n$", "et helt tall", "7"], ["$2n$", "et partall", "14"], ["$2n+1$", "et oddetall", "15"], ["$n,\\ n+1,\\ n+2$", "tre tall på rad", "7, 8, 9"], ["$3n$", "et tall i 3-gangen", "21"]], t: "Vanlige måter å skrive «hvilket som helst» på." },
      { eks: D`Summen av tre tall på rad: $4+5+6=15$, $10+11+12=33$. Er den alltid delelig med 3?`, los: [
        D`Kall det første tallet $n$. De tre er $n$, $n+1$ og $n+2$.`,
        D`Summen er $n+(n+1)+(n+2)=3n+3$.`,
        D`$3n+3=3(n+1)$. Det er 3 ganger et helt tall, og da er det delelig med 3.`,
        D`Vi brukte ikke hva $n$ er. Derfor gjelder det for alle tall, også dem vi aldri har prøvd. Vi ser til og med mer: Summen er tre ganger det *midterste* tallet.`] },
      D`Du kan også forklare uten bokstaver: Det siste tallet er én for stort, og det første er én for lite. Flytt én over, så er alle tre like. Et godt argument trenger ikke se vanskelig ut. Det må bare dekke alle tilfellene.

      ### Når figuren er beviset
      Legg sammen oddetallene: $1=1$, $1+3=4$, $1+3+5=9$. Det blir kvadrattall. Fortsetter det? Figuren viser hvorfor det må det:`,
      { f: rekkefig("kant", [1, 2, 3, 4, 5], { navn: n => ["1", "+ 3", "+ 5", "+ 7", "+ 9"][n - 1], under: n => "= " + n * n, luft: 24 }), t: "Hvert nytt oddetall legger seg som en vinkel rundt kvadratet. Neste kant trenger alltid to ruter mer enn den forrige." },
      D`Skal et kvadrat med side $n$ bli ett hakk større, trengs $n$ ruter langs den ene siden, $n$ langs den andre og én i hjørnet. Det er $2n+1$, og det er akkurat det neste oddetallet. Derfor er summen av de $n$ første oddetallene alltid $n^2$.`,
      { regel: D`- **Å vise at noe alltid gjelder:** Bruk en bokstav, en figur eller et resonnement som dekker *alle* tilfellene. Eksempler er ikke nok.
        - **Å vise at noe ikke alltid gjelder:** Finn ett eksempel der det ikke stemmer. Det kalles et **moteksempel**, og ett er nok.`, navn: "Bevis og moteksempel" },
      { eks: D`«$n^2+n+11$ er alltid et primtall.» Undersøk.`, los: [
        D`$n=1$: $1+1+11=13$. $n=2$: $4+2+11=17$. $n=3$: $9+3+11=23$. Primtall, alle tre.`,
        D`Slik fortsetter det helt til og med $n=9$, som gir $81+9+11=101$.`,
        D`Tenk i stedet: Når *må* det gå galt? Når alle leddene kan deles på 11. Prøv $n=11$: $121+11+11=143=11\cdot 13$. Ikke primtall.`,
        D`Det går galt allerede ved $n=10$: $100+10+11=121=11\cdot 11$. Påstanden er veltet.`] },
      { feil: D`Jeg har prøvd med 2, 10 og 50, og det stemte hver gang. Derfor er regelen bevist.`, rett: D`Tre eksempler viser at regelen stemmer for tre tall. Prøver du bare partall eller bare store tall, kan du dessuten gå glipp av akkurat dem som velter den. Prøv 0, 1, et oddetall, et negativt tall og en brøk. Stemmer det fortsatt, begynner du å lete etter en *grunn*.` },
      { tenk: D`«Alle svaner er hvite» var en vanlig oppfatning i Europa til sjøfolk fant svarte svaner i Australia på 1600-tallet. Hva er moteksemplet? Kunne man ha bevist påstanden ved å se på nok hvite svaner?`, svar: D`Én svart svane er moteksemplet. Uansett hvor mange hvite svaner man så, kunne det finnes en svart et sted man ikke hadde lett. Matematikken har en fordel: Der kan vi resonnere om alle tall på en gang, og trenger ikke se på dem ett for ett.` }
    ], oppg: [
      O(1, abc(D`Finn et moteksempel.`, "Alle primtall er oddetall.", "Alle tall som er delelige med 4, er delelige med 8.", "Et tall blir alltid mindre når du deler det på noe."), svar("2", "For eksempel 4 eller 12.", D`For eksempel $6:\frac{1}{2}=12$, eller $6:1=6$.`)),
      O(1, abc(D`$n$ er et helt tall. Skriv et uttrykk for`, "tallet som kommer rett etter $n$", "det dobbelte av $n$", "partallet som kommer rett etter $2n$"), svar("$n+1$", "$2n$", "$2n+2$")),
      O(2, D`Vis at summen av to partall alltid er et partall. Kall dem $2n$ og $2m$.`, D`$2n+2m=2(n+m)$, og det er 2 ganger et helt tall.`),
      O(2, D`Hva er summen av de 20 første oddetallene? Hvilket er det siste av dem?`, D`$20^2=400$. Det siste er $2\cdot 20-1=39$.`),
      O(3, D`Undersøk summen av fire tall på rad. Er den alltid delelig med 4? Er den alltid et partall? Vis det med bokstaver.`, D`Summen blir $4n+6=2(2n+3)$. Den er alltid et partall, men aldri delelig med 4, for $4n+6$ gir alltid 2 til rest når du deler på 4.`),
      O(3, D`Velg et tall. Legg til 5. Gang med 2. Trekk fra 4. Del på 2. Trekk fra tallet du startet med. Hva får du? Prøv med to tall, og forklar med $n$ hvorfor det alltid blir slik.`, D`Alltid 3. $n+5$, så $2n+10$, så $2n+6$, så $n+3$, og $n+3-n=3$.`),
      O(4, D`Lag ditt eget tankelesertriks med minst fem steg, der svaret alltid blir 7. Vis med $n$ at det virker for alle tall.`, D`For eksempel: Velg et tall, gang med 3, legg til 21, del på 3, trekk fra tallet. $3n+21$, så $n+7$, så 7.`),
      O(4, abc(D`Alltid, noen ganger eller aldri? Begrunn.`, "Produktet av to tall på rad er et partall.", "Summen av to primtall er et partall.", "Kvadratet av et oddetall er et partall."), svar("Alltid: Ett av to tall på rad er et partall, og partall ganget med hva som helst blir partall.", D`Noen ganger: $3+5=8$, men $2+3=5$.`, "Aldri: Oddetall ganger oddetall har ingen toer som faktor.")),
      O(5, D`Ta et tosifret tall, bytt om på sifrene, og trekk det minste fra det største, for eksempel $72-27=45$. Prøv med flere tall. Hva er felles for svarene? Forklar ved å skrive tallet som $10a+b$.`, D`Svaret er alltid i 9-gangen. $(10a+b)-(10b+a)=9a-9b=9(a-b)$. For 72 er $9\cdot(7-2)=45$.`),
      O(5, D`Kan 100 skrives som en sum av flere hele, positive tall på rad? Finn minst én måte. Prøv også med 8 og 16. Hva slags tall ser ut til å være umulige?`, D`$100=18+19+20+21+22$ og $100=9+10+\ldots+16$. 8 og 16 går ikke. Det gjelder alle potenser av 2: Summen av tall på rad har alltid en odde faktor over 1, og det har ikke en potens av 2.`)
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Test deg selv", km: "KM13299", inn: [
      D`### Ti minutter til
      I uke 10 er det 96 medlemmer, og åpningsfesten er satt til fredag. Marte ga stolpen ti minutter til, og så ti til. Nå har hun gitt opp å finne en formel. «Tallene hopper opp og ned som de vil», sier hun. «Det er som om hvert av dem er noe for seg selv.»

      Jonatan skriver det ned også. For tre uker siden skrev han at det ikke hjelper å dele dem opp i primtall. Nå skriver han at de ikke er en tallfølge. Lista over hva de ikke er, begynner å bli lang, og det er slik en undersøkelse skal se ut.`,
      { eks: D`På festen vil Torunn at alle skal hilse på alle, én gang hver. Hvor mange håndtrykk blir det med 96 personer?`, los: [
        { t: D`Begynn med færre. 2 personer: 1 håndtrykk. 3 personer: 3. 4 personer: 6. 5 personer: 10.`, f: hilsen([2, 3, 4, 5]) },
        D`1, 3, 6, 10 er trekanttallene. Er det tilfeldig? Tenk at folk kommer inn én etter én. Den andre hilser på 1, den tredje på 2, den fjerde på 3. Det er samme regnestykke som trappa: $1+2+3+\ldots$`,
        D`Med $n$ personer slutter summen på $n-1$. En annen måte: Hver av de $n$ hilser på $n-1$ andre. Da er hvert håndtrykk telt to ganger, en gang fra hver side: $\frac{n(n-1)}{2}$.`,
        D`For $n=96$: $\frac{96\cdot 95}{2}=48\cdot 95=4560$ håndtrykk. Kontroll med $n=5$: $\frac{5\cdot 4}{2}=10$.`,
        D`Med to sekunder per håndtrykk, og 48 par som hilser samtidig, tar det likevel bare et par hundre sekunder. Men noen må holde orden på køen.`] },
      D`### Fem grep når du leter etter en regel
      1. **Gjør det mindre.** 96 er uoversiktlig. 2, 3 og 4 er det ikke.
      2. **Lag en tabell**, og se på hvor mye det øker.
      3. **Tegn.** Hva kommer til fra den ene figuren til den neste?
      4. **Tell på to måter.** Får du samme formel, er du antakelig på rett spor.
      5. **Prøv å velte regelen.** Test den på et tall du ikke brukte da du fant den.

      Det siste er det folk hopper over. En regel som bare er prøvd på tallene den ble laget av, er som en prøve der du har skrevet spørsmålene selv.

      Bruk også enhetene og fornuften. Et figurnummer kan ikke være 24,5, og et antall stoler kan ikke være negativt. Gir formelen slike svar, betyr det enten at du har regnet feil, eller at det du leter etter, ikke finnes i mønsteret. Begge deler er verdt å vite.`
    ], oppg: [
      O(1, D`Finn ledd nummer 30 i følgen $4, 10, 16, 22, \ldots$`, D`Formelen er $6n-2$, så ledd 30 er 178.`),
      O(1, D`Hva er trekanttall nummer 12?`, D`$\frac{12\cdot 13}{2}=78$`),
      O(2, D`Finn et moteksempel til påstanden «$n^2$ er alltid større enn $n$».`, D`$n=1$ gir $1=1$, og $n=0$ gir $0=0$. (En brøk som $\frac{1}{2}$ virker også hvis $n$ ikke må være et helt tall.)`),
      O(2, D`Seks lag skal møte hverandre én gang hver. Hvor mange kamper blir det? Hva blir det med åtte lag?`, D`$\frac{6\cdot 5}{2}=15$ og $\frac{8\cdot 7}{2}=28$.`),
      O(3, D`Et mønster har $n^2+2$ ruter i figur $n$. Hvor mange ruter er det i figur 1 til 4? Er følgen lineær? Hvordan ser du det?`, D`3, 6, 11 og 18. Nei, økningen er 3, 5 og 7, altså ikke den samme hver gang.`),
      O(3, D`Rekkverket langs en gangbro har stolper med 2 meters mellomrom, og det står en stolpe i hver ende. Finn en formel for lengden på broa når det er $n$ stolper. Hvor mange stolper har en bro på 48 m?`, D`Det er ett mellomrom mindre enn stolper: $2(n-1)$ meter. $2(n-1)=48$ gir $n=25$.`),
      O(4, D`Vis at summen av et tall, det dobbelte av tallet og det tredobbelte av tallet alltid er delelig med 6.`, D`$n+2n+3n=6n$.`),
      O(4, D`En elev finner formelen $5n-1$ for følgen $4, 9, 16, \ldots$ fordi den stemmer for de to første leddene. Hva har gått galt? Finn en bedre formel.`, D`$5n-1$ gir 4, 9, 14, og det tredje leddet stemmer ikke. Eleven prøvde bare tallene formelen ble laget av. $(n+1)^2$ gir 4, 9, 16.`),
      O(5, D`Regn ut $3^2-1^2$, $\;4^2-2^2$, $\;5^2-3^2$ og $\;10^2-8^2$. Finn en regel, og vis med en figur eller med bokstaver hvorfor den gjelder. Kall tallet i midten $n$.`, D`8, 12, 16 og 36, altså fire ganger tallet i midten. Tegner du et kvadrat med side $n+1$ og fjerner et kvadrat med side $n-1$ fra midten, er det en ramme med bredde 1 igjen. Den kan deles i fire strimler på $n$ ruter.`),
      O(5, D`Følgen $1, 2, 4, 8, 16, 31, \ldots$ fra sirkelen er ikke dobling. Neste tall er 57. Undersøk forskjellene, og forskjellene mellom forskjellene, og fortsett til du ser et mønster. Bruk det til å finne tallet etter 57.`, D`Forskjellene er 1, 2, 4, 8, 15, 26. Neste rad: 1, 2, 4, 7, 11. Neste: 1, 2, 3, 4. Den fortsetter med 5. Bygg deg opp igjen: $11+5=16$, $\;26+16=42$, $\;57+42=99$. Neste tall er 99.`)
    ] }
  ],
  sam: [
    D`En tallfølge kan beskrives ved å si hvordan du kommer fra ett ledd til det neste, eller med en formel for ledd nummer $n$.`,
    D`Øker følgen med $d$ hver gang, er formelen $d\cdot n+k$.`,
    D`Trekanttall nummer $n$ er $\frac{n(n+1)}{2}$. Kvadrattall nummer $n$ er $n^2$, og det er summen av de $n$ første oddetallene.`,
    D`I et figurmønster leter du etter det som er likt, og det som kommer til. Skriv antallene som regnestykker, så ser du formelen.`,
    D`Ulike måter å telle på gir formler som ser forskjellige ut, men som er like når du regner dem ut.`,
    D`Mange eksempler beviser ikke at noe alltid gjelder. Ett moteksempel er nok til å vise at det ikke gjør det.`] }
]];
}
