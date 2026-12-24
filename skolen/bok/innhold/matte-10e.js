/* Matte 10, kapittel 5: Fire typer funksjoner. Tegnesakene og tallene i rammen står i matte-10.js.
   Girene: 40 tenner foran og et hjul som er 2,1 m rundt. En omdreining med pedalene gir 40/x · 2,1 = 84/x meter når x er antall tenner bak. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
// Kjededrift: stort tannhjul med 40 tenner og et lite bak
const DRIFT = () => svg(430, 210, L(110, 34, 330, 74, { f: "graa", b: 4 }) + L(110, 166, 330, 126, { f: "graa", b: 4 }) + tannhjul(110, 100, 62, 40, "bla") + tannhjul(330, 100, 24, 14, "oransje") + tx(110, 106, "40 tenner", { s: 17 }) + tx(330, 158, "x tenner", { s: 17, f: "oransje" }) + tx(330, 180, "(bak, på hjulet)", { s: 15, v: 500 }) + tx(110, 198, "foran, ved pedalene", { s: 15, v: 500 }), "Et stort tannhjul med 40 tenner foran og et lite tannhjul bak, med kjede mellom", 440);
const LITEN = (f, o = {}) => graf({ x: [0, 6], y: [0, 6], b: 200, h: 180, steg: 1, vis: 2, f, maks: 210, ...o });
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Fire typer funksjoner", laer: [
    "Bruke brøkfunksjoner når noe deles på et antall som endrer seg",
    "Finne asymptotene til en brøkfunksjon",
    "Skille lineære funksjoner, andregradsfunksjoner, eksponentialfunksjoner og brøkfunksjoner fra hverandre",
    "Lese grafer og finne nullpunkt, topp, bunn og skjæring med et digitalt verktøy",
    "Dokumentere det du gjør digitalt"],
  inn: [D`I januar kom det én eneste reparasjon på hele måneden, en vintersykkel med gir som ikke virket. Khalid brukte tre timer på jobben og resten av kvelden på å telle tenner.

    «Foran er det førti», sa han. «Bak er det alt fra tolv til tjueåtte. Når jeg girer om, endrer jeg bare dette ene tallet. Så hvorfor kjennes det så forskjellig?» Jo flere tenner bak, desto lettere går det å tråkke, men desto kortere kommer du for hver omdreining. Sammenhengen er verken rett linje, parabel eller prosentvis vekst. Den er en fjerde type.`],
  del: [
/* ---------------------------------------------------------------- 5A */
  { navn: "Brøkfunksjoner", ferd: ["m10-brokfunksjoner"], antall: [1, 1, 1, 0, 1], inn: [
      D`Kjedet griper tak i like mange tenner foran og bak. Når pedalene går én gang rundt, flytter kjedet seg 40 tenner. Har tannhjulet bak 20 tenner, går hjulet to ganger rundt. Har det 10, går det fire ganger. Antall omdreininger på hjulet er altså $\frac{40}{x}$, der $x$ er antall tenner bak.`,
      { f: DRIFT() },
      D`Hjulet er 2,1 meter rundt. Så langt kommer sykkelen på én omdreining med pedalene:

      $$f(x)=\frac{40}{x}\cdot 2,1=\frac{84}{x}\text{ meter}$$`,
      { tab: [[D`Tenner bak, $x$`, "12", "14", "21", "28"], ["Meter", "7", "6", "4", "3"], [D`$x\cdot f(x)$`, "84", "84", "84", "84"]] },
      { f: graf({ x: [0, 30], y: [0, 14], b: 440, h: 280, steg: 5, stegY: 2, xnavn: "tenner bak", ynavn: "meter", f: [{ f: x => 84 / x, fra: 6, til: 30 }], punkt: [{ x: 12, y: 7, farge: "rod" }, { x: 14, y: 6, farge: "rod" }, { x: 21, y: 4, farge: "rod" }, { x: 28, y: 3, farge: "rod" }] }), t: D`Meter per omdreining. Hele kurven tilhører $f(x)=\frac{84}{x}$, men sykkelen har bare noen av punktene.` },
      D`En funksjon der $x$ står *under brøkstreken*, kaller vi en **brøkfunksjon**. Når $f(x)=\frac{k}{x}$, er $x\cdot f(x)=k$ hele tiden. Dobler du den ene, blir den andre halvert. Da er størrelsene **omvendt proporsjonale**.

      ### Grensene
      Hva skjer med $\frac{84}{x}$ når $x$ blir svært stor? Brøken blir mindre og mindre, men aldri null, for 84 delt på noe er alltid noe. Hva skjer når $x$ nærmer seg null? $84:0,1=840$ og $84:0,001=84\,000$. Verdiene vokser over alle grenser, og for $x=0$ finnes ingen verdi. En linje som grafen kommer så nær vi vil, uten å bli lik den langt ute, kalles en **asymptote**. Her er begge aksene asymptoter.

      Tar vi med negative $x$, får grafen to deler. Legger vi et tall til hele brøken, flyttes den opp. Trekker vi et tall fra $x$ i nevneren, flyttes den til høyre:`,
      { rad: [{ f: graf({ x: [-5, 5], y: [-5, 5], b: 215, h: 215, steg: 1, vis: 2, f: [{ f: x => 4 / x, fra: -5, til: -.01, farge: "bla" }, { f: x => 4 / x, fra: .01, til: 5, farge: "bla" }], maks: 230 }), t: D`$y=\frac{4}{x}$` }, { f: graf({ x: [-3, 7], y: [-4, 6], b: 215, h: 215, steg: 1, vis: 2, f: [{ f: x => 4 / (x - 2) + 1, fra: -3, til: 1.99, farge: "bla" }, { f: x => 4 / (x - 2) + 1, fra: 2.01, til: 7, farge: "bla" }], maks: 230 }, M => L(M.X(2), M.Y(-4), M.X(2), M.Y(6), { f: "rod", stiplet: true }) + L(M.X(-3), M.Y(1), M.X(7), M.Y(1), { f: "rod", stiplet: true })), t: D`$y=\frac{4}{x-2}+1$` }], t: "De stiplede linjene er asymptotene." },
      { regel: D`For $f(x)=\frac{k}{x-p}+q$ er

        - den *loddrette* asymptoten $x=p$, for der er nevneren null
        - den *vannrette* asymptoten $y=q$, for når $x$ blir stor, blir brøken nesten null`, navn: "Asymptoter" },
      D`### Hva koster timen egentlig?
      Runde to tar 100 kroner fast og 150 kroner per time. Deler vi hele prisen på antall timer, får vi hva kunden betaler *per time* når alt er med:

      $$g(x)=\frac{150x+100}{x}=\frac{150x}{x}+\frac{100}{x}=150+\frac{100}{x}$$`,
      { f: graf({ x: [0, 8], y: [0, 450], b: 420, h: 260, steg: 1, stegY: 50, vis: 1, visY: 2, xnavn: "timer", ynavn: "kr per time", f: [{ f: x => 150 + 100 / x, fra: .34, til: 8 }], punkt: [{ x: 1, y: 250, farge: "rod" }, { x: 5, y: 170, farge: "rod" }] }, M => L(M.X(0), M.Y(150), M.X(8), M.Y(150), { f: "rod", stiplet: true }) + tx(M.X(1) + 10, M.Y(250) - 6, "250 kr", { f: "rod", a: "start" }) + tx(M.X(5), M.Y(170) - 12, "170 kr", { f: "rod" }) + tx(M.X(6.8), M.Y(150) + 20, "150 kr", { f: "rod" })), t: "Jo lengre jobb, desto mer blir den faste summen spredt ut. Prisen kommer aldri under 150 kroner per time." },
      D`Slik er det med alt som har en startkostnad: trykking av bøker, månedskort, en symaskin du kjøper for å sy selv. Først er hver ny enhet svært verdifull. Etter hvert betyr den nesten ingenting.`,
      { eks: D`Det er 12 km til Vika. a) Skriv tiden i minutter som en funksjon av farten $x$ i km/t. b) Hvor mye tid sparer du på å øke farten fra 12 til 15 km/t, og fra 24 til 27 km/t?`, los: [
        D`a) Tid er strekning delt på fart: $\frac{12}{x}$ timer, som er $t(x)=\frac{720}{x}$ minutter.`,
        D`b) $t(12)=60$ og $t(15)=48$. Du sparer 12 minutter.`,
        D`$t(24)=30$ og $t(27)\approx 26,7$. Du sparer litt over 3 minutter på den samme økningen i fart. Jo fortere du alt sykler, desto mindre lønner det seg å øke.`] },
      { feil: D`$\frac{150x+100}{x}=150+100=250$`, rett: D`Begge leddene i telleren må deles på $x$, og 100 kan ikke forkortes mot den. $\frac{150x}{x}+\frac{100}{x}=150+\frac{100}{x}$.` }
    ], oppg: [
      O(1, D`$f(x)=\frac{60}{x}$. Lag en tabell for $x=1$, 2, 3, 4, 5, 6, 10 og 12. Hva er $x\cdot f(x)$?`, D`60, 30, 20, 15, 12, 10, 6 og 5. Produktet er alltid 60.`),
      O(1, D`Er det en brøkfunksjon? a) $\frac{x}{5}$ b) $\frac{5}{x}$ c) $\frac{3}{x+1}$ d) $2-\frac{1}{x}$`, D`a) Nei, det er $0,2x$, en lineær funksjon. b), c) og d) Ja.`),
      O(2, D`En gave til 960 kr skal deles likt. Skriv en funksjon for prisen per person. Hvor mange må være med for at den skal bli høyst 80 kr?`, D`$f(x)=\frac{960}{x}$. $\frac{960}{x}=80$ gir $x=12$, så minst 12.`),
      O(2, D`Finn asymptotene: a) $\frac{7}{x}+3$ b) $\frac{2}{x-4}$ c) $\frac{5}{x+1}-6$`, D`a) $x=0$ og $y=3$ b) $x=4$ og $y=0$ c) $x=-1$ og $y=-6$`),
      O(3, D`Et trykkeri tar 800 kr i oppstart og 4 kr per klistremerke. Skriv prisen per merke. Hvor mange må du bestille for at den skal komme under 6 kr? Kan den komme under 4 kr?`, D`$p(x)=\frac{800}{x}+4$. $\frac{800}{x}=2$ gir 400, så mer enn 400. Nei, $\frac{800}{x}$ er aldri null eller negativt.`),
      O(3, D`Tabellen viser $x$: 2, 3, 6, 8 og $y$: 36, 24, 12, 9. Er $x$ og $y$ omvendt proporsjonale? Finn funksjonen.`, D`Ja, produktet er 72 hver gang. $f(x)=\frac{72}{x}$`),
      O(4, D`En jobb tar 40 timer for én person. Derfor tar den $\frac{40}{x}$ timer for $x$ personer. Hvor lang tid blir det for 80 personer? Hva er galt med modellen?`, D`En halv time. Folk går i veien for hverandre, og noe må gjøres i rekkefølge. Modellen passer bare når arbeidet kan deles helt opp, og for noen få personer.`),
      O(4, D`Skriv $\frac{3x+12}{x}$ på formen $q+\frac{k}{x}$. Hva er asymptotene, og for hvilken $x$ er verdien 5?`, D`$3+\frac{12}{x}$. $x=0$ og $y=3$. $\frac{12}{x}=2$ gir $x=6$.`),
      O(4, D`Khalid sykler 12 km til Vika i 12 km/t og tilbake i 24 km/t. Hva er gjennomsnittsfarten? Hvorfor er den ikke 18 km/t?`, D`Turen tar $1+0,5=1,5$ timer, og $24:1,5=16$ km/t. Han bruker dobbelt så lang tid i den lave farten, så den teller mest.`),
      O(5, D`Lag en brøkfunksjon med asymptotene $x=3$ og $y=-2$ som går gjennom $(5,1)$.`, D`$\frac{k}{5-3}-2=1$ gir $k=6$: $f(x)=\frac{6}{x-3}-2$.`)
    ] },
/* ---------------------------------------------------------------- 5B */
  { navn: "Hvilken funksjon er det?", ferd: ["m10-funksjonstyper"], antall: [1, 1, 1, 1, 0], inn: [
      D`Nå har du fire typer. De er forskjellige på papiret, men spørsmålet du møter i virkeligheten, er omvendt: Du har noen tall eller en situasjon, og må finne ut *hvilken* type som passer. Nøkkelen er hva som skjer når $x$ øker med 1.`,
      { tab: [["Type", "Uttrykk", D`Når $x$ øker med 1`], ["Lineær", D`$ax+b$`, "legges det samme til"], ["Andregrad", D`$ax^2+bx+c$`, "øker selve økningen jevnt"], ["Eksponentiell", D`$a\cdot b^x$`, "ganges det med det samme"], ["Brøk", D`$\frac{k}{x}$`, D`er $x\cdot y$ det samme`]] },
      { rad: [{ f: LITEN([{ f: x => .7 * x + 1 }]), t: "Lineær: rett, like bratt overalt." }, { f: LITEN([{ f: x => .5 * (x - 3) * (x - 3) + 1 }]), t: "Andregrad: snur én gang, symmetrisk." }] },
      { rad: [{ f: LITEN([{ f: x => .6 * 1.5 ** x }]), t: "Eksponentiell: brattere og brattere, eller slakere og slakere. Snur aldri." }, { f: LITEN([{ f: x => 5 / x, fra: .8, til: 6 }]), t: "Brøk: Aksene er grenser." }] },
      D`### Undersøk en tabell
      Står $x$-verdiene med lik avstand, kan du gå fram slik:
      1. Regn ut *forskjellene* mellom $y$-verdiene. Er de like, er funksjonen lineær.
      2. Er de ikke like, regn ut *forskjellene på forskjellene*. Er de like, passer en andregradsfunksjon.
      3. Prøv å *dele* hver verdi på den forrige. Er svarene like, er den eksponentiell.
      4. Prøv å *gange* $x$ med $y$. Er svarene like, er det en brøkfunksjon.`,
      { eks: D`Hvilken type passer?`, f: tabell([["x", "1", "2", "3", "4"], ["A", "5", "8", "13", "20"], ["B", "5", "10", "20", "40"], ["C", "60", "30", "20", "15"], ["D", "5", "8", "11", "14"]]), los: [
        D`A: Forskjellene er 3, 5, 7. De øker med 2 hver gang. Andregrad, og her er den $x^2+4$.`,
        D`B: Forskjellene er 5, 10, 20, men $\frac{10}{5}=\frac{20}{10}=\frac{40}{20}=2$. Eksponentiell: $2,5\cdot 2^x$.`,
        D`C: $1\cdot 60=2\cdot 30=3\cdot 20=4\cdot 15=60$. Brøkfunksjon: $\frac{60}{x}$.`,
        D`D: Forskjellen er 3 hver gang. Lineær: $3x+2$.`] },
      D`### Hvorfor øker økningen jevnt?
      Regelen for andregradsfunksjoner kan vi vise. Forskjellen mellom to verdier på rad for $f(x)=x^2$ er

      $$(x+1)^2-x^2=x^2+2x+1-x^2=2x+1$$

      Det er en *lineær* funksjon, og den øker med 2 for hvert steg. Er det et tall $a$ foran $x^2$, øker den med $2a$. Leddene $bx$ og $c$ endrer ikke dette, for $bx$ legger bare til $b$ hver gang, og $c$ forsvinner når du trekker fra.`,
      { f: svg(430, 150, [1, 2, 3, 4].map((n, i) => { let s = "", X = [20, 90, 185, 305][i]; for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) { const ny = r === 0 || k === n - 1; s += C(X + k * 26, 112 - (n - 1 - r) * 26, 9.5, n > 1 && ny ? "oransje" : "bla", { o: n > 1 && ny ? .75 : .45, k: 1 }); } return s + tx(X + (n - 1) * 13, 142, n * n, { s: 18 }) + (n > 1 ? tx(X - 26, 100 - (n > 3 ? 20 : n > 2 ? 10 : 0), "+" + (2 * n - 1), { s: 17, f: "oransje" }) : ""); }).join(""), "Kvadrattallene 1, 4, 9 og 16 som prikker. Den nye vinkelen har 3, 5 og 7 prikker", 440), t: "Vinkelen som legges til, vokser med 2 hver gang." },
      D`### Fra en situasjon
      Med ord ser du som regel typen uten å regne:
      - «per», «for hver», «i timen» og en fast sum: lineær
      - et areal, et kast, en pris ganger et antall som avhenger av prisen: andregrad
      - «prosent hvert år», «dobles», «halveres»: eksponentiell
      - «deles på», «per person» når antallet endrer seg, tid og fart: brøk`,
      { tenk: D`Et tau på 60 cm legges som et kvadrat med side $x$. Et annet tau på 60 cm legges som et rektangel der den ene siden er $x$. Er sidene, omkretsen og arealet av rektangelet funksjoner av $x$? Hvilken type?`, svar: D`Den andre siden er $30-x$: lineær. Omkretsen er alltid 60: konstant, altså lineær med stigning null. Arealet er $x(30-x)$: andregrad. (I kvadratet må $x$ være 15, så der er ingenting å variere.)` },
      { regel: D`Se først på hvor $x$ står: *foran* (lineær), *opphøyd* i 2 (andregrad), *i eksponenten* (eksponentiell) eller *under brøkstreken* (brøk). Har du bare tall, prøver du forskjell, forskjell på forskjell, forhold og produkt, i den rekkefølgen.`, navn: "Når lønner det seg med hvilken test?" }
    ], oppg: [
      O(1, D`Hvilken type er det? a) $f(x)=7-3x$ b) $f(x)=\frac{9}{x}$ c) $f(x)=4\cdot 1,1^x$ d) $f(x)=x(x-3)$`, D`a) lineær b) brøk c) eksponentiell d) andregrad`),
      O(1, D`Hvilken type passer? a) Lønn for $x$ timer b) Antall bakterier når de dobles hver time c) Pris per person når en hytte deles`, D`a) lineær b) eksponentiell c) brøk`),
      O(2, D`Undersøk tabellene for $x=1$, 2, 3, 4: a) 81, 27, 9, 3 b) 24, 12, 8, 6 c) 2, 8, 18, 32 d) 10, 7, 4, 1`, D`a) eksponentiell, vekstfaktor $\frac{1}{3}$ b) brøk, $\frac{24}{x}$ c) andregrad, $2x^2$ d) lineær, $13-3x$`),
      O(2, D`Nevn én ting grafen til en andregradsfunksjon har, som de tre andre typene aldri har.`, D`Et topp- eller bunnpunkt. Du kan også svare en loddrett symmetrilinje.`),
      O(3, D`Hvor mange håndtrykk blir det når $n$ personer hilser på hverandre én gang? Regn ut for 2, 3, 4, 5 og 6. Hvilken type funksjon er det?`, D`1, 3, 6, 10 og 15. Forskjellene er 2, 3, 4 og 5: andregrad. $\frac{n(n-1)}{2}$`),
      O(3, D`Funksjonene $f(x)=2x$, $\;g(x)=x^2$ og $h(x)=2^x$ har alle verdien 4 når $x=2$. Regn ut for $x=0$, 1, 3, 4, 5 og 10. Hvilken er størst til slutt?`, D`$f$: 0, 2, 6, 8, 10, 20. $g$: 0, 1, 9, 16, 25, 100. $h$: 1, 2, 8, 16, 32, 1024. $h$ er størst fra $x=5$.`),
      O(4, D`Tabellen har $x=0$, 1, 2, 3 og $y=5$, 6, 11, 20. Finn andregradsfunksjonen. (Hint: Hva er halvparten av forskjellen på forskjellene?)`, D`Forskjellene er 1, 5, 9, og de øker med 4, så $a=2$. $c=5$. $2+b+5=6$ gir $b=-1$: $2x^2-x+5$.`),
      O(4, D`Finn feilen: «$y$ er 2, 4, 8 for $x=1$, 2, 3. Da er den eksponentiell, og neste tall må være 16.»`, D`Tre tall er for lite til å være sikker. En andregradsfunksjon passer også: Forskjellene er 2 og 4, og neste kan være 6, altså 14. Er det en grunn til dobling, for eksempel celler som deler seg, er 16 rimelig.`),
      O(5, D`Lag fire korte situasjoner fra samme sted, for eksempel et svømmebasseng eller en bursdag, der hver av de fire funksjonstypene passer. La noen andre sortere dem.`, D`Et eksempel fra et basseng: Vannet stiger 4 cm i timen (lineær). Høyden til en som stuper (andregrad). Klormengden synker 10 % i døgnet (eksponentiell). Prisen per person når banen leies for 600 kr (brøk).`)
    ] },
/* ---------------------------------------------------------------- 5C */
  { navn: "Les og beskriv en graf", ferd: ["m10-egenskaper"], antall: [1, 1, 1, 1, 1], inn: [
      D`Jesper ville utvide. Han hadde funnet sykkellykter på et engrossalg: 600 kroner i frakt, og 20 kroner per lykt. Selger de få, kan de ta mye for hver. Skal de bli kvitt mange, må de ned i pris. Etter litt spørring på skolen kom han til at prisen må være $100-2x$ kroner for å få solgt $x$ lykter. Da er

      $$I(x)=x(100-2x)\quad \text{og}\quad K(x)=20x+600$$

      inntekten og kostnaden. I et graftegneprogram kan begge tegnes på noen sekunder. Det tar lengre tid å vite hva du skal se etter.`,
      { f: graf({ x: [0, 50], y: [0, 1700], b: 450, h: 300, steg: 5, stegY: 200, vis: 2, xnavn: "lykter", ynavn: "kr", f: [{ f: x => x * (100 - 2 * x), navn: "I", navnX: 41, ved: 1 }, { f: x => 20 * x + 600, navn: "K", navnX: 45, ved: 1 }], punkt: [{ x: 10, y: 800, farge: "rod" }, { x: 30, y: 1200, farge: "rod" }] }, M => tx(M.X(10) - 8, M.Y(800) - 9, "A", { f: "rod", a: "end" }) + tx(M.X(30) + 4, M.Y(1200) - 12, "B", { f: "rod", a: "start" })), t: "Inntekten I er en parabel, og kostnaden K er en rett linje." },
      { tab: [["Du ser", "Det betyr"], [D`Skjæring: $A(10,800)$ og $B(30,1200)$`, "Med 10 eller 30 lykter går det akkurat i null."], ["I ligger over K mellom A og B", "Bare fra 11 til 29 lykter gir overskudd."], [D`Toppunktet til I: $(25,1250)$`, "Størst inntekt får de med 25 lykter."], [D`Nullpunktene til I: 0 og 50`, "Ved 50 lykter er prisen null."]] },
      D`Hva gir størst *overskudd*? Det er $I(x)-K(x)=-2x^2+80x-600$, en ny parabel med toppunkt for $x=20$. Da er overskuddet 200 kroner. For to hundre kroner skulle de kjøpe inn, reklamere for og selge tjue lykter, og bommet de på salget, ble det minus. De lot det være.

      ### Ordene
      - **Nullpunkt:** der grafen treffer $x$-aksen, altså $f(x)=0$.
      - **Toppunkt** og **bunnpunkt:** der grafen snur. Et fellesnavn er *ekstremalpunkt*.
      - Grafen **stiger** når den går oppover fra venstre mot høyre, og **synker** når den går nedover. Vi svarer med $x$-verdier: «$I$ stiger når $x$ er mellom 0 og 25.»
      - **Skjæringspunkt:** der to grafer har samme verdi.
      - $f(0)$ er der grafen krysser $y$-aksen.`,
      { eks: D`Bruk grafen til $f(x)=x^2-4x-5$. a) Finn nullpunktene, bunnpunktet og $f(0)$. b) Når synker grafen? c) Når er $f(x)=7$? d) Når er $f(x)$ negativ?`, f: graf({ x: [-3, 7], y: [-10, 10], b: 380, h: 300, steg: 1, stegY: 2, visY: 1, f: [{ f: x => x * x - 4 * x - 5, navn: "f", navnX: 5.9, ved: 1 }, { f: x => 7, navn: "y = 7", navnX: 1.5, ved: 1 }], punkt: [{ x: -1, y: 0, farge: "rod" }, { x: 5, y: 0, farge: "rod" }, { x: 2, y: -9, farge: "rod" }, { x: -2, y: 7, farge: "gronn" }, { x: 6, y: 7, farge: "gronn" }] }), los: [
        D`a) Nullpunktene er $-1$ og 5, bunnpunktet er $(2,-9)$, og $f(0)=-5$.`,
        D`b) Når $x<2$. (Vi svarer ikke med $y$.)`,
        D`c) Tegn linja $y=7$. Den møter grafen for $x=-2$ og $x=6$.`,
        D`d) Der grafen ligger under $x$-aksen: når $-1<x<5$.`] },
      D`### Når grafen ikke synes
      Skriver du inn $K(x)=20x+600$ og ser et tomt koordinatsystem, er det ikke noe galt med funksjonen. Vinduet viser kanskje bare tall fra $-10$ til 10, og $K(0)$ er 600. Regn ut to verdier for hånd først, så vet du hvor du skal lete. Velg så akser som passer til situasjonen. Antall lykter kan ikke være negativt, så $x$ bør gå fra 0.

      ### Skriv ned hva du gjorde
      Et svar fra et digitalt verktøy må kunne kontrolleres av andre. Ta med:
      1. hva du skrev inn, for eksempel $I(x)=x(100-2x)$ og $K(x)=20x+600$
      2. hvilket verktøy eller hvilken kommando du brukte, for eksempel «skjæring mellom to objekter»
      3. svaret du fikk, avrundet og med enhet
      4. et bilde av grafen med navn og enhet på aksene
      5. en setning som svarer på *spørsmålet*`,
      { feil: D`Svar: $(20,200)$`, rett: D`Et punkt er ikke et svar. «Overskuddet blir størst når de selger 20 lykter til 60 kroner stykket. Da er det 200 kroner. Jeg tegnet $I(x)-K(x)$ og brukte ekstremalpunkt.»` }
    ], oppg: [
      O(1, D`Hvilket ord hører til? a) $f(x)=0$ b) der grafen er høyest c) der to grafer møtes d) verdien for $x=0$`, D`a) nullpunkt b) toppunkt c) skjæringspunkt d) der grafen krysser $y$-aksen (startverdien)`),
      O(1, D`Du skal tegne $f(x)=250-4x$, der $x$ er antall dager. Hvor stort bør vinduet være?`, D`$f(0)=250$ og nullpunktet er 62,5. For eksempel $x$ fra 0 til 70 og $y$ fra 0 til 300.`),
      O(2, D`Tegn $f(x)=-x^2+6x$ digitalt eller for hånd. Finn nullpunkter og toppunkt. Når stiger grafen?`, D`0 og 6. Toppunkt $(3,9)$. Den stiger når $x<3$.`),
      O(2, D`Se på grafen til Jesper. Hvor mange lykter måtte de selge for å få inn 1200 kr? Hvorfor er det to svar?`, D`20 eller 30. $x(100-2x)=1200$. 20 lykter til 60 kr eller 30 til 40 kr.`),
      O(3, D`Løs grafisk: $2^x=x+3$. Hvor mange løsninger finner du? Kan du finne dem ved regning?`, D`To: $x\approx -2,86$ og $x\approx 2,44$. Nei, likningen kan ikke løses med metodene i denne boka. Da er grafen den beste veien.`),
      O(3, D`Vannet i en tank etter $x$ timer er $V(x)=5x^2-60x+180$ liter for $x$ fra 0 til 6. Hvor mye var det ved start? Når er den tom? Hva skjer med modellen etter 6 timer?`, D`180 L. $x=6$, for $5(x-6)^2=0$. Etterpå stiger den igjen, og det gir ingen mening for en tank som er tømt.`),
      O(4, D`Tegn $f(x)=x^2+bx+4$ med en glider for $b$, eller regn ut for $b=-6$, $-4$, $-2$, 0 og 4. For hvilke $b$ berører grafen $x$-aksen i nøyaktig ett punkt? Hvordan flytter bunnpunktet seg?`, D`$b=4$ og $b=-4$. Bunnpunktet er $\left(-\frac{b}{2},4-\frac{b^2}{4}\right)$. Det følger parabelen $y=4-x^2$.`),
      O(4, D`En elev skriver: «Jeg leste av grafen, og svaret er 3,7.» Skriv en liste over det du ville bedt eleven legge til.`, D`Hva som er tegnet, hvilken kommando eller avlesing som ble brukt, enhet, grafen med navn på aksene, og en setning om hva 3,7 betyr.`),
      O(5, D`Lag en andregradsfunksjon og en lineær funksjon som skjærer hverandre i $(0,2)$ og $(4,6)$. Kontroller med et digitalt verktøy.`, D`Linja er $y=x+2$. Parabelen kan være $x+2+k\cdot x(x-4)$, for eksempel $x^2-3x+2$ når $k=1$.`)
    ] },
/* ---------------------------------------------------------------- 5D */
  { navn: "Test deg selv", inn: [
      D`Februar ga 80 kroner i underskudd. Kassa var på 7700 kroner, omtrent som ved jul. Malene tegnet overskuddet hittil som en graf, og den var så flat at Amira kalte den for «vintersøvnen».

      «Er det en lineær funksjon?» spurte Jesper. Det var et godt spørsmål. Oktober, november og desember steg, januar og februar sank litt. Ingen av de fire typene passer på hele året. Det er helt vanlig. Funksjonene i dette kapitlet er rene typer. Virkeligheten er satt sammen, og ofte må du dele den opp og velge én funksjon for hver del.`,
      { f: kurve([["", [[1, -6410], [2, 980], [3, 3440], [4, 4740], [5, 4580], [6, 4500]], "bla"]], { x: [0, 6], y: [-8000, 6000], steg: 1, stegY: 2000, b: 420, h: 240, prikk: true }), t: "Overskuddet hittil i kroner ved slutten av måned 1 (september) til 6 (februar)." },
      { eks: D`Oddveig ga dem en nøtt. Du skal arbeide i noen dager og velger selv hvordan du får betalt. A: 100 kroner per dag. B: $10x^2$ kroner etter $x$ dager. C: Du begynner med én krone, og beløpet dobles hver dag. D: 3600 kroner delt på antall dager. Du får bare beløpet for den siste dagen. Når lønner det seg med hver av dem?`, f: graf({ x: [0, 12], y: [0, 1600], b: 420, h: 290, steg: 1, vis: 2, stegY: 200, xnavn: "dager", ynavn: "kr", f: [{ f: x => 100 * x, navn: "A", navnX: 11.6, ved: -1 }, { f: x => 10 * x * x, navn: "B", navnX: 11.4, ved: 1 }, { f: x => 2 ** x, navn: "C", navnX: 8.6, ved: -1 }, { f: x => 3600 / x, fra: 2.25, til: 12, navn: "D", navnX: 3.2, ved: 1 }] }), los: [
        D`Uttrykkene er $100x$ (lineær), $10x^2$ (andregrad), $2^x$ (eksponentiell) og $\frac{3600}{x}$ (brøk).`,
        D`D er best for få dager. A og D er like når $100x=\frac{3600}{x}$, altså $x^2=36$ og $x=6$.`,
        D`Fra 6 til 9 dager er A best. Etter 9 dager gir A 900, B 810 og C 512 kroner.`,
        D`Etter 10 dager gir A og B 1000 og C 1024 kroner. Derfra vinner C, og etter 12 dager er det 4096 mot 1440 for B. B er aldri alene om å være best.`] },
      D`Nøtta har samme form som mange valg i virkeligheten. Ingen av avtalene er best «generelt». Du må først vite, eller anslå, hvor lenge avtalen skal vare. Så sammenlikner du for akkurat den verdien av $x$, og litt til hver side for sikkerhets skyld.

      Legg merke til hvem som vant på kort og lang sikt. En eksponentiell vekst kan ligge sist lenge og likevel gå forbi alle de andre. Det gjelder uansett hvor bratt den lineære funksjonen er, og uansett hvor stort tallet foran $x^2$ er. Det tar bare lengre tid.

      Dette bør du kunne før du går videre:
      - finne asymptotene til en brøkfunksjon og si hvorfor de er der
      - avgjøre hvilken funksjonstype som passer til en tabell og til en situasjon
      - finne nullpunkt, topp, bunn og skjæring, og svare med ord
      - velge et vindu som passer, og skrive ned hva du gjorde digitalt`
    ], oppg: [
      O(1, D`Hvilken type er det, og hva er $f(2)$? a) $f(x)=5\cdot 3^x$ b) $f(x)=\frac{18}{x+1}$ c) $f(x)=1-x^2$`, D`a) eksponentiell, 45 b) brøk, 6 c) andregrad, $-3$`),
      O(1, D`Finn asymptotene til $f(x)=\frac{10}{x-1}+4$.`, D`$x=1$ og $y=4$`),
      O(2, D`En klasse leier buss for 7200 kr. Skriv prisen per elev som en funksjon. Hvor mye går prisen ned når det blir 25 i stedet for 24? Og når det blir 13 i stedet for 12?`, D`$\frac{7200}{x}$. Fra 300 til 288: 12 kr. Fra 600 til 553,85: ca. 46 kr.`),
      O(2, D`Hvilken funksjonstype har ikke noe nullpunkt? a) $2x+6$ b) $x^2-9$ c) $4\cdot 0,5^x$ d) $\frac{3}{x}$`, D`c og d. $4\cdot 0,5^x$ er alltid positiv, og $\frac{3}{x}$ blir aldri null.`),
      O(3, D`Tabellen viser $x=0$, 1, 2, 3 og $y=40$, 30, 22,5, 16,875. Hvilken type, og hva er $f(4)$?`, D`Eksponentiell med vekstfaktor 0,75. $f(4)\approx 12,66$`),
      O(3, D`To billettyper til en skihall: 120 kr per gang, eller medlemskap til 900 kr og 60 kr per gang. Skriv prisen *per gang* for hver av dem. Når er medlemskapet billigst?`, D`120 og $\frac{900}{x}+60$. $\frac{900}{x}=60$ gir $x=15$. Fra 16 ganger.`),
      O(4, D`$f(x)=x^2$ og $g(x)=x+6$. Finn skjæringspunktene ved regning, og kontroller grafisk. For hvilke $x$ er $g(x)$ størst?`, D`$x^2-x-6=0$ gir $x=3$ og $x=-2$: $(3,9)$ og $(-2,4)$. $g$ er størst når $-2<x<3$.`),
      O(4, D`Et rektangel har areal 36 cm². Skriv omkretsen som en funksjon av den ene siden $x$. Regn ut for 2, 3, 4, 6, 9 og 12. Når er den minst?`, D`$O(x)=2x+\frac{72}{x}$: 40, 30, 26, 24, 26 og 30 cm. Minst for $x=6$, altså et kvadrat. (Den er en sum av to typer.)`),
      O(5, D`Hittil i måned 1 til 6 var overskuddet $-6410$, 980, 3440, 4740, 4580 og 4500 kr. Beskriv grafen med ordene stiger, synker, nullpunkt og toppunkt. Hva tror du skjer til våren, og hvorfor?`, D`Den stiger til måned 4, der den har et toppunkt, og synker litt etterpå. Den går gjennom null mellom måned 1 og 2. Flere vil trolig ha hjelp med sykkelen når snøen går. Det er en gjetning ut fra årstiden, ikke fra grafen.`)
    ] }
  ],
  sam: [
    D`Lineær: $ax+b$. Endrer seg like mye hver gang. Grafen er en rett linje.`,
    D`Andregrad: $ax^2+bx+c$. Grafen er en parabel som snur én gang.`,
    D`Eksponentiell: $a\cdot b^x$. Endrer seg like mange prosent hver gang, og snur aldri.`,
    D`Brøk: $\frac{k}{x-p}+q$. Asymptotene er $x=p$ og $y=q$. I $\frac{k}{x}$ er $x\cdot y$ alltid det samme.`,
    D`I et digitalt verktøy: Regn ut et par verdier først, velg aksene, skriv ned hva du gjorde, og svar med en setning.`],
  samf: `<div style="display:flex;flex-wrap:wrap;gap:.6em 1.2em;align-items:center;justify-content:center;width:100%">${[["ax + b", [{ f: x => .7 * x + 1 }]], ["ax² + bx + c", [{ f: x => .5 * (x - 3) * (x - 3) + 1 }]], ["a · bˣ", [{ f: x => .6 * 1.5 ** x }]], ["k / x", [{ f: x => 5 / x, fra: .8, til: 6 }]]].map(([t, f]) => `<div style="width:12em;max-width:46%">${graf({ x: [0, 6], y: [0, 6.6], b: 190, h: 170, steg: 1, vis: 9, f, maks: 200 }, M => tx(M.X(3.2), M.Y(5.7), t, { s: 18, f: "bla" }))}</div>`).join("")}</div>` }
]];
}
