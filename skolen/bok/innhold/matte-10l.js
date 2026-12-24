/* Matte 10, kapittel 10, siste del: løsningene til øvingssettet (10G) og avslutningen med regnskapet (10H). Tallene til Runde to og Oddveig står øverst i matte-10.js. KPI 1984 = 30,4 og mai 2026 = 103,0 (2025 = 100): SSB. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar, boble, del10 } = BOKER["matte-10"].hj;
del10.push(() => [
/* ---------------------------------------------------------------- 10G */
  { navn: "Løsninger til øvingssettet", inn: [
      D`Prøv selv før du leser. Løsningene har samme navn som oppgavene. Det finnes nesten alltid flere veier, så har du gjort noe annet og fått det samme svaret, er det like bra så lenge du kan forklare hvorfor det virker.

      ### Del 1
      **Rekkefølgen.** a) Parentesen først: $4-9=-5$. Så $3-2\cdot (-5)=3+10=13$. b) Fellesnevneren er 12: $\frac{8}{12}+\frac{3}{12}=\frac{11}{12}$. c) Legg sammen eksponentene: $3^{-1+3}=3^2=9$.

      **Prosenten.** a) 10 % er 26, så 30 % er 78 og 5 % er 13. Til sammen 91. b) 15 % av 480 er $48+24=72$, og $480-72=408$. Med vekstfaktor: $480\cdot 0,85$.

      **Diagrammet.** a) $\frac{60}{150}=\frac{40}{100}$, altså 40 %. b) $3\cdot 15=45$. c) $\frac{30}{150}=\frac{1}{5}$, ikke en tredel. d) $60+30=90$, og halvparten av 150 er 75.

      **Akvariet.** Regn i desimeter, for 1 dm³ er 1 liter. a) $5\cdot 3\cdot 4=60$. b) Vannet er 35 cm høyt: $5\cdot 3\cdot 3,5=52,5$. c) Steinen tar like stor plass som vannet den løfter: $50\cdot 30\cdot 2=3000$ cm³.

      **Likningene.** a) $4x-2x=5+7$ gir $2x=12$ og $x=6$. b) Gang alle ledd med 6: $2x+6=3x$, så $x=6$. c) To tall med sum 6 og produkt 5 er 1 og 5: $(x-1)(x-5)=0$.

      **Uttrykket.** $(x^2+6x+9)-(x^2-9)=6x+18=6(x+3)$. En raskere vei er å sette $(x+3)$ utenfor med en gang: $(x+3)((x+3)-(x-3))=(x+3)\cdot 6$.

      **Linja.** Grafen krysser $y$-aksen i 6. Fra (0, 6) til (3, 0) går den 3 bort og 6 ned, så stigningstallet er $-2$. Nullpunktet er der grafen krysser $x$-aksen: $x=3$.

      **Fire tabeller.** A dobles, så forholdet er fast. I B er $x\cdot y=12$ hele veien. I C er tallene kvadrattall, og differansene 3, 5, 7 øker jevnt. I D øker det med 3 hver gang, og $x=0$ ville gitt 2.

      **Likningssettet.** Fra den andre: $y=3x-7$. Sett inn: $x+2(3x-7)=7$, altså $7x=21$ og $x=3$. Da er $y=2$. Prøve: $3+4=7$ og $9-2=7$.

      **Kulene.** Det motsatte av minst én rød er to blå: $\frac{3}{5}\cdot \frac{2}{4}=\frac{3}{10}$. Svaret er $1-\frac{3}{10}=\frac{7}{10}$.

      **Programmet.** $p$ blir 400, 200 og 100. Da er ikke $p>100$ lenger, og løkka stopper. $n$ er 3.

      **Diagonalen.** Pytagoras: $s^2+s^2=8^2$, altså $2s^2=64$. Arealet *er* $s^2$, så du er ferdig med $s^2=32$.

      **Feilen.** Å dele på $x$ er bare lov når $x\ne 0$. Eleven mistet løsningen $x=0$. Samle på én side og faktoriser i stedet: $x^2-9x=x(x-9)=0$.

      **Hjertet.** $70\cdot 60=4200$ slag i timen. $4200\cdot 24\approx 100\,000$ i døgnet. $100\,000\cdot 365\approx 3,7\cdot 10^7$ i året.

      **Kvadratene.** a) $n^2+2n+1-n^2=2n+1$. Et partall pluss 1 er et oddetall. b) $n=50$ gir 101. c) $2n+1=87$ gir $n=43$. Alle oddetall kan skrives slik.

      **Skissen.** Nullpunktene er 1 og 5 fra oppgaven om likninger. Symmetrilinja er midt imellom, $x=3$, og $f(3)=9-18+5=-4$. Grafen er under $x$-aksen mellom nullpunktene.`,
      { f: graf({ x: [-1, 7], y: [-5, 5.6], b: 260, h: 250, steg: 1, vis: 2, f: [{ f: x => x * x - 6 * x + 5 }], punkt: [{ x: 1, y: 0, farge: "rod" }, { x: 5, y: 0, farge: "rod" }, { x: 3, y: -4, farge: "gronn" }], maks: 300 }, M => stiplet(`M${n1(M.X(3))} ${n1(M.Y(-5))}V${n1(M.Y(5.6))}`)), t: "Skissen trenger bare de tre punktene, symmetrilinja og riktig form." },
      D`### Del 2`,
      { eks: D`**Kajakken**`, f: graf({ x: [0, 8], y: [0, 800], b: 400, h: 225, steg: 1, vis: 1, stegY: 100, xnavn: "timer", ynavn: "kr", f: [{ f: t => 250 + 60 * t, navn: "A", navnX: 7.5, ved: -1 }, { f: t => 110 * t, navn: "B", navnX: 6.6, ved: 1 }, { f: t => 480, navn: "C", navnX: 1, ved: 1 }] }), los: [
        D`a) $A(t)=250+60t$, $B(t)=110t$ og $C(t)=480$.`,
        D`b) $250+60t=110t$ gir $50t=250$ og $t=5$. Prisen er $110\cdot 5=550$ kroner.`,
        D`c) $A(4)=490$, $B(4)=440$ og $C(4)=480$ kroner.`,
        D`d) B og C er like når $110t=480$, altså $t\approx 4,4$. Før det er B billigst, og etterpå C. A er billigere enn B først etter 5 timer, og da har C alt vært billigere en stund. A lønner seg aldri.`,
        D`e) A må komme under begge før krysningen ved 4,4 timer. Med 200 kroner fast er A lik B i $t=4$ og lik C i $t\approx 4,7$. Lavere fastpris eller timepris gir et større område.`] },
      { eks: D`**Lånet**`, los: [
        D`a) Avdraget er $60\,000:5=12\,000$. Rentene er 6 % av 60 000, 48 000, 36 000, 24 000 og 12 000, altså 3600, 2880, 2160, 1440 og 720.`,
        D`b) Summen er 10 800 kroner. Den kan også regnes som fem ganger gjennomsnittet: $5\cdot 2160$.`,
        D`c) $5\cdot 14\,244=71\,220$. Serielånet koster 70 800. Forskjellen er 420 kroner.`,
        D`d) Det første året er rentene 3600 i begge lånene. Avdraget er $14\,244-3600=10\,644$ kroner.`,
        D`e) Serielånet har lavest rentekostnad. Annuitetslånet krever 14 244 i stedet for 15 600 det første året. Det kan være avgjørende hvis du har lite penger nå.`] },
      { eks: D`**Søvnen**`, f: `<div style="display:flex;flex-wrap:wrap;gap:.4em 1.6em;justify-content:center">${[["10A", [0, 1, 2, 3, 2, 1, 0], "bla"], ["10B", [2, 0, 1, 3, 1, 0, 2], "oransje"]].map(([n, l, f]) => svg(240, 150, l.map((v, i) => R(14 + i * 31, 116 - v * 26, 24, v * 26, f, { o: .5 }) + tx(26 + i * 31, 136, i + 5, { s: 15, v: 500 })).join("") + L(8, 116, 232, 116) + tx(26, 24, n, { s: 17, a: "start" }), n + ": antall elever for hvert timetall fra 5 til 11", 260)).join("")}</div>`, los: [
        D`a) Summen er 72 i begge klassene, og $72:9=8$. Det femte tallet er 8 i begge.`,
        D`b) 10A: $10-6=4$. 10B: $11-5=6$.`,
        D`c) To stolpediagrammer med samme akser viser at 10A er samlet rundt 8, mens 10B er mer spredt.`,
        D`d) Gjennomsnittet blir $\frac{72+4}{10}=7,6$. Nå er det ti tall, og begge de to midterste er 8. Medianen er altså 8. Den endrer seg mindre når ett tall er langt unna de andre.`,
        D`e) Klassene sov like mye *i gjennomsnitt*. Men i 10B sov to elever bare fem timer og to sov elleve. Det sier verken gjennomsnittet eller medianen noe om. Ni elever og én natt er dessuten for lite til å si noe sikkert om klassene.`] },
      { eks: D`**Vannstrålen**`, f: graf({ x: [0, 8], y: [0, 4], b: 400, h: 185, steg: 1, vis: 1, stegY: 1, xnavn: "m", ynavn: "m", f: [{ f: x => -.25 * x * x + 1.5 * x + 1, fra: 0, til: 6.606 }], linje: [{ x1: 5, y1: 0, x2: 5, y2: 2, farge: "rod" }], punkt: [{ x: 3, y: 3.25, farge: "gronn" }] }), los: [
        D`a) $h(0)=1$ meter.`,
        D`b) Symmetrilinja: $x=\frac{-1,5}{2\cdot (-0,25)}=3$. $h(3)=-2,25+4,5+1=3,25$. Toppunktet er (3, 3,25).`,
        D`c) $-0,25x^2+1,5x+1=0$ gir $x\approx -0,6$ og $x\approx 6,6$. Bare den positive har mening: ca. 6,6 meter.`,
        D`d) $h(5)=-6,25+7,5+1=2,25$ meter. Strålen går 25 cm over gjerdet.`,
        D`e) $\frac{3,25-1}{3}=0,75$. I gjennomsnitt øker høyden med 0,75 m for hver meter. Den stiger bratt først og flater ut mot toppen.`,
        D`f) For $x$ fra 0 til ca. 6,6. Etterpå er vannet på bakken. Vind og dråper som sprer seg, er ikke med i modellen.`] },
      { eks: D`**Kassa**`, f: graf({ x: [0, 8], y: [0, 100], b: 400, h: 200, steg: 1, vis: 1, stegY: 20, xnavn: "dm", ynavn: "dm²", f: [{ f: x => x * x + 128 / x, fra: 1.2, til: 8 }], punkt: [{ x: 4, y: 48, farge: "gronn" }] }), los: [
        D`a) 32 liter er 32 dm³. Bunn ganger høyde: $x^2\cdot h=32$, så $h=\frac{32}{x^2}$.`,
        D`b) Bunnen er $x^2$. Hver side er $x\cdot h=\frac{32}{x}$, og det er fire av dem: $S(x)=x^2+\frac{128}{x}$.`,
        D`c) 68, 51,7, 48, 50,6 og 57,3 dm².`,
        D`d) Tabellen og grafen har et bunnpunkt ved $x=4$. Da er høyden $\frac{32}{16}=2$ dm. Kassa er halvparten så høy som den er bred.`,
        D`e) Romdiagonalen: $d^2=4^2+4^2+2^2=36$, så $d=6$ dm.`,
        D`f) Når $x$ er nær null, blir kassa et høyt rør, og $\frac{128}{x}$ vokser over alle grenser. Når $x$ er stor, blir den et lavt brett, og $x^2$ tar over.`] },
      { eks: D`**Terningspillet**`, los: [
        D`a) Programmet går gjennom alle de 36 kombinasjonene av to terninger, legger sammen gevinstene og deler på 36. Det gir gevinsten per spill i gjennomsnitt.`,
        D`b) Summen 12 kan fås på én måte og summen 11 på to: $\frac{1\cdot 200+2\cdot 100}{36}=\frac{400}{36}\approx 11,11$ kroner.`,
        D`c) $300\cdot (20-11,11)\approx 2667$ kroner. Det virkelige tallet vil svinge noe rundt dette.`,
        D`d) Sjansen for gevinst er $\frac{3}{36}=\frac{1}{12}$. $1-(\frac{11}{12})^5\approx 0,35$.`,
        D`e) Prisen må være like stor som gevinsten i snitt, altså 11,11 kroner.`,
        D`f) Ett heldig spill sier lite. Spiller du 100 ganger, betaler du 2000 kroner og får igjen rundt 1100. Slik er alle pengespill laget, ellers hadde ingen drevet dem.`] },
      { eks: D`**Lyset i fjorden**`, los: [
        D`a) 20 % svakere gir vekstfaktoren 0,8: $L(x)=100\cdot 0,8^x$.`,
        D`b) $L(5)=100\cdot 0,8^5\approx 32,8$ %.`,
        D`c) Tegn $L(x)$ og linja $y=50$. De krysser ved $x\approx 3,1$ meter.`,
        D`d) $y=1$ gir $x\approx 20,6$, altså ca. 21 meter.`,
        D`e) $100\cdot v^{10}=1$ gir $v=\sqrt[10]{0,01}\approx 0,631$. Lyset blir ca. 37 % svakere per meter.`,
        D`f) En lineær modell med 20 prosentpoeng per meter ville gitt mørkt på 5 meter. I virkeligheten er en tredel av lyset igjen der. Hver meter vann stopper en fast *andel* av det som kommer inn.`] },
      { eks: D`**Klasseturen**, ett forslag`, los: [
        D`*Antakelser:* Alle familiene kan bidra med 200 kroner. Kaffesalg på en idrettskveld gir 2500 kroner etter utgifter. En bedrift betaler 9000 for en dugnad.`,
        D`*Inntekter:* $24\cdot 200=4800$, sju kvelder à 2500 er 17 500, og dugnaden er 9000. Til sammen 31 300 kroner. Det er 1300 mer enn målet.`,
        D`*Per måned:* Egenandel og én kveld i måned 1, én kveld i hver av månedene 2–5 og to i måned 6, dugnad i måned 3.`,
        D`*Hva hvis:* Blir kaffesalget 25 % lavere, mangler det 4375 kroner av inntekten, og de får 26 925. Da trengs to kvelder til, eller en billigere tur. Planen bør si hva de velger *før* det skjer.`] }
    ], oppg: [
      O(3, D`Rett ditt eget sett. Del feilene i tre grupper: *slurv*, *leste feil* og *kunne ikke*. Hvilken gruppe er størst? Hva gjør du med den?`, D`Åpen oppgave. Slurv: sett prøve på svaret. Lest feil: si spørsmålet med egne ord. Kunne ikke: bla tilbake til kapitlet, og ta to oppgaver til.`),
      O(4, D`Velg en oppgave du fikk til. Løs den på en annen måte. Hvilken lønner seg, og hvorfor?`, D`Åpen oppgave. For eksempel kan **Uttrykket** løses ved å gange ut eller ved å sette $(x+3)$ utenfor.`)
    ] },
/* ---------------------------------------------------------------- 10H */
  { navn: "Lønte det seg?", inn: [
      D`Lørdag 13. juni solgte de de tre siste syklene, til nedsatt pris. Onsdag 17. juni var det generalforsamling. De satt på omvendte dekk i et rom uten hyller. Malene la fram regnskapet.`,
      { f: `<div style="font-size:.88em;width:fit-content;max-width:100%;margin:auto">${ark([["Inntekter", ""], ["Solgte sykler", "24 100"], ["Reparasjoner", "18 600"], ["Sum", "=B2+B3"], ["Utgifter", ""], ["Sykler", "2000"], ["Verktøy", "3600"], ["Strøm", "4000"], ["Deler", "7620"], ["Plakater, gebyr", "520"], ["Sum", "=SUM(B6:B10)"], ["Overskudd", "=B4-B11"]], ["B4", "B11", "B12"])}</div>`, t: "Regnskapet for Runde to, fra september 2025 til juni 2026." },
      { eks: D`Regn ut B4, B11 og B12. I kassa lå det 28 160 kroner. Stemmer det?`, los: [
        D`B4 blir 42 700, og B11 blir 17 740. Overskuddet i B12 er $42\,700-17\,740=24\,960$ kroner.`,
        D`Ved starten kjøpte 32 personer andeler for 100 kroner, altså 3200. Lånet fra FAU ble betalt tilbake i desember.`,
        D`$3200+24\,960=28\,160$. Det stemmer på krona.`] },
      D`Så kom det andre arket, det som hadde hengt på døra. De hadde brukt 156 timer hver, til sammen 624. «24 960 delt på 624», sa Khalid og så opp. «Det er førti kroner i timen.»

      Ingen sa noe med det samme. Jesper hadde fått 160 i timen for å stå i en iskiosk sommeren før.

      Da la Oddveig ei slitt bok på det eneste bordet som var igjen. «Året 1984», sto det utenpå. Hun bladde fram til den siste siden. *Overskudd 28 320 kroner. Timer: 2400.*`,
      { eks: D`Hva tjente Oddveig per time det første året, og hva svarer det til i 2026? KPI var 30,4 i 1984 og 103,0 i mai 2026.`, los: [
        D`$28\,320:2400=11,80$ kroner per time.`,
        D`$11,80\cdot \frac{103,0}{30,4}\approx 40,0$ kroner i 2026-verdi.`] },
      D`«Akkurat det samme», sa Amira.

      «Ja», sa Oddveig. «Og jeg spurte meg om det lønte seg. Så satt jeg her og regnet, akkurat som dere. Svaret i boka er førti kroner. Men jeg ble i trettifire år.»

      ### Hva regnestykket ikke sier
      Hvis målet var mest mulig penger per time, lønte det seg *ikke*. Fire sommerjobber hadde gitt mer. Det er et ærlig svar, og det er riktig. Men det er svaret på *ett* spørsmål. Andre tall finnes også: 35 sykler som skulle vært kastet, triller igjen. 60 mennesker fikk noe reparert. Nummer 17 kom hjem til den som eide den. Fire personer kan skifte et kjede, føre et regnskap og si til en voksen kunde at prisen er feil. Hvor mye det er verdt, står ikke i noen celle.

      Matematikken kan ikke fortelle deg hva du skal bry deg om. Den kan fortelle deg *hva det koster*, og det er mye bedre å vite enn å gjette.`,
      { f: kurve([["", [[1, -6410], [2, 980], [3, 3440], [4, 4740], [5, 4580], [6, 4500], [7, 8350], [8, 15970], [9, 22000], [10, 24960]], "bla"]], { x: [0, 10], y: [-10000, 25000], steg: 1, stegY: 5000, b: 440, h: 185, prikk: true }), t: "Overskuddet hittil. Etter én måned så det dårlig ut. Etter seks sto det stille." },
      D`### Fire forslag
      Hva skulle de gjøre med pengene? Først fikk alle de 32 som hadde kjøpt andel, 100 kroner tilbake og 30 kroner i utbytte. Da var det igjen $28\,160-32\cdot 130=24\,000$. Det kom fire forslag: dele alt likt, gi alt til neste års tiendeklasse, dele etter antall reparasjoner eller kjøpe en stor grill til skolen. De stemte. Halvparten ble delt mellom dem, 3000 kroner på hver. Den andre halvparten gikk til en ny elevbedrift som kan begynne uten å låne. Navnet var allerede bestemt.

      Tirsdag 30. juni låste de døra for siste gang. Rommet var tomt. Amira hadde skrevet én linje med blyant på veggen der hyllene hadde stått. I juli ble veggen revet sammen med resten. Men alle fire visste hva det sto. Det var spørsmålet de hadde begynt med.`,
      { regel: D`1. Hva mener du med *lønner seg*? Penger, tid eller noe annet?
        2. Sammenliknet med hva?
        3. Hvor lenge? Hvor mange ganger?
        4. Hva har du regnet med, og hva har du utelatt?
        5. Hva må til for at svaret snur?`, navn: "Fem spørsmål til «Lønner det seg?»" }
    ], oppg: [
      O(1, D`Hvor mange prosent av inntektene kom fra reparasjoner, og hvor mange fra salg?`, D`$\frac{18\,600}{42\,700}\approx 43,6$ % og 56,4 %`),
      O(2, D`Hva ble gjennomsnittsprisen på de 35 solgte syklene? Hvorfor er den verken 400 eller 900?`, D`$24\,100:35\approx 689$ kr. Det er et gjennomsnitt av 14 barnesykler og 21 voksensykler, og de tre siste var satt ned.`),
      O(2, D`Hver av de fire fikk 3000 kr. Hvor mye ble det per time av deres egne 156 timer?`, D`Ca. 19 kr per time`),
      O(3, D`Regn med at hver time var verdt 160 kr, som i iskiosken. Hvor stort blir resultatet da? Hva forteller det tallet, og hva forteller det ikke?`, D`$24\,960-624\cdot 160=-74\,880$ kr. Det viser hva de gikk glipp av i lønn hvis alle hadde fått slike jobber i like mange timer. Det viser ikke hva de lærte, eller hva syklene var verdt for andre.`),
      O(3, D`Hvor mange timer måtte de ha spart for å komme opp i 60 kr timen med det samme overskuddet?`, D`$24\,960:60=416$ timer, altså 208 timer færre`),
      O(4, D`Overskuddet måned for måned var $-6410$, 7390, 2460, 1300, $-160$, $-80$, 3850, 7620, 6030 og 2960. Finn gjennomsnitt og median. Hvilket tall ville du brukt til å beskrive en vanlig måned?`, D`Gjennomsnitt 2496 kr. Median: $\frac{2460+2960}{2}=2710$ kr. Ingen av dem beskriver en vanlig måned godt, for vinter og vår er helt ulike. Si heller begge deler.`),
      O(4, D`Du skal drive den neste elevbedriften og har 12 000 kr å begynne med. Hvilke tre ting i regnskapet ville du undersøkt først for å få høyere timelønn? Begrunn med tall.`, D`For eksempel: Flere reparasjoner om våren (84 timer ga 18 600 kr, 221 kr per time før deler), høyere pris på barnesykler, og færre timer til det som ikke gir inntekt. 540 av de 624 timene var noe annet enn betalte reparasjoner.`),
      O(5, D`Skriv ditt eget svar på spørsmålet «Lønte det seg?» på omtrent en halv side. Bruk minst tre tall fra boka og de fem spørsmålene i regelen.`, D`Åpen oppgave. Et godt svar sier hva det mener med å lønne seg, sammenlikner med noe, og er tydelig på hva som ikke er regnet med.`, { bred: 1 })
    ] }
]);
}
