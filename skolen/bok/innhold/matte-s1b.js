/* Lærebok: Matematikk S1, kapittel 2 Grenseverdier. Hodet og hjelperne står i matte-s1.js. */
{
const { D, kap, konto, graf, n1, tx, inni, kode, tabell, abc, svar, UTEN, MED } = BOKER["matte-s1"].hj;
BOKER["matte-s1"].mer = [...(BOKER["matte-s1"].mer || []), () => kap([
/* ================================================================ 2 */
{ navn: "Grenseverdier", laer: [
    "Forklare hva en grenseverdi er, og lese den av fra grafer og tabeller",
    "Regne ut grenseverdier med flere ulike strategier, og velge den som passer",
    "Finne vertikale og horisontale asymptoter",
    "Tolke grenseverdier i modeller: hva skjer på lang sikt, og hva skjer akkurat nå?"],
  inn: [
    D`Fem uker etter åpningen sitter Ylva med kassaboka. Kafeen selger tid: En **spilletime** er én gjest i én time, og den koster 60 kr. Hun har telt spilletimene uke for uke.`,
    { tab: [["Uke", "1", "2", "3", "4", "5"], ["Spilletimer", "96", "142", "175", "207", "226"], ["Flere enn uka før", "", "46", "33", "32", "19"]], t: "De første fem ukene på Siste brikke" },
    D`«Det går oppover hver eneste uke!» sier Kasim. Det gjør det. Men Ylva ser på den nederste raden. Økningen blir mindre og mindre. Fortsetter det slik, flater tallet ut, og da er spørsmålet *hvor*. De trenger rundt 290 spilletimer i uka for å dekke utgiftene. Flater det ut på 250, er kontoen tom før påske. Flater det ut på 320, har de en sjanse.

    Ingen uke kommer til å gi svaret. Det finnes et tall som besøket nærmer seg, uten at det nødvendigvis noen gang står akkurat der i boka. Et slikt tall kalles en *grenseverdi*, og det viser seg å være nøkkelen til to helt ulike spørsmål: hva som skjer til slutt, og hva som skjer akkurat nå.`
  ],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "På vei mot et tall", ferd: ["m12-grenser-graf"], antall: [0, 1, 1, 0, 0], inn: [
      D`Et firma vokser med 50 prosent i året. Hvor fort vokser det *akkurat nå*, målt i prosent per år? Vi kan prøve å måle over kortere og kortere tid. Etter $h$ år er vekstfaktoren $1,5^h$, så veksten per år er $g(h)=\frac{1,5^h-1}{h}$. Vil vi ha svaret for dette øyeblikket, må vi sette $h=0$. Da står det $\frac{0}{0}$, og kalkulatoren protesterer. Men $h$ kan være så nær null vi vil:`,
      { tab: [[D`$h<0$`, D`$g(h)$`, D`$h>0$`, D`$g(h)$`], ["$-1$", "$0,33333$", "$1$", "$0,50000$"], ["$-0,1$", "$0,39735$", "$0,1$", "$0,41380$"], ["$-0,01$", "$0,40464$", "$0,01$", "$0,40629$"], ["$-0,001$", "$0,40538$", "$0,001$", "$0,40555$"]], t: D`$g(h)=\frac{1,5^h-1}{h}$ når $h$ nærmer seg 0 fra hver side` },
      D`Tallene til venstre stiger, og tallene til høyre synker. De møtes et sted mellom 0,40538 og 0,40555, altså omtrent 0,4055. Firmaet vokser med 40,55 prosent per år akkurat nå. (At det blir 50 prosent på et helt år, kommer av at også veksten vokser.) Funksjonen $g$ har ingen verdi i 0. Likevel peker den mot ett bestemt tall. Det kalles **grenseverdien**, og vi skriver

      $$\lim_{h\to 0}\,\frac{1,5^h-1}{h}\approx 0,4055$$

      «lim» er kort for det latinske *limes*, grense. Pilen leses «går mot».`,
      { regel: D`$\lim_{x\to a}f(x)=L$ betyr at vi kan få $f(x)$ så nær $L$ vi bare vil, ved å velge $x$ nær nok $a$ uten at $x$ *er* $a$.`, navn: "Grenseverdi" },
      D`Tenk på det som en lek mellom to personer. Ylva sier hvor nær svaret må være. Kasim skal finne en avstand fra $a$ som er liten nok. For $f(x)=3x-1$ påstår han at $\lim_{x\to 2}f(x)=5$. «Innen en tidel», sier Ylva. Han regner: $|3x-1-5|=3\cdot|x-2|$, så det holder at $x$ er nærmere 2 enn $\frac{0,1}{3}$. «Innen en milliondel, da?» Samme regnestykke: nærmere enn $\frac{0,000\,001}{3}$. Kasim vinner uansett hva hun sier, og *derfor* er grenseverdien nøyaktig 5. Hadde han påstått 5,2, ville hun vunnet med en gang hun sa «innen en tidel».

      ### Venstre og høyre er ikke alltid enige
      En nettbutikk tar 79 kr i frakt, men frakten er gratis når du handler for 500 kr eller mer. Hvor mye må du betale i alt når varene koster $x$ kr? For $x<500$ er det $x+79$, og fra og med 500 er det bare $x$.`,
      { f: graf({ x: [0, 900], y: [0, 900], steg: 100, stegY: 100, h: 270, xnavn: "varer (kr)", ynavn: "å betale (kr)", f: [{ f: x => x + 79, fra: 0, til: 500, farge: "bla" }, { f: x => x, fra: 500, til: 860, farge: "bla" }], punkt: [{ x: 500, y: 579, hul: true, farge: "bla" }, { x: 500, y: 500, farge: "bla" }] }, M => tx(M.X(505) - 14, M.Y(579) - 8, "579", { s: 15, f: "rod", a: "end" }) + tx(M.X(505) + 10, M.Y(500) + 18, "500", { s: 15, f: "rod", a: "start" })), t: "Et åpent punkt viser en høyde grafen går mot uten å nå den. Et fylt punkt hører til grafen." },
      D`Nærmer vi oss 500 fra **venstre**, altså med tall litt under, går prisen mot 579. Fra **høyre** går den mot 500. Vi får to **ensidige grenseverdier**, og et lite fortegn over tallet forteller hvilken side vi kommer fra:

      $$\lim_{x\to 500^-}T(x)=579\qquad \lim_{x\to 500^+}T(x)=500$$

      Når de to er uenige, finnes det ikke noe tall som *hele* funksjonen nærmer seg. Da sier vi at grenseverdien ikke finnes.`,
      { regel: D`$\lim_{x\to a}f(x)=L$ akkurat når $\lim_{x\to a^-}f(x)=L$ og $\lim_{x\to a^+}f(x)=L$.`, navn: "Begge sider må peke på samme tall" },
      { feil: D`$T(500)=500$, så $\lim_{x\to 500}T(x)=500$.`, rett: D`Verdien *i* punktet forteller ingenting om grenseverdien. Den handler om det som skjer på begge sider. Du kan flytte det fylte punktet, eller viske det helt ut, uten at en eneste grenseverdi endrer seg.` },
      { eks: D`Grafen til $f$ går mot høyden 4 fra begge sider når $x$ nærmer seg 1, men punktet $(1, 4)$ er åpent, og det fylte punktet er $(1, 2)$. I $x=3$ går grafen mot 0 fra venstre og mot $-1$ fra høyre, og $f(3)=0$. Finn alle grenseverdier og funksjonsverdier i 1 og 3.`, navn: "Les av en beskrivelse", los: [
        D`I $x=1$: Begge sidene går mot 4, så $\lim_{x\to 1}f(x)=4$. Funksjonsverdien er det fylte punktet: $f(1)=2$. Her er grenseverdien og verdien to ulike tall, og det er lov.`,
        D`I $x=3$: $\lim_{x\to 3^-}f(x)=0$ og $\lim_{x\to 3^+}f(x)=-1$. De er ulike, så $\lim_{x\to 3}f(x)$ finnes ikke.`,
        D`$f(3)=0$. At verdien er den samme som grensen fra venstre, hjelper ikke. Høyre side er fortsatt uenig.`] },
      D`### La maskinen lage tabellen
      Et program kan regne ut så mange rader du vil. Dette tar begge sider samtidig:`,
      { f: kode(["def g(h):", "    return (1.5**h - 1)/h", "", "for n in range(1, 7):", "    h = 10**(-n)", "    print(n, round(g(-h), 6), round(g(h), 6))"], { ut: ["1 0.397355 0.413797", "2 0.404644 0.406288", "3 0.405383 0.405547", "4 0.405457 0.405473", "5 0.405464 0.405466", "6 0.405465 0.405465"] }), t: D`I linje $n$ er $h=10^{-n}$. De to kolonnene klemmer grenseverdien mellom seg.` },
      D`Når kolonnene er like i alle de sifrene du ser, har du en svært god *gjetning*: 0,405465. Legg merke til at $\ln(1,5)\approx 0,405465$. Det er ikke tilfeldig, og i kapittel 5 får du vite hvorfor.

      Men en tabell beviser ingenting. Den ser bare på noen få punkter, og med svært små $h$ begynner datamaskinen å runde av så grovt at svarene blir tull. Skal vi være sikre, må vi regne.`,
      { tenk: D`Kan $\lim_{x\to 2}f(x)$ finnes selv om $f(2)$ ikke er definert? Og kan $f(2)$ finnes selv om grenseverdien ikke gjør det?`, svar: D`Ja, begge deler. $g(h)$ over har grenseverdi i 0 uten å være definert der. Fraktfunksjonen har $T(500)=500$, men ingen grenseverdi i 500.` }
    ], oppg: [
      { grad: 1, sp: abc(D`En funksjon har $\lim_{x\to 5^-}f(x)=2$, $\lim_{x\to 5^+}f(x)=2$ og $f(5)=7$.`, D`Hva er $\lim_{x\to 5}f(x)$?`, "Hvor ligger det åpne punktet, og hvor ligger det fylte?"), svar: svar("2", D`Det åpne i $(5, 2)$ og det fylte i $(5, 7)$`) },
      { grad: 1, sp: D`Tabellen til en funksjon $f$ gir 2,9, 2,99 og 2,999 når $x$ er 0,9, 0,99 og 0,999, og 3,2, 3,02 og 3,002 når $x$ er 1,1, 1,01 og 1,001. Hva ser $\lim_{x\to 1}f(x)$ ut til å være?`, svar: "3" },
      { grad: 2, sp: abc("Et bibliotek tar 50 kr i gebyr når en bok er 1 til 14 dager for sen, og 120 kr når den er mer enn 14 dager for sen. La G(d) være gebyret etter d dager, der d kan være et desimaltall.", D`Finn $\lim_{d\to 14^-}G(d)$ og $\lim_{d\to 14^+}G(d)$.`, D`Finnes $\lim_{d\to 14}G(d)$?`, D`Hva er $G(14)$?`), svar: svar("50 og 120", "Nei, de ensidige grensene er ulike.", "50") },
      { grad: 3, sp: D`Bruk kalkulator, og undersøk $\lim_{x\to 0}\,\frac{3^x-1}{x}$ med tabell fra begge sider. Gi svaret med tre desimaler.`, svar: D`$x=-0,001$ gir 1,0980 og $x=0,001$ gir 1,0992. Med $x=\pm 0,0001$ får vi 1,09855 og 1,09867. Grenseverdien er omtrent 1,099 (og $\ln(3)\approx 1,0986$).` },
      { grad: 3, sp: abc(D`Tegn en graf som oppfyller alt dette:`, D`$\lim_{x\to 0}f(x)=3$, men $f(0)$ finnes ikke`, D`$\lim_{x\to 2^-}f(x)=1$ og $\lim_{x\to 2^+}f(x)=4$`, D`$f(2)=0$`), svar: D`Mange grafer er riktige. Kontroller: åpent punkt i $(0, 3)$ uten noe fylt punkt på linja $x=0$, åpne punkter i $(2, 1)$ og $(2, 4)$ og et fylt punkt i $(2, 0)$.` },
      { grad: 4, sp: D`Kasim påstår at $\lim_{x\to 3}(2x+4)=10$. Ylva krever at avstanden til 10 skal være mindre enn 0,02. Hvor nær 3 må $x$ være? Vis også at Kasim kan klare ethvert krav $k>0$.`, svar: D`$|2x+4-10|=2\cdot|x-3|<0,02$ gir $|x-3|<0,01$. For et krav $k$ holder det med $|x-3|<\frac{k}{2}$, og det kan han alltid velge.` },
      { grad: 5, sp: D`Lag en funksjon fra dagliglivet der $\lim_{x\to a^-}f(x)$ og $\lim_{x\to a^+}f(x)$ er ulike. Si hva $x$ og $f(x)$ er, finn de to grensene, og forklar hva spranget betyr for den som står like under grensen.`, svar: D`For eksempel: En buss koster 0 kr for barn under 6 år og 24 kr fra 6 år. Med $x$ som alder i år er grensen fra venstre i 6 lik 0 og fra høyre 24. Dagen før bursdagen er reisen gratis, dagen etter koster den 24 kr, selv om barnet nesten er like gammelt.` }
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Når innsetting svikter", ferd: ["m12-grenseverdi"], km: "KM3143", antall: [0, 1, 1, 1, 0], inn: [
      D`Som regel er grenseverdier kjedelige. $\lim_{x\to 2}(x^2+3x)$ er $4+6=10$, for når $x$ er nær 2, er $x^2$ nær 4 og $3x$ nær 6, og summen må da være nær 10. Slik er det med alle uttrykk som er bygget av pluss, minus, gange og dele, så lenge du ikke deler på null. **Du kan bare sette inn.**

      Det er bare når innsetting gir null i nevneren, at noe interessant skjer. Da må du se på telleren også.`,
      { tab: [["Innsetting gir", "Da vet du", "Gjør dette"], ["et tall", "Det er grenseverdien.", "Ferdig"], [D`$\frac{c}{0}$, der $c\neq 0$`, "Tallverdiene vokser over alle grenser.", "Grenseverdien finnes ikke."], [D`$\frac{0}{0}$`, "Ingenting ennå", "Skriv om uttrykket, og prøv igjen."]], t: "Sett alltid inn først" },
      D`$\frac{0}{0}$ er ikke et tall. Det er en beskjed om at teller og nevner forsvinner samtidig, og da kommer alt an på hvilken av dem som har det mest travelt. I $\frac{x^2}{x}$ er telleren raskest, og brøken går mot 0. I $\frac{5x}{x}$ går den mot 5. Derfor kan samme $\frac{0}{0}$ gi hvilket som helst svar.

      ### Strategi 1: Finn den felles faktoren
      Blir et polynom null for $x=a$, er $(x-a)$ en faktor i det. Blir *både* teller og nevner null, har de altså en felles faktor, og den kan forkortes.`,
      { eks: D`Finn $\lim_{x\to 4}\,\frac{x^2-x-12}{x^2-16}$.`, navn: "Faktoriser og forkort", los: [
        D`Innsetting: Telleren blir $16-4-12=0$ og nevneren $16-16=0$. Vi må skrive om, og vi vet at $(x-4)$ er en faktor i begge.`,
        D`Telleren er $(x-4)(x+3)$, og nevneren er $(x-4)(x+4)$ etter konjugatsetningen.`,
        D`$\lim_{x\to 4}\,\frac{(x-4)(x+3)}{(x-4)(x+4)}=\lim_{x\to 4}\,\frac{x+3}{x+4}=\frac{7}{8}$`] },
      D`Hvorfor er det lov å stryke $(x-4)$? Å forkorte er å dele på det samme oppe og nede, og det er forbudt å dele på null. Men $x$ skal bare *nærme* seg 4. Den er aldri lik 4, så $x-4$ er aldri null. Det er nettopp dette grenseverdien er laget for.`,
      { feil: D`$\frac{x^2-x-12}{x^2-16}=\frac{x+3}{x+4}$, så de er samme funksjon.`, rett: D`Nesten. Til venstre kan du ikke sette inn $x=4$, til høyre kan du det. Grafene er like overalt ellers, men den første har et *hull* i $\left(4, \frac{7}{8}\right)$. Skriv $\lim$ foran hver brøk helt til du setter inn, så sier du akkurat det du mener.` },
      D`### Strategi 2: Fjern rota med den konjugerte
      Står det en kvadratrot minus et tall, hjelper det ikke å faktorisere. Men $(\sqrt{a}-b)(\sqrt{a}+b)=a-b^2$, og der er rota borte.`,
      { eks: D`Finn $\lim_{x\to 5}\,\frac{\sqrt{x+4}-3}{x-5}$.`, navn: "Utvid med den konjugerte", los: [
        D`Innsetting gir $\frac{3-3}{0}=\frac{0}{0}$. Den konjugerte til telleren er $\sqrt{x+4}+3$, og vi ganger med den både oppe og nede.`,
        D`Telleren: $(\sqrt{x+4}-3)(\sqrt{x+4}+3)=x+4-9=x-5$`,
        D`$\lim_{x\to 5}\,\frac{x-5}{(x-5)(\sqrt{x+4}+3)}$ $=\lim_{x\to 5}\,\frac{1}{\sqrt{x+4}+3}=\frac{1}{6}$. La nevneren stå faktorisert, så ser du hva som kan forkortes.`] },
      D`### Strategi 3: Rydd opp i brøker inni brøker`,
      { eks: D`Finn $\lim_{x\to 2}\,\frac{\frac{1}{x}-\frac{1}{2}}{x-2}$.`, navn: "Fellesnevner først", los: [
        D`Telleren blir $\frac{1}{x}-\frac{1}{2}=\frac{2-x}{2x}$.`,
        D`Hele brøken er $\frac{2-x}{2x\cdot(x-2)}$. Nå er $2-x=-(x-2)$, så de to parentesene forkortes til $-1$.`,
        D`$\lim_{x\to 2}\,\frac{-1}{2x}=-\frac{1}{4}$`] },
      D`### Strategi 4: Undersøk med graf, tabell eller program
      Noen uttrykk kan verken faktoriseres eller utvides. $\frac{1,5^h-1}{h}$ i forrige delkapittel er et av dem. Da må vi prøve oss fram, og så lete etter et bevis senere. Strategiene har ulike styrker, og en god løsning bruker gjerne to av dem, der den ene kontrollerer den andre.`,
      { tab: [["Strategi", "Styrke", "Svakhet"], ["Regne", "Nøyaktig og sikkert", "Virker ikke på alle uttrykk"], ["Graf", "Viser hull, sprang og asymptoter", "Unøyaktig avlesing"], ["Tabell", "Virker på alt, også målinger", "Bare en gjetning"], ["Program", "Raskt, mange desimaler", "Avrunding kan lure deg"]], t: "Hvilken strategi når?" },
      { eks: D`For hvilken verdi av $k$ finnes $\lim_{x\to 3}\,\frac{x^2+kx-6}{x-3}$, og hva er den?`, navn: "En ukjent i uttrykket", los: [
        D`Nevneren går mot 0. Går telleren mot noe annet enn 0, vokser brøken over alle grenser. Telleren *må* altså bli 0 når $x=3$.`,
        D`$9+3k-6=0$ gir $k=-1$.`,
        D`Da er $\frac{x^2-x-6}{x-3}=\frac{(x-3)(x+2)}{x-3}\to 5$.`] },
      { tenk: D`Hva er $\lim_{x\to 3}\,\frac{x^2-6x+9}{x-3}$? Betyr svaret at grenseverdien ikke finnes?`, svar: D`$\frac{(x-3)^2}{x-3}=x-3\to 0$. Grenseverdien finnes, og den er 0. Null er et helt vanlig tall.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Finn grenseverdiene.", D`$\lim_{x\to 1}(3x^2+2)$`, D`$\lim_{x\to 5}\,\frac{x+1}{x-2}$`, D`$\lim_{x\to 5}\,\frac{x^2-25}{x-5}$`), svar: svar("5", "2", D`$\lim_{x\to 5}(x+5)=10$`) },
      { grad: 2, sp: UTEN + abc("Finn grenseverdiene.", D`$\lim_{x\to 2}\,\frac{x^2+3x-10}{x-2}$`, D`$\lim_{x\to 1}\,\frac{x^3-x}{x-1}$`, D`$\lim_{x\to 9}\,\frac{x-9}{\sqrt{x}-3}$`), svar: svar(D`$\lim_{x\to 2}(x+5)=7$`, D`$\lim_{x\to 1}x(x+1)=2$`, D`$\lim_{x\to 9}(\sqrt{x}+3)=6$`) },
      { grad: 3, sp: UTEN + D`Finn $\lim_{x\to 2}\,\frac{2x^2-8}{x^2-3x+2}$.`, svar: D`$\frac{2(x-2)(x+2)}{(x-2)(x-1)}=\frac{2(x+2)}{x-1}\to 8$` },
      { grad: 3, sp: UTEN + D`Finn $\lim_{x\to 4}\,\frac{\sqrt{2x+1}-3}{x-4}$.`, svar: D`Utvid med $\sqrt{2x+1}+3$: Telleren blir $2x-8=2(x-4)$. $\lim_{x\to 4}\,\frac{2}{\sqrt{2x+1}+3}=\frac{2}{6}=\frac{1}{3}$` },
      { grad: 4, sp: UTEN + D`Finn $\lim_{x\to 3}\,\frac{\frac{1}{x+1}-\frac{1}{4}}{x-3}$.`, svar: D`$\frac{1}{x+1}-\frac{1}{4}=\frac{4-(x+1)}{4(x+1)}=\frac{-(x-3)}{4(x+1)}$. Etter forkorting: $\lim_{x\to 3}\,\frac{-1}{4(x+1)}=-\frac{1}{16}$` },
      { grad: 4, sp: UTEN + D`Bestem $a$ slik at $\lim_{x\to 2}\,\frac{x^2+x+a}{x^2-4}$ finnes, og finn grenseverdien.`, svar: D`Telleren må bli 0: $4+2+a=0$ gir $a=-6$. $\frac{(x-2)(x+3)}{(x-2)(x+2)}=\frac{x+3}{x+2}\to\frac{5}{4}$` },
      { grad: 5, sp: UTEN + D`Lag tre brøker som alle gir $\frac{0}{0}$ når $x=1$ settes inn, men som har grenseverdiene 0, 6 og «finnes ikke».`, svar: D`For eksempel $\frac{(x-1)^2}{x-1}\to 0$, $\frac{6(x-1)}{x-1}\to 6$ og $\frac{x-1}{(x-1)^2}=\frac{1}{x-1}$, som vokser over alle grenser.` }
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Linjer i det fjerne", ferd: ["m12-asymptoter"], antall: [0, 1, 1, 1, 0], inn: [
      D`Det kostet 400 000 kr å få Siste brikke klar til åpning. Hvor mye er det per spilletime? Etter 500 spilletimer er det 800 kr. Etter 10 000 er det 40 kr. Legger vi til at hver spilletime sliter for 10 kr på spill, kopper og stoler, har $x$ spilletimer i snitt kostet

      $$E(x)=\frac{400\,000+10x}{x}$$

      kroner hver. To spørsmål melder seg. Hva skjer når $x$ er svært liten? Og hva skjer når $x$ blir svært stor?`,
      { f: graf({ x: [0, 20000], y: [0, 160], steg: 5000, stegY: 20, h: 250, xnavn: "spilletimer", ynavn: "kr", f: [{ f: x => 400000 / x + 10, navn: "E", navnX: 5400, ved: 1, farge: "bla", fra: 2600 }], asymptote: [{ y: 10, farge: "rod" }] }, M => tx(M.X(8200), M.Y(10) - 8, "y = 10", { s: 15, f: "rod" })), t: "Hva en spilletime har kostet i snitt når vi fordeler startkostnaden. Kurven er på vei ned mot 10 kr, men når aldri dit." },
      D`Del brøken i to: $E(x)=\frac{400\,000}{x}+10$. Når $x$ vokser over alle grenser, blir det første leddet så lite vi vil. Vi skriver $\lim_{x\to\infty}E(x)=10$, og linja $y=10$ kalles en **horisontal asymptote**. Når $x$ går mot null fra høyre, vokser det første leddet over alle grenser. Da er linja $x=0$ en **vertikal asymptote**.`,
      { regel: D`**Vertikal asymptote** $x=a$: Tallverdien til $f(x)$ vokser over alle grenser når $x\to a$ fra minst én side. For en brøk skjer det der nevneren går mot 0 og telleren ikke gjør det.

        **Horisontal asymptote** $y=L$: $f(x)\to L$ når $x\to\infty$ eller når $x\to-\infty$.`, navn: "Asymptoter" },
      { visste: D`$\infty$ er ikke et tall. Skrivemåten $x\to\infty$ betyr bare at $x$ vokser forbi ethvert tall du kan nevne. Derfor regner vi aldri *med* $\infty$, for eksempel ved å skrive $\frac{1}{\infty}$ i en løsning.` },
      D`### Hvem bestemmer når x er stor?
      I $\frac{3x^2-12}{x^2-x-2}$ går både teller og nevner mot uendelig. Hvem vinner? Setter vi inn $x=1000$, er $3x^2=3\,000\,000$. Da betyr $-12$ ingenting, og $-x$ er bare en tusendel av $x^2$. Det er leddet med høyest grad som bestemmer. For å *vise* det deler vi hvert ledd på den høyeste potensen i nevneren.`,
      { eks: D`Finn alle asymptotene og eventuelle hull til $f(x)=\frac{3x^2-12}{x^2-x-2}$.`, navn: "Full undersøkelse", los: [
        D`*Horisontal:* Del alle ledd på $x^2$: $\frac{3-\frac{12}{x^2}}{1-\frac{1}{x}-\frac{2}{x^2}}$. Alle de små brøkene går mot 0, så $f(x)\to\frac{3}{1}=3$. Asymptoten er $y=3$.`,
        D`*Vertikal:* Nevneren er $(x-2)(x+1)$ og er null for $x=2$ og $x=-1$. Nå må vi se på telleren: $3x^2-12=3(x-2)(x+2)$.`,
        D`For $x=-1$ er telleren $-9$, ikke null. Altså er $x=-1$ en vertikal asymptote.`,
        D`For $x=2$ er telleren også null. Faktoren kan forkortes: $\frac{3(x+2)}{x+1}\to\frac{12}{3}=4$. Der er det ikke en asymptote, men et *hull* i $(2, 4)$.`] },
      { f: graf({ x: [-7, 7], y: [-6, 12], steg: 1, stegY: 2, h: 290, f: [{ f: x => 3 * (x + 2) / (x + 1), farge: "bla", navn: "f", navnX: 5.4, ved: 1, til: 7, fra: -.99 }, { f: x => 3 * (x + 2) / (x + 1), farge: "bla", fra: -7, til: -1.01 }], asymptote: [{ x: -1, farge: "rod" }, { y: 3, farge: "gronn" }], punkt: [{ x: 2, y: 4, hul: true, farge: "bla" }] }, M => tx(M.X(-1.15), M.Y(10.6), "x = −1", { s: 15, f: "rod", a: "end" }) + tx(M.X(-6.9), M.Y(3) - 7, "y = 3", { s: 15, f: "gronn", a: "start" }) + tx(M.X(2.3), M.Y(4) - 8, "hull", { s: 15, a: "start" })), t: D`$f(x)=\frac{3x^2-12}{x^2-x-2}$ har to asymptoter og ett hull.` },
      { tab: [["Høyeste grad", D`Når $x\to\pm\infty$`, "Eksempel"], ["lavere i telleren", D`$f(x)\to 0$, asymptote $y=0$`, D`$\frac{4x-1}{x^2+2}\to 0$`], ["lik", D`$f(x)\to$ forholdet mellom tallene foran`, D`$\frac{5x^2+3}{2x^2-x}\to\frac{5}{2}$`], ["høyere i telleren", "ingen horisontal asymptote", D`$\frac{x^3}{x+1}$ vokser over alle grenser`]], t: "En snarvei du kan bruke når du har forstått hvorfor" },
      D`### Eksponentialfunksjoner
      Modellen $N(t)=320-280\cdot 0,8^t$ passer godt med besøkstallene de første ukene. Når $t$ vokser, blir $0,8^t$ stadig mindre, for vi ganger med 0,8 om og om igjen. Derfor går $N(t)$ mot 320, og $y=320$ er en horisontal asymptote. Men bare til høyre: Når $t\to-\infty$, blir $0,8^t$ enormt stort, og grafen forsvinner nedover. En brøk med polynomer har samme asymptote i begge retninger. En eksponentialfunksjon har den bare i én.`,
      { feil: "En graf kan aldri krysse en asymptote.", rett: D`En *vertikal* asymptote til en brøk krysses aldri, for der er funksjonen ikke definert. En horisontal asymptote handler bare om det som skjer langt ute, og den kan godt krysses på veien. $f(x)=\frac{4x-1}{x^2+2}$ har asymptoten $y=0$ og krysser den i $x=\frac{1}{4}$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Finn den horisontale asymptoten.", D`$f(x)=\frac{6}{x}+2$`, D`$g(x)=\frac{8x+1}{2x-5}$`, D`$h(t)=50+30\cdot 0,9^t$`), svar: svar(D`$y=2$`, D`$y=4$`, D`$y=50$`) },
      { grad: 2, sp: UTEN + D`Finn alle asymptotene til $f(x)=\frac{2x+6}{x-4}$.`, svar: D`Vertikal: $x=4$ (telleren er 14 der). Horisontal: $y=2$.` },
      { grad: 2, sp: MED + D`Et trykket program koster 6 000 kr å sette opp og 4 kr per eksemplar. Finn kostnaden per eksemplar når det trykkes 100, 1000 og 10 000, og finn grenseverdien når antallet går mot uendelig.`, svar: D`$\frac{6000+4x}{x}$ gir 64 kr, 10 kr og 4,60 kr. Grenseverdien er 4 kr.` },
      { grad: 3, sp: UTEN + D`Finn asymptoter og eventuelle hull til $f(x)=\frac{x^2-9}{x^2-4x+3}$.`, svar: D`$\frac{(x-3)(x+3)}{(x-3)(x-1)}=\frac{x+3}{x-1}$. Hull i $(3, 3)$, vertikal asymptote $x=1$ og horisontal asymptote $y=1$.` },
      { grad: 3, sp: UTEN + abc("Finn grenseverdiene hvis de finnes.", D`$\lim_{x\to\infty}\,\frac{4x-1}{x^2+2}$`, D`$\lim_{x\to\infty}\,\frac{5x^2+3}{2x^2-x}$`, D`$\lim_{x\to\infty}\,\frac{x^2+1}{x}$`), svar: svar("0", D`$\frac{5}{2}$`, "Finnes ikke. Uttrykket vokser over alle grenser.") },
      { grad: 4, sp: UTEN + D`Finn et funksjonsuttrykk med vertikal asymptote $x=3$, horisontal asymptote $y=-2$ og nullpunkt $x=1$.`, svar: D`For eksempel $f(x)=\frac{-2(x-1)}{x-3}$` },
      { grad: 5, sp: UTEN + D`En elev sier: «$f(x)=\frac{x^2+x-6}{x^2-4}$ har vertikale asymptoter der nevneren er null, altså $x=2$ og $x=-2$.» Rett eleven, og skriv en regel som aldri går galt.`, svar: D`$\frac{(x-2)(x+3)}{(x-2)(x+2)}$: I $x=2$ er det et hull, i høyden $\frac{5}{4}$. Bare $x=-2$ er en asymptote. En trygg regel: Faktoriser og forkort først. Nullpunktene som er *igjen* i nevneren, gir asymptotene.` }
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Til slutt, og akkurat nå", ferd: ["m12-grense-bruk"], antall: [0, 1, 1, 1, 1], inn: [
      D`Nå kan vi svare på spørsmålet fra kassaboka: Hvor flater besøket ut? Ylva og Kasim bruker modellen

      $$N(t)=320-280\cdot 0,8^t$$

      der $t$ er antall uker etter åpningen. Etter én uke gir den 96, etter fem uker 228. Og $\lim_{t\to\infty}N(t)=320$. Det er over de 290 de trenger. De puster ut.

      Men hva betyr 320 egentlig? Ikke at det kommer 320 en bestemt uke. Modellen sier at besøket kommer så nær 320 vi vil, hvis vi venter lenge nok *og alt annet er som nå*. Den siste biten står ikke i formelen. Den må vi selv huske på.`,
      { eks: "Når er besøket mindre enn 10 spilletimer fra det det ender på, ifølge modellen?", navn: "Hvor lenge må vi vente?", los: [
        D`Avstanden til 320 er $280\cdot 0,8^t$. Vi krever $280\cdot 0,8^t<10$, altså $0,8^t<\frac{1}{28}$.`,
        D`$t>\frac{\lg\left(\frac{1}{28}\right)}{\lg(0,8)}\approx 14,9$. (Ulikheten snur, for $\lg(0,8)$ er negativ.)`,
        "Fra og med uke 15, midt i desember. Slik kan en grenseverdi og en logaritme sammen gjøre «på lang sikt» til en dato."] },
      { f: graf({ x: [0, 26], y: [0, 360], steg: 2, stegY: 40, h: 250, xnavn: "uker", ynavn: "spilletimer", f: [{ f: t => 320 - 280 * .8 ** t, navn: "N", navnX: 9, ved: -1, farge: "bla", til: 25 }], asymptote: [{ y: 320, farge: "rod" }], punkt: [[1, 96], [2, 142], [3, 175], [4, 207], [5, 226]].map(([x, y]) => ({ x, y, farge: "oransje" })) }, M => tx(M.X(22), M.Y(320) - 8, "y = 320", { s: 15, f: "rod" })), t: "Modellen sammen med de fem første ukene. Hvor god den er, får vi vite når flere uker er gått." },
      { feil: "Etter 30 uker er besøket 320, for da har modellen nådd grensen.", rett: D`En asymptote nås ikke. $N(30)\approx 319,7$ og $N(50)\approx 319,996$. Avrundet ser det ut som 320, men avstanden er aldri null. I praksis spiller det ingen rolle, for ingen kan telle et brøkdels besøk.` },
      D`### Rente hele tida
      I kapittel 1 så vi at 1 krone med 100 prosent rente vokser mot $e$ når renta legges til oftere og oftere. Nå kan vi skrive det ordentlig:

      $$\lim_{n\to\infty}\left(1+\frac{1}{n}\right)^n=e$$

      Er renta $r$ i stedet for 100 prosent, blir grenseverdien $\lim_{n\to\infty}\left(1+\frac{r}{n}\right)^n=e^r$. Hvorfor? Sett $n=r\cdot m$. Da er $\frac{r}{n}=\frac{1}{m}$, og $\left(1+\frac{1}{m}\right)^{r\cdot m}=\left(\left(1+\frac{1}{m}\right)^m\right)^r$. Innerst står det noe som går mot $e$, så hele uttrykket går mot $e^r$.`,
      { eks: "En bank lover 6 prosent rente som legges til hvert sekund. Hvor mye høyere er den effektive renta enn når de samme 6 prosentene legges til hver måned?", navn: "Gir det noe å skynde seg?", los: [
        D`Hver måned: $1,005^{12}\approx 1,061678$. Hele tida: $e^{0,06}\approx 1,061837$.`,
        D`Forskjellen er 0,00016, altså 16 øre på tusen kroner i året. Grenseverdien viser at det finnes et tak. «Hvert sekund» er et salgsargument, ikke penger.`] },
      D`### Akkurat nå
      Den andre bruken av grenseverdier er å si noe om et øyeblikk. Da lar vi ikke noe bli uendelig stort. Vi lar et tidsrom, eller en annen endring, krympe mot null.

      Tenk deg et enkelt skattesystem i et oppdiktet land: 20 prosent skatt på det du tjener opp til 300 000 kr, og 40 prosent på det som er over. Skatten på en lønn $x$ (i tusen kroner) er $S(x)=0,2x$ opp til 300 og $S(x)=60+0,4(x-300)$ over. Du tjener 300. Hvor mye av den *neste* krona går til skatt? Vi tar en liten økning $h$, ser på hvor stor del av den som blir skatt, og lar $h$ gå mot null:`,
      { tab: [[D`Endring $h$ fra 300`, D`$\frac{S(300+h)-S(300)}{h}$`], ["ned 10, 1 eller 0,1", D`$\frac{0,2h}{h}=0,2$`], ["opp 10, 1 eller 0,1", D`$\frac{0,4h}{h}=0,4$`]], t: "Hvor stor del av endringen er skatt?" },
      D`Fra venstre er grenseverdien 0,2, og fra høyre 0,4. Den som får litt mindre lønn, sparer 20 øre skatt per krone. Den som får litt mer, betaler 40 øre. Akkurat i grensen finnes det altså ikke noe svar på «hvor mye skatt per krone». Alle andre steder gjør det det, og tallet heter **marginalskatten**. I kapittel 4 får denne typen grenseverdi sitt eget navn: *den deriverte*.`,
      { tenk: "«Tjener jeg én krone over grensen, må jeg betale 40 prosent av hele lønna.» Mange tror dette. Bruk S(x) til å forklare hvorfor det er feil.", svar: D`$S(300)=60$. Tjener du 301 tusen, er skatten $60+0,4=60,4$. Bare den siste tusenlappen skattes med 40 prosent. De første 300 skattes som før, så du sitter alltid igjen med mer når du tjener mer.` }
    ], oppg: [
      { grad: 2, sp: MED + D`En sirkusgruppe selger billetter etter modellen $B(t)=900-700\cdot 0,85^t$, der $t$ er dager etter salgsstart. Hva er $B(0)$, og hva er $\lim_{t\to\infty}B(t)$? Hva betyr tallene? Når er salget mindre enn 50 billetter fra det det ender på?`, svar: D`$B(0)=200$: så mange er solgt ved starten (for eksempel på forhåndssalg). Grenseverdien er 900: så mange billetter kommer de til å selge i alt, ifølge modellen. $700\cdot 0,85^t<50$ gir $t>\frac{\lg\left(\frac{1}{14}\right)}{\lg(0,85)}\approx 16,2$, altså fra og med dag 17.` },
      { grad: 1, sp: UTEN + abc("Hva skjer med størrelsen på lang sikt?", D`$P(t)=40+15\cdot 0,7^t$`, D`$A(x)=\frac{5000}{x}+12$`, D`$G(t)=200\cdot 1,03^t$`), svar: svar("Den nærmer seg 40.", "Den nærmer seg 12.", "Den vokser over alle grenser.") },
      { grad: 3, sp: MED + D`Prisen på en vare synker fordi produsenten lærer. Når $x$ tusen er laget, koster én vare $P(x)=\frac{90x+400}{x+4}$ kr. Hva koster den første (omtrent $x=0$), og hva nærmer prisen seg?`, svar: D`$P(0)=100$ kr. Del på $x$: $\frac{90+\frac{400}{x}}{1+\frac{4}{x}}\to 90$ kr.` },
      { grad: 4, sp: UTEN + D`I et annet oppdiktet land er skatten $S(x)=0,3x$ for $x\leq 200$ og $S(x)=0,3x+10$ for $x>200$ (tusen kr). Finn de to ensidige grenseverdiene til $S(x)$ i 200. Hva betyr spranget for en som tjener 199 og får tilbud om 5 mer?`, svar: D`Fra venstre 60, fra høyre 70. Med 199 er skatten 59,7 og nettoen 139,3. Med 204 er skatten 71,2 og nettoen 132,8. Vedkommende får *mindre* igjen av å tjene mer. Derfor lages skattesystemer som regel uten sprang i selve skatten.` },
      { grad: 5, sp: D`To venner diskuterer modellen $N(t)=320-280\cdot 0,8^t$. Den ene sier: «Grenseverdien beviser at vi får 320 spilletimer i uka til slutt.» Skriv et svar på fire–fem setninger der du sier hva grenseverdien viser, hva den ikke viser, og hva som må være uendret for at modellen skal gjelde.`, svar: "For eksempel: Grenseverdien viser hva *formelen* nærmer seg, ikke hva gjestene kommer til å gjøre. Formelen er laget av fem målinger, og mange andre kurver ville passet nesten like godt og endt på et annet tall. Den forutsetter at prisen, årstida, konkurrentene og folks interesse er som nå. Endres ett av dem, må modellen lages på nytt. Den er likevel nyttig, for den gir et tall vi kan kontrollere mot de neste ukene." }
    ] },
/* ---------------------------------------------------------------- 2E */
  { navn: "Test deg selv", km: "KM3143 KM3141", inn: [
      D`Kompetansemålet sier at du skal kunne bruke *ulike strategier* for å utforske og bestemme grenseverdier. Det er altså ikke nok å kunne én metode. Her er en rekkefølge som nesten alltid fører fram:

      1. **Hvor skal $x$?** Mot et tall eller mot uendelig? Det avgjør alt videre.
      2. **Mot et tall:** Sett inn. Får du et tall, er du ferdig. Får du $\frac{0}{0}$, faktoriserer du, utvider med den konjugerte eller lager fellesnevner. Får du et tall delt på null, finnes ikke grenseverdien.
      3. **Mot uendelig:** Del på den høyeste potensen i nevneren, eller se hvilke ledd som forsvinner.
      4. **Delt funksjon eller sprang?** Ta én side om gangen.
      5. **Ingenting virker?** Lag en tabell eller en graf, og skriv at svaret er en antakelse.`,
      { eks: D`$f(x)=\cases{\frac{x^2-4x+3}{x-1} & x<1\\x-3 & x\geq 1}$. Finnes $\lim_{x\to 1}f(x)$?`, navn: "To strategier i samme oppgave", los: [
        D`Funksjonen skifter uttrykk i 1, så vi tar én side om gangen.`,
        D`Fra venstre: Innsetting gir $\frac{0}{0}$. $\frac{(x-1)(x-3)}{x-1}=x-3\to-2$.`,
        D`Fra høyre: $x-3\to 1-3=-2$.`,
        D`De er like, så $\lim_{x\to 1}f(x)=-2$.`] },
      { eks: D`Et strømselskap har fastbeløp 59 kr i måneden og tar 1,10 kr per kilowattime. Finn prisen per kilowattime når du bruker $x$ kilowattimer, og forklar de to grenseverdiene $x\to 0^+$ og $x\to\infty$.`, navn: "Grenseverdier med ord", los: [
        D`Prisen per kilowattime er $\frac{59+1,10x}{x}=\frac{59}{x}+1,10$.`,
        D`Når $x\to 0^+$, vokser den over alle grenser. Bruker du nesten ingenting, betaler du fastbeløpet for nesten ingenting.`,
        D`Når $x\to\infty$, går den mot 1,10 kr. Bruker du svært mye, forsvinner fastbeløpet i mengden.`] },
      { tab: [["Skrivemåte", "Les", "Spørsmålet den svarer på"], [D`$\lim_{x\to 4}f(x)$`, "når x går mot 4", "Hvilken høyde er begge sidene enige om?"], [D`$\lim_{x\to 4^-}f(x)$`, "når x går mot 4 fra venstre", "Hva skjer like før 4?"], [D`$\lim_{x\to 4^+}f(x)$`, "når x går mot 4 fra høyre", "Hva skjer like etter 4?"], [D`$\lim_{x\to\infty}f(x)$`, "når x går mot uendelig", "Hva skjer på lang sikt?"], [D`$f(4)$`, "f av 4", "Hva er verdien akkurat i 4?"]], t: "Fem skrivemåter som ligner, og som betyr fem forskjellige ting" },
      D`### Skriv det riktig
      Mange mister poeng på skrivemåten, ikke på tankene. Tre ting å passe på:

      - Skriv $\lim_{x\to 2}$ i *hver* linje helt til du setter inn. $\frac{x^2-4}{x-2}=4$ er galt, men $\lim_{x\to 2}\,\frac{x^2-4}{x-2}=4$ er riktig.
      - Skriv «grenseverdien finnes ikke» når den ikke gjør det. Å svare «0» er å påstå noe helt annet, og «umulig» kan bety at det bare var du som ikke fikk det til.
      - En asymptote er en *linje* og skal ha en likning. Svaret er $y=3$, ikke bare 3, og en vertikal asymptote skrives $x=-1$.

      ### Forklar med egne ord
      Kan du svare på disse uten å se i boka? Hvorfor er det lov å forkorte bort $(x-2)$ når $x$ går mot 2? Hvorfor er $\frac{0}{0}$ ikke et svar? Hva er forskjellen på et hull og en vertikal asymptote? Hvorfor har $N(t)$ asymptote bare til høyre? Hva er det en grenseverdi *ikke* kan fortelle deg om framtida til en kafé?

      Prøv å svare høyt, som om du forklarte det til noen som ikke har faget. Stopper du opp midt i en setning, har du funnet det du bør lese om igjen før du går videre. Alt som kommer om derivasjon i de neste kapitlene, bygger på det første av spørsmålene.`
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Finn grenseverdiene.", D`$\lim_{x\to 3}(x^2-2x)$`, D`$\lim_{x\to 7}\,\frac{x^2-49}{x-7}$`, D`$\lim_{x\to\infty}\left(4+\frac{100}{x}\right)$`), svar: svar("3", "14", "4") },
      { grad: 2, sp: UTEN + D`Finn $\lim_{x\to -2}\,\frac{x^2+5x+6}{x+2}$.`, svar: D`$\frac{(x+2)(x+3)}{x+2}=x+3\to 1$` },
      { grad: 2, sp: UTEN + D`Finn asymptotene til $f(x)=\frac{1-4x}{2x+6}$.`, svar: D`Vertikal: $x=-3$. Horisontal: $y=-2$.` },
      { grad: 3, sp: UTEN + D`$g(x)=\cases{x^2+1 & x<2\\3x-1 & x>2}$. Finn de ensidige grenseverdiene i 2. Finnes $\lim_{x\to 2}g(x)$? Finnes $g(2)$?`, svar: D`Begge ensidige grenser er 5, så $\lim_{x\to 2}g(x)=5$. $g(2)$ er ikke definert.` },
      { grad: 3, sp: MED + D`En popkonsert har 1 200 billetter. Etter $t$ timer er det solgt $S(t)=\frac{1200t}{t+3}$. Hvor mange er solgt etter 3 timer? Når er 1 000 solgt? Hva er $\lim_{t\to\infty}S(t)$, og hva sier den?`, svar: D`$S(3)=600$. $1200t=1000t+3000$ gir $t=15$ timer. Grenseverdien er 1200: Modellen sier at konserten blir så godt som utsolgt, men at de siste billettene går svært sakte.` },
      { grad: 4, sp: UTEN + D`Finn $\lim_{x\to 1}\,\frac{\sqrt{x+3}-2}{x^2-1}$.`, svar: D`Utvid med $\sqrt{x+3}+2$: telleren blir $x-1$. $\frac{1}{(x+1)(\sqrt{x+3}+2)}\to\frac{1}{2\cdot 4}=\frac{1}{8}$` },
      { grad: 4, sp: UTEN + D`Bestem $a$ og $b$ slik at $f(x)=\frac{ax+6}{x-b}$ har asymptotene $x=5$ og $y=2$. Finn nullpunktet til $f$.`, svar: D`$b=5$ og $a=2$. Nullpunkt: $2x+6=0$ gir $x=-3$.` },
      { grad: 5, sp: UTEN + D`Er påstandene sanne? Begrunn, eller finn et moteksempel.` + "\n\n" + D`a) Hvis $\lim_{x\to a}f(x)$ finnes, finnes $f(a)$.` + "\n\n" + D`b) Hvis $f(x)>0$ for alle $x\neq a$, og grenseverdien i $a$ finnes, er den større enn 0.`, svar: svar(D`Usann. $f(x)=\frac{x^2-1}{x-1}$ har grenseverdien 2 i 1, men $f(1)$ finnes ikke.`, D`Usann. $f(x)=x^2$ er positiv for alle $x\neq 0$, men grenseverdien i 0 er 0. (Den kan ikke bli negativ.)`) }
    ] }
  ],
  sam: [
    D`$\lim_{x\to a}f(x)=L$: Vi kan få $f(x)$ så nær $L$ vi vil ved å velge $x$ nær nok $a$. Verdien *i* $a$ spiller ingen rolle.`,
    D`Grenseverdien finnes bare når grensene fra venstre og høyre er like.`,
    D`Sett inn først. $\frac{0}{0}$ betyr: skriv om. Faktoriser, utvid med den konjugerte eller lag fellesnevner. Et tall delt på 0 betyr at grenseverdien ikke finnes.`,
    D`Vertikal asymptote der nevneren er 0 og telleren ikke er det (etter forkorting). Horisontal asymptote $y=L$ når $f(x)\to L$ langt ute.`,
    D`I modeller sier $x\to\infty$ hva som skjer på lang sikt hvis alt annet er uendret. Lar vi en endring gå mot 0, får vi vite hva som skjer akkurat nå.`,
    D`$\lim_{n\to\infty}\left(1+\frac{r}{n}\right)^n=e^r$`
  ],
  samf: (() => { const liten = (o, navn, under, ekstra) => `<div style="text-align:center">${graf({ x: [-1, 5], y: [-1, 5], b: 210, h: 170, tallvis: false, xnavn: "", ynavn: "", ...o }, ekstra)}<div style="font-weight:700">${navn}</div><div style="font-size:.88em">${T(under)}</div></div>`;
    return `<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:.6em 1.4em;width:100%;max-width:470px;margin-inline:auto">` + liten({ f: [{ f: x => .5 * x + 1.5, fra: -1, til: 5 }], punkt: [{ x: 2, y: 2.5, hul: true, farge: "bla" }] }, "Hull", D`$\frac{0}{0}$: faktoren kan forkortes`) + liten({ f: [{ f: x => .4 * x + .6, fra: -1, til: 2, farge: "bla" }, { f: x => 5 - .5 * x, fra: 2, til: 5, farge: "bla" }], punkt: [{ x: 2, y: 1.4, hul: true, farge: "bla" }, { x: 2, y: 4, farge: "bla" }] }, "Sprang", "ulike grenser fra hver side") + liten({ f: [{ f: x => 1.2 / (x - 2) ** 2 + .4, fra: -1, til: 1.99, farge: "bla" }, { f: x => 1.2 / (x - 2) ** 2 + .4, fra: 2.01, til: 5, farge: "bla" }], asymptote: [{ x: 2, farge: "rod" }] }, "Vertikal asymptote", D`$\frac{c}{0}$: vokser over alle grenser`) + liten({ f: [{ f: x => 4 - 3 * .5 ** x, fra: -1, til: 5, farge: "bla" }], asymptote: [{ y: 4, farge: "gronn" }] }, "Horisontal asymptote", D`$f(x)\to L$ når $x\to\infty$`) + "</div>"; })()
}
])];
}
