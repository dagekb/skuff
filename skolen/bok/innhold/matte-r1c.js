/* Lærebok: Matematikk R1, kapittel 3 (den deriverte). Se matte-r1.js for hodet og figurhjelperne. */
{
const { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED } = BOKER["matte-r1"].hj;
BOKER["matte-r1"].mer = [...(BOKER["matte-r1"].mer || []), () => [
/* ================================================================ 3 */
{ navn: "Den deriverte", laer: [
    "Regne ut og tolke gjennomsnittlig og momentan vekstfart, med riktig enhet",
    "Forklare den deriverte som en grenseverdi, og bruke definisjonen",
    "Finne den deriverte i et punkt geometrisk, algebraisk og numerisk",
    "Avgjøre om en funksjon er deriverbar i et punkt, og bevise at deriverbare funksjoner er kontinuerlige"],
  inn: [
    D`I 1950 sto Nigardsbreen 1092 meter lenger inne enn i 1900. Hvor fort trakk den seg tilbake *da*? Spørsmålet høres greit ut, men prøv å svare. Bruker du året etter, får du 56 meter i året. Bruker du året før, får du 47. Bruker du hele tiåret, får du noe annet igjen. Og hvis du kunne ha sett på bare den ene dagen, 1. oktober 1950, ville isen kanskje ikke flyttet seg så du merket det.

    Likevel er vi vant til å snakke om fart i et øyeblikk. Speedometeret i en bil viser et tall *nå*. I dette kapitlet gjør vi den tanken presis. Du kjenner den deriverte fra 1T. Nå har du grenseverdier og kontinuitet som verktøy, og da kan du si nøyaktig hva den deriverte er, når den finnes, og når den ikke gjør det.`],
  del: [
/* ---------------------------------------------------------------- 3A */
  { navn: "Hvor fort går det?", ferd: ["m12-vekstfart"], antall: [1, 2, 1, 2, 2], inn: [
      D`Den **gjennomsnittlige vekstfarten** til en størrelse er endringen i verdien delt på endringen i tid (eller i det som står på $x$-aksen):

      $$\frac{\Delta y}{\Delta x}=\frac{f(b)-f(a)}{b-a}$$

      Tegnet $\Delta$ er den greske bokstaven delta og betyr «endring i». På grafen er dette stigningstallet til **sekanten**, linja gjennom de to punktene. Her er gjennomsnittsfarten til Nigardsbreen, tiår for tiår:`,
      { tab: [["Periode", "Endring i $R$", "Meter per år"], ["1900–1910", "98 m", "9,8"], ["1910–1920", "174 m", "17,4"], ["1920–1930", "17 m", "1,7"], ["1930–1940", "220 m", "22,0"], ["1940–1950", "583 m", "58,3"], ["1950–1960", "613 m", "61,3"], ["1960–1972", "774 m", "64,5"], ["1972–1988", "172 m", "10,8"]], t: "Regnet ut av måleserien til NVE. De to siste periodene er 12 og 16 år, fordi 1970 mangler." },
      { eks: D`Fra 1945 til 1966 økte tilbaketrekningen fra 660 m til 2145 m. Finn den gjennomsnittlige vekstfarten, og gjør den om til meter per uke.`, navn: "De raske årene", los: [
        D`$\frac{R(66)-R(45)}{66-45}=\frac{2145-660}{21}=\frac{1485}{21}\approx 70,7$`,
        D`Enheten er meter delt på år: Breen trakk seg i snitt tilbake 70,7 meter i året.`,
        D`Et år har 52 uker: $\frac{70,7}{52}\approx 1,4$ meter i uka. En som besøkte breen hver helg, ville sett at noe skjedde.`] },
      D`Et snitt skjuler alltid noe. I 1946–1947 var endringen 113 m, og i 1955–1956 var den 53 m. Vil vi vite hvor fort det går akkurat i et øyeblikk, trenger vi den **momentane vekstfarten**. Den finner vi ved å la tidsrommet krympe mot null, som med steinen i kapittel 1. Resultatet er stigningstallet til **tangenten**, og vi kjenner det fra 1T som den deriverte, $f'(a)$.

      For en måleserie med én måling i året kan vi ikke la tidsrommet krympe under ett år. For en *modell* kan vi det. Det er en av grunnene til at vi lager modeller.`,
      { eks: D`En tank tømmes, og $V(t)=0,5t^2-20t+200$ er antall liter igjen etter $t$ minutter, $0\leq t\leq 20$. Finn vekstfarten etter 4 minutter, og sammenlign med gjennomsnittet for hele tømmingen.`, navn: "Snitt og øyeblikk", los: [
        D`Fra 1T vet vi at $(x^2)'=2x$, så $V'(t)=t-20$.`,
        D`$V'(4)=4-20=-16$. Etter 4 minutter minker vannmengden med 16 liter per minutt. Minustegnet forteller at den minker.`,
        D`Gjennomsnittet: $\frac{V(20)-V(0)}{20}=\frac{0-200}{20}=-10$ liter per minutt.`,
        D`Vannet renner raskest i starten, når trykket er størst. Når er farten lik gjennomsnittet? $t-20=-10$ gir $t=10$, midt i perioden. For en andregradsfunksjon er det alltid slik.`] },
      { f: graf({ x: [0, 22], y: [0, 220], steg: 2, stegY: 20, h: 270, xnavn: "minutter", ynavn: "liter", f: [{ f: t => .5 * t * t - 20 * t + 200, fra: 0, til: 20, navn: "V", navnX: 16, ved: 1, farge: "bla" }, { f: t => 200 - 10 * t, fra: 0, til: 20, farge: "gronn" }, { f: t => 128 - 16 * (t - 4), fra: 0, til: 12, farge: "rod" }], punkt: [{ x: 4, y: 128, farge: "rod" }, { x: 0, y: 200, farge: "gronn" }, { x: 20, y: 0, farge: "gronn" }] }, M => tx(M.X(9.5), M.Y(118), "sekant: −10", { f: "gronn", s: 14.5, a: "start" }) + tx(M.X(5.2), M.Y(38), "tangent: −16", { f: "rod", s: 14.5, a: "middle" })), t: D`Sekanten gir farten i snitt over 20 minutter. Tangenten i $t=4$ gir farten i øyeblikket.` },
      D`### Enheten forteller hva du har regnet ut
      Enheten til en vekstfart er alltid enheten på $y$-aksen delt på enheten på $x$-aksen. Er $T(h)$ temperaturen i grader ved høyden $h$ meter, har $T'(h)$ enheten grader per meter. Er $K(x)$ kostnaden i kroner for $x$ stoler, har $K'(x)$ enheten kroner per stol, og forteller omtrent hva den *neste* stolen koster. Skriv enheten hver gang. Da merker du også om du har svart på feil spørsmål.`,
      { regel: D`En full tolkning av $f'(a)=k$ har fire ting: **når** ($x=a$), **hva** som endrer seg, **hvilken vei** (øker eller minker) og **hvor fort** med enhet.

        Eksempel: $V'(4)=-16$ betyr: Etter 4 minutter minker vannmengden i tanken med 16 liter per minutt.`, navn: "Slik tolker du en derivert" },
      { feil: D`$V'(4)=-16$ betyr at det er $-16$ liter i tanken, eller at det renner ut 16 liter i løpet av det neste minuttet.`, rett: D`$V(4)=128$ er mengden. $V'(4)$ er *farten* mengden endrer seg med, akkurat da. I det neste minuttet renner det ut $V(4)-V(5)=128-112,5=15,5$ liter, litt mindre enn 16, for farten avtar hele tida.` },
      { tenk: D`$R(t)$ er tilbaketrekningen til breen. Hva ville det bety at $R'(t)=0$ ett år? Og hva med $R'(t)<0$?`, svar: D`$R'(t)=0$: Fronten står i ro akkurat da, selv om isen bak den fortsatt flyter framover. Den smelter like fort som den kommer. $R'(t)<0$: Tilbaketrekningen minker, altså går breen *fram*. Slik var det mellom 1924 og 1926 og mellom 1927 og 1930.` }
    ], oppg: [
      { grad: 2, sp: D`Vannstanden i en elv var 1,40 m klokka 6 og 2,15 m klokka 11. Finn den gjennomsnittlige vekstfarten i cm per time.`, svar: D`$\frac{215-140}{5}=15$ cm per time.` },
      { grad: 3, sp: D`Lufttemperaturen i høyden $h$ kilometer over en værstasjon er $T(h)=12-6,5h$ grader. Hva er $T'(h)$, og hva betyr tallet?`, svar: D`$T'(h)=-6,5$. Temperaturen synker med 6,5 grader for hver kilometer man går oppover, like fort i alle høyder.` },
      { grad: 4, sp: D`Bruk tabellen over tiårene. Anna sier: «Breen trakk seg fortere tilbake i 1960–1972 enn i 1950–1960.» Emil sier: «Det kan vi ikke vite.» Hvem har rett?`, svar: D`Begge har et poeng. Gjennomsnittsfarten var høyere, 64,5 mot 61,3 meter i året, så som påstand om snittet har Anna rett. Men forskjellen er liten, den siste perioden er lengre, og årene 1967–1971 er ikke målt. Emil har rett i at vi ikke vet hvordan farten var fra år til år.` },
      { grad: 5, sp: D`La $f(x)=ax^2+bx+c$. Vis at den gjennomsnittlige vekstfarten fra $p$ til $q$ alltid er lik den momentane vekstfarten midt mellom $p$ og $q$.`, svar: D`$\frac{f(q)-f(p)}{q-p}=\frac{a(q^2-p^2)+b(q-p)}{q-p}=a(p+q)+b$. Midtpunktet er $m=\frac{p+q}{2}$, og $f'(m)=2am+b$. Siden $2m=p+q$, blir det også $a(p+q)+b$.` }
    ] },
/* ---------------------------------------------------------------- 3B */
  { navn: "Definisjonen", ferd: ["m12-definisjon-derivert"], antall: [1, 2, 1, 2, 1], inn: [
      { f: sekanter({ x: [0, 5], y: [0, 9], h: 310, f: x => .4 * x * x - .4 * x + 1.4, a: 1, hh: [3, 2, 1], stig: .4, kurve: { navnX: 4.6, ved: 1 } , navn: ["", "", ""], ekstra: M => tx(M.X(1) - 6, M.Y(1.4) + 22, "(a, f(a))", { s: 14, f: "rod", a: "middle" }) + tx(M.X(4.95), M.Y(3.2) + 19, "tangent", { s: 14, f: "rod", a: "end" }) + tx(M.X(4) - 10, M.Y(6.2) - 4, "h = 3", { s: 14, f: "oransje", a: "end" }) + tx(M.X(3) - 10, M.Y(3.8) - 6, "h = 2", { s: 14, f: "gronn", a: "end" }) + tx(M.X(2) - 8, M.Y(2.2) - 8, "h = 1", { s: 14, f: "turkis", a: "end" }) }), t: D`Tre sekanter fra punktet $(a, f(a))$. Når $h$ krymper, dreier sekanten seg inn mot tangenten.` },
      D`Stigningstallet til sekanten gjennom $(a, f(a))$ og $(a+h, f(a+h))$ er $\frac{f(a+h)-f(a)}{h}$. I figuren blir det 1,6, så 1,2, så 0,8. Med $h=0,1$ er det 0,44, og med $h=0,01$ er det 0,404. Tallene har en grenseverdi, 0,4, og den definerer tangenten: *Tangenten er linja gjennom punktet med akkurat dette stigningstallet.*`,
      { regel: D`Den **deriverte** av $f$ i $x=a$ er

        $$f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$$

        når grenseverdien finnes. Da sier vi at $f$ er **deriverbar** i $a$. Setter vi $x$ for $a$, får vi en ny funksjon, $f'(x)$.`, navn: "Definisjonen av den deriverte" },
      D`Brøken inni grenseverdien blir alltid $\frac{0}{0}$ når $h=0$. Derfor må vi alltid regne den om før vi kan la $h$ gå mot null, akkurat som i kapittel 1. Vi får telleren over på en form der $h$ er en felles faktor, og forkorter. Det er lov, for $h$ er aldri null, bare på vei dit.`,
      { eks: D`Finn $f'(x)$ fra definisjonen når $f(x)=x^2-3x$.`, navn: "Et polynom", los: [
        D`$f(x+h)=(x+h)^2-3(x+h)=x^2+2xh+h^2-3x-3h$`,
        D`$f(x+h)-f(x)=2xh+h^2-3h=h(2x+h-3)$. Alle ledd uten $h$ er borte.`,
        D`$\frac{f(x+h)-f(x)}{h}=2x+h-3$`,
        D`$f'(x)=\lim_{h\to 0}(2x+h-3)=2x-3$`] },
      { eks: D`Finn $f'(x)$ fra definisjonen når $f(x)=\sqrt{x}$ og $x>0$.`, navn: "En rot", los: [
        D`Brøken er $\frac{\sqrt{x+h}-\sqrt{x}}{h}$. En rot i telleren: Vi utvider med den konjugerte, $\sqrt{x+h}+\sqrt{x}$.`,
        D`Telleren blir $(x+h)-x=h$. Brøken er altså $\frac{h}{h(\sqrt{x+h}+\sqrt{x})}=\frac{1}{\sqrt{x+h}+\sqrt{x}}$.`,
        D`Når $h\to 0$, går $\sqrt{x+h}$ mot $\sqrt{x}$, for rotfunksjonen er kontinuerlig.`,
        D`$f'(x)=\frac{1}{\sqrt{x}+\sqrt{x}}=\frac{1}{2\sqrt{x}}$. For eksempel er $f'(4)=\frac{1}{4}$.`] },
      { eks: D`Finn $f'(x)$ fra definisjonen når $f(x)=\frac{1}{x}$.`, navn: "En brøk", los: [
        D`$f(x+h)-f(x)=\frac{1}{x+h}-\frac{1}{x}=\frac{x-(x+h)}{x(x+h)}=\frac{-h}{x(x+h)}$`,
        D`Delt på $h$ blir det $\frac{-1}{x(x+h)}$.`,
        D`$f'(x)=\lim_{h\to 0}\frac{-1}{x(x+h)}=-\frac{1}{x^2}$. Den er negativ for alle $x\neq 0$. Det passer, for begge greinene av hyperbelen synker.`] },
      { feil: D`$\frac{f(x+h)-f(x)}{h}$ med $h=0$ er $\frac{0}{0}$, så $f'(x)=0$. Eller: $f(x+h)=x^2-3x+h$.`, rett: D`Sett aldri $h=0$ mens $h$ står i nevneren. Forkort først. Og $f(x+h)$ betyr at *hver* $x$ byttes ut med hele $(x+h)$, også inni potenser og røtter. Sjekk: Alle ledd uten $h$ skal bli borte når du trekker fra $f(x)$. Gjør de ikke det, er det en regnefeil.` },
      D`### Tre veier til samme tall
      Kompetansemålet sier at du skal kunne finne den deriverte i et punkt geometrisk, algebraisk og numerisk. Her er alle tre for $f(x)=\sqrt{x}$ i $x=4$.

      **Geometrisk:** Tegn grafen nøyaktig på rutepapir. Legg linjalen inntil i $(4, 2)$, så den følger kurven akkurat der, og tegn tangenten. Les av to punkter på *tangenten*, helst langt fra hverandre. Går den gjennom $(0, 1)$ og $(8, 3)$, er stigningstallet $\frac{3-1}{8-0}=0,25$.`,
      { f: graf({ x: [0, 9], y: [0, 4], b: 400, h: 220, f: [{ f: x => Math.sqrt(x), fra: 0, til: 9, navn: "f", navnX: 7.6, ved: -1, farge: "bla" }, { f: x => 1 + x / 4, fra: 0, til: 9, farge: "rod" }], punkt: [{ x: 4, y: 2, farge: "rod" }, { x: 0, y: 1, farge: "gronn" }, { x: 8, y: 3, farge: "gronn" }], linje: [{ x1: 0, y1: 1, x2: 8, y2: 1, farge: "graa", stiplet: true, b: 2 }, { x1: 8, y1: 1, x2: 8, y2: 3, farge: "graa", stiplet: true, b: 2 }] }, M => tx(M.X(5.6), M.Y(1) + 18, "8", { s: 15 }) + tx(M.X(8) + 10, M.Y(1.8), "2", { s: 15 })), t: D`Geometrisk: Stigningstallet leses av på tangenten, ikke på grafen.` },
      D`**Algebraisk:** Vi har vist at $f'(x)=\frac{1}{2\sqrt{x}}$. Altså er $f'(4)=\frac{1}{2\cdot 2}=0,25$, eksakt.

      **Numerisk:** Velg en liten $h$, og regn ut brøken med kalkulator eller datamaskin.`,
      { f: kode(["from math import sqrt", "", "for h in [1, 0.1, 0.01, -0.01, -0.1]:", "    brok = (sqrt(4 + h) - sqrt(4))/h", "    print(h, round(brok, 4))"], { ut: ["1 0.2361", "0.1 0.2485", "0.01 0.2498", "-0.01 0.2502", "-0.1 0.2516"] }), t: D`Med positive $h$ blir svaret litt for lite, med negative litt for stort.` },
      { tab: [["Metode", "Når den passer"], ["Geometrisk", "Du har bare en graf. Svaret er omtrentlig."], ["Algebraisk", "Du har et uttrykk og vil ha et eksakt svar."], ["Numerisk", "Du har måledata, eller et uttrykk som er vanskelig å derivere."]], t: "Tre metoder, tre bruksområder" },
      D`Skrivemåten $f'(x)$ kommer fra Joseph-Louis Lagrange på 1700-tallet. Du vil også møte $\frac{dy}{dx}$, som Gottfried Wilhelm Leibniz innførte hundre år tidligere. Den minner om hvor den deriverte kommer fra: $\frac{\Delta y}{\Delta x}$, der endringene er blitt uendelig små. Fysikere skriver ofte $\frac{ds}{dt}$ for fart. Alle tre skrivemåtene betyr det samme, og på eksamen kan du møte alle.

      Hvorfor bry seg med definisjonen når det finnes regler? Fordi reglene *kommer* fra den. I kapittel 5 skal vi bevise hver eneste derivasjonsregel, og hvert bevis starter med denne grenseverdien.`
    ], oppg: [
      { grad: 2, sp: D`Finn $f'(x)$ fra definisjonen når $f(x)=5x^2+1$.`, svar: D`$f(x+h)-f(x)=10xh+5h^2$. Delt på $h$: $10x+5h\to 10x$.` },
      { grad: 3, sp: D`Bruk definisjonen til å finne $f'(3)$ når $f(x)=\frac{6}{x}$.`, svar: D`$\frac{6}{3+h}-2=\frac{6-2(3+h)}{3+h}=\frac{-2h}{3+h}$. Delt på $h$: $\frac{-2}{3+h}\to -\frac{2}{3}$.` },
      { grad: 4, sp: D`Finn $f'(x)$ fra definisjonen når $f(x)=\sqrt{2x+1}$ og $x>-\frac{1}{2}$.`, svar: D`Kall $u=2x+1$. Brøken er $\frac{\sqrt{u+2h}-\sqrt{u}}{h}$. Utvid med $\sqrt{u+2h}+\sqrt{u}$, så telleren blir $2h$. Etter forkorting: $\frac{2}{\sqrt{u+2h}+\sqrt{u}}$. Når $h\to 0$, blir det $\frac{2}{2\sqrt{u}}=\frac{1}{\sqrt{2x+1}}$.` },
      { grad: 5, sp: D`Definisjonen kan også skrives $f'(a)=\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$. Forklar hvorfor de to er like, og bruk den nye til å vise at $(x^3)'=3x^2$. Tips: $x^3-a^3=(x-a)(x^2+ax+a^2)$.`, svar: D`Sett $h=x-a$. Da er $x=a+h$, og $x\to a$ er det samme som $h\to 0$. $\frac{x^3-a^3}{x-a}=x^2+ax+a^2\to 3a^2$.` },
      { grad: 5, sp: D`Et program regner ut $\frac{f(a+h)-f(a)}{h}$ med $h=10^{-15}$ og får et svar som er flere prosent feil. Forklar hvorfor en så liten $h$ gir et dårligere svar enn $h=10^{-6}$.`, svar: D`Maskinen har omtrent 16 siffer. $f(a+h)$ og $f(a)$ er like i nesten alle sifrene, og differansen får bare ett eller to riktige siffer. Når den så deles på noe bittelite, blir feilen forstørret. Med $h=10^{-6}$ er det igjen mange riktige siffer i differansen.` }
    ] },
/* ---------------------------------------------------------------- 3C */
  { navn: "Når tangenten mangler", ferd: ["m12-deriverbar"], antall: [1, 1, 2, 1, 1], inn: [
      D`Ta en jevn kurve, og forstørr et lite stykke av den. Forstørr en gang til. Kurven blir rettere og rettere, og til slutt ser du ikke forskjell på den og tangenten. Det er dette deriverbar *betyr*: Tett inntil punktet er grafen så godt som en rett linje. Prøv det samme med en knekk. Den forblir en knekk, uansett hvor mye du forstørrer.`,
      { rad: [4, 1, .25].map((w, i) => ({ f: graf({ x: [1 - w / 2, 1 + w / 2], y: [1 - w / 2, 1 + w / 2], steg: w / 4, b: 190, h: 190, tallvis: false, xnavn: "", ynavn: "", f: [{ f: x => .5 * x * x + .5, farge: "bla" }], punkt: [{ x: 1, y: 1, farge: "bla" }] }), t: ["Bredde 4", "Bredde 1", "Bredde 0,25"][i] })), t: D`$f(x)=\frac{1}{2}x^2+\frac{1}{2}$ rundt $x=1$, forstørret to ganger. Grafen retter seg ut.` },
      { rad: [4, 1, .25].map((w, i) => ({ f: graf({ x: [1 - w / 2, 1 + w / 2], y: [1 - w / 2, 1 + w / 2], steg: w / 4, b: 190, h: 190, tallvis: false, xnavn: "", ynavn: "", f: [{ f: x => 1 + Math.abs(x - 1) * .8, farge: "oransje" }], punkt: [{ x: 1, y: 1, farge: "oransje" }] }), t: ["Bredde 4", "Bredde 1", "Bredde 0,25"][i] })), t: D`En knekk forstørret like mye. Ingenting skjer.` },
      D`Med definisjonen kan vi regne på det. En grenseverdi finnes bare når begge sidene er enige, og det gjelder også grenseverdien i definisjonen av den deriverte.`,
      { eks: D`Er $f(x)=|x-2|$ deriverbar i $x=2$?`, navn: "En knekk", los: [
        D`$f(2)=0$ og $f(2+h)=|h|$. Brøken i definisjonen er $\frac{|h|}{h}$.`,
        D`Fra høyre er $h>0$, og $\frac{|h|}{h}=\frac{h}{h}=1$.`,
        D`Fra venstre er $h<0$, og da er $|h|=-h$. $\frac{-h}{h}=-1$.`,
        D`De ensidige grensene er 1 og $-1$. Grenseverdien finnes ikke, så $f$ er ikke deriverbar i 2. I alle andre punkter er den deriverbar.`] },
      D`Det er særlig tre ting som gjør at den deriverte mangler:

      - **Sprang.** Er funksjonen ikke kontinuerlig, kan den ikke være deriverbar.
      - **Knekk.** Sekantene fra venstre og høyre har ulike grenser.
      - **Loddrett tangent.** Sekantene blir brattere og brattere uten grense. En loddrett linje har ikke noe stigningstall.`,
      { eks: D`Er $f(x)=\sqrt[3]{x}$ deriverbar i $x=0$?`, navn: "En loddrett tangent", los: [
        D`$\frac{f(0+h)-f(0)}{h}=\frac{\sqrt[3]{h}}{h}=\frac{h^{\frac{1}{3}}}{h}=\frac{1}{h^{\frac{2}{3}}}$`,
        D`$h^{\frac{2}{3}}=(\sqrt[3]{h})^2$ er positiv og går mot null. Brøken vokser over alle grenser fra begge sider.`,
        D`Grenseverdien finnes ikke. $f$ er ikke deriverbar i 0, selv om grafen er helt jevn å se på. Tangenten er $y$-aksen.`] },
      { rad: [
        { f: graf({ x: [-1, 4], y: [-1, 4], b: 240, h: 230, f: [{ f: x => Math.abs(x - 2), farge: "oransje" }], punkt: [{ x: 2, y: 0, farge: "rod" }] }), t: D`$|x-2|$: knekk` },
        { f: graf({ x: [-3, 3], y: [-2, 2], b: 260, h: 230, f: [{ f: x => Math.cbrt(x), farge: "bla" }], punkt: [{ x: 0, y: 0, farge: "rod" }] }), t: D`$\sqrt[3]{x}$: loddrett tangent` }] },
      { regel: D`Er $f$ deriverbar i $a$, er $f$ også kontinuerlig i $a$.

        Det omvendte er *ikke* sant: $|x|$ er kontinuerlig i 0, men ikke deriverbar der.`, navn: "Deriverbar medfører kontinuerlig" },
      D`### Beviset
      Vi skal vise at $\lim_{x\to a}f(x)=f(a)$, og det er det samme som at $f(x)-f(a)$ går mot null. Vi vet at $\frac{f(x)-f(a)}{x-a}$ har en grenseverdi, $f'(a)$. Når $x\neq a$, kan vi gange og dele med $x-a$:

      $$f(x)-f(a)=\frac{f(x)-f(a)}{x-a}\cdot(x-a)$$

      Den første faktoren går mot $f'(a)$, som er et tall. Den andre går mot 0. Grensen av et produkt er produktet av grensene, så høyresiden går mot $f'(a)\cdot 0=0$. Dermed går $f(x)$ mot $f(a)$, og $f$ er kontinuerlig i $a$. Legg merke til hvor vi brukte forutsetningen: Uten at $f'(a)$ finnes, kunne den første faktoren vokst så fort at produktet ikke gikk mot null.`,
      { eks: D`Bestem $a$ og $b$ slik at $f(x)=\cases{x^2 & x\leq 1\\ax+b & x>1}$ blir deriverbar i $x=1$.`, navn: "En skjøt uten knekk", los: [
        D`Deriverbar krever kontinuerlig. Fra venstre: 1. Fra høyre: $a+b$. Krav: $a+b=1$.`,
        D`Stigningstallet fra venstre er $2x=2$ for $x=1$. Fra høyre er det $a$. Krav: $a=2$.`,
        D`Da er $b=-1$. Linja $2x-1$ er tangenten til $x^2$ i $(1, 1)$, og det måtte den være.`] },
      { feil: D`$f(x)=\cases{x^2 & x\leq 1\\2x+5 & x>1}$ er deriverbar i 1, for begge bitene har den deriverte 2 der.`, rett: D`Bitene møtes ikke: $1^2=1$, men $2+5=7$. Funksjonen gjør et sprang, og da er den verken kontinuerlig eller deriverbar. Sjekk alltid kontinuiteten *først*.` },
      { visste: D`Lenge trodde mange matematikere at en kontinuerlig funksjon måtte være deriverbar nesten overalt, med unntak av noen få knekker. I 1872 la Karl Weierstrass fram en funksjon som er kontinuerlig overalt, men ikke deriverbar i et *eneste* punkt. Uansett hvor mye du forstørrer grafen, er den like taggete. Slike kurver brukes i dag til å beskrive kystlinjer og aksjekurser.` }
    ], oppg: [
      { grad: 2, sp: D`Tegn grafen til $f(x)=|x+1|-2$. Hvor er $f$ ikke deriverbar? Hva er $f'(x)$ på hver side?`, svar: D`En V med spissen i $(-1, -2)$. Ikke deriverbar i $x=-1$. $f'(x)=-1$ til venstre og $f'(x)=1$ til høyre.` },
      { grad: 3, sp: abc(D`En billett koster 40 kr pluss 3 kr per kilometer opp til 20 km, og deretter 1,50 kr for hver ekstra kilometer.`, D`Skriv prisen $P(x)$ med delt forskrift.`, D`Er $P$ kontinuerlig i $x=20$? Er den deriverbar?`, D`Hva betyr $P'(10)$ og $P'(30)$?`), svar: svar(D`$P(x)=40+3x$ for $x\leq 20$ og $P(x)=100+1,5(x-20)$ for $x>20$`, D`Kontinuerlig: begge gir 100. Ikke deriverbar: stigningstallene er 3 og 1,5.`, D`Hva én kilometer til koster: 3 kr etter 10 km og 1,50 kr etter 30 km.`) },
      { grad: 4, sp: D`Vis med definisjonen at $f(x)=x\cdot|x|$ er deriverbar i $x=0$, og finn $f'(0)$.`, svar: D`$\frac{f(h)-f(0)}{h}=\frac{h\cdot|h|}{h}=|h|\to 0$ fra begge sider. $f'(0)=0$. Tallverdien alene gir en knekk, men her er den «dempet» av faktoren $x$.` },
      { grad: 4, sp: D`En symmetrisk brøk $\frac{f(a+h)-f(a-h)}{2h}$ brukes ofte til å derivere numerisk. Hva gir den for $f(x)=|x|$ i $a=0$? Hva lærer du av det?`, svar: D`$\frac{|h|-|-h|}{2h}=0$ for alle $h$. Programmet svarer 0, enda funksjonen ikke er deriverbar der. Et numerisk svar beviser ikke at den deriverte finnes.` },
      { grad: 5, sp: D`Jernbanelinjer bygges ikke av bare rette strekninger og sirkelbuer som møtes, selv om skjøtene kan være både kontinuerlige og deriverbare. Hvorfor ikke? Tips: Tenk på hva som skjer med den *andre* deriverte i skjøten, og på hvordan det kjennes å kjøre fra en rett strekning inn i en krapp sving.`, svar: D`I en rett strekning er krumningen null. I en sirkelbue er den et fast tall. I skjøten gjør krumningen et sprang, og da gjør sidekraften på toget og passasjerene også et sprang. Derfor legges det inn overgangskurver der krumningen øker gradvis. Kravet er altså at også den andrederiverte skal være kontinuerlig.` }
    ] },
/* ---------------------------------------------------------------- 3D */
  { navn: "Test deg selv", km: "KM3110 KM3119 KM3118", inn: [
      D`Nå henger tre begreper sammen. Grenseverdien er grunnmuren, kontinuitet bygger på den, og deriverbarhet krever mest. Bruk figuren nedenfor når du skal argumentere: Vet du at noe ligger innerst, vet du også at det ligger i alle ringene utenfor. Men ikke omvendt.`,
      { f: F.svg(520, 250, `<ellipse cx="260" cy="125" rx="252" ry="118" fill="${FARGE.bla}" fill-opacity=".1" stroke="${FARGE.bla}" stroke-width="2.4"/><ellipse cx="290" cy="138" rx="190" ry="86" fill="${FARGE.oransje}" fill-opacity=".16" stroke="${FARGE.oransje}" stroke-width="2.4"/><ellipse cx="325" cy="152" rx="122" ry="52" fill="${FARGE.gronn}" fill-opacity=".22" stroke="${FARGE.gronn}" stroke-width="2.4"/>` + F.tx(210, 36, "har grenseverdi i a", { s: 17, f: "bla" }) + F.tx(290, 80, "kontinuerlig i a", { s: 17, f: "oransje" }) + F.tx(325, 158, "deriverbar i a", { s: 17, f: "gronn" }) + F.tx(66, 130, "hull", { s: 15.5, v: 600 }) + F.tx(150, 150, "knekk", { s: 15.5, v: 600 }), { alt: "Deriverbar inni kontinuerlig inni har grenseverdi", maks: 560 }), t: D`Hver ring er en strengere klubb enn den utenfor. Et hull har grenseverdi uten å være kontinuerlig. En knekk er kontinuerlig uten å være deriverbar.` },
      { eks: D`En syklist triller ned en bakke, og $s(t)=0,6t^2$ er antall meter etter $t$ sekunder, fram til $t=10$. Så holder hun jevn fart. Finn farten i $t=10$ fra definisjonen, og skriv et uttrykk for $s(t)$ når $t>10$ slik at bevegelsen blir uten rykk i farten.`, navn: "Fra bakke til flate", los: [
        D`$\frac{0,6(10+h)^2-60}{h}=\frac{0,6(100+20h+h^2)-60}{h}=\frac{12h+0,6h^2}{h}=12+0,6h$`,
        D`Når $h\to 0$, blir farten 12 m/s.`,
        D`Etter $t=10$ er farten fast, så $s$ er en rett linje med stigningstall 12 gjennom $(10, 60)$: $s(t)=60+12(t-10)=12t-60$.`,
        D`Da er $s$ kontinuerlig ($0,6\cdot 100=60$ og $120-60=60$) og deriverbar i 10. Farten $s'$ er kontinuerlig, men *den* har en knekk: Akselerasjonen går brått fra 1,2 til 0.`] },
      D`### Begrunnelser som holder
      Mange oppgaver i dette kapitlet begynner med «begrunn», «vis» eller «avgjør». Da er utregningen svaret. Her er tre setninger du kan bygge på:

      - «$f$ er ikke deriverbar i $a$, fordi grensen av $\frac{f(a+h)-f(a)}{h}$ er … fra venstre og … fra høyre.»
      - «$f$ er ikke deriverbar i $a$, fordi den ikke er kontinuerlig der.»
      - «$f'(a)=…$ betyr at når $x=a$, øker/minker … med … (enhet) per … (enhet).»

      Den siste er den som oftest mangler noe. Les tolkningen din høyt. Handler setningen om en *mengde*, har du tolket $f(a)$. Handler den om et helt tidsrom («de første fire timene»), har du tolket en gjennomsnittlig vekstfart. Den deriverte handler om ett øyeblikk og om hvor fort noe endrer seg.

      ### Hvilken metode?
      Får du et uttrykk og beskjed om å «bruke definisjonen», skal grenseverdien stå på papiret. Står det bare «finn den deriverte», kan du bruke reglene, både de fra 1T og dem du lærer i kapittel 5. Får du en graf, må du tegne en tangent og lese av to punkter på *den*. Får du en tabell, bruker du to verdier nær hverandre, gjerne én på hver side av punktet, og sier at svaret er et anslag. På eksamen kan alle fire komme, og det er opplysningene i oppgaven som avgjør. Er du i tvil, så skriv hvilken metode du velger og hvorfor. Da får du uttelling for tanken også når du regner feil, og den som retter, slipper å gjette hva du har gjort. Skriv også enheten når tallene kommer fra virkeligheten.

      ### Kontroller svaret
      Et svar fra definisjonen kan du sjekke på ti sekunder. Bruk potensregelen fra 1T hvis uttrykket er et polynom. Ellers setter du inn en $x$-verdi og en liten $h$ på kalkulatoren, og ser om brøken gir omtrent det samme som formelen din. For $f(x)=\frac{1}{x}$ i $x=2$ med $h=0,01$ får du $-0,2488$, og formelen gir $-\frac{1}{4}$. Se også på fortegnet: Synker grafen, skal den deriverte være negativ.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`$f(x)=x^2+4x$. Finn den gjennomsnittlige vekstfarten fra $x=1$ til $x=3$.`, svar: D`$\frac{21-5}{2}=8$` },
      { grad: 1, sp: UTEN + D`$T(t)$ er temperaturen i en fryser i grader $t$ timer etter at strømmen gikk. Tolk $T(5)=-9$ og $T'(5)=1,5$.`, svar: D`Etter 5 timer er det $-9$ grader i fryseren, og da stiger temperaturen med 1,5 grader per time.` },
      { grad: 2, sp: UTEN + D`Bruk definisjonen til å finne $f'(x)$ når $f(x)=4x-x^2$.`, svar: D`$4(x+h)-(x+h)^2-4x+x^2=4h-2xh-h^2$. Delt på $h$: $4-2x-h\to 4-2x$.` },
      { grad: 2, sp: MED + D`En bakteriekultur er på 1240 bakterier klokka 9.58 og 1262 klokka 10.02. Anslå vekstfarten klokka 10.`, svar: D`$\frac{1262-1240}{4}=5,5$ bakterier per minutt.` },
      { grad: 3, sp: UTEN + D`Hva er $\lim_{h\to 0}\frac{(5+h)^3-125}{h}$? Finn svaret uten å gange ut.`, svar: D`Det er definisjonen av $f'(5)$ når $f(x)=x^3$. $f'(x)=3x^2$, så svaret er 75.` },
      { grad: 3, sp: UTEN + D`Undersøk om $f(x)=\cases{x^2+2 & x<1\\2x+1 & x\geq 1}$ er kontinuerlig og deriverbar i $x=1$.`, svar: D`Kontinuerlig: 3 fra begge sider, og $f(1)=3$. Stigningstallet er $2\cdot 1=2$ fra venstre og 2 fra høyre, så $f$ er deriverbar med $f'(1)=2$.` },
      { grad: 4, sp: UTEN + D`Finn $f'(x)$ fra definisjonen når $f(x)=\frac{1}{x+2}$.`, svar: D`$\frac{1}{x+h+2}-\frac{1}{x+2}=\frac{-h}{(x+h+2)(x+2)}$. Delt på $h$ og $h\to 0$: $-\frac{1}{(x+2)^2}$.` },
      { grad: 4, sp: MED + D`Bruk $R(49)=1045$, $R(50)=1092$ og $R(51)=1148$ for Nigardsbreen. Finn tre anslag på vekstfarten i 1950. Hvilket stoler du mest på, og hva betyr egentlig «vekstfarten i 1950» for en bre som måles én gang i året?`, svar: D`Framover: 56, bakover: 47, midt imellom: $\frac{1148-1045}{2}=51,5$ meter per år. Det siste bruker målinger på begge sider og er vanligvis best. Tallet er et snitt over to år. Fronten beveger seg ulikt sommer og vinter, og det ser vi ikke. «Vekstfarten i 1950» er derfor stigningstallet til en jevn *modell* gjennom punktene, ikke noe man kunne målt med linjal en bestemt dag.` },
      { grad: 5, sp: UTEN + D`$f$ er deriverbar i $a$. Vis at $\lim_{h\to 0}\frac{f(a+h)-f(a-h)}{2h}=f'(a)$. Tips: Legg til og trekk fra $f(a)$ i telleren.`, svar: D`Del telleren i to: $f(a+h)-f(a)$ og $f(a)-f(a-h)$. Den første delen gir $\frac{1}{2}\cdot\frac{f(a+h)-f(a)}{h}$, som går mot $\frac{1}{2}f'(a)$. Den andre gir $\frac{1}{2}\cdot\frac{f(a-h)-f(a)}{-h}$. Når $h\to 0$, går også $-h$ mot 0, så den går også mot $\frac{1}{2}f'(a)$. Summen er $f'(a)$.` },
      { grad: 5, sp: UTEN + D`Jakob påstår: «Hvis $f$ ikke er deriverbar i $a$, er heller ikke $f^2$ deriverbar i $a$.» Undersøk påstanden.`, svar: D`Usann. $f(x)=|x|$ er ikke deriverbar i 0, men $(f(x))^2=|x|^2=x^2$ er deriverbar overalt.` }
    ] }
  ],
  sam: [
    D`Gjennomsnittlig vekstfart $\frac{f(b)-f(a)}{b-a}$ er stigningstallet til sekanten. Momentan vekstfart $f'(a)$ er stigningstallet til tangenten.`,
    D`$f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}$, når grenseverdien finnes.`,
    D`Regn om til $h$ kan forkortes *før* du lar $h$ gå mot null.`,
    D`$(\sqrt{x})'=\frac{1}{2\sqrt{x}}$ og $\left(\frac{1}{x}\right)'=-\frac{1}{x^2}$, begge vist fra definisjonen.`,
    D`Geometrisk: les av på tangenten. Algebraisk: definisjonen eller regler. Numerisk: liten $h$.`,
    D`Ikke deriverbar: sprang, knekk eller loddrett tangent.`,
    D`Deriverbar medfører kontinuerlig, men ikke omvendt.`
  ],
  samf: graf({ x: [0, 6], y: [0, 9], b: 460, h: 330, f: [{ f: x => .25 * x * x + 1, navn: "f", navnX: 5.5, ved: 1, farge: "bla" }, { f: x => 2 + 1.5 * (x - 2), farge: "gronn", fra: .7, til: 6 }, { f: x => 2 + (x - 2), farge: "rod" }], punkt: [{ x: 2, y: 2, farge: "rod" }, { x: 4, y: 5, farge: "gronn" }], linje: [{ x1: 2, y1: 2, x2: 4, y2: 2, farge: "graa", stiplet: true, b: 2 }, { x1: 4, y1: 2, x2: 4, y2: 5, farge: "graa", stiplet: true, b: 2 }] }, M => tx(M.X(3), M.Y(2) + 19, "h", { s: 17 }) + tx(M.X(4) + 9, M.Y(2.75), "f(a + h) − f(a)", { s: 15, a: "start" }) + tx(M.X(3.9), M.Y(5.6), "sekant: snittet", { s: 15.5, f: "gronn", a: "end" }) + tx(M.X(5.95), M.Y(4.7), "tangent:", { s: 15.5, f: "rod", a: "end" }) + tx(M.X(5.95), M.Y(4.7) + 19, "øyeblikket", { s: 15.5, f: "rod", a: "end" }))
}
]];
}
