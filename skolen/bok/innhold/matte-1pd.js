/* Matematikk 1P, kapittel 4: Proporsjonale størrelser. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, ferge, bolger, PREMISS, premisser } = BOKER["matte-1p"].hj;
BOKER["matte-1p"].mer = [...(BOKER["matte-1p"].mer || []), () => [
{ navn: "Proporsjonale størrelser", laer: [
    "Kjenne igjen proporsjonale størrelser i tekst, tabell, graf og formel",
    "Regne med blandinger, oppskrifter og kart",
    "Kjenne igjen og bruke omvendt proporsjonale størrelser",
    "Forklare hva konstanten betyr",
    "Skille mellom kostnader som følger med, og kostnader som står fast"],
  inn: [D`Fredag 6. februar 2026 sto det over hele forsida i Ytreposten: «67 000 mennesker mister ferja». Journalisten hadde lest brosjyren. Oddvar rammet inn avisa og hengte den opp i gangen.

    Samme dag leste Samira side 31 i rapporten en gang til. Der sto det en mulighet ingen hadde lagt merke til. Fylket kunne beholde bilferja, men kutte de seineste avgangene. «Med 19,3 % færre avganger blir kostnaden 19,3 % lavere», sto det. Det ble 6,0 millioner spart. Randi, som har kjørt ferja i elleve år, leste setningen to ganger. «Det der er skrevet av noen som aldri har leid en båt», sa hun.`,
    D`Mange ting i hverdagen følger hverandre: Dobbelt så mye maling koster dobbelt så mye. Andre går motsatt vei: Dobbelt så mange som deler, gir halvparten til hver. Og noen ting følger *ikke* med, selv om vi tror det. I dette kapittelet lærer du å se forskjell.`],
  del: [
/* ---------------------------------------------------------------- 4A */
  { navn: "Når alt følger med", km: "KM323", inn: [
      D`Ferja bruker 25 liter diesel på hver overfart. Hvor mye bruker den på 2, 4 og 10 overfarter?`,
      { tab: [["Overfarter $x$", "1", "2", "4", "10"], ["Diesel $y$ (L)", "25", "50", "100", "250"], [D`$\frac{y}{x}$`, "25", "25", "25", "25"]], t: "Nederste rad er liter delt på antall overfarter." },
      D`Når $x$ dobles, dobles $y$. Når $x$ blir ti ganger så stor, blir $y$ også det. Da må forholdet $\frac{y}{x}$ være det samme hele veien. Slike størrelser er **proporsjonale**, og tallet 25 er **proporsjonalitetskonstanten**.`,
      { regel: D`$x$ og $y$ er **proporsjonale** når $\frac{y}{x}=k$ for alle par, og $k$ er det samme tallet hele tida. Da er

        $$y=k\cdot x$$

        Grafen er en rett linje gjennom origo.`, navn: "Proporsjonalitet" },
      { f: graf({ x: [0, 12], y: [0, 320], b: 420, h: 240, steg: 2, stegY: 50, xnavn: "overfarter", ynavn: "liter", f: [{ f: x => 25 * x, navn: "y = 25x", navnX: 6.6, ved: 1 }], punkt: punkter([[1, 25], [2, 50], [4, 100], [10, 250]]) }), t: D`Null overfarter gir null liter. Derfor må linja gå gjennom origo.` },
      D`### Hva betyr konstanten?
      Konstanten er alltid «så mye $y$ per $x$». Her er den 25 liter per overfart. Er $y$ kroner og $x$ kilo, er $k$ kiloprisen. Er $y$ kilometer og $x$ timer, er $k$ farten. Skriver du enheten på konstanten, ser du ofte med en gang hva den forteller.`,
      D`Her er fire steder du kan se at to størrelser er proporsjonale. De forteller det samme på hver sin måte:

      - **I teksten:** «per», «for hver» eller «dobbelt så mye gir dobbelt så mye», og ingenting som må betales først.
      - **I tabellen:** Deler du nederste tall på øverste, får du det samme svaret i hver kolonne.
      - **I grafen:** Punktene ligger på en rett linje, og linja går gjennom origo.
      - **I formelen:** $y=kx$, uten noe ledd som står alene.`,
      { eks: D`Er størrelsene proporsjonale? a) 3 kg poteter koster 54 kr, og 5 kg koster 90 kr. b) En taxitur på 4 km koster 130 kr, og en på 8 km koster 190 kr.`, los: [
        D`a) $\frac{54}{3}=18$ og $\frac{90}{5}=18$. Ja, de er proporsjonale. $k$ er 18 kr per kg.`,
        D`b) $\frac{130}{4}=32,50$ og $\frac{190}{8}=23,75$. Nei. Dobbelt så lang tur koster ikke dobbelt så mye.`,
        D`Taxien tar betalt for å komme, uansett hvor kort du skal. Grafen er en rett linje, men den begynner ikke i origo.`] },
      { feil: D`Når den ene øker, øker den andre også. Da er de proporsjonale.`, rett: D`Det holder ikke at begge øker. De må øke *like mange ganger*. Alder og høyde øker begge, men en tiåring er ikke dobbelt så høy som en femåring.` },
      D`I virkeligheten er få ting helt proporsjonale. Ferja bruker 25 liter *i gjennomsnitt*. I stiv motvind kan det gå 30 liter, og på en stille junidag 22. For hele året jevner det seg ut, og da er $y=25x$ en god modell. For én bestemt overfart i februar er den dårligere. Vi bruker proporsjonalitet fordi den er enkel og nesten riktig, ikke fordi naturen har bestemt at det skal være sånn. Det er greit så lenge du husker det når svaret skal brukes til noe.`,
      { eks: D`$x$ og $y$ er proporsjonale, og $y=42$ når $x=12$. Finn $y$ når $x=20$.`, navn: "Finne et tall som mangler", los: [
        D`Finn konstanten: $k=\frac{42}{12}=3,5$.`,
        D`Bruk den: $y=3,5\cdot 20=70$.`,
        D`Du kan også si at 20 er $\frac{20}{12}$ ganger så mye som 12. Da er $y=42\cdot\frac{20}{12}=70$.`] },
      { tenk: D`Prosent er også proporsjonalitet. Hva er $x$, $y$ og $k$ når momsen er 25 % av prisen uten moms?`, svar: D`$x$ er prisen uten moms, $y$ er momsen, og $k=0,25$. Dobler du prisen, dobles momsen.` }
    ], oppg: [
      O(1, D`Fyll ut det som mangler når $y$ er proporsjonal med $x$: når $x$ er 3, er $y$ 12. Hva er $y$ når $x$ er a) 1 b) 6 c) 10?`, D`a) 4 b) 24 c) 40`),
      O(1, D`5 liter maling koster 750 kr. Hva koster 8 liter når prisen er proporsjonal med mengden?`, D`$k=\frac{750}{5}=150$ kr per liter. $150\cdot 8=1\,200$ kr.`),
      O(2, D`En skriver bruker 90 sekunder på 36 sider. Skriv en formel for tida $t$ i sekunder når du skriver ut $n$ sider. Hva betyr konstanten?`, D`$k=\frac{90}{36}=2,5$, så $t=2,5n$. Hver side tar 2,5 sekunder.`),
      O(2, D`En billett til kino koster 145 kr. Skriv en formel for hva $n$ billetter koster. Hvordan ser grafen ut?`, D`$p=145n$. Punktene ligger på en rett linje gjennom origo. (Du kan ikke kjøpe en halv billett, så det er bare punktene for hele tall som gjelder.)`),
      O(3, D`Tabellen viser $x$ og $y$: når $x$ er 2, 5 og 8, er $y$ 7, 17,5 og 28. Er størrelsene proporsjonale? Hva er $y$ når $x=11$?`, D`$\frac{7}{2}=\frac{17,5}{5}=\frac{28}{8}=3,5$. Ja. $y=3,5\cdot 11=38,5$.`),
      O(4, D`Avgjør om størrelsene er proporsjonale, og forklar: a) sida i et kvadrat og omkretsen b) sida i et kvadrat og arealet`, D`a) Ja. $O=4s$, og konstanten er 4. b) Nei. $A=s^2$. Dobles sida, blir arealet fire ganger så stort.`),
      O(4, D`En fjær blir 1,5 cm lengre for hver 100 gram du henger i den. Fjæra er 12 cm lang uten lodd. Er lengden av fjæra proporsjonal med vekta? Er *forlengelsen* det? Hvor lang er fjæra med 340 gram?`, D`Lengden er ikke proporsjonal, for den er 12 cm når vekta er null. Forlengelsen er proporsjonal, med $k=0,015$ cm per gram. $12+0,015\cdot 340=17,1$ cm.`),
      O(5, D`Brage har to stabler med ti mynter i hver, men den ene stabelen er høyere enn den andre. Er høyden på en stabel proporsjonal med antall mynter? Forklar, og lag en oppgave om proporsjonalitet med mynter.`, D`Ja, men bare når alle myntene er like tykke. Stablene til Brage har ulike mynter, og da er $k$ (tykkelsen) ulik. Oppgave: 20 like mynter er 34 mm høye. Hvor høye er 50? Svar: $\frac{34}{20}\cdot 50=85$ mm.`)
    ] },
/* ---------------------------------------------------------------- 4B */
  { navn: "Blandinger, oppskrifter og kart", ferd: ["m11p-blanding"], antall: [1, 1, 1, 1, 0], inn: [
      D`På saftflaska står det «1 + 5» eller «1:5». Det betyr én del saft og fem deler vann. Hva en *del* er, bestemmer du selv: ei skje, et glass eller ei bøtte. Det som ikke kan endres, er forholdet.`,
      { f: svg(460, 124, R(20, 30, 60, 50, "rod", { o: .45 }) + [0, 1, 2, 3, 4].map(i => R(80 + i * 60, 30, 60, 50, "bla", { o: .2 })).join("") + F.tx(50, 61, "saft", { s: 16 }) + [0, 1, 2, 3, 4].map(i => F.tx(110 + i * 60, 61, "vann", { s: 16 })).join("") + F.tx(50, 20, "1 del", { s: 15.5, f: "rod" }) + F.tx(230, 20, "5 deler", { s: 15.5, f: "bla" }) + maal(20, 98, 380, 98, "6 deler til sammen", { dy: 18 }), "Seks like store deler: én del saft og fem deler vann", 480), t: D`Av seks deler er én saft. Saften er $\frac{1}{6}$ av blandingen, ikke $\frac{1}{5}$.` },
      { eks: D`Safta blandes 1:5. Finn: a) hvor mye ferdig saft det blir av 1,5 liter konsentrat b) hvor mye konsentrat du trenger til 3 liter ferdig saft`, los: [
        D`a) Én del er 1,5 L. Til sammen er det seks deler: $6\cdot 1,5=9$ liter.`,
        D`b) Seks deler er 3 L, så én del er $\frac{3}{6}=0,5$ liter.`] },
      { feil: D`Blandingen er 1:5, så jeg trenger $\frac{3}{5}=0,6$ liter saft til 3 liter.`, rett: D`Da har du glemt å telle med safta. Legg sammen delene først: $1+5=6$. Del på 6.` },
      { regel: D`Finn ut hvor mange deler det er til sammen. Finn hvor mye én del er. Gang med antall deler.`, navn: "Veien om én del" },
      { eks: D`En motorsag skal ha bensin med olje i forholdet 1:50 (olje til bensin). Hvor mye olje skal i 5 liter bensin?`, los: [
        D`Her er de 5 literne bare bensin, altså 50 deler. Én del er $\frac{5}{50}=0,1$ liter.`,
        D`Du skal ha 0,1 L, eller 1 dL, olje.`,
        D`Les nøye: I saftoppgaven var 3 liter *hele* blandingen. Her er 5 liter bare den ene delen av den.`] },
      D`### Når blandingen er i prosent
      Eddikessens er 35 % eddiksyre. Til sylting trenger du ofte eddik på 7 %. Mengden syre er den samme før og etter, for det eneste du heller i, er vann. Når 1 dL essens skal bli fem ganger så tynn ($35:7=5$), må det bli fem ganger så mye væske: 5 dL til sammen. Du skal altså ha 4 dL vann til 1 dL essens. Legg merke til at det blir 1:4 og ikke 1:5. Det er samme felle som med safta: Tallet du kommer fram til, gjelder hele blandingen, og det du heller i, er alt unntatt den delen du begynte med.`,
      D`### Oppskrifter
      En oppskrift for fire skal lages til fjorten. Alle ingrediensene er proporsjonale med antall personer, så alt ganges med det samme tallet: $\frac{14}{4}=3,5$. Trenger fire personer 600 g mel, trenger fjorten $600\cdot 3,5=2\,100$ g. Steketida skal derimot *ikke* ganges med 3,5. Den avhenger av hvor tykt brødet er, ikke av hvor mange som skal spise det. Spør alltid om det er rimelig at en størrelse følger med.

      ### Kart
      Også et kart er proporsjonalitet. **Målestokken** 1:50 000 betyr at 1 cm på kartet er 50 000 cm i virkeligheten. 50 000 cm er 500 m, så 2 cm på kartet er 1 km.`,
      { eks: D`Ferjeruta er 10,8 cm lang på et kart i målestokk 1:50 000. Hvor lang er den i virkeligheten? Hvor lang er den på et kart i 1:200 000?`, los: [
        D`$10,8\cdot 50\,000=540\,000$ cm $=5\,400$ m $=5,4$ km.`,
        D`På det andre kartet: $\frac{540\,000}{200\,000}=2,7$ cm. Målestokken er fire ganger så liten, og da blir avstanden en firedel.`] },
      { tenk: D`Hvilket kart viser mest detaljer: 1:10 000 eller 1:100 000? Hvilket av dem kalles «stor målestokk»?`, svar: D`1:10 000 viser mest, for der er alt tegnet ti ganger så stort. Det er også den største målestokken, fordi $\frac{1}{10\,000}$ er et større tall enn $\frac{1}{100\,000}$.` }
    ], oppg: [
      O(1, D`Et rengjøringsmiddel blandes 1:20 med vann. Hvor mye middel skal i 4 liter vann?`, D`$\frac{4}{20}=0,2$ liter, altså 2 dL.`),
      O(2, D`En pannekakeoppskrift til 3 personer har 6 dL melk, 4 egg og 3 dL mel. Hvor mye trengs til 12 personer?`, D`Fire ganger så mye: 24 dL melk, 16 egg og 12 dL mel.`),
      O(3, D`Avstanden mellom to hytter er 3,2 cm på et kart i målestokk 1:75 000. Hvor mange kilometer er det?`, D`$3,2\cdot 75\,000=240\,000$ cm $=2,4$ km.`),
      O(4, D`En müsli lages av havregryn, nøtter og rosiner i forholdet 5:2:1 etter vekt. a) Hvor mye av hver trengs til 1,6 kg? b) Hvor mange prosent av müslien er nøtter?`, D`a) Åtte deler, så én del er 0,2 kg: 1,0 kg havregryn, 0,4 kg nøtter og 0,2 kg rosiner. b) $\frac{2}{8}=25\,\%$`),
      O(5, D`Du har 2 liter saft som er blandet 1:4, og synes den er for sterk. Hvor mye vann må du helle i for at forholdet skal bli 1:7?`, D`Én del konsentrat er $\frac{2}{5}=0,4$ L. Med 1:7 blir det åtte deler: $8\cdot 0,4=3,2$ L. Du må tilsette 1,2 liter vann.`)
    ] },
/* ---------------------------------------------------------------- 4C */
  { navn: "Omvendt proporsjonale størrelser", ferd: ["m11p-omvendt"], antall: [1, 1, 1, 1, 0], inn: [
      D`Noen venner leier ei hytte til 3 600 kr. Er de to, betaler de 1 800 kr hver. Er de fire, blir det 900 kr. Dobbelt så mange betaler *halvparten* hver. Tre ganger så mange betaler en tredel. Slike størrelser er **omvendt proporsjonale**.`,
      { tab: [["Antall $x$", "2", "3", "4", "6", "9"], ["Pris per person $y$", "1 800", "1 200", "900", "600", "400"], [D`$x\cdot y$`, "3 600", "3 600", "3 600", "3 600", "3 600"]], t: "Produktet er alltid 3 600 kr, for det er det hytta koster." },
      { regel: D`$x$ og $y$ er **omvendt proporsjonale** når $x\cdot y=k$ for alle par, og $k$ er det samme tallet hele tida. Da er

        $$y=\frac{k}{x}$$

        Grafen er en kurve som nærmer seg begge aksene uten å treffe dem.`, navn: "Omvendt proporsjonalitet" },
      D`Regelen kommer rett fra hytta. Leia er den samme uansett, og den er antall personer ganger det hver betaler. Konstanten er altså *det som skal deles*. Når du leter etter $k$, kan du spørre: Hva er det som står fast her? I oppgaver om arbeid er det som regel mengden arbeid, målt i timer. I oppgaver om fart er det strekningen. I oppgaver om mat og fôr er det antall dagsrasjoner, altså hvor mange som kan spise i hvor mange dager.`,
      { f: graf({ x: [0, 60], y: [0, 60], b: 420, h: 270, steg: 10, stegY: 10, xnavn: "fart (km/h)", ynavn: "minutter", f: [{ f: x => 324 / x, fra: 5.5, til: 60, navn: "", navnX: 30 }], punkt: [{ x: 9, y: 36, farge: "bla" }, { x: 18, y: 18, farge: "oransje" }, { x: 36, y: 9, farge: "gronn" }] }, M => F.tx(M.X(18) + 10, M.Y(18) - 8, "ferja: 18 min", { s: 15.5, a: "start" }) + F.tx(M.X(36) + 6, M.Y(9) - 12, "hurtigbåten: 9 min", { s: 15.5, a: "start" })), t: D`Tida over fjorden avhenger av farten. Strekningen på 5,4 km står fast.` },
      { eks: D`Ferja går i 18 km/h og bruker 18 minutter på 5,4 km. Hurtigbåten går i 36 km/h. Hvor lang tid bruker den?`, los: [
        D`Fart og tid er omvendt proporsjonale når strekningen er den samme. Dobbel fart gir halv tid: 9 minutter.`,
        D`Kontroll: 9 minutter er 0,15 timer, og $36\cdot 0,15=5,4$ km. Det stemmer. Konstanten er strekningen.`] },
      { feil: D`En båt på 18 km/h bruker 18 minutter. Øker farten med 10 km/h, går tida ned 10 minutter.`, rett: D`Tida følger ikke farten med like mange minutter, men med like mange *ganger*. $5,4:28\approx 0,193$ timer, altså 11,6 minutter. Den går ned med 6,4.` },
      D`### Tallet på side 9
      I rapporten sto det også at «hver passasjer koster fylket 674 kroner». Ylva syntes det var et underlig tall. Kostnaden per passasjer er 31 millioner delt på antall passasjerer. Da er de to omvendt proporsjonale, og hun kunne regne baklengs.`,
      { eks: D`Ferja koster 31,0 millioner kroner i året, og rapporten sier 674 kr per passasjer. Hvor mange passasjerer har de regnet med?`, navn: "Å avsløre et premiss", los: [
        D`$x\cdot 674=31\,000\,000$, så $x=\frac{31\,000\,000}{674}\approx 45\,994$. Det er omtrent 46 000.`,
        D`Ylva slo opp i vedlegg 2, den samme tabellen som i kapittel 2. 46 000 var passasjertallet i **2021**, midt i pandemien.`,
        D`Med tallet for 2025: $\frac{31\,000\,000}{67\,000}\approx 463$ kr. Det er 31 % lavere.`] },
      D`Hun skrev en e-post til fylket samme kveld. Svaret kom etter fire dager. Berit Aune, som hadde skrevet rapporten, takket for at noen hadde lest side 9, og skrev at hun skulle se på det. Det var den første e-posten fra fylket som var undertegnet av et menneske.`,
      { tenk: D`Seks personer maler et hus på fire dager. Er tida omvendt proporsjonal med antall malere uansett hvor mange de er?`, svar: D`Nesten, så lenge de er få. Tolv kan kanskje klare det på to dager. Men hundre malere klarer det ikke på $\frac{24}{100}$ dag, for de får ikke plass på stillaset, og malingen må tørke. Modellen har et område der den gjelder.` }
    ], oppg: [
      O(1, D`Åtte personer deler en regning og betaler 150 kr hver. Hva hadde de betalt hver om de var fem?`, D`$k=8\cdot 150=1\,200$ kr. $\frac{1200}{5}=240$ kr.`),
      O(2, D`Avgjør om $x$ og $y$ er proporsjonale, omvendt proporsjonale eller ingen av delene. a) $x$: 2, 4, 5 og $y$: 10, 5, 4 b) $x$: 2, 4, 5 og $y$: 10, 20, 25 c) $x$: 2, 4, 5 og $y$: 10, 8, 7`, D`a) Omvendt proporsjonale, $x\cdot y=20$. b) Proporsjonale, $\frac{y}{x}=5$. c) Ingen av delene: $\frac{y}{x}$ og $x\cdot y$ er ikke konstante.`),
      O(3, D`Det er nok fôr til 12 hester i 20 dager. Så kommer det tre hester til. Hvor lenge varer fôret nå?`, D`$12\cdot 20=240$ dagsrasjoner. $\frac{240}{15}=16$ dager.`),
      O(4, D`En buss koster 7 200 kr å leie. a) Skriv en formel for prisen per elev når $n$ elever er med. b) Hvor mange må være med for at prisen skal bli under 200 kr? c) Hva betyr konstanten?`, D`a) $p=\frac{7200}{n}$ b) $\frac{7200}{200}=36$, så det må være flere enn 36, altså minst 37 (med 36 blir den akkurat 200 kr). c) 7 200 kr er det bussen koster til sammen.`),
      O(5, D`I et basseng tar det 6 timer å fylle vannet med to like slanger. En av slangene ryker etter 2 timer. Hvor lang tid tar det til sammen å fylle bassenget?`, D`Hele bassenget er 12 slangetimer. Etter 2 timer er det brukt 4, og det er 8 igjen. Én slange bruker 8 timer på det. Til sammen 10 timer.`)
    ] },
/* ---------------------------------------------------------------- 4D */
  { navn: "Det som følger med, og det som står fast", km: "KM323 KM328", inn: [
      D`En fest koster 4 000 kr i leie av lokalet og 120 kr i mat for hver gjest. Er kostnaden proporsjonal med antall gjester? Nei, for null gjester koster også 4 000 kr. Leia er en **fast kostnad**. Maten er en **variabel kostnad**, for den følger med antallet.

      $$K=4\,000+120x$$

      Bare den variable delen er proporsjonal med $x$. Kommer det dobbelt så mange, blir maten dobbelt så dyr, men ikke festen.`,
      { eks: D`Hva koster festen per gjest når det kommer a) 20 gjester b) 40 gjester? Når er prisen per gjest nede i 200 kr?`, los: [
        D`a) $4\,000+120\cdot 20=6\,400$ kr. $\frac{6\,400}{20}=320$ kr hver.`,
        D`b) $4\,000+120\cdot 40=8\,800$ kr. $\frac{8\,800}{40}=220$ kr hver.`,
        D`Lokalet koster $\frac{4\,000}{x}$ per gjest. Det må være $200-120=80$ kr: $x=\frac{4\,000}{80}=50$ gjester. Prisen kommer aldri under 120 kr, uansett hvor mange som kommer.`] },
      { regel: D`Når noe blir mindre, må du spørre om hver enkelt del av kostnaden: **Følger den med, eller står den fast?**

        - En fast kostnad er like stor uansett.
        - En variabel kostnad er proporsjonal med mengden.`, navn: "Fast eller variabelt" },
      D`### Færre avganger
      Tilbake til side 31. Fylket kunne kutte 617 av 3 198 rundturer i året, altså 19,3 %, og regnet med at kostnaden gikk like mye ned: $31,0\cdot 0,193\approx 6,0$ millioner. Det er riktig bare hvis *alt* er proporsjonalt med antall turer. Randi gikk gjennom lista fra side 22 sammen med dem.`,
      { tab: [["Del", "Mill. kr", "Følger den med?"], ["Drivstoff", "1,8", "ja"], ["Mannskap", "15,6", "bare litt"], ["Vedlikehold", "4,8", "bare litt"], ["Leie av ferja", "6,2", "nei"], ["Kai og administrasjon", "2,6", "nei"]], t: "Ferja koster det samme å leie enten den går eller ligger ved kai." },
      { eks: D`En overfart bruker 25 liter diesel til 11,50 kr per liter. Hvor mye spares i drivstoff når 617 rundturer blir borte?`, los: [
        D`Én overfart: $25\cdot 11,50=287,50$ kr. 617 rundturer er $617\cdot 2=1\,234$ overfarter.`,
        D`$1\,234\cdot 287,50\approx 355\,000$ kr, altså rundt 0,35 millioner.`,
        D`Hvis bare drivstoffet følger med, sparer fylket 0,35 millioner. Hvis alt følger med, sparer det 6,0. Sannheten ligger et sted mellom.`] },
      { f: graf({ x: [0, 7], y: [0, 36], b: 460, h: 270, steg: 1, stegY: 6, xnavn: "tusen overfarter", ynavn: "mill. kr", f: [{ f: x => 29.16 + .2875 * x, fra: 0, til: 7, navn: "bare drivstoffet følger med", navnX: 3.2, ved: 1 }, { f: x => 31 / 6.396 * x, fra: 0, til: 7, navn: "alt følger med", navnX: 3.1, ved: -1 }], punkt: [{ x: 6.396, y: 31, farge: "rod" }] }), t: D`Begge linjene går gjennom dagens tall: 6 396 overfarter og 31,0 millioner. De er uenige om alt annet.` },
      D`Slike to grenser er et sterkt verktøy. Vi vet ikke svaret, men vi vet at det er minst 0,35 og høyst 6,0 millioner. Skal vi snevre det inn, må vi finne ut mer om den største posten, og det er mannskapet. Kan én av vaktene bli kortere, sparer fylket litt. Kan en hel vakt bli borte, sparer det mer. Drivstoffet er det lett å regne på, men det er for lite til å avgjøre saken.`,
      { feil: D`Skolen har 10 % færre elever i år. Da kan den drives for 10 % mindre.`, rett: D`Rommene må varmes opp, og hver klasse må ha en lærer selv om det er to færre elever i den. Bare noen av kostnadene, som skolebøker og mat, følger elevtallet.` },
      { tenk: D`Hvilke opplysninger trenger Samira og Ylva for å finne ut hvor mye mannskapet koster mindre når de seineste avgangene blir borte?`, svar: D`Hvordan vaktene er satt opp, hvor mange som er på jobb om gangen, hva kvelds- og helgetillegget er, og om en hel vakt kan fjernes eller bare forkortes. Det er tall bare fylket og rederiet har.` }
    ], oppg: [
      O(1, D`Et mobilabonnement koster 199 kr i måneden og 0,50 kr per melding til utlandet. Hva er fast, og hva er variabelt? Hva koster en måned med 60 slike meldinger?`, D`199 kr er fast, og 0,50 kr per melding er variabelt. $199+60\cdot 0,50=229$ kr.`),
      O(2, D`Å trykke 100 T-skjorter koster 9 000 kr, og 200 koster 14 000 kr. Finn den variable kostnaden per skjorte og den faste kostnaden.`, D`100 skjorter mer koster 5 000 kr mer, altså 50 kr per skjorte. Fast: $9\,000-100\cdot 50=4\,000$ kr.`),
      O(3, D`En bil koster 38 000 kr i året i faste utgifter og 1,70 kr per km. Hva koster den per km hvis du kjører a) 5 000 km b) 20 000 km?`, D`a) $\frac{38\,000}{5\,000}+1,70=9,30$ kr b) $\frac{38\,000}{20\,000}+1,70=3,60$ kr`),
      O(4, D`En kiosk har faste utgifter på 900 kr dagen. En pølse kjøpes inn for 14 kr og selges for 35 kr. Hvor mange pølser må den selge for å gå i null? Hva skjer med det tallet hvis den faste utgiften dobles?`, D`Hver pølse gir 21 kr. $\frac{900}{21}\approx 42,9$, så 43 pølser. Dobles den faste utgiften, trengs det dobbelt så mange, 86, for antallet er proporsjonalt med den faste utgiften.`),
      O(5, D`Finn et eksempel fra ditt eget liv der noen regner som om alt følger med, selv om noe står fast. Vis med tall hvor galt det kan bli.`, D`For eksempel: En buss til kamp koster 6 000 kr og blir delt på 30, altså 200 kr hver. Fem melder avbud, og noen regner med at bussen nå koster 5 000 kr. Den koster fortsatt 6 000 kr, og det blir 240 kr på hver av de 25.`)
    ] },
/* ---------------------------------------------------------------- 4E */
  { navn: "Test deg selv", ferd: ["m11-proporsjonal"], antall: [1, 1, 1, 0, 1], inn: [
      D`I disse oppgavene må du selv avgjøre om størrelsene er proporsjonale, omvendt proporsjonale eller ingen av delene. Tre raske prøver hjelper:

      - Dobler du den ene, hva skjer med den andre? Dobles, halveres eller noe annet?
      - Hva er $y$ når $x$ er null? Er svaret noe annet enn null, er de ikke proporsjonale.
      - Hva er det som står fast? Forholdet, produktet eller et startbeløp?

      Er du fortsatt usikker, setter du opp en liten tabell med to eller tre par som du er sikker på, og regner ut både $\frac{y}{x}$ og $x\cdot y$ for hvert av dem. Ett par holder ikke, for et enkelt par passer med alle modeller. Det er først det andre paret som avslører hvilken det er.`,
      { tab: [["", "Proporsjonal", "Omvendt"], ["Fast", D`$\frac{y}{x}=k$`, D`$x\cdot y=k$`], ["Formel", D`$y=kx$`, D`$y=\frac{k}{x}$`], ["Dobbel $x$ gir", "dobbel $y$", "halv $y$"], ["Graf", "rett linje gjennom origo", "kurve mot aksene"]] },
      { eks: D`En maskin fyller 240 flasker på 8 minutter. a) Hvor mange fyller den på 25 minutter? b) Hvor lang tid tar det å fylle 240 flasker med tre slike maskiner?`, navn: "To spørsmål, to sammenhenger", los: [
        D`a) Antall flasker og tid er proporsjonale. $\frac{240}{8}=30$ flasker per minutt, og $30\cdot 25=750$ flasker.`,
        D`b) Tid og antall maskiner er omvendt proporsjonale, for jobben er den samme. $\frac{8}{3}\approx 2,7$ minutter, altså 2 minutter og 40 sekunder.`] },
      D`### En kveld på kaia
      Kveldsferja hadde ingen av dem snakket høyt om siden desember. Den tomme kveldsferja var et argument for motparten, og de hadde latt være å nevne den. Nå hadde de lest side 31, og der var den. Fredag 27. februar bestemte Ylva at de skulle telle.`,
      { les: "Elleve passasjerer", tekst: D`Torjus sto på kaia på Ytterneset med notatbok. Ylva og Brage var om bord fra klokka 20 og ble med på alle de fire siste overfartene.

        Klokka 22.10 sto de to i venterommet på Lomvær og ringte Torjus. De la sammen. «Elleve passasjerer», sa Torjus i telefonen. «På fire turer. Det er 2,75 i snitt.»

        «Det er en fredag», sa Brage. «Fredager er bedre enn andre dager.»

        «Hvem var de?»

        Ylva så i notatene. «Han med hunden. Et par på vei hjem fra kino.» Hun ble stille. «Og oss.»

        «Vi er to», sa Brage.

        «Vi tok ferja fire ganger. Mannskapet teller hver gang noen går om bord. Vi er åtte av de elleve.»

        De lo så høyt at mannen med hunden snudde seg. Etterpå skrev Samira spørsmål fire på lista. Fylket trodde at alt fulgte med når avgangene ble færre. Torjus trodde at nesten ingen ble rammet. «Han med hunden jobber på sykehjemmet», sa Ylva. «Hva følger med for ham?»` },
      { f: premisser(4) },
      { tenk: D`Hva er feil med å bruke denne ene kvelden som bevis for hvor mange som reiser om kvelden?`, svar: D`Det er bare én kveld, og fredager er trolig ikke som andre dager. De som talte, påvirket også tallet, for de var med i det selv. De trenger mange kvelder, og de må holde seg selv utenfor.` }
    ], oppg: [
      O(1, D`Er størrelsene proporsjonale, omvendt proporsjonale eller ingen av delene? a) antall kinobilletter og prisen b) farten og tida på en fast strekning c) alderen din og høyden din`, D`a) Proporsjonale b) Omvendt proporsjonale c) Ingen av delene`),
      O(2, D`$x$ og $y$ er omvendt proporsjonale, og $y=15$ når $x=8$. Finn $y$ når $x=20$.`, D`$k=8\cdot 15=120$. $y=\frac{120}{20}=6$.`),
      O(2, D`En hund på 24 kg skal ha 360 g fôr om dagen. Hvor mye skal en hund på 10 kg ha hvis mengden er proporsjonal med vekta?`, D`$\frac{360}{24}=15$ g per kg. $15\cdot 10=150$ g.`),
      O(3, D`En bil bruker 2 timer og 15 minutter på en strekning i 80 km/h. Hvor lang tid tar den samme strekningen i 90 km/h?`, D`$80\cdot 2,25=180$ km. $\frac{180}{90}=2$ timer.`),
      O(3, D`En husmaler blander grønt av blått og gult i forholdet 2:3. Hun har 1,2 liter blått og 1,5 liter gult. Hvor mye grønt kan hun lage, og hva blir igjen?`, D`1,5 L gult er tre deler, så én del er 0,5 L, og hun trenger 1,0 L blått. Det gir 2,5 L grønt, og 0,2 L blått blir igjen.`),
      O(4, D`En klasse planlegger en tur. Bussen koster 8 000 kr, og inngangen er 90 kr per elev. Lag formler for hva hele turen koster, og hva den koster per elev når $n$ elever er med. Hvor mye øker prisen per elev når antallet går fra 25 til 20?`, D`$K=8\,000+90n$ og $p=\frac{8000}{n}+90$. 25 elever: $320+90=410$ kr. 20 elever: $400+90=490$ kr. Prisen øker med 80 kr.`),
      O(4, D`Et kart i målestokk 1:20 000 skal kopieres slik at det blir dobbelt så langt og dobbelt så bredt. Hva blir den nye målestokken? Hvor mange ganger så stort blir arket?`, D`1:10 000, for hver avstand på kartet blir dobbelt så lang. Arket blir fire ganger så stort.`),
      O(5, D`En avis skriver: «Sykehuset behandler 5 % færre pasienter, men koster like mye. Det er blitt mindre effektivt.» Skriv et svar på fem linjer der du bruker ordene fast og variabelt.`, D`Et godt svar sier at mange av kostnadene er faste: bygninger, utstyr og vakter må være der døgnet rundt, enten det kommer mange eller få. Bare noe, som medisiner og mat, er variabelt. Kostnaden per pasient stiger derfor når antallet går ned, uten at noen jobber dårligere. Et godt svar sier også hva du måtte vite for å avgjøre det.`)
    ] }
  ],
  sam: [
    D`**Proporsjonale:** $\frac{y}{x}=k$ og $y=kx$. Grafen er en rett linje gjennom origo. Konstanten er «så mye $y$ per $x$».`,
    D`**Omvendt proporsjonale:** $x\cdot y=k$ og $y=\frac{k}{x}$. Konstanten er det som skal deles, eller det som står fast.`,
    D`**Blandinger:** Tell alle delene, og finn hvor mye én del er. 1:5 er seks deler.`,
    D`**Kart:** 1:50 000 betyr at 1 cm på kartet er 50 000 cm i virkeligheten.`,
    D`**Fast og variabelt:** Når noe blir mindre, følger bare den variable delen med.`],
  samf: svg(520, 176, [["Proporsjonal", "bla", x => 100 - x * .72, 0], ["Omvendt", "oransje", x => 108 - 900 / (x + 9.5), 0], ["Fast og variabelt", "gronn", x => 62 - x * .34, 0]].map(([n, f, g], i) => { const ox = 34 + i * 172; let p = ""; for (let x = 0; x <= 120; x += 4) p += (x ? "L" : "M") + (ox + x) + " " + n1(20 + g(x)); return L(ox, 124, ox + 134, 124, { pil: true }) + L(ox, 124, ox, 12, { pil: true }) + `<path d="${p}" fill="none" stroke="${FARGE[f]}" stroke-width="3" stroke-linecap="round"/>` + F.tx(ox + 62, 148, n, { s: 16, f }) + F.tx(ox + 62, 169, ["y = kx", "y = k : x", "y = kx + b"][i], { s: 15.5, v: 500 }); }).join(""), "Tre grafer: proporsjonal er en rett linje gjennom origo, omvendt proporsjonal er en kurve som faller, og fast og variabelt er en rett linje som begynner over origo", 560) }
]];
}
