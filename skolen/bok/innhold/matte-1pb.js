/* Matematikk 1P, kapittel 2: Prosent i samfunnet. Den røde tråden og alle tallene om ferja står øverst i matte-1p.js. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, ferge, bolger, PREMISS, premisser } = BOKER["matte-1p"].hj;
BOKER["matte-1p"].mer = [...(BOKER["matte-1p"].mer || []), () => [
{ navn: "Prosent i samfunnet", laer: [
    "Finne delen, prosenten og det hele i en prosentoppgave",
    "Bruke vekstfaktor til å regne framover og bakover",
    "Regne med flere prosentvise endringer etter hverandre",
    "Skille mellom prosent, prosentpoeng og promille",
    "Lese nyheter med prosenttall og finne ut hva tallet er prosent av"],
  inn: [D`«Hver fjerde passasjer er borte», sto det i Ytreposten fredag 5. desember 2025. Under overskriften var det et bilde av det tomme bildekket en regntung kveld. Tallet kom fra fylket.

    «Det er løgn», sa Brage. «Vi får ikke sitteplass på morgenferja.»

    Ylva slo opp i vedlegget til rapporten, der alle årene sto på rad. Så ble hun sittende og se på det. «Det er ikke løgn», sa hun til slutt. «Det er riktig regnet. Men de har valgt hvilket år de slutter i.»`,
    D`Prosent er det vanligste tallet i nyheter, tilbud og politikk, og det er også det som lettest lurer oss. Grunnen er at et prosenttall aldri står på egne bein. Det er alltid prosent *av* noe, og det er dette noe som ofte mangler. I dette kapittelet lærer du å finne det.`],
  del: [
/* ---------------------------------------------------------------- 2A */
  { navn: "Prosent på tre måter", ferd: ["m11p-prosent"], antall: [1, 1, 1, 1, 1], inn: [
      D`**Prosent** betyr «av hundre». 23 % er $\frac{23}{100}$, altså 0,23. Vi bruker prosent fordi det gjør det lett å sammenlikne. At 12 av 48 i den ene klassen og 9 av 30 i den andre går på ski, er vanskelig å sammenlikne. At det er 25 % og 30 %, er lett.

      I hver prosentoppgave er det tre størrelser: **det hele**, **delen** og **prosenten**. Du kjenner to av dem og skal finne den tredje. Derfor finnes det bare tre slags oppgaver, uansett hva de handler om.`,
      { f: stang([{ d: [[20, "20 %", "oransje"], [80, "", ""]] }, { d: [[20, "36 kr", "oransje"], [80, "", ""]] }], { b: 460, h: 38, luft: 8, klamme: [0, 100, "det hele: 100 % = 180 kr", "bla"] }), t: D`Samme stang, målt på to måter. Øverst i prosent, nederst i kroner.` },
      { regel: D`**Finne delen:** Gang det hele med prosenten som desimaltall. $180\cdot 0,20=36$

        **Finne prosenten:** Del delen på det hele. $\frac{36}{180}=0,20=20\,\%$

        **Finne det hele:** Del delen på prosenten som desimaltall. $\frac{36}{0,20}=180$`, navn: "De tre spørsmålene" },
      D`Du trenger ikke pugge tre regler, for det er den samme sammenhengen lest på tre måter: delen = det hele $\cdot$ prosenten. Kjenner du to av dem, kan du dele deg fram til den tredje.`,
      D`Mye går an å gjøre i hodet hvis du begynner med 10 %, som bare er å dele på 10. 5 % er halvparten av det, og 1 % er en tidel av det. 15 % av 260 kr blir da $26+13=39$ kr. Bruk hoderegningen som kontroll også når du har kalkulator.`,
      { eks: D`En gjennomsnittlig overfart med ferja har 10,5 passasjerer. Det er plass til 98. Hvor mange prosent av plassene er i bruk?`, navn: "Finne prosenten", los: [
        D`Delen er 10,5, og det hele er 98.`,
        D`$\frac{10,5}{98}\approx 0,107=10,7\,\%$.`,
        D`Er det lite? Det er et gjennomsnitt av alle avgangene, både morgenferja og den siste om kvelden. Prosenten er riktig, men den sier ikke at morgenferja er tom.`] },
      { eks: D`Kiosken om bord solgte 760 kopper kaffe i november. Det var 8 % av alle koppene i hele året. Hvor mange kopper ble det solgt i året?`, navn: "Finne det hele", los: [
        D`8 % er 760 kopper. Da er 1 % $\frac{760}{8}=95$ kopper, og 100 % er $95\cdot 100=9\,500$ kopper.`,
        D`I ett steg: $\frac{760}{0,08}=9\,500$. Å gå veien om 1 % er tryggest når du er i tvil.`,
        D`Anslaget i kapittel 1 var 12 600 solgte kopper. Det var for høyt, men størrelsen var riktig.`] },
      D`### Moms
      Prisene i butikken er med **merverdiavgift**, eller moms. For de fleste varer er satsen 25 %, for mat 15 % og for billetter til buss, tog og kino 12 % (2026). Momsen regnes av prisen *uten* moms. Når du ser på prislappen, er den derfor ikke 100 %, men 125 %.`,
      { eks: D`En regnjakke koster 1 500 kr med 25 % moms. Hvor mye av prisen er moms?`, los: [
        D`1 500 kr er 125 % av prisen uten moms. $\frac{1500}{1,25}=1\,200$ kr uten moms.`,
        D`Momsen er $1\,500-1\,200=300$ kr.`,
        D`300 kr er 25 % av 1 200 kr, men bare 20 % av 1 500 kr. De samme kronene er to ulike prosenter, for det hele er ikke det samme.`] },
      { feil: D`Momsen er 25 %, så av 1 500 kr er $1\,500\cdot 0,25=375$ kr moms.`, rett: D`Da har du tatt 25 % av prisen med moms. Satsen gjelder prisen uten. Spør alltid: Prosent av hva?` },
      { tenk: D`I klasse 1A er 40 % med i et idrettslag. I klasse 1B er det 50 %. Kan det likevel være flere i 1A som er med?`, svar: D`Ja, hvis 1A er størst. 40 % av 30 elever er 12, og 50 % av 20 elever er 10. Prosenten sier hvor stor del det er, ikke hvor mange.` }
    ], oppg: [
      O(1, D`Regn ut uten kalkulator: a) 10 % av 470 kr b) 25 % av 60 c) 1 % av 8 300 d) 75 % av 200`, D`a) 47 kr b) 15 c) 83 d) 150`),
      O(1, D`Hvor mange prosent er a) 9 av 30 b) 14 av 200 c) 45 av 60?`, D`a) 30 % b) 7 % c) 75 %`),
      O(2, D`18 av medlemmene i Lomvær ungdomslag er under 16 år. Det er 36 % av medlemmene. Hvor mange er det i laget?`, D`$\frac{18}{0,36}=50$ medlemmer.`),
      O(3, D`En billett koster 224 kr med 12 % moms. Hva er prisen uten moms, og hvor mye er momsen?`, D`$\frac{224}{1,12}=200$ kr uten moms. Momsen er 24 kr.`),
      O(4, D`På en skole går 55 % av elevene på studieforberedende. Av dem har 30 % valgt matematikk 1T. Hvor mange prosent av alle elevene er det?`, D`$0,55\cdot 0,30=0,165=16,5\,\%$.`),
      O(5, D`En butikk skriver «Vi betaler momsen for deg!» og mener at kunden slipper 25 % moms. Hvor mange prosent avslag på prislappen er det egentlig? Forklar med et eksempel.`, D`20 %. En vare til 125 kr koster 100 kr uten moms. Kunden sparer 25 kr av 125 kr, og $\frac{25}{125}=20\,\%$. (Momsen må butikken betale uansett. Dette er et vanlig avslag med et annet navn.)`)
    ] },
/* ---------------------------------------------------------------- 2B */
  { navn: "Vekstfaktor", ferd: ["m11-vekstfaktor"], antall: 1, inn: [
      D`En sykkel til 4 000 kr blir 15 % dyrere. Du kan finne tillegget først (600 kr) og legge det til. Men du kan også gå rett på svaret. Den nye prisen er hele den gamle (100 %) og 15 % til, altså 115 % av den gamle. Som desimaltall er det 1,15.

      $$4\,000\cdot 1,15=4\,600$$

      Tallet 1,15 heter **vekstfaktoren**. Blir sykkelen 15 % billigere, er det igjen $100\,\%-15\,\%=85\,\%$. Da er vekstfaktoren 0,85.`,
      { f: stang([{ navn: "gammel", d: [[100, "100 %", "bla"]] }, { navn: "opp 15 %", d: [[100, "100 %", "bla"], [15, "15 %", "gronn"]] }, { navn: "ned 15 %", d: [[85, "85 %", "bla"]] }], { b: 470, hele: 118 }), t: D`Vekstfaktorene er 1,15 og 0,85. Under 1 betyr nedgang, over 1 betyr vekst.` },
      { regel: D`Øker noe med $p$ %, er vekstfaktoren $1+\frac{p}{100}$. Går det ned med $p$ %, er den $1-\frac{p}{100}$.

        $$\text{ny verdi}=\text{gammel verdi}\cdot\text{vekstfaktor}$$`, navn: "Vekstfaktor" },
      D`Regelen er en liten formel med tre størrelser, og den kan snus akkurat som i forrige avsnitt:`,
      { f: svg(470, 128, R(14, 44, 130, 50, "bla", { o: .2 }) + F.tx(79, 75, "gammel", { s: 18 }) + R(326, 44, 130, 50, "gronn", { o: .2 }) + F.tx(391, 75, "ny", { s: 18 }) + F.bue(150, 54, 320, 54, 26, { f: "gronn", b: 2.6 }) + tx(235, 22, "· vekstfaktor", { s: 16.5, f: "gronn" }) + F.bue(320, 86, 150, 86, -26, { f: "rod", b: 2.6 }) + tx(235, 122, ": vekstfaktor", { s: 16.5, f: "rod" }), "Fra gammel til ny verdi ganger vi med vekstfaktoren. Fra ny til gammel deler vi på den", 500), t: D`Vil du bakover, deler du. Og ny delt på gammel gir selve vekstfaktoren.` },
      { eks: D`Gjennomsnittslønna i Norge var 59 370 kr i måneden i 2024 og 62 070 kr i 2025 (SSB). Hvor mange prosent økte den?`, navn: "Finne prosenten", los: [
        D`Del ny på gammel: $\frac{62\,070}{59\,370}\approx 1,045$.`,
        D`Vekstfaktoren 1,045 betyr 104,5 %, altså en økning på 4,5 %.`] },
      { eks: D`Etter 30 % avslag koster et par støvler 840 kr. Hva kostet de før?`, navn: "Regne bakover", los: [
        D`Vekstfaktoren er $1-0,30=0,70$. 840 kr er 70 % av den gamle prisen.`,
        D`$\frac{840}{0,70}=1\,200$ kr.`,
        D`Kontroll: 30 % av 1 200 kr er 360 kr, og $1\,200-360=840$. Det stemmer.`] },
      { feil: D`840 kr er etter 30 % avslag. 30 % av 840 er 252, så før kostet de $840+252=1\,092$ kr.`, rett: D`Avslaget var 30 % av den *gamle* prisen, ikke av den nye. Du må dele på 0,70, ikke gange. Denne feilen er så vanlig at du bør kontrollere hver gang ved å regne framover igjen.` },
      { feil: D`3 % økning gir vekstfaktor 1,3.`, rett: D`3 % er 0,03, så vekstfaktoren er 1,03. 1,3 er 30 % økning. Den lille nullen utgjør forskjellen på 3 og 30 prosent, og begge svarene kan se rimelige ut når du har det travelt og bare ser på kalkulatoren.` },
      D`### Bak disken
      Brage jobber på Lomvær Handel hver lørdag, og en av jobbene hans er å sette på prislapper. Butikken kjøper en pakke kaffe for 48 kr. Så legger den på 25 %, som skal dekke husleie, strøm, lønn og svinn. Til slutt kommer momsen på 15 %, for kaffe regnes som mat.`,
      { eks: D`Hva står det på prislappen? Hvor mange prosent mer enn innkjøpsprisen er det?`, los: [
        D`Med påslag: $48\cdot 1,25=60$ kr. Med moms: $60\cdot 1,15=69$ kr.`,
        D`Den samlede vekstfaktoren er $\frac{69}{48}=1,4375$, altså 43,75 % mer.`,
        D`Det er mer enn $25+15=40$ prosent, for momsen regnes også av påslaget. Neste avsnitt handler om akkurat dette: hva som skjer når flere prosenter kommer etter hverandre.`] },
      D`Vekstfaktoren kan være hva som helst over 0. Er den 2, har noe doblet seg, og det er en økning på 100 %. Er den 3, er økningen 200 %, ikke 300 %. Skal du finne prosenten, trekker du alltid fra 1 først, for den ene er det du hadde fra før.`,
      { tenk: D`Kan noe gå ned med 120 %?`, svar: D`Ikke hvis det bare kan være null eller mer, som en pris eller et folketall. Når 100 % er borte, er det ingenting igjen. Et overskudd kan derimot bli til et underskudd, og da går det an å si at det har gått ned med mer enn 100 %.` }
    ], oppg: [
      O(1, D`Skriv vekstfaktoren: a) 12 % økning b) 40 % nedgang c) 2,5 % økning d) 0,8 % nedgang`, D`a) 1,12 b) 0,60 c) 1,025 d) 0,992`),
      O(1, D`Hvor mange prosent endring er det når vekstfaktoren er a) 1,07 b) 0,93 c) 1,5 d) 2?`, D`a) 7 % opp b) 7 % ned c) 50 % opp d) 100 % opp`),
      O(2, D`En husleie på 8 400 kr settes opp med 3 %. Hva blir den nye husleia?`, D`$8\,400\cdot 1,03=8\,652$ kr.`),
      O(3, D`Fra november 2025 til november 2026 gikk prisen på diesel fra 20,27 kr til 26,46 kr per liter (SSB). Hvor mange prosent økte den?`, D`$\frac{26,46}{20,27}\approx 1,305$, altså 30,5 %.`),
      O(4, D`I ei bygd bor det 1 102 mennesker. Det er 5 % færre enn for fem år siden. Hvor mange bodde det der da?`, D`$\frac{1102}{0,95}=1\,160$.`),
      O(5, D`En butikk satte opp prisen på ei jakke med 25 % en uke før salget. På salget var det 25 % avslag. Brage sier at jakka da koster det samme som før. Hvor mange prosent feil tar han, og hvilket avslag ville gitt den gamle prisen tilbake?`, D`$1,25\cdot 0,75=0,9375$. Jakka koster 6,25 % mindre enn før. Avslaget måtte vært $1-\frac{1}{1,25}=0,20=20\,\%$.`)
    ] },
/* ---------------------------------------------------------------- 2C */
  { navn: "Flere endringer etter hverandre", ferd: ["m11p-endringer"], antall: [1, 1, 1, 1, 1], inn: [
      D`En jakke koster 1 000 kr. Først settes prisen opp 20 %, og så ned 20 %. Er vi tilbake der vi begynte? Regn ett steg om gangen:

      $$1\,000\cdot 1,20=1\,200\qquad 1\,200\cdot 0,80=960$$

      Nei, prisen er blitt 40 kr lavere. Oppgangen var 20 % av 1 000 kr, altså 200 kr. Nedgangen var 20 % av 1 200 kr, altså 240 kr. Prosentene er like, men de er regnet av hvert sitt tall.`,
      { f: stolper([["før", 1000, "bla", "1 000 kr"], ["+ 20 %", 1200, "gronn", "1 200 kr"], ["− 20 %", 960, "oransje", "960 kr"]], { b: 400, h: 190 }), t: D`Opp 20 % og ned 20 % er ikke null.` },
      D`Vi kan slå sammen de to stegene. $1\,000\cdot 1,20\cdot 0,80$ er det samme som $1\,000\cdot 0,96$, for rekkefølgen er likegyldig når vi ganger. Den samlede vekstfaktoren er 0,96, og det betyr 4 % nedgang.`,
      { regel: D`Kommer det flere endringer etter hverandre, **ganger** du vekstfaktorene. Prosentene skal aldri legges sammen.

        Er endringen den samme $n$ ganger, blir det en potens: $\text{ny}=\text{gammel}\cdot v^n$, der $v$ er vekstfaktoren.`, navn: "Flere endringer" },
      { eks: D`Rapporten regner med 31,0 millioner i året for ferja, og med de samme prisene i alle ti årene. Hva blir kostnaden om ti år hvis alt blir 3 % dyrere hvert år?`, los: [
        D`Vekstfaktoren er 1,03, og den brukes ti ganger: $31,0\cdot 1,03^{10}$.`,
        D`$1,03^{10}\approx 1,344$, så kostnaden blir $31,0\cdot 1,344\approx 41,7$ millioner kroner.`,
        D`Økningen er 34,4 %, ikke 30 %. De siste 4,4 prosentene kommer av at hvert års økning regnes av et tall som alt har vokst.`] },
      D`### Finne den årlige endringen
      Ofte kjenner du start og slutt og vil vite hvor mye det har endret seg per år. Da leter du etter et grunntall, og til det trenger du ei rot fra kapittel 1.`,
      { eks: D`Prisene i Norge økte med 18,6 % fra 2021 til 2025 (konsumprisindeksen, SSB). Hvor mye er det per år i gjennomsnitt?`, los: [
        D`Kall den årlige vekstfaktoren $v$. Det er fire steg fra 2021 til 2025: $v^4=1,186$.`,
        D`Ta fjerderota: $v=\sqrt[4]{1,186}\approx 1,0436$.`,
        D`Prisene økte med omtrent 4,4 % i året i gjennomsnitt. Hadde du delt 18,6 på 4, ville du fått 4,65 %, og det er for mye.`] },
      { feil: D`Fra 2021 til 2025 er det fem år: 2021, 2022, 2023, 2024 og 2025.`, rett: D`Det er fem årstall, men fire steg mellom dem. Tell mellomrommene, ikke stolpene. Den samme feilen gjør folk når de setter opp gjerder.` },
      D`### Små prosenter over lang tid
      Forskjellen på 2 % og 3 % høres liten ut. Over ett år er den det også. Men i en potens blir små forskjeller store når eksponenten vokser. Tabellen viser hvor mange prosent noe har økt til sammen, når det øker like mange prosent hvert år.`,
      { tab: [["Per år", "5 år", "10 år", "25 år"], ["1 %", "5 %", "10 %", "28 %"], ["2 %", "10 %", "22 %", "64 %"], ["3 %", "16 %", "34 %", "109 %"], ["5 %", "28 %", "63 %", "239 %"]], t: "Avrundet til hele prosent. På 25 år gir 3 % i året mer enn en dobling." },
      D`Legg merke til at de korte periodene nesten følger regelen «gang med antall år», mens de lange ikke gjør det. Derfor merker du ikke feilen når du øver på små tall, men den blir dyr når du regner på et lån.`,
      { eks: D`En aksje faller 50 %. Hvor mange prosent må den stige for å komme tilbake?`, navn: "Veien tilbake", los: [
        D`Etter fallet er vekstfaktoren 0,50. Vi trenger et tall $v$ slik at $0,50\cdot v=1$.`,
        D`$v=\frac{1}{0,50}=2$. Vekstfaktoren 2 er 100 % økning.`,
        D`Den som har tapt halvparten, må doble det som er igjen. Etter et fall på 20 % trengs $\frac{1}{0,80}=1,25$, altså 25 %.`] },
      { tenk: D`Spiller det noen rolle om prisen først går ned 20 % og så opp 20 %, i stedet for motsatt?`, svar: D`Nei. $0,80\cdot 1,20=1,20\cdot 0,80=0,96$. Faktorenes orden er likegyldig, så resultatet blir 4 % ned uansett. Men prisen underveis er en annen.` }
    ], oppg: [
      O(1, D`Finn den samlede vekstfaktoren: a) opp 10 % og så opp 10 % b) ned 50 % og så opp 50 %`, D`a) $1,10^2=1,21$ (21 % opp) b) $0,50\cdot 1,50=0,75$ (25 % ned)`),
      O(2, D`En leilighet koster 2 400 000 kr. Prisen øker med 5 % det første året og 2 % det andre. Hva koster den da?`, D`$1,05\cdot 1,02=1,071$ og $2\,400\,000\cdot 1,071$ gir 2 570 400 kr.`),
      O(3, D`Verdien av en bil går ned med 12 % i året. Den koster 320 000 kr ny. Hvor mye er den verdt etter fem år? Hvor mange prosent har den tapt?`, D`$320\,000\cdot 0,88^5\approx 168\,900$ kr. $0,88^5\approx 0,528$, så den har tapt omtrent 47 %.`),
      O(4, D`Passasjertallet på ferja gikk fra 61 000 i 2019 til 46 000 i 2021 og videre til 67 000 i 2025. Finn endringen i prosent for hver periode og for hele tida. Vis at vekstfaktorene stemmer sammen.`, D`$\frac{46}{61}\approx 0,754$, altså 24,6 % ned. $\frac{67}{46}\approx 1,457$, altså 45,7 % opp. $\frac{67}{61}\approx 1,098$, altså 9,8 % opp. $0,754\cdot 1,457\approx 1,099$, og det er det samme når vi tar med avrundingen.`),
      O(5, D`En butikk gir først 30 % avslag og så «ytterligere 20 % i kassa». Den andre butikken gir 45 % avslag med en gang. Hvem er billigst når prisen var den samme fra før? Finn også hvilket ekstra avslag i kassa som ville gjort dem like.`, D`$0,70\cdot 0,80=0,56$, altså 44 % avslag. Den andre er billigst med 0,55. Like blir de når $0,70\cdot v=0,55$, altså $v\approx 0,786$, som er 21,4 % ekstra avslag.`)
    ] },
/* ---------------------------------------------------------------- 2D */
  { navn: "Promille og prosentpoeng", ferd: ["m11-promille"], antall: 1, inn: [
      D`Noen andeler er så små at prosent blir upraktisk. Da bruker vi **promille**, som betyr «av tusen». Tegnet er ‰. Deler du én prosent i ti like deler, er hver del en promille. Derfor er 1 % det samme som 10 ‰.`,
      { f: svg(440, 176, (() => { let s = ""; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) s += R(12 + i * 15.5, 10 + j * 15.5, 15.5, 15.5, i === 9 && j === 0 ? "oransje" : "bla", { o: i === 9 && j === 0 ? .7 : .1, w: 1 }); for (let i = 0; i < 10; i++) s += R(236 + i * 16, 40, 16, 60, i ? "oransje" : "rod", { o: i ? .25 : .75, w: 1.2 }); return s + L(168, 12, 234, 40, { b: 1.2, stiplet: true }) + L(168, 26, 234, 100, { b: 1.2, stiplet: true }) + F.tx(316, 126, "1 rute = 1 %", { s: 16 }) + tx(316, 150, "1 strimmel = 1 ‰", { s: 16, f: "rod" }); })(), "Et rutenett med hundre ruter. Én rute er forstørret og delt i ti strimler. Hver strimmel er en promille", 480), t: D`Hundre ruter. Én av dem er forstørret og delt i ti.` },
      { regel: D`En promille er $\frac{1}{1000}=0,001$. Derfor er 10 ‰ = 1 %.

        Du regner med promille akkurat som med prosent, men deler på 1000 i stedet for 100.`, navn: "Promille" },
      { eks: D`En kommune har eiendomsskatt på 3 ‰. Et hus er verdsatt til 3 000 000 kr, og skatten regnes av 70 % av verdien. Hvor mye må eieren betale i året?`, los: [
        D`Grunnlaget er $3\,000\,000\cdot 0,70=2\,100\,000$ kr.`,
        D`$2\,100\,000\cdot 0,003=6\,300$ kr.`,
        D`Reglene er ekte: For boliger regnes skatten av høyst 70 % av verdien, og satsen kan være høyst 4 ‰ (2026). Kommunen bestemmer selv om den vil ha eiendomsskatt, og mange trekker fra et fast beløp først.`] },
      D`Andre steder du møter promille, er saltet i havet (rundt 35 ‰, altså 35 gram i hvert kilo), stigningen på jernbanen (Flåmsbana er på det bratteste 55 ‰, 55 meter opp per kilometer bortover) og alkohol i blodet. For bilførere er grensa i Norge 0,2 ‰.

      ### Prosentpoeng
      Banken setter renta di opp fra 4 % til 5 %. Hvor mye har den økt? Det finnes to riktige svar. Den har økt med **ett prosentpoeng**, for $5-4=1$. Og den har økt med 25 **prosent**, for $\frac{5}{4}=1,25$. Du betaler en firedel mer i rente enn før.`,
      { f: svg(470, 170, R(40, 62, 80, 80, "bla", { o: .4 }) + F.tx(80, 108, "4 %", { s: 19 }) + R(150, 42, 80, 100, "bla", { o: .4 }) + R(150, 42, 80, 20, "rod", { o: .55 }) + F.tx(190, 108, "5 %", { s: 19 }) + L(20, 142, 252, 142) + F.tx(80, 162, "før", { s: 16 }) + F.tx(190, 162, "etter", { s: 16 }) + F.tx(268, 48, "1 prosentpoeng opp", { s: 16.5, a: "start", f: "rod" }) + F.tx(268, 70, "(5 − 4)", { s: 16, a: "start", v: 500 }) + F.tx(268, 108, "25 prosent opp", { s: 16.5, a: "start", f: "bla" }) + F.tx(268, 130, "(5 : 4 = 1,25)", { s: 16, a: "start", v: 500 }), "Renta går fra 4 til 5 prosent. Det er 1 prosentpoeng, men 25 prosent opp", 500) },
      { regel: D`**Prosentpoeng** er forskjellen mellom to prosenttall. **Prosent** er endringen målt mot det du startet med.

        For små satser brukes *promillepoeng* på samme måte.`, navn: "Poeng eller prosent" },
      D`Forskjellen er ikke flisespikkeri. Hører du at renta «økte med en prosent», kan det bety fra 4 til 5 % eller fra 4 til 4,04 %. På et lån på tre millioner er det forskjellen på 30 000 og 1 200 kroner i året. Den som skriver tydelig, bruker ordet prosentpoeng når det er det som er ment.`,
      { eks: D`Styringsrenta gikk fra 4,0 % til 4,25 % i mai 2026 (Norges Bank). Hvor mange prosentpoeng og hvor mange prosent var det? En familie har 3 millioner kroner i lån, og banken følger etter. Hva betyr det i året?`, los: [
        D`$4,25-4,0=0,25$ prosentpoeng. $\frac{4,25}{4,0}=1,0625$, altså 6,25 %.`,
        D`Lånerenta går opp med 0,25 prosentpoeng: $3\,000\,000\cdot 0,0025=7\,500$ kr mer i renter det første året.`,
        D`Det er prosentpoengene du trenger når du skal regne ut kronene.`] },
      D`Vær også forsiktig med promille av små grupper. På Lomvær bor det 318 mennesker. Blir det født tre barn et år, er fødselsraten $\frac{3}{318}\approx 0,0094$, altså 9,4 ‰. Blir det født fire, er den 12,6 ‰. Ett eneste barn flytter raten med over 3 promillepoeng, uten at noe på øya egentlig har endret seg.`,
      { feil: D`Skatten på et hus går fra 2 ‰ til 3 ‰. Det er jo bare en promille mer.`, rett: D`Satsen har økt med ett promillepoeng, men det du betaler, øker med 50 %. For den som skal betale regningen, er det prosenten som merkes.` },
      { tenk: D`En vei stiger 80 meter på en strekning på 1 km. Hvor mange prosent og hvor mange promille er det? Hvorfor bruker veier prosent og jernbaner promille?`, svar: D`8 % og 80 ‰. Tog klarer bare svake stigninger, så i prosent ville tallene blitt små, som 1,2 %. Da er 12 ‰ greiere å lese.` }
    ], oppg: [
      O(1, D`Gjør om: a) 7 % til promille b) 45 ‰ til prosent c) 0,4 % til promille`, D`a) 70 ‰ b) 4,5 % c) 4 ‰`),
      O(2, D`Hvor mye salt er det i 5 kg sjøvann når saltinnholdet er 34 ‰?`, D`$5\,000\text{ g}\cdot 0,034=170$ g.`),
      O(3, D`Andelen elever som spiser frokost hver dag, går fra 60 % til 66 %. Finn endringen i prosentpoeng og i prosent.`, D`6 prosentpoeng. $\frac{66}{60}=1,10$, altså 10 %.`),
      O(4, D`I ei bygd med 2 500 innbyggere ble det født 21 barn og døde 26 mennesker i løpet av et år. Regn ut fødselsraten og dødsraten i promille, og forklar hva forskjellen forteller.`, D`$\frac{21}{2500}=0,0084$, altså 8,4 ‰, og $\frac{26}{2500}=0,0104$, altså 10,4 ‰. Forskjellen er 2 promillepoeng. Uten flytting går folketallet ned med 2 ‰, altså 5 personer.`),
      O(5, D`Et parti fikk 5 % av stemmene. Partilederen lover «20 prosent framgang» ved neste valg. En journalist skriver at partiet vil opp på 25 %. Hva har journalisten misforstått, og hva ville du skrevet?`, D`Journalisten har lest prosent som prosentpoeng. 20 prosent framgang fra 5 % er $5\cdot 1,20=6$ %. En god setning er: «Partiet vil opp fra 5 til 6 prosent av stemmene, altså ett prosentpoeng.»`)
    ] },
/* ---------------------------------------------------------------- 2E */
  { navn: "Prosent i nyhetene", ferd: ["m11p-nyheter"], antall: [1, 1, 1, 1, 1], inn: [
      D`En nyhet med et prosenttall svarer sjelden på alt du trenger å vite. Fire spørsmål avslører nesten alle misforståelser:

      1. **Prosent av hva?** Hva er 100 % her?
      2. **Prosent eller prosentpoeng?** Er det snakk om endringen mellom to andeler?
      3. **Fra når til når?** Hvem har valgt start og slutt?
      4. **Hvor mange er det?** Hva er tallet bak prosenten?

      Vi prøver spørsmålene på ekte tall. Tabellen viser oppslutningen til tre partier ved to stortingsvalg.`,
      { tab: [["Parti", "2021", "2025"], ["Ap", "26,3 %", "28,0 %"], ["FrP", "11,6 %", "23,8 %"], ["H", "20,4 %", "14,6 %"]], t: "Andel av de godkjente stemmene ved stortingsvalgene i 2021 og 2025. Kilde: SSB." },
      { eks: D`Hvor mye endret oppslutningen seg for hvert av partiene, i prosentpoeng og i prosent?`, los: [
        D`Ap: $28,0-26,3=1,7$ prosentpoeng opp. $\frac{28,0}{26,3}\approx 1,065$, altså 6,5 % opp.`,
        D`FrP: $23,8-11,6=12,2$ prosentpoeng opp. $\frac{23,8}{11,6}\approx 2,05$, altså 105 % opp. Oppslutningen ble mer enn doblet.`,
        D`H: $20,4-14,6=5,8$ prosentpoeng ned. $\frac{14,6}{20,4}\approx 0,716$, altså 28 % ned.`,
        D`Skriver en avis at «H gikk tilbake 28 prosent», er det riktig regnet. Men mange lesere vil tro at partiet mistet 28 av 100 velgere i landet. Derfor bruker de fleste redaksjoner prosentpoeng om valg.`] },
      D`### Samme endring, to overskrifter
      I 2024 var 88,9 % av de nye bilene som ble solgt i Norge, elbiler. I 2025 var andelen 95,9 % (Opplysningsrådet for veitrafikken). Se hva som skjer når vi velger ulike ting å måle mot:`,
      { tab: [["Overskrift", "Regnestykke"], ["Elbilandelen økte 7 prosentpoeng", D`$95,9-88,9=7,0$`], ["Elbilandelen økte 8 prosent", D`$\frac{95,9}{88,9}\approx 1,08$`], ["Andelen andre biler falt 63 prosent", D`$\frac{4,1}{11,1}\approx 0,37$`]], t: "Alle tre er riktige. Bare den første er lett å tolke uten å regne." },
      D`Den tredje overskriften er mest dramatisk, for den måler mot et lite tall. Slik er det ofte: **Små tall gir store prosenter.** Går et uhell fra ett til to tilfeller i året, har det økt med 100 %.`,
      { eks: D`En nettside skriver at en matvare «øker risikoen for en sjelden sykdom med 50 prosent». Sykdommen rammer 2 av 100 000 mennesker i året. Hvor mange flere blir syke hvis alle spiser maten?`, navn: "Stor prosent, lite tall", los: [
        D`50 % mer enn 2 er 3. Risikoen går fra 2 til 3 av 100 000.`,
        D`I prosentpoeng er det $0,003\,\%-0,002\,\%=0,001$ prosentpoeng.`,
        D`Én ekstra av 100 000 er viktig for den ene og for helsemyndighetene. Men «50 prosent» alene får det til å høres ut som annenhver blir syk.`] },
      { feil: D`Kriminaliteten i kommunen er doblet! Fra to til fire anmeldte innbrudd.`, rett: D`Regnestykket stemmer, men med så små tall er det vanlig at det svinger. Neste år kan det være ett. Se på flere år før du sier at noe er en utvikling, og skriv alltid antallet ved siden av prosenten når tallene er små.` },
      D`### «Hver fjerde passasjer er borte»
      Tilbake til Ytreposten. Fylket hadde vist fram to tall: 61 000 passasjerer i 2019 og 46 000 i 2021. $\frac{46\,000}{61\,000}\approx 0,754$, og det er 24,6 % ned. Omtrent hver fjerde, altså. Regnestykket er riktig.

      Men 2021 var midt i pandemien, og rapporten kom i november 2025. Spørsmål 3 på lista hadde hjulpet journalisten: Fra når til når?`,
      { tenk: D`Overskriften ble skrevet i 2025. Hvilket tall ville du ha spurt fylket om?`, svar: D`Tallene for 2022, 2023, 2024 og 2025. Når noen slutter fire år før i dag, er det rimelig å spørre om hva som skjedde etterpå.` }
    ], oppg: [
      O(1, D`I 1973 røykte 42 % av den voksne befolkningen daglig. I 2025 var det 7 % (SSB). Hvor mange prosentpoeng har andelen gått ned?`, D`35 prosentpoeng.`),
      O(2, D`Andelen som røykte daglig, gikk fra 42 % i 1973 til 7 % i 2025. Hvor mange *prosent* har den gått ned?`, D`$\frac{7}{42}\approx 0,167$, altså 83 % ned.`),
      O(3, D`«Annenhver ungdom har prøvd», står det i en overskrift. I teksten står det at 63 av 126 på én skole svarte ja. Er overskriften riktig? Hva mangler?`, D`63 av 126 er halvparten, så tallet stemmer for dem som svarte. Men overskriften later som om det gjelder alle ungdommer. Det mangler hvem som er spurt, hvor de bor, og hvor mange som ikke svarte.`),
      O(4, D`En avis skriver: «Prisen på strøm har økt med 300 prosent, fra 40 øre til 1,20 kr.» Finn feilen, og skriv riktig setning.`, D`$\frac{1,20}{0,40}=3$. Prisen er tre ganger så høy, og det er en økning på 200 %. Riktig: «Prisen er tredoblet» eller «økt med 200 prosent».`),
      O(5, D`Lag to overskrifter om de samme tallene: I 2020 hadde en skole 8 elever med nynorsk som hovedmål. I 2025 hadde den 12, av 400 elever begge årene. Den ene overskriften skal få økningen til å virke stor, den andre liten. Begge skal være sanne.`, D`For eksempel: «Nynorsk øker med 50 prosent» ($\frac{12}{8}=1,5$) og «Nynorsk opp ett prosentpoeng: 97 av 100 skriver fortsatt bokmål» (fra 2 % til 3 %).`)
    ] },
/* ---------------------------------------------------------------- 2F */
  { navn: "Hvor begynner grafen?", km: "KM324 KM325", inn: [
      D`Ylva fant alle tallene i vedlegg 2 i rapporten. Hun skrev dem på baksida av et ark, og Torjus tegnet grafen mens ferja la til kai.`,
      { tab: [["År", "Passasjerer"], ["2019", "61 000"], ["2020", "44 000"], ["2021", "46 000"], ["2022", "52 000"], ["2023", "63 000"], ["2024", "66 000"], ["2025", "67 000"]], t: "Passasjerer på ferja Lomvær–Ytterneset. Tallet for 2025 er fylkets prognose for hele året." },
      { f: kurve([["", [[2019, 61], [2020, 44], [2021, 46], [2022, 52], [2023, 63], [2024, 66], [2025, 67]], "bla"]], { x: [2019, 2025], y: [0, 80], steg: 1, stegY: 20, b: 470, h: 230, enhet: "tusen passasjerer", navnVed: "" }), t: D`Fylket viste de tre første punktene. Grafen har fire til.` },
      D`Pandemien ga et brått fall i 2020. Fra 1. juli 2022 ble det gratis å reise med ferja, og trafikken økte. (Ordningen er ekte: Staten betalte for gratis ferje på samband med under 100 000 passasjerer i året.) I 2025 var tallet høyere enn før pandemien, og det hadde vokst fire år på rad.`,
      { eks: D`Regn ut endringen i prosent a) fra 2019 til 2021 b) fra 2021 til 2025 c) fra 2019 til 2025.`, los: [
        D`a) $\frac{46\,000}{61\,000}\approx 0,754$: 24,6 % ned.`,
        D`b) $\frac{67\,000}{46\,000}\approx 1,457$: 45,7 % opp.`,
        D`c) $\frac{67\,000}{61\,000}\approx 1,098$: 9,8 % opp.`] },
      D`Brage ville ha b) på neste plakat. «Opp 46 prosent! Det er jo sant.»

      «Det er like sant som overskriften til fylket», sa Samira. «De sluttet på bunnen. Du begynner der.»

      Det mest rettferdige er å sammenlikne to år som likner hverandre, eller å vise alle årene. Her er 2019 og 2025 begge vanlige år, men i 2019 kostet det penger å reise. Heller ikke 9,8 % forteller altså alt. En graf med alle punktene er ærligere enn ett tall.`,
      { regel: D`Når noen oppgir en endring i prosent, avhenger tallet av **startåret** og **sluttåret**. Spør hvorfor akkurat de årene er valgt, og se på årene rundt.`, navn: "Start og slutt" },
      D`En vanlig løsning er å sammenlikne med samme tid året før. Ferja har alltid flere passasjerer i juli enn i januar, så et tall for januar må måles mot forrige januar. Slik gjør SSB med prisene også. Når nyhetene sier at prisveksten er 3,3 %, betyr det at prisene i november 2026 var 3,3 % høyere enn i november 2025. Det betyr ikke at de steg 3,3 % den måneden.

      Spørsmålet om start og slutt gjelder ikke bare ferjer og butikker. Det gjelder også når noen skal finne ut om folk har fått bedre råd.`,
      { eks: D`Gjennomsnittlig årslønn i Norge var 516 000 kr i 2015 og 741 300 kr i 2025. Prisene økte med 37,7 % i samme tid (SSB). Fikk folk mer å rutte med?`, navn: "Lønn og priser", los: [
        D`Lønna: $\frac{741\,300}{516\,000}\approx 1,437$, altså 43,7 % opp.`,
        D`Skulle lønna bare holdt følge med prisene, måtte den blitt $516\,000\cdot 1,377\approx 710\,500$ kr.`,
        D`Den ble omtrent 30 800 kr mer enn det. Ja, i gjennomsnitt kunne folk kjøpe litt mer i 2025 enn i 2015. $\frac{741\,300}{710\,500}\approx 1,043$, altså rundt 4,3 % mer. (Dette heter *reallønn*, og du møter det igjen i 2P.)`] },
      { feil: D`Lønna økte 43,7 % og prisene 37,7 %. Da fikk folk 6 % mer å rutte med.`, rett: D`$43,7-37,7=6,0$ er prosentpoeng, og de to prosentene er regnet av hvert sitt tall. Del vekstfaktorene: $\frac{1,437}{1,377}\approx 1,043$.` },
      { tenk: D`Fylket kunne ha svart at de sluttet i 2021 fordi det var det siste året med sikre tall da de begynte på rapporten. Hva synes du om det svaret?`, svar: D`Det kan være en god grunn, men da må det stå der. En leser som ikke får vite at tallet er fire år gammelt, blir lurt enten noen mente det eller ikke.` }
    ], oppg: [
      O(1, D`Les av grafen: Hvilke år hadde ferja flere passasjerer enn i 2019?`, D`2023, 2024 og 2025.`),
      O(2, D`Regn ut endringen i prosent fra 2022 til 2023. Hva kan forklare den?`, D`$\frac{63\,000}{52\,000}\approx 1,212$, altså 21,2 % opp. 2023 var det første hele året med gratis ferje. Pandemien var også over.`),
      O(3, D`I mai 2026 var prisene 3,0 % høyere enn gjennomsnittet for 2025, og i november 2026 var de 4,2 % høyere (SSB). Hvor mange prosent økte prisene fra mai til november?`, D`$\frac{1,042}{1,030}\approx 1,012$, altså 1,2 %.`),
      O(4, D`En butikk skriver at en vare har «falt 40 % siden juli». Prisen var 300 kr i mai, 500 kr i juli og 300 kr nå. Er påstanden sann? Er den ærlig?`, D`$\frac{300}{500}=0,60$, så påstanden er sann. Men prisen er den samme som i mai. Juli var en topp, og det forteller butikken ikke.`),
      O(5, D`Finn det startåret og sluttåret i tabellen som gir størst økning i prosent, og de to som gir størst nedgang. Skriv en overskrift for hver, og forklar hvorfor ingen av dem bør brukes alene.`, D`Størst økning: 2020 til 2025, $\frac{67}{44}\approx 1,523$, altså 52,3 % opp. Størst nedgang: 2019 til 2020, $\frac{44}{61}\approx 0,721$, altså 27,9 % ned. Begge bruker pandemiåret 2020, som ikke var et vanlig år.`)
    ] },
/* ---------------------------------------------------------------- 2G */
  { navn: "Test deg selv", km: "KM324 KM325", inn: [
      D`Her er oppgavetypene blandet. Før du regner: Finn ut hva som er 100 %. Skal du framover, ganger du med vekstfaktoren. Skal du bakover, deler du. Er det flere steg, blir det flere faktorer. Og hører du ordet «poeng», skal du trekke fra.

      Kontroller svaret ved å regne tilbake. Får du den prisen, det folketallet eller den renta du begynte med, er du trygg. Det tar ti sekunder, og det fanger nesten alle feilene i dette kapittelet, også dem du gjør fordi du leste oppgaven litt for fort eller blandet start og slutt.`,
      { eks: D`En kommune hadde 4 200 innbyggere. Først flyttet mange fra kommunen, og folketallet falt 5 %. Så kom det en ny bedrift, og tallet er nå 4 389. Hvor mange prosent økte det med etter fallet?`, navn: "To steg, ett ukjent", los: [
        D`Etter fallet: $4\,200\cdot 0,95=3\,990$.`,
        D`Økningen: $\frac{4\,389}{3\,990}=1,10$, altså 10 %.`,
        D`Kontroll med hele veien: $0,95\cdot 1,10=1,045$ og $4\,200\cdot 1,045=4\,389$. Det stemmer.`] },
      { eks: D`Et mobilselskap skriver: «Vi har dobbelt så høy vekst som konkurrenten!» Selskapet vokste fra 1 000 til 1 200 kunder, og konkurrenten fra 1 000 000 til 1 100 000. Er det sant? Hvem fikk flest nye kunder?`, navn: "Vekst av hva?", los: [
        D`Selskapet: $\frac{1\,200}{1\,000}=1,20$, altså 20 %. Konkurrenten: $\frac{1\,100\,000}{1\,000\,000}=1,10$, altså 10 %. Påstanden er sann.`,
        D`Men selskapet fikk 200 nye kunder og konkurrenten 100 000, altså 500 ganger så mange. Spørsmål 4 på lista avslører det. Små bedrifter vokser ofte raskt i prosent, for det skal så lite til.`] },
      D`### Hva sammenlikner vi med?
      Lørdag 6. desember satt de på lageret bak Lomvær Handel. Brage hadde vakt, og butikken var tom.`,
      { les: "Spørsmål to", tekst: D`«Vi kan sende inn grafen», sa Ylva. «Hele grafen, med alle årene.»

        «Den er kjedelig», sa Brage.

        «Den er vanskelig å krangle med.»

        Torjus hadde ikke sagt noe på en stund. «Kveldsferja er tom, altså», sa han. «Jeg ser den fra vinduet. Det er ofte en bil. Noen ganger er det null.»

        Det ble stille på lageret.

        «Det trenger vi ikke ta med», sa Brage.

        «Det er jo det fylket sier», sa Torjus. «Jeg sier det bare til dere.»

        Samira hadde funnet fram arket fra november. Hun skrev spørsmål nummer to. Så ble hun sittende med blyanten. «Hva sammenlikner vi med», leste hun høyt. «Det gjelder dem. Men det gjelder jo oss også.»

        Leserinnlegget sto på trykk onsdag 10. desember, med grafen. Fylkets presseansvarlige svarte at tallene var riktige, og at 2021 var valgt «av praktiske årsaker». Det var det første svaret de fikk.` },
      { f: premisser(2) },
      { tenk: D`Torjus fortalte noe som ikke passet med det de andre ville si. Burde det vært med i leserinnlegget?`, svar: D`Innlegget handlet om passasjertallet for hele året, og der hører ikke kveldsferja nødvendigvis hjemme. Men holder de det skjult når noen spør, gjør de det samme som de beskylder fylket for. Det er lurt å skrive det ned nå og finne ut hvor mange som faktisk reiser om kvelden.` }
    ], oppg: [
      O(1, D`Regn ut: a) 35 % av 800 b) 12 av 80 i prosent c) vekstfaktoren til 6 % nedgang d) 9 ‰ av 40 000`, D`a) 280 b) 15 % c) 0,94 d) 360`),
      O(1, D`En genser koster 750 kr. Den settes ned til 600 kr. Hvor mange prosent er avslaget?`, D`$\frac{600}{750}=0,80$, altså 20 %.`),
      O(2, D`En trøye koster 455 kr etter 35 % avslag. Hva kostet den før?`, D`$\frac{455}{0,65}=700$ kr.`),
      O(2, D`En rente går fra 5,0 % til 4,5 %. Hvor mange prosentpoeng og hvor mange prosent har den gått ned?`, D`0,5 prosentpoeng. $\frac{4,5}{5,0}=0,90$, altså 10 %.`),
      O(3, D`En by vokser 1,5 % i året. Hvor mange prosent har den vokst på 20 år?`, D`$1,015^{20}\approx 1,347$, altså 34,7 %.`),
      O(3, D`Prisen på en vare ble satt opp to ganger, først 10 % og så en gang til. Til sammen økte den 32 %. Hvor stor var den andre økningen?`, D`$\frac{1,32}{1,10}=1,20$, altså 20 %.`),
      O(4, D`Finn feilen: «Trafikken på veien falt 30 % i fjor og økte 30 % i år. Den er altså tilbake på det gamle nivået.» Hvor mye måtte trafikken ha økt for at påstanden skulle vært riktig?`, D`$0,70\cdot 1,30=0,91$, så trafikken er 9 % lavere enn før. Den måtte økt med $\frac{1}{0,70}\approx 1,43$, altså 43 %.`),
      O(4, D`Et lager med epler veier 500 kg og inneholder 85 % vann. Etter noen uker har eplene tørket, og vanninnholdet er 80 %. Hvor mye veier eplene nå?`, D`Det som ikke er vann, veier $500\cdot 0,15=75$ kg hele tida. Nå er det 20 % av vekta: $\frac{75}{0,20}=375$ kg.`),
      O(5, D`Skriv en kort nyhetssak på fire til seks linjer om passasjertallene på ferja, slik at leseren kan svare på alle de fire spørsmålene i 2E.`, D`Her blir svarene ulike. En god sak sier hva tallet gjelder (passasjerer på ferja Lomvær–Ytterneset), hvilke år som sammenliknes og hvorfor, endringen både i antall og prosent (fra 61 000 til 67 000, 9,8 %), og nevner at 2020 og 2021 var pandemiår og at ferja ble gratis i 2022.`)
    ] }
  ],
  sam: [
    D`**De tre spørsmålene:** delen = det hele $\cdot$ prosenten. Kjenner du to, kan du finne den tredje.`,
    D`**Vekstfaktor:** $1+\frac{p}{100}$ ved økning, $1-\frac{p}{100}$ ved nedgang. Gang for å gå framover, del for å gå bakover.`,
    D`**Flere endringer:** Gang vekstfaktorene. Er endringen lik i $n$ perioder, blir det $v^n$.`,
    D`**Prosentpoeng** er forskjellen mellom to prosenttall. **Promille** er tusendeler: 1 % er 10 ‰.`,
    D`**I nyhetene:** Prosent av hva? Prosent eller prosentpoeng? Fra når til når? Hvor mange er det?`],
  samf: svg(520, 172, R(8, 58, 104, 50, "bla", { o: .2 }) + F.tx(60, 89, "gammel", { s: 17 }) + L(116, 83, 196, 83, { pil: true, f: "gronn", b: 2.6 }) + tx(156, 72, "· 1,20", { s: 16, f: "gronn" }) + R(204, 58, 104, 50, "gul", { o: .3 }) + F.tx(256, 89, "etter én", { s: 17 }) + L(312, 83, 392, 83, { pil: true, f: "rod", b: 2.6 }) + tx(352, 72, "· 0,80", { s: 16, f: "rod" }) + R(400, 58, 112, 50, "bla", { o: .2 }) + F.tx(456, 89, "ny", { s: 17 }) + F.bue(60, 52, 456, 52, 40, { b: 2.2 }) + F.tx(258, 22, "· 0,96, altså 4 % ned", { s: 16.5 }) + F.tx(258, 144, "Framover: gang. Bakover: del.", { s: 16.5 }) + F.tx(258, 166, "Prosent av hva?", { s: 16.5, v: 500 }), "Fra gammel til ny verdi i to steg, med vekstfaktorene 1,20 og 0,80. Samlet vekstfaktor er 0,96", 560) }
]];
}
