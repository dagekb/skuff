/* Matematikk S2, kapittel 7: Stokastiske variabler. X er resultatet av ett kast i spillet: −1, 1 eller 3 med sannsynlighet 1/6, 4/6, 1/6. */
{
const { D, kap, n1, tx, inni, graf, stolper, abc, svar, UTEN, MED, fordeling } = BOKER["matte-s2"].hj;
BOKER["matte-s2"].mer = [...(BOKER["matte-s2"].mer || []), () => kap([
/* ================================================================ 7 */
{ navn: "Stokastiske variabler", laer: [
    "Sette opp en sannsynlighetsfordeling og regne ut forventningsverdien",
    "Regne ut og tolke varians og standardavvik",
    "Skille mellom standardavviket i en fordeling og i et utvalg",
    "Regne med summer og gjennomsnitt av stokastiske variabler, og vite når uavhengighet kreves"],
  inn: [
    D`Tirsdag 9. februar 2027 ringte en lærer. Hun hadde sett videoen og ville bruke «Ikke rydd bort» i en skoletime. Hun hadde ett spørsmål: «Hvor lenge varer et spill? Jeg har 45 minutter.»

    «Det kommer an på», sa Kasim.

    Det var riktig, og det hjalp ikke. Noen spill er ferdige på et kvarter. Andre går i ring, fordi noen stadig legger tilbake en brikke når det nesten er tomt. Et ærlig svar trenger to tall: hvor lenge et spill varer *vanligvis*, og hvor mye det pleier å *svinge*.

    De to tallene har navn, og de er temaet for dette kapitlet. Resten av boka hviler på dem.`],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Et tall som ikke er bestemt ennå", ferd: ["m13-stokastisk"], antall: [1, 1, 1, 1, 1], inn: [
      D`Kast terningen i spillet én gang. Blir den blank, legger du én brikke tilbake i esken. Blir den 2, 3, 4 eller 5, tar du én. Blir den 6, tar du tre. La $X$ være antall brikker som forlater esken i kastet. Før du kaster, vet du ikke hva $X$ blir. Men du vet hva den *kan* bli, og hvor sannsynlig hver verdi er når alle sidene på terningen er like sannsynlige:`,
      { tab: [["$x$", "$-1$", "1", "3"], ["$P(X=x)$", D`$\frac{1}{6}$`, D`$\frac{4}{6}$`, D`$\frac{1}{6}$`]], t: "Sannsynlighetsfordelingen til antall brikker i ett kast." },
      { regel: D`En **stokastisk variabel** $X$ gir et tall til hvert mulig utfall av et tilfeldig forsøk. **Sannsynlighetsfordelingen** sier hvor sannsynlig hver verdi er. Sannsynlighetene er aldri negative, og summen av dem er 1.

        Kan $X$ få verdiene $x_1,x_2,\ldots,x_m$, er **forventningsverdien**

        $$E(X)=\sum_{i=1}^{m}x_i\cdot P(X=x_i)$$

        Den kalles også $\mu$ (my).`, navn: "Forventningsverdi" },
      D`Vi skriver stor $X$ om variabelen og liten $x$ om en verdi den kan få. $P(X=3)=\frac{1}{6}$ leses «sannsynligheten for at $X$ blir 3».

      For spillet blir $E(X)=-1\cdot\frac{1}{6}+1\cdot\frac{4}{6}+3\cdot\frac{1}{6}=1$. I snitt forsvinner det én brikke per kast. Derfor sluttet spillet å gå i stå da gjengen fant på regelen om at seks betyr tre. Uten den ville forventningen vært $\frac{4}{6}+\frac{1}{6}-\frac{1}{6}=\frac{2}{3}$.

      Ordet *forventning* er litt uheldig. Det er ikke det du skal vente deg i neste kast. Det er det snittet nærmer seg når du kaster mange ganger. Tegner du stolpene som lodd på en planke, er forventningsverdien punktet der planken er i balanse.`,
      { f: fordeling([[-1, 1 / 6], [0, 0], [1, 4 / 6], [2, 0], [3, 1 / 6]], { merk: x => x === 1, xnavn: "x", h: 210, b: 360 }), t: D`Fordelingen til $X$. Den er symmetrisk om 1, og da er forventningsverdien 1.` },
      { eks: "En nettbutikk selger en trygghetsavtale til mobiler for 299 kroner. Med sannsynlighet 0,04 må butikken reparere mobilen for 2400 kroner, og med sannsynlighet 0,005 må den byttes for 8000. Hva tjener butikken i snitt per avtale? Bør du kjøpe den?", navn: "Trygghetsavtalen", los: [
        D`La $X$ være utgiften til butikken. Sannsynligheten for at ingenting skjer, er $1-0,04-0,005=0,955$.`,
        D`$E(X)=0\cdot 0,955+2400\cdot 0,04+8000\cdot 0,005=96+40=136$ kroner.`,
        D`Butikken tjener i snitt $299-136=163$ kroner per avtale. Selger den tusenvis av dem, blir snittet svært nær dette.`,
        "Kunden taper altså 163 kroner i snitt. Likevel kan avtalen være fornuftig for en som ikke har råd til en regning på 8000. Forventningsverdien sier hva som skjer i det lange løp. Den som bare har én mobil, lever ikke i det lange løp."] },
      D`### Å oversette en situasjon
      De fleste oppgavene begynner uten tabell. Gå fram slik: Bestem hva $X$ skal måle, og med hvilket fortegn. List opp *alle* verdiene $X$ kan få. Finn sannsynlighetene, og sjekk at de blir 1 til sammen. Først da regner du.

      Mangler det én sannsynlighet, finner du den fordi summen er 1. Mangler det to, trenger du en opplysning til, og ofte er det nettopp forventningsverdien.`,
      { eks: D`$X$ kan få verdiene 0, 2 og 5. $P(X=0)=0,3$, og $E(X)=2,3$. Finn de to andre sannsynlighetene.`, navn: "To ukjente", los: [
        D`Kall dem $p$ og $q$. Summen er 1, så $p+q=0,7$.`,
        D`Forventningsverdien gir $2p+5q=2,3$.`,
        D`Sett inn $p=0,7-q$: $1,4-2q+5q=2,3$, så $3q=0,9$ og $q=0,3$. Da er $p=0,4$.`] },
      { feil: D`«Verdiene er 0, 2 og 5, så forventningsverdien er $\frac{0+2+5}{3}\approx 2,3$.»`, rett: "Et vanlig gjennomsnitt gir alle verdiene like stor vekt. Forventningsverdien vekter hver verdi med sannsynligheten. De to blir bare sikkert like når alle verdiene er like sannsynlige. At svaret stemte nesten i dette eksemplet, er flaks." },
      { tenk: D`Kasim foreslår et tilbud: Betal 38 kroner for en kaffe, og kast terningen. Blir det seks, er kaffen gratis. Ylva sier at det i snitt er det samme som å sette ned prisen til omtrent 32 kroner. Stemmer det? Hva er likevel forskjellen?`, svar: D`Forventet inntekt per kopp er $38\cdot\frac{5}{6}\approx 31,67$ kr, så i snitt stemmer det. Forskjellen er at hver enkelt gjest enten betaler 38 eller 0, og at det er morsommere å fortelle om. Noen dager blir dessuten mye dyrere enn andre.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$P(X=0)=0,1$, $P(X=1)=0,6$ og $P(X=2)=a$. Finn $a$ og $E(X)$.`, svar: D`$a=0,3$ og $E(X)=0,6+0,6=1,2$` },
      { grad: 2, sp: UTEN + "Et idrettslag selger 200 lodd til 50 kroner. Ett lodd vinner 3000 kroner, og fem vinner 400 kroner. Finn forventet gevinst per lodd. Hvor mye tjener laget til sammen hvis alt blir solgt?", svar: D`$\frac{1\cdot 3000+5\cdot 400}{200}=25$ kr. Laget tjener $200\cdot(50-25)=5000$ kr.` },
      { grad: 3, sp: UTEN + D`Du kaster to mynter. Får du to mynt, vinner du 20 kroner, får du én mynt, vinner du 5, og ellers må du betale $b$ kroner. Finn $b$ slik at spillet er rettferdig ($E(X)=0$).`, svar: D`$\frac{1}{4}\cdot 20+\frac{1}{2}\cdot 5-\frac{1}{4}b=0$ gir $b=30$.` },
      { grad: 4, sp: "En bakst koster 9 kroner å lage og selges for 25. Usolgt bakst kastes. En dag blir etterspørselen 10, 11 eller 12 med sannsynlighetene 0,3, 0,4 og 0,3. Hvor mange bør bakeren lage? Sammenlign forventet fortjeneste.", svar: D`10: $10\cdot 16=160$ kr sikkert. 11: $160-9+25\cdot 0,7=168,50$ kr. 12: $168,50-9+25\cdot 0,3=167$ kr. Bakeren bør lage **11**.` },
      { grad: 5, sp: D`En terning kastes til den første sekseren kommer. La $X$ være antall kast. Begrunn at $E(X)=1+\frac{5}{6}E(X)$, og finn $E(X)$.`, svar: D`Det første kastet må gjøres uansett. Med sannsynlighet $\frac{5}{6}$ er det ingen sekser, og da er vi tilbake til start og trenger i snitt $E(X)$ kast til. Altså $\frac{1}{6}E(X)=1$ og $E(X)=6$. (Vi har forutsatt at forventningsverdien er endelig.)` }
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Hvor mye svinger det?", ferd: ["m13-varians"], antall: [1, 0, 0, 1, 0], inn: [
      D`Ylva vurderer to måter å fylle fortauet på til sommeren. Plan A er fire bord til. Plan B er en scene med konserter. Hun har anslått overskuddet i tusen kroner:`,
      { tab: [["Plan A", "10", "30"], ["Sannsynlighet", "0,5", "0,5"]], t: "Fire bord: litt eller litt mer." },
      { tab: [["Plan B", "−40", "20", "60"], ["Sannsynlighet", "0,2", "0,5", "0,3"]], t: "Scene: regn, vanlig vær eller fulle hus." },
      D`Begge har forventningsverdi 20. Regner du bare på den, er de like gode. Men med 57 000 kroner som smertegrense på kontoen er det ikke likegyldig om det kan gå 40 000 i minus. Vi trenger et mål på spredning.

      Det nærliggende er å regne ut hvor langt verdiene i snitt ligger fra $\mu$. Tar vi snittet av avvikene $x-\mu$, blir svaret alltid null, for pluss og minus opphever hverandre. Derfor kvadrerer vi først.`,
      { regel: D`La $X$ ha forventningsverdien $\mu$ og verdiene $x_1,\ldots,x_m$. **Variansen** er forventningsverdien av det kvadrerte avviket:

        $$Var(X)=\sum_{i=1}^{m}(x_i-\mu)^2\cdot P(X=x_i)$$

        **Standardavviket** er $\sigma=\sqrt{Var(X)}$. Det har samme enhet som $X$, og skrives også $\text{SD}(X)$.`, navn: "Varians og standardavvik" },
      { eks: "Finn standardavviket til overskuddet i plan A og plan B.", navn: "Samme snitt, ulik risiko", los: [
        D`Plan A: $(10-20)^2\cdot 0,5+(30-20)^2\cdot 0,5=100$, så $\sigma=10$.`,
        D`Plan B: $(-60)^2\cdot 0,2+0^2\cdot 0,5+40^2\cdot 0,3=720+480=1200$, så $\sigma=\sqrt{1200}\approx 34,6$.`,
        "Plan B svinger tre og en halv gang så mye. Tallene er i tusen kroner, akkurat som overskuddet. Variansen er i «tusen kroner i andre», og det er det ingen som har et forhold til. Derfor oppgir vi som regel standardavviket."] },
      { rad: [{ f: fordeling([[10, .5], [30, .5]], { des: 1, xnavn: "x", b: 300, h: 190, topp: .62 }), t: D`Plan A: $\mu=20$ og $\sigma=10$` }, { f: fordeling([[-40, .2], [20, .5], [60, .3]], { des: 1, xnavn: "x", b: 300, h: 190, topp: .62, farge: "oransje" }), t: D`Plan B: $\mu=20$ og $\sigma\approx 34,6$` }] },
      D`### En snarvei
      Er $\mu$ et stygt tall, er det tungvint å kvadrere alle avvikene. Da er dette lettere:`,
      { regel: D`$$Var(X)=E(X^2)-\mu^2$$

        der $E(X^2)=\sum_{i=1}^{m}x_i^2\cdot P(X=x_i)$.`, navn: "Varians uten avvik" },
      D`**Bevis.** Gang ut kvadratet: $(x_i-\mu)^2=x_i^2-2\mu x_i+\mu^2$. Gang med $P(X=x_i)$ og summer. Den første summen er $E(X^2)$. Den andre er $-2\mu\cdot E(X)=-2\mu^2$. Den tredje er $\mu^2\cdot 1$, for sannsynlighetene har sum 1. Til sammen blir det $E(X^2)-\mu^2$.

      For et kast i spillet er $E(X^2)=1\cdot\frac{1}{6}+1\cdot\frac{4}{6}+9\cdot\frac{1}{6}=\frac{14}{6}$. Da er $Var(X)=\frac{14}{6}-1^2=\frac{4}{3}$, og $\sigma=\sqrt{\frac{4}{3}}\approx 1,15$ brikker.

      ### Standardavvik i et utvalg
      Hittil har vi kjent sannsynlighetene. Har du i stedet *målinger*, kjenner du verken $\mu$ eller $\sigma$, og må anslå dem.`,
      { regel: D`Har du $n$ målinger $x_1,\ldots,x_n$ med gjennomsnitt $\bar{x}$, er **utvalgsstandardavviket**

        $$s=\sqrt{\frac{\sum_{i=1}^{n}(x_i-\bar{x})^2}{n-1}}$$

        $s$ er et anslag på $\sigma$, slik $\bar{x}$ er et anslag på $\mu$.`, navn: "Standardavvik fra målinger" },
      { eks: "Fem spill tok 34, 41, 36, 29 og 40 kast. Finn gjennomsnittet og utvalgsstandardavviket.", navn: "Fem spillkvelder", los: [
        D`$\bar{x}=\frac{34+41+36+29+40}{5}=36$.`,
        D`Avvikene er $-2,\ 5,\ 0,\ -7$ og 4. Kvadratsummen er $4+25+0+49+16=94$.`,
        D`$s=\sqrt{\frac{94}{4}}\approx 4,85$ kast.`] },
      D`Hvorfor $n-1$ og ikke $n$? Avvikene er målt fra $\bar{x}$, og $\bar{x}$ er regnet ut av de samme tallene. Det ligger derfor litt nærmere dem enn den ekte $\mu$ gjør, og kvadratsummen blir litt for liten. Å dele på $n-1$ retter opp det, så $s^2$ i snitt treffer $\sigma^2$. Med hundre målinger merker du knapt forskjellen. Med fem er den over ti prosent. På kalkulatoren finnes begge: $s$ heter ofte $s_x$ eller $\sigma_{n-1}$.`,
      { feil: "«Jeg fant sannsynlighetene i en tabell og delte på $n-1$ for sikkerhets skyld.»", rett: D`I en *fordeling* er det ingenting å dele på: Sannsynlighetene gjør jobben, og svaret er $\sigma$. Divisjon med $n-1$ hører bare til når du har målinger og anslår.` },
      { tenk: D`Kan standardavviket være null? Kan det være større enn forventningsverdien? Kan det være negativt?`, svar: D`Null: ja, når $X$ bare kan få én verdi. Større enn $\mu$: ja, det er det i plan B og for et kast i spillet. Negativt: nei, det er en kvadratrot.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$X$ er 2 eller 8, med sannsynlighet $\frac{1}{2}$ hver. Finn $\mu$, variansen og $\sigma$.`, svar: D`$\mu=5$, $Var(X)=9$ og $\sigma=3$` },
      { grad: 2, sp: UTEN + D`$P(X=0)=0,4$, $P(X=2)=0,5$ og $P(X=5)=0,1$. Finn variansen med snarveien, og finn $\sigma$.`, svar: D`$\mu=1+0,5=1,5$. $E(X^2)=2+2,5=4,5$. $Var(X)=4,5-2,25=2,25$ og $\sigma=1,5$.` },
      { grad: 3, sp: MED + "Seks målinger av ventetiden på et legekontor ga 12, 20, 15, 9, 22 og 18 minutter. Finn gjennomsnittet og utvalgsstandardavviket.", svar: D`$\bar{x}=16$. Kvadratsummen er $16+16+1+49+36+4=122$, og $s=\sqrt{\frac{122}{5}}\approx 4,9$ minutter.` },
      { grad: 4, sp: UTEN + D`En variabel har $P(X=-a)=P(X=a)=p$ og $P(X=0)=1-2p$. Vis at $\sigma=a\sqrt{2p}$. For hvilken $p$ er spredningen størst?`, svar: D`$\mu=0$, så $Var(X)=E(X^2)=2pa^2$ og $\sigma=a\sqrt{2p}$. $p$ kan høyst være $\frac{1}{2}$, og da er $\sigma=a$.` },
      { grad: 5, sp: D`Vis at når $X$ er 1 med sannsynlighet $p$ og 0 ellers, er $\mu=p$ og $Var(X)=p(1-p)$. For hvilken $p$ er variansen størst? Forklar med ord hvorfor det må være slik.`, svar: D`$E(X)=p$ og $E(X^2)=p$, så $Var(X)=p-p^2=p(1-p)$. Den er størst for $p=\frac{1}{2}$, der utfallet er mest usikkert. Er $p$ nær 0 eller 1, vet vi nesten svaret på forhånd.` }
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Når mange tall legges sammen", ferd: ["m13-sum-variabler"], antall: [1, 1, 1, 1, 1], inn: [
      D`Ett kast er lett å regne på. Læreren spurte om et helt spill, og det er mange kast etter hverandre. Hva vet vi om *summen*?

      Først en enklere ting. En drosjetur koster 60 kroner pluss 15 kroner per kilometer. Er lengden $X$ kilometer en stokastisk variabel, er prisen $15X+60$ det også.`,
      { regel: D`For alle tall $a$ og $b$ er

        $$E(aX+b)=a\cdot E(X)+b$$

        $$Var(aX+b)=a^2\cdot Var(X)$$

        Standardavviket til $aX+b$ er $|a|\cdot\sigma$.`, navn: "Gange og legge til" },
      D`**Bevis for den første.** $E(aX+b)=\sum(ax_i+b)p_i=a\sum x_ip_i+b\sum p_i$. Den første summen er $E(X)$, og den andre er 1. Reglene for summetegnet fra kapittel 1 gjør hele jobben.

      Variansen har ikke med $b$, for alle verdiene flyttes like langt og avstandene mellom dem er de samme. At det blir $a^2$, kommer av at avvikene kvadreres. Har drosjeturene $\mu=6,2$ km og $\sigma=2,1$ km, er prisen i snitt $15\cdot 6,2+60=153$ kroner, med standardavvik $15\cdot 2,1=31,50$ kroner. Startprisen på 60 er med i det første tallet og ikke i det andre.

      ### To variabler
      Legger vi sammen to stokastiske variabler, er forventningsverdien grei: Den er alltid summen av de to. Med spredningen er det annerledes. To variabler er **uavhengige** når utfallet av den ene ikke endrer sannsynlighetene for den andre. Da er $P(X=x\text{ og }Y=y)$ $=P(X=x)\cdot P(Y=y)$ for alle $x$ og $y$. Har den ene blitt uvanlig stor, er det da ingen grunn til at den andre skal bli det samtidig. Avvikene spiser hverandre litt opp.`,
      { regel: D`For alle stokastiske variabler $X$ og $Y$ er

        $$E(X+Y)=E(X)+E(Y)$$

        Er $X$ og $Y$ **uavhengige**, er dessuten

        $$Var(X+Y)=Var(X)+Var(Y)$$

        Det gjelder også $Var(X-Y)$: Variansene legges sammen.`, navn: "Summer" },
      D`**Hvorfor uavhengighet?** Sett $X=\mu_1+U$ og $Y=\mu_2+V$, der $U$ og $V$ er avvikene. Variansen til summen er $E((U+V)^2)=E(U^2)+2E(UV)+E(V^2)$. De to ytterste leddene er variansene. Det midterste er null når $U$ og $V$ er uavhengige, for da er $E(UV)=E(U)\cdot E(V)=0\cdot 0$. Henger de sammen, blir det igjen noe i midten, og regelen svikter.`,
      { regel: D`La $X_1,X_2,\ldots,X_n$ være **uavhengige** med samme forventningsverdi $\mu$ og standardavvik $\sigma$.

        - Summen $S$ har $E(S)=n\mu$ og standardavvik $\sqrt n\cdot\sigma$.
        - Gjennomsnittet $\overline{X}$ har $E(\overline{X})=\mu$ og standardavvik $\frac{\sigma}{\sqrt n}$.`, navn: "Mange like" },
      { eks: "Hvor mange brikker har forlatt esken etter 30 kast? Hvor lenge varer 36 kast hvis hvert kast i snitt tar 45 sekunder, med standardavvik 18 sekunder?", navn: "Svar til læreren", los: [
        D`Kastene er uavhengige, med $\mu=1$ og $\sigma^2=\frac{4}{3}$. Etter 30 kast er forventningen 30 brikker og variansen $30\cdot\frac{4}{3}=40$.`,
        D`Standardavviket er $\sqrt{40}\approx 6,3$ brikker. (Vi ser bort fra at esken aldri kan bli fullere enn 36.)`,
        D`Tiden: 45 sekunder er 0,75 minutter, og 18 sekunder er 0,3. Regner vi tidene som uavhengige, er forventningen for 36 kast $36\cdot 0,75=27$ minutter og standardavviket $\sqrt{36}\cdot 0,3=1,8$ minutter.`,
        "Etter tretti kast er esken i snitt nesten tom, men seks brikker fra eller til er helt vanlig. Skoletimen holder, *hvis* spillet er over etter 36 kast. Hvor ofte det er det, må vi vente med til kapittel 8."] },
      { f: graf({ x: [0, 108], y: [0, 124], steg: 20, stegY: 20, h: 240, b: 410, xnavn: "n", ynavn: "", f: [{ f: n => 1.1547 * n, fra: 0, til: 102, farge: "graa", stiplet: true }, { f: n => 1.1547 * Math.sqrt(n), fra: 0, til: 102, farge: "bla" }] }, M => tx(M.X(38), M.Y(92), "hvis alle bommet samme vei", { s: 15.5, f: "graa", a: "end" }).replace("text-anchor=\"end\"", "text-anchor=\"middle\"") + tx(M.X(78), M.Y(20), "standardavviket til summen", { s: 15.5, f: "bla" })), t: D`Spredningen i summen av $n$ kast vokser med $\sqrt n$, ikke med $n$. Etter 100 kast er den 11,5 brikker, ikke 115.` },
      D`### Kvadratrotregelen
      Dette er en av de viktigste setningene i statistikken. Summen svinger mer jo flere ledd den har, men *i forhold til* størrelsen svinger den mindre. Og gjennomsnittet svinger mindre jo flere målinger du har. Det er grunnen til at det hjelper å måle flere ganger. Men se på roten: Vil du halvere usikkerheten, må du måle *fire* ganger så mye. Vil du ha en tidel, må du ha hundre ganger så mye.`,
      { feil: D`«To kast til sammen er det samme som ett kast ganget med to, så standardavviket er $2\sigma$.»`, rett: D`$2X$ betyr at du kaster én gang og dobler. $X_1+X_2$ er to kast, og da kan et høyt og et lavt oppveie hverandre. Standardavvikene er $2\sigma$ og $\sqrt 2\sigma\approx 1,41\sigma$. Forventningsverdiene er like.` },
      { tenk: "Omsetningen i kafeen er i snitt 6200 kroner per dag med standardavvik 1900. Ylva regner ut standardavviket for en uke med seks åpningsdager. Hva får hun? Hva må hun ha forutsatt, og når er det feil?", svar: D`$\sqrt 6\cdot 1900\approx 4650$ kr. Hun har forutsatt at dagene er uavhengige og har samme fordeling. Regner det en hel uke, eller er det vinterferie, henger dagene sammen, og da svinger uka mer enn dette. Lørdager ligner dessuten ikke på mandager.` }
    ], oppg: [
      { grad: 1, sp: UTEN + D`$X$ har $\mu=20$ og $\sigma=3$. Finn forventningsverdien og standardavviket til $2X+5$ og til $-X$.`, svar: D`$2X+5$: 45 og 6. $-X$: $-20$ og 3.` },
      { grad: 2, sp: UTEN + D`$X$ og $Y$ er uavhengige med standardavvik 6 og 8. Finn standardavviket til $X+Y$ og til $X-Y$.`, svar: D`$\sqrt{36+64}=10$ i begge tilfellene` },
      { grad: 3, sp: MED + "En maskin fyller poser med 500 gram kaffe. Standardavviket er 2 gram. Posen selv veier 12 gram med standardavvik 0,5 gram. 24 poser legges i en kartong. Finn forventet vekt og standardavvik for innholdet i kartongen når alt er uavhengig.", svar: D`Én pose: 512 g og varians $4+0,25=4,25$. 24 poser: 12 288 g og $\sqrt{24\cdot 4,25}=\sqrt{102}\approx 10,1$ g.` },
      { grad: 4, sp: D`Et standardavvik for én måling er 12 enheter. Hvor mange uavhengige målinger må du ta for at standardavviket til gjennomsnittet skal bli 2? Hva om det skal bli 1?`, svar: D`$\frac{12}{\sqrt n}=2$ gir $n=36$. $\frac{12}{\sqrt n}=1$ gir $n=144$, fire ganger så mange.` },
      { grad: 5, sp: D`La $X$ være 1 med sannsynlighet $p$ og 0 ellers. Bruk regelen om summer til å vise at antall treff i $n$ uavhengige forsøk har $\mu=np$ og $\sigma=\sqrt{np(1-p)}$.`, svar: D`Antall treff er $X_1+\ldots+X_n$. Hver har $\mu=p$ og $Var=p(1-p)$. Forventningsverdiene gir $np$. Siden forsøkene er uavhengige, er variansen $np(1-p)$, og $\sigma$ er roten av den.` }
    ] },
/* ---------------------------------------------------------------- 7D */
  { navn: "Test deg selv", km: "KM3145", inn: [
      D`Oppgavene her ser ulike ut, men de aller fleste handler om å velge riktig linje i denne tabellen. Lær den slik du lærer gangetabellen.`,
      { tab: [["Størrelse", "Forventning", "Standardavvik"], [D`$aX+b$`, D`$a\mu+b$`, D`$|a|\sigma$`], [D`$X+Y$, uavhengige`, D`$\mu_1+\mu_2$`, D`$\sqrt{\sigma_1^2+\sigma_2^2}$`], [D`$X-Y$, uavhengige`, D`$\mu_1-\mu_2$`, D`$\sqrt{\sigma_1^2+\sigma_2^2}$`], [D`sum av $n$ uavhengige`, D`$n\mu$`, D`$\sqrt n\,\sigma$`], [D`gjennomsnitt av $n$ uavhengige`, D`$\mu$`, D`$\frac{\sigma}{\sqrt n}$`]], t: "Fem linjer som dekker nesten alt. Kolonnen i midten gjelder også når variablene henger sammen. Det gjør ikke den til høyre." },
      { eks: "En billett koster 180 kroner. Et flyselskap med 50 seter selger 52 billetter, fordi folk av og til ikke møter opp. Med sannsynlighet 0,07 møter 51, og med 0,02 møter 52. Hver passasjer som ikke får plass, koster selskapet 2500 kroner. Lønner det seg å selge de to ekstra?", navn: "To for mange", los: [
        D`La $X$ være antall som ikke får plass. $P(X=1)=0,07$, $P(X=2)=0,02$ og $P(X=0)=0,91$.`,
        D`$E(X)=0,07+0,04=0,11$. Forventet kostnad er $2500\cdot 0,11=275$ kroner.`,
        D`De to ekstra billettene gir 360 kroner. I snitt tjener selskapet $360-275=85$ kroner per tur.`,
        D`$E(X^2)=0,07+4\cdot 0,02=0,15$ og $Var(X)=0,15-0,0121=0,1379$. Standardavviket til kostnaden er $2500\cdot\sqrt{0,1379}\approx 928$ kroner. For én tur er 85 kroner ingenting mot svingningene. Over tusen turer er forventningen 85 000 og standardavviket $\sqrt{1000}\cdot 928\approx 29\,000$, og da er gevinsten temmelig sikker.`,
        "Regnestykket har ikke med at noen blir sinte og aldri kommer tilbake. Det må den som bestemmer, legge til selv."] },
      D`### Lag forventningen før du regner
      Se på fordelingen og gjett. Forventningsverdien *må* ligge mellom den minste og den største verdien. Standardavviket kan aldri være større enn halve avstanden mellom dem. Får du $\mu=12$ for en variabel som går fra 0 til 5, har du sannsynligvis glemt å gange med en sannsynlighet. Får du $\sigma=4$ for den samme, har du sannsynligvis glemt å trekke ut roten.

      ### Skriv ned forutsetningene
      Legger du sammen varianser, skal det stå «vi regner med at de er uavhengige» et sted i besvarelsen. Det er en påstand om virkeligheten, og av og til er den gal. To aksjer i samme bransje, to søsken på samme skole og to dager med samme lavtrykk er ikke uavhengige. Sensor vil gjerne se at du vet det.

      Spør deg selv: Hvis jeg får vite at $X$ ble uvanlig stor, endrer det hva jeg tror om $Y$? Er svaret nei, er de uavhengige. To kast med samme terning består prøven. Terningen husker ingenting av det som har skjedd før. Høyde og vekt til samme person består den ikke, og det gjør heller ikke antall solgte is og antall solgte solbriller på samme dag. I det siste tilfellet svinger summen *mer* enn regelen sier, for varme dager trekker begge opp. Er sammenhengen motsatt, som mellom is og kakao, svinger summen mindre. Butikker som selger begge deler, sover bedre.

      Merk til slutt hva du *ikke* kan svare på ennå. Vi vet at summen av 30 kast har forventning 30 og standardavvik 6,3. Vi vet ikke hvor sannsynlig det er at den blir minst 36. Til det må vi kjenne *formen* på fordelingen, og den kommer i de to neste kapitlene.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`En variabel har $P(X=1)=0,4$, $P(X=3)=0,4$ og $P(X=6)=0,2$. Finn $E(X)$ og $Var(X)$.`, svar: D`$E(X)=0,4+1,2+1,2=2,8$. $E(X^2)=0,4+3,6+7,2=11,2$, så $Var(X)=11,2-7,84=3,36$.` },
      { grad: 2, sp: UTEN + D`$X_1,\ldots,X_{25}$ er uavhengige med $\mu=40$ og $\sigma=10$. Finn forventningsverdi og standardavvik for summen og for gjennomsnittet.`, svar: "Summen: 1000 og 50. Gjennomsnittet: 40 og 2." },
      { grad: 2, sp: UTEN + D`Skriv $\sigma$ eller $s$: a) Standardavviket til øynene på en rettferdig terning. b) Standardavviket du regner ut av høyden til tretti elever for å anslå spredningen blant alle elever i landet. Hvilket av dem deles på $n-1$?`, svar: svar(D`$\sigma$, for fordelingen er kjent`, D`$s$, for det er et anslag fra et utvalg. Det er dette som deles på $n-1$.`) },
      { grad: 3, sp: MED + D`Sannsynligheten for skade på en sykkel er 0,06 i året, og en skade koster i snitt 3000 kroner. Et forsikringsselskap har 10 000 kunder. Hva må premien minst være? Hvorfor må den i praksis være høyere?`, svar: D`Forventet skade er 180 kr per kunde, så premien må minst være 180 kr. Selskapet må også dekke lønn, svindel og dårlige år, og de som velger å forsikre, har kanskje større risiko enn snittet.` },
      { grad: 3, sp: D`En elev finner $E(X^2)=20$ og $E(X)=5$. Hvorfor må det være en feil?`, svar: D`Da ville $Var(X)=20-25=-5$. En varians er et snitt av kvadrater og kan ikke være negativ. $E(X^2)$ er alltid minst $\mu^2$.` },
      { grad: 4, sp: UTEN + D`Du har 10 000 kroner. Aksje A og B har begge forventet avkastning 700 kroner på 10 000 og standardavvik 2000, og de er uavhengige. Finn forventning og standardavvik når du setter halvparten i hver. Hva er poenget?`, svar: D`$\frac{1}{2}A+\frac{1}{2}B$: forventningen er $350+350=700$. Variansen er $\frac{1}{4}\cdot 2000^2+\frac{1}{4}\cdot 2000^2=2\,000\,000$, så $\sigma=\frac{2000}{\sqrt 2}\approx 1414$ kr. Samme forventning, mindre risiko. Er de avhengige, blir gevinsten mindre.` },
      { grad: 4, sp: MED + "En kjøttdisk selger to slags pakker. Vekten av en pakke A har forventning 400 g og standardavvik 5 g, og en pakke B 380 g og 4 g. Du kjøper én av hver, og vektene er uavhengige. Finn forventning og standardavvik for *forskjellen* i vekt. Er det vanlig at B er tyngst?", svar: D`Forventningen er 20 g, og standardavviket er $\sqrt{25+16}\approx 6,4$ g. For at B skal være tyngst, må forskjellen ligge mer enn tre standardavvik under forventningen. Det er svært uvanlig.` },
      { grad: 5, sp: D`To spill har samme forventning per kast. I det ene er $X$ alltid 1. I det andre er $X$ enten $-9$ eller 11, like sannsynlig. Finn $\sigma$ for begge, og for summen av 100 kast. Hvilket spill ville du ha på en eske der det står «omtrent 100 kast»?`, svar: D`Det første har $\sigma=0$. Det andre har $\mu=1$ og $\sigma=10$. Etter 100 kast er begge summene i snitt 100, men i det andre er standardavviket $\sqrt{100}\cdot 10=100$. Det første varer like lenge hver gang og er kjedelig. Det andre kan ikke love noe. Et godt spill ligger imellom.` }
    ] }
  ],
  sam: [
    D`Forventningsverdien $\mu=E(X)=\sum x_i\cdot P(X=x_i)$ er det gjennomsnittet nærmer seg i det lange løp.`,
    D`Variansen er $E((X-\mu)^2)=E(X^2)-\mu^2$. Standardavviket $\sigma$ er roten av den og har samme enhet som $X$.`,
    D`Utvalgsstandardavviket $s$ regnes av målinger, deles på $n-1$ og er et anslag på $\sigma$.`,
    D`Forventningsverdier kan alltid legges sammen. **Varianser** kan bare legges sammen når variablene er uavhengige. Standardavvik legges aldri sammen.`,
    D`Summen av $n$ uavhengige har standardavvik $\sqrt n\sigma$, og gjennomsnittet har $\frac{\sigma}{\sqrt n}$.`],
  samf: fordeling([[-1, 1 / 6], [0, 0], [1, 4 / 6], [2, 0], [3, 1 / 6]], { merk: x => x === 1, xnavn: "x", h: 190, b: 360 }) }
])];
}
