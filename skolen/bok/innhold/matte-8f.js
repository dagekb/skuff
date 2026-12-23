/* Matte 8, kapittel 6: Likninger. Tegnesakene og tallene i rammen står i matte-8.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar } = BOKER["matte-8"].hj;
BOKER["matte-8"].mer = [...(BOKER["matte-8"].mer || []), () => [
{ navn: "Likninger", laer: [
    "Løse likninger på flere måter, og velge den som passer",
    "Løse likninger med parenteser, brøker og x på begge sider",
    "Lage likninger fra virkelige situasjoner",
    "Vurdere om svaret er riktig, og om det gir mening"],
  inn: [D`Uke 13. Det har vært kafékveld, og Runa teller kassa: 1175 kr. Hun la inn 300 kr i vekslepenger før de åpnet, og de solgte bare toast til 25 kr. Men lappen der noen skulle sette en strek for hver toast, har havnet i oppvaskkummen.

    Hvor mange toaster solgte de? Tallet er ikke borte. Det ligger gjemt i 1175. En likning er verktøyet for å få det fram igjen.`],
  del: [
/* ---------------------------------------------------------------- 6A */
  { navn: "Likninger", ferd: ["m8-likninger"], antall: [1, 1, 1, 0, 0], inn: [
      D`La $x$ være antall solgte toaster. Pengene i kassa kan skrives på to måter: som $25x+300$, og som 1175. Når to uttrykk er like mye verdt, setter vi likhetstegn mellom dem og får en **likning**:

      $$25x+300=1175$$

      Å **løse likningen** er å finne tallet $x$ må være for at den skal stemme. Tallet kalles **løsningen**. Her er tre måter.

      **Prøve og forbedre.** 30 toaster gir $750+300=1050$. For lite. 40 gir $1300$. For mye. 35 gir $875+300=1175$. Treff.

      **Regne baklengs.** Regelen ganger med 25 og legger til 300. Gå motsatt vei: $1175-300=875$, og $875:25=35$.

      **Gjøre det samme på begge sider.** Tenk på likningen som en vekt i balanse. Tar du bort like mye fra begge skålene, er den fortsatt i balanse.`,
      { f: F.vekt(["x", "x", "3"], ["11"]), t: D`$2x+3=11$. Ta bort 3 på begge sider, og del begge sider i to: $x=4$.` },
      { f: F.steg([[D`25x+300=1175`], [D`25x=875`, "trekk fra 300 på begge sider"], [D`x=35`, "del begge sidene på 25"]]) },
      { regel: D`Du kan gjøre hva du vil med en likning, så lenge du gjør **det samme på begge sider**: legge til, trekke fra, gange eller dele (men ikke gange med eller dele på null).

        **Ta prøve** til slutt: Sett løsningen inn i den opprinnelige likningen, og se om sidene blir like.`, navn: "Å løse en likning" },
      D`Hvilken metode er best? Prøving krever ingen regler, og gir god følelse for tallene, men er treg når svaret er 3,75. Å regne baklengs går fort når $x$ bare står ett sted. Å gjøre det samme på begge sider virker også når $x$ står flere steder, og det er den metoden resten av kapitlet bygger på.

      ### Når x står på begge sider
      Noen likninger har $x$ på begge sider. Da tar du bort like mange $x$ fra hver, til det bare er $x$ igjen på den ene.`,
      { eks: D`Løs likningen $5x+4=2x+19$.`, f: F.vekt(["x", "x", "x", "x", "x", "4"], ["x", "x", "19"]), los: [
        D`Trekk fra $2x$ på begge sider: $3x+4=19$.`,
        D`Trekk fra 4: $3x=15$.`,
        D`Del på 3: $x=5$.`,
        D`**Prøve:** Venstre side: $5\cdot 5+4=29$. Høyre side: $2\cdot 5+19=29$. Like.`] },
      { eks: D`Løs likningen $17-3x=5$.`, los: [
        D`Her står det minus foran $x$. Legg til $3x$ på begge sider, så forsvinner minustegnet: $17=5+3x$.`,
        D`Trekk fra 5: $12=3x$. Del på 3: $4=x$, altså $x=4$. Det spiller ingen rolle hvilken side $x$ havner på.`,
        D`**Prøve:** $17-3\cdot 4=17-12=5$. Det stemmer.`] },
      { eks: D`Løs likningen $\frac{x}{3}+2=7$.`, los: [
        D`Trekk fra 2: $\frac{x}{3}=5$.`,
        D`$x$ er delt på 3. Det motsatte er å gange med 3: $x=15$.`,
        D`**Prøve:** $\frac{15}{3}+2=5+2=7$.`] },
      { feil: D`$4x+5=2x+13$, altså $4x=2x+18$`, rett: D`Femmeren er trukket fra på venstre side, men *lagt til* på høyre. Når 5 trekkes fra på begge sider, blir det $4x=2x+8$, og så $2x=8$ og $x=4$. Prøve: $16+5=21$ og $8+13=21$.` },
      { tenk: D`Likningen $x+5=x+9$ ser enkel ut. Hva er $x$?`, svar: D`Ingen tall passer. Et tall pluss 5 kan aldri være det samme som tallet pluss 9. Trekker du fra $x$ på begge sider, står det $5=9$, og det er aldri sant. Likningen har ingen løsning.` }
    ], oppg: [
      O(1, abc(D`Løs likningene, og ta prøve på den siste.`, "$x+8=21$", "$6x=54$", "$3x+4=19$"), svar("$x=13$", "$x=9$", "$x=5$. Prøve: $15+4=19$.")),
      O(1, D`Er $x=6$ en løsning av $4x-5=2x+7$? Vis hvordan du finner det ut uten å løse likningen.`, D`Ja. Sett inn: $24-5=19$ og $12+7=19$.`),
      O(2, abc(D`Løs likningene.`, "$7x-3=4x+12$", "$20-2x=6$", D`$5+\frac{x}{6}=9$`), svar("$x=5$", "$x=7$", "$x=24$")),
      O(2, D`Tegn en vekt som viser $3x+2=x+10$. Tegn også hvordan den ser ut etter hvert steg fram til løsningen.`, D`Ta bort én $x$ på hver side: $2x+2=10$. Ta bort 2: $2x=8$. Halver: $x=4$.`),
      O(3, abc(D`Løs likningene.`, "$2x+9=5x+15$", "$0,5x+3=8$", "$8=3-x$"), svar("$x=-2$", "$x=10$", "$x=-5$")),
      O(3, D`Aksel har løst likningen slik: $\;6x-4=2x+8$, $\;4x-4=8$, $\;4x=4$, $\;x=1$. Finn feilen, og løs riktig. Hvordan kunne Aksel ha oppdaget den selv?`, D`I tredje linje er 4 trukket fra på høyre side i stedet for lagt til. Riktig: $4x=12$ og $x=3$. Prøve med $x=1$ ville gitt 2 på venstre og 10 på høyre side.`),
      O(4, D`Løs $9x+7=4x+42$ på to måter: ved å prøve og forbedre i en tabell, og ved å gjøre det samme på begge sider. Hva er fordelen med hver av dem?`, D`$5x=35$ og $x=7$. I tabellen ser du hvordan hver side vokser, og at venstre side tar igjen høyre. Regningen er raskere, og virker like godt når svaret ikke er et helt tall.`),
      O(4, D`Hvilket tall må stå i ruta for at $x=4$ skal være løsningen? $\;□\cdot x+3=2x+15$`, D`Sett inn $x=4$: $4\cdot□+3=23$, så $4\cdot□=20$ og ruta er 5.`),
      O(5, D`Lag tre likninger med $x$ på begge sider: en med løsningen 7, en med løsningen $-3$ og en med løsningen $\frac{1}{2}$. Forklar hvordan du kan være sikker på at de blir riktige.`, D`Bestem løsningen først, og regn ut hva sidene må bli. For eksempel $3x+1=x+15$ (begge er 22), $\;2x+10=x+7$ (begge er 4) og $4x+1=2x+2$ (begge er 3).`),
      O(5, D`Runa påstår: «Har likningen minus foran $x$ på begge sider, kan jeg bytte fortegn på alle leddene med en gang.» Prøv på $-3x+8=-x-2$. Har hun rett, og i så fall hvorfor?`, D`Ja. Å bytte alle fortegn er å gange begge sider med $-1$. $3x-8=x+2$ gir $2x=10$ og $x=5$. Prøve: $-15+8=-7$ og $-5-2=-7$.`)
    ] },
/* ---------------------------------------------------------------- 6B */
  { navn: "Parenteser og brøker", ferd: ["m8-likning-parentes"], antall: [1, 0, 1, 1, 0], inn: [
      D`Marte pakker fire like kasser til en utstilling. I hver ligger det $x$ bilder og 3 festekroker. Til sammen er det like mange ting i kassene som $x+27$. Hvor mange bilder er det i hver kasse?

      Likningen er $4(x+3)=x+27$. Parentesen er det som står i veien. Du kan se for deg at Marte tømmer alle kassene utover gulvet: Da ligger det $4x$ bilder og 12 kroker der. Å tømme kassene er å **løse opp parentesen**.`,
      { f: F.steg([[D`4(x+3)=x+27`], [D`4x+12=x+27`, "gang inn i parentesen"], [D`3x+12=27`, "trekk fra x på begge sider"], [D`3x=15`, "trekk fra 12"], [D`x=5`, "del på 3"]]) },
      D`Prøve: Venstre side er $4\cdot 8=32$. Høyre side er $5+27=32$. Det er altså fem bilder i hver kasse.

      ### Få bort brøkene
      Med brøker i likningen kan du regne med brøkene hele veien, men det er lettere å bli kvitt dem først. Ganger du **hvert ledd på begge sider** med fellesnevneren, forsvinner alle nevnerne. Vekta tåler det, for du gjør det samme med alt.`,
      { eks: D`Løs likningen $\frac{x}{4}+3=\frac{x}{2}-1$.`, los: [
        D`Fellesnevneren til 4 og 2 er 4. Gang alle fire leddene med 4.`,
        D`$4\cdot\frac{x}{4}=x$, $\;4\cdot 3=12$, $\;4\cdot\frac{x}{2}=2x$ og $4\cdot 1=4$.`,
        D`$x+12=2x-4$.`,
        D`Trekk fra $x$ og legg til 4: $16=x$.`,
        D`**Prøve:** $\frac{16}{4}+3=7$ og $\frac{16}{2}-1=7$.`] },
      { eks: D`Løs likningen $\frac{x+5}{3}=x-1$.`, los: [
        D`Gang begge sider med 3. Hele høyresiden skal ganges, så den må ha parentes: $x+5=3(x-1)$.`,
        D`$x+5=3x-3$.`,
        D`Trekk fra $x$ og legg til 3: $8=2x$, så $x=4$.`,
        D`**Prøve:** $\frac{4+5}{3}=3$ og $4-1=3$.`] },
      { regel: D`1. Løs opp parentesene. Minus foran skifter fortegn på alle leddene.
        2. Gang alle leddene med fellesnevneren hvis det er brøker.
        3. Trekk sammen på hver side for seg.
        4. Samle $x$ på den ene siden og tallene på den andre.
        5. Del på tallet foran $x$, og ta prøve.`, navn: "Oppskrift på en stor likning" },
      { eks: D`Løs likningen $12-2(x-1)=x+2$.`, los: [
        D`$-2$ ganges med begge leddene i parentesen: $12-2x+2=x+2$.`,
        D`Trekk sammen: $14-2x=x+2$.`,
        D`Legg til $2x$ og trekk fra 2: $12=3x$, så $x=4$.`,
        D`**Prøve:** $12-2\cdot 3=6$ og $4+2=6$.`] },
      { feil: D`$\frac{x}{2}+3=8$, så vi ganger med 2 og får $x+3=16$.`, rett: D`3 er også et ledd, og må ganges med 2. Da blir det $x+6=16$ og $x=10$. Prøve: $\frac{10}{2}+3=8$.` },
      D`### Ingen løsning, eller alle tall
      Noen ganger forsvinner $x$ mens du regner. Da er det det som står igjen, som gir svaret.

      $3(x+1)=3x+4$ blir $3x+3=3x+4$, og så $3=4$. Det er aldri sant, uansett hva $x$ er. Likningen har **ingen løsning**.

      $4(x-2)+8=4x$ blir $4x=4x$, og så $0=0$. Det er alltid sant. **Alle tall** er løsninger. De to sidene var det samme uttrykket i forkledning.

      Se derfor alltid på siste linje. Står det $x$ lik et tall, har du én løsning. Står det bare tall igjen, spør du: Er dette sant? Er det usant, passer ingen verdier. Er det sant, passer alle. Kommer du til $x=0$, er det en helt vanlig løsning, og ikke det samme som at løsningen mangler.`
    ], oppg: [
      O(1, abc(D`Løs likningene.`, "$3(x+1)=18$", "$2(x-4)=10$", "$5(2x+1)=25$"), svar("$x=5$", "$x=9$", "$x=2$")),
      O(1, D`Du skal løse $\frac{x}{5}+2=6$ ved å gange alle leddene med 5. Skriv hva hvert ledd blir, og løs likningen.`, D`$x+10=30$, så $x=20$.`),
      O(2, abc(D`Løs likningene.`, "$4(x-1)=2x+8$", "$7x-(2x+3)=17$", D`$\frac{x}{3}-1=\frac{x}{6}$`), svar("$x=6$", "$x=4$", "$x=6$")),
      O(2, D`Et rektangel er 3 cm bredt og $x+4$ cm langt. Arealet er 27 cm². Lag en likning, og finn lengden.`, D`$3(x+4)=27$ gir $x+4=9$ og $x=5$. Lengden er 9 cm.`),
      O(3, D`Finn feilen: $\;10-3(x-2)=1$, $\;10-3x-6=1$, $\;4-3x=1$, $\;x=1$. Løs likningen riktig, og ta prøve.`, D`$-3\cdot(-2)=+6$. $16-3x=1$ gir $3x=15$ og $x=5$. Prøve: $10-3\cdot 3=1$.`),
      O(3, abc(D`Hvor mange løsninger har likningen?`, "$5(x+2)=5x+10$", "$5(x+2)=5x+2$", "$5(x+2)=2x+10$"), svar("Alle tall er løsninger.", "Ingen løsning.", "Én løsning: $x=0$. Null er et tall som alle andre, så det er noe annet enn «ingen løsning».")),
      O(4, D`I en likebeint trekant er de to like lange sidene $3(x-1)$ og $2x+4$ cm. Den tredje siden er $x+5$ cm. Hvor lang er omkretsen?`, D`$3x-3=2x+4$ gir $x=7$. Sidene er 18, 18 og 12 cm, og omkretsen er 48 cm.`),
      O(4, D`Løs likningen $\frac{2x+1}{3}=\frac{x+4}{2}$. Forklar hvorfor det er lurt å gange med 6.`, D`6 er delelig med begge nevnerne, så begge brøkene forsvinner på en gang: $2(2x+1)=3(x+4)$, $4x+2=3x+12$ og $x=10$. Prøve: $\frac{21}{3}=7$ og $\frac{14}{2}=7$.`),
      O(5, D`I likningen $a(x+2)=3x+b$ er $a$ og $b$ faste tall du kan velge. Velg dem slik at likningen får ingen løsning, slik at alle tall passer, og slik at løsningen er $x=1$.`, D`Ingen løsning: $a=3$ og $b$ alt annet enn 6. Alle tall: $a=3$ og $b=6$. $x=1$: $3a=3+b$, for eksempel $a=2$ og $b=3$.`),
      O(5, D`Lag en likning som inneholder både en parentes og en brøk, og som har løsningen $x=-2$. Bytt med en medelev, og sammenlign framgangsmåtene deres.`, D`For eksempel $\frac{2(x+5)}{3}=2$. Prøve: $\frac{2\cdot 3}{3}=2$.`)
    ] },
/* ---------------------------------------------------------------- 6C */
  { navn: "Likninger fra virkeligheten", ferd: ["m8-likning-tekst"], antall: [1, 0, 1, 0, 1], inn: [
      D`Den vanskelige delen er sjelden å løse likningen. Det er å lage den. Ingen kommer bort til deg på gata og sier «$3x+4=19$». De sier noe om busser, billetter og bursdager.

      En strategi som nesten alltid virker, er å finne **noe du kan skrive på to måter**. Pengene i kassa er 1175, og de er $25x+300$. Sett likhetstegn mellom, så har du likningen.`,
      { regel: D`1. **Gi det ukjente et navn.** Skriv: «La $x$ være …», med enhet.
        2. **Skriv det samme på to måter**, og sett likhetstegn mellom.
        3. **Løs** likningen.
        4. **Svar på spørsmålet**, og vurder om svaret er rimelig. Prøv det mot teksten, ikke bare mot likningen.`, navn: "Fire steg" },
      { eks: D`En leietaker betalte 1525 kr. Prisen er 250 kr per time og 400 kr fast. Hvor lenge leide de hallen?`, los: [
        D`La $t$ være antall timer. Prisen er 1525, og den er $250t+400$.`,
        D`$250t+400=1525$ gir $250t=1125$ og $t=4,5$.`,
        D`De leide i 4 og en halv time. Det er rimelig, for 4 timer koster 1400 kr og 5 timer koster 1650 kr.`] },
      { eks: D`Hallen har 96 medlemmer. Det er 16 flere fra 8. trinn enn fra 9. trinn, og halvparten så mange fra 10. trinn som fra 9. trinn. Hvor mange er det fra hvert trinn?`, f: stang([{ navn: "9. trinn", d: [[32, "x", "bla"]] }, { navn: "8. trinn", d: [[32, "x", "bla"], [16, "16", "gul"]] }, { navn: "10. trinn", d: [[16, "x/2", "bla"]] }], { b: 420 }), los: [
        D`Alle sammenlignes med 9. trinn, så la $x$ være antallet derfra. Da er det $x+16$ fra 8. trinn og $\frac{x}{2}$ fra 10. trinn.`,
        D`Antallet til sammen er 96: $\;x+x+16+\frac{x}{2}=96$.`,
        D`Gang alle ledd med 2: $\;2x+2x+32+x=192$, altså $5x=160$ og $x=32$.`,
        D`32 fra 9. trinn, 48 fra 8. og 16 fra 10. Kontroll: $32+48+16=96$.`] },
      D`Legg merke til at $x$ ikke var hele svaret. Det er vanlig å stoppe for tidlig. Les spørsmålet en gang til når likningen er løst.

      ### Når koster to tilbud like mye?
      Gjengen skal trykke T-skjorter. Firma A tar 500 kr for å lage trykket og 70 kr per skjorte. Firma B tar 95 kr per skjorte og ingenting for trykket. Prisene er like når $500+70x=95x$. Da er $500=25x$ og $x=20$. Skal de ha færre enn 20 skjorter, er B billigst. Skal de ha flere, er A billigst. Slike valg får sitt eget delkapittel når vi kommer til funksjoner.

      ### Er svaret mulig?
      Likningen vet ikke hva $x$ betyr. Det er din jobb å huske det.`,
      { eks: D`Torunn er 57 år, og Marte er 13. Når er Torunn nøyaktig tre ganger så gammel som Marte? Og når er hun fem ganger så gammel?`, los: [
        D`Om $x$ år er de $57+x$ og $13+x$ år.`,
        D`Tre ganger: $57+x=3(13+x)$, altså $57+x=39+3x$. Da er $18=2x$ og $x=9$. Om ni år er de 66 og 22, og $3\cdot 22=66$.`,
        D`Fem ganger: $57+x=5(13+x)$, altså $57+x=65+5x$. Da er $-8=4x$ og $x=-2$.`,
        D`Minus to år! Det betyr for to år siden. Da var de 55 og 11, og $5\cdot 11=55$. Et negativt svar kan være helt fornuftig, men du må tolke det.`] },
      { feil: D`187 elever skal på tur i busser med 45 plasser. $45x=187$ gir $x\approx 4,2$, så de trenger 4 busser.`, rett: D`Med 4 busser er det bare 180 plasser, og sju elever blir stående igjen. Her må du runde *opp*, til 5. Avrunding i virkeligheten følger situasjonen, ikke avrundingsreglene.` }
    ], oppg: [
      O(1, D`Lina tenker på et tall. Hun ganger det med 6 og trekker fra 8. Da får hun 40. Lag en likning, og finn tallet.`, D`$6x-8=40$ gir $x=8$.`),
      O(1, D`Fire venner deler en pose drops. De får 7 hver, og det blir 3 til overs. Hvor mange drops var det? Skriv en likning som passer.`, D`For eksempel $\frac{x-3}{4}=7$, eller $x=4\cdot 7+3$. Det var 31 drops.`),
      O(2, D`En rørlegger tar 650 kr for å møte opp og 900 kr per time. Regningen ble på 3350 kr. Hvor lenge varte jobben?`, D`$900x+650=3350$ gir $x=3$ timer.`),
      O(2, D`Et rektangel er 5 cm lengre enn det er bredt. Omkretsen er 54 cm. Finn sidene.`, D`$2x+2(x+5)=54$ gir $4x=44$ og $x=11$. Sidene er 11 cm og 16 cm.`),
      O(3, D`Tre hele tall som kommer etter hverandre, har summen 84. Finn dem. Kan summen av tre slike tall være 100?`, D`$n+(n+1)+(n+2)=84$ gir $3n=81$: 27, 28 og 29. Summen er alltid $3n+3$, som er delelig med tre. Det er ikke 100, så svaret er nei.`),
      O(3, D`I en kiosk koster en is 12 kr mer enn en brus. Tre is og to brus koster 186 kr. Hva koster en is?`, D`La brusen koste $x$ kr: $3(x+12)+2x=186$ gir $5x=150$ og $x=30$. En is koster 42 kr.`),
      O(4, D`Omid har 1200 kr og bruker 75 kr hver uke. Hodan har 300 kr og sparer 60 kr hver uke. Når har de like mye? Vurder svaret.`, D`$1200-75x=300+60x$ gir $135x=900$ og $x\approx 6,7$. De har aldri akkurat like mye ved slutten av en uke. Etter 6 uker har Omid mest (750 mot 660), og etter 7 uker har Hodan mest (720 mot 675).`),
      O(4, D`Lag en tekstoppgave som passer til likningen $45x+120=30x+300$. Løs den, og sjekk at svaret gir mening i din tekst.`, D`$x=12$. For eksempel: To treningssentre tar 120 kr og 300 kr i innmelding, og 45 kr og 30 kr per time. Ved hvor mange timer koster de like mye? Ved 12 timer, og da koster begge 660 kr.`),
      O(5, D`På en konsert ble en tredel av billettene solgt den første dagen. Halvparten av resten ble solgt den andre dagen. Da var det 40 igjen. Hvor mange billetter var det? Løs både med en tegning og med en likning.`, D`Halvparten av to tredeler er en tredel. Da er også de 40 en tredel, og det var 120 billetter. Likning: $x=\frac{x}{3}+\frac{x}{3}+40$.`),
      O(5, D`En far er 30 år eldre enn barnet sitt. Om fem år er han fire ganger så gammel. Hvor gammelt er barnet? Bytt så ut «fem år» med «tolv år», løs på nytt, og forklar hva svaret betyr.`, D`$x+35=4(x+5)$ gir $x=5$. Med tolv år: $x+42=4(x+12)$ gir $x=-2$. Barnet er altså ikke født ennå, men kommer om to år.`)
    ] },
/* ---------------------------------------------------------------- 6D */
  { navn: "Test deg selv", km: "KM13304 KM13301", inn: [
      D`### Måleren i gangen
      I uke 15 kommer Idris inn med snø på skoene og et tall på hånda. Han har lest av strømmåleren som hører til hallen. Da de flyttet inn, viste den 41 250 kilowattimer. Nå viser den 43 950.

      «Jeg har regnet med 180 kilowattimer i uka hele tiden», sier han. «Men det er bare noe jeg har regnet ut på papiret. Hvordan vet jeg at det stemmer?» Jonatan ser fornøyd ut. Det var akkurat det han hadde tenkt å spørre om.`,
      { eks: D`Bruk en likning til å undersøke om 180 kWh per uke stemmer med måleren.`, los: [
        D`Anta at 180 er riktig, og la $x$ være antall uker siden de flyttet inn.`,
        D`Måleren viser da $41\,250+180x$, og vi vet at den viser 43 950.`,
        D`$180x=43\,950-41\,250=2700$, så $x=15$.`,
        D`Det er uke 15. Modellen stemmer med virkeligheten.`] },
      { f: stang([{ navn: "Nå", d: [[43950, "43 950", "graa"]] }, { navn: "Før + brukt", d: [[36000, "41 250", "bla"], [7950, "180x", "oransje"]] }], { b: 440 }), t: "De to stolpene er like lange, og det er likningen. (Den oransje delen er tegnet større enn den er.)" },
      D`At svaret ble *akkurat* 15, forteller mer enn at utregningen var riktig. Det forteller at det er lampene, og knapt noe annet, som henger på denne måleren. Verkstedet og kafeen har en egen måler som kommunen betaler. Skal gjengen få ned strømregningen, er det altså lyset de må gjøre noe med.

      Dette er en nyttig måte å bruke likninger på. Først *antar* du at modellen din er riktig. Så regner du ut noe du kan sjekke på en annen måte. Hadde svaret blitt 11 eller 23, måtte Idris ha lett etter feilen: et galt tall på lampene, en gal åpningstid, eller noe som sto på om natta.

      «Kan vi ikke bare skru det av om dagen?» sier Marte.

      «Prøv», sier Torunn. Marte går bort til bryteren, og hallen blir så mørk at noen velter en stol. Det finnes ikke et eneste vindu der inne.

      «Hvem er det som bygger en fabrikk uten vinduer?» sier Runa ut i mørket. Ingen svarer. Jonatan skriver det ned når lyset er på igjen.

      ### Før du begynner
      - Skriv alltid hva $x$ betyr. Det er halve jobben.
      - Finn noe som kan skrives på to måter.
      - Ta prøve i den *opprinnelige* likningen. En feil i første linje oppdages ikke hvis du prøver i andre.
      - Les spørsmålet på nytt før du skriver svaret. Skal det rundes opp eller ned? Er $x$ det de spurte om?`
    ], oppg: [
      O(1, abc(D`Løs likningene.`, "$5x-7=28$", "$3x+10=x+4$"), svar("$x=7$", "$x=-3$")),
      O(1, D`Skriv som en likning, og løs den: Det dobbelte av et tall, pluss 9, er 31.`, D`$2x+9=31$ gir $x=11$.`),
      O(2, D`Løs likningen $4(x-2)=x+13$, og ta prøve.`, D`$4x-8=x+13$ gir $3x=21$ og $x=7$. Prøve: $4\cdot 5=20$ og $7+13=20$.`),
      O(2, D`En spilleliste varer i 97 minutter. Den har én lang låt på 13 minutter, og resten varer i 3,5 minutter hver. Hvor mange låter er det på listen?`, D`$3,5x+13=97$ gir $x=24$. Med den lange er det 25 låter.`),
      O(3, D`Løs likningen $\frac{x}{2}+\frac{x}{5}=14$.`, D`Gang med 10: $5x+2x=140$, så $x=20$. Prøve: $10+4=14$.`),
      O(3, D`Nico er 4 år eldre enn Emma. For seks år siden var Nico dobbelt så gammel som henne. Hvor gamle er de nå?`, D`Emma er $x$, og Nico er $x+4$. $x+4-6=2(x-6)$ gir $x-2=2x-12$ og $x=10$. Emma er 10 år og Nico 14.`),
      O(4, D`Tre av vinklene i en firkant er like store. Den fjerde er 24 grader større enn hver av dem. Vinkelsummen er 360 grader. Finn vinklene, og kontroller summen.`, D`$3x+x+24=360$ gir $4x=336$ og $x=84$. Vinklene er 84, 84, 84 og 108 grader. $252+108=360$.`),
      O(4, D`En elev løser $\frac{x+6}{2}=x+1$ slik: $\;x+6=2x+1$, $\;x=5$. Eleven tar prøve i den *andre* linja og sier at det stemmer. Hva har gått galt, og hvorfor oppdaget ikke prøven det?`, D`Hele høyresiden må ganges med 2: $x+6=2x+2$, og $x=4$. Andre linje er allerede feil, så en prøve der sjekker bare at resten er regnet riktig. Prøven må tas i den opprinnelige likningen: $\frac{11}{2}=5,5$ er ikke 6.`),
      O(5, D`Tenk deg at en liten varmeovn på 1 kW hadde stått på i hallen 30 timer i uka på den samme måleren. Hva ville måleren da ha vist i uke 15? Etter hvor mange uker ville den passert 43 950?`, D`30 kWh mer per uke gir 210 kWh. $41\,250+210\cdot 15=44\,400$. $210x=2700$ gir $x\approx 12,9$, altså i løpet av uke 13.`),
      O(5, D`Lag en likning som ser vanskelig ut, men som du vet svaret på. Begynn med $x=6$, og gjør det samme på begge sider flere ganger: gang, legg til $x$, sett i en brøk. Skriv hvert steg, og la en medelev løse den baklengs.`, D`For eksempel: $x=6$, $\;2x=12$, $\;3x=12+x$, $\;3x+5=17+x$, $\;\frac{3x+5}{2}=\frac{17+x}{2}$. Fordi du har gjort det samme på begge sider hele veien, er løsningen fortsatt 6.`)
    ] }
  ],
  samf: svg(560, 128, [["3x + 2 = 14", 70, "bla"], ["3x = 12", 280, "oransje"], ["x = 4", 490, "gronn"]].map(([t, x, f]) => R(x - 64, 12, 128, 46, f, { r: 4, o: .3 }) + F.tx(x, 42, t, { s: 19 })).join("") + L(138, 35, 212, 35, { pil: true }) + L(348, 35, 422, 35, { pil: true }) + F.tx(175, 26, "− 2", { s: 16, f: "rod" }) + F.tx(385, 26, ": 3", { s: 16, f: "rod" }) + P("M490 62V84H70V66", "none", { k: "gronn" }) + P("M64 74L70 64L76 74", "none", { k: "gronn" }) + F.tx(280, 110, "Prøve i den opprinnelige likningen: 3 · 4 + 2 = 14", { s: 16, f: "gronn" }), "En likning løst i to steg, med prøve til slutt", 560),
  sam: [
    D`En likning sier at to uttrykk er like mye verdt. Løsningen er tallet som får den til å stemme.`,
    D`Gjør det samme på begge sider. Samle $x$ på den ene siden og tallene på den andre.`,
    D`Løs opp parenteser først. Med brøker ganger du alle leddene på begge sider med fellesnevneren.`,
    D`Forsvinner $x$, har likningen enten ingen løsning (det som står igjen, er usant) eller alle tall som løsning (det er sant).`,
    D`For å lage en likning finner du noe som kan skrives på to måter.`,
    D`Ta prøve i den opprinnelige likningen, og vurder om svaret gir mening i situasjonen.`] }
]];
}
