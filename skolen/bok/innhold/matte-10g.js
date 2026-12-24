/* Matte 10, kapittel 7: Modeller. Tegnesakene og tallene i rammen står i matte-10.js.
   Bremseprøven er oppdiktet, men passer med modellen s(v) = 0,28v + 0,008v² (ett sekund reaksjonstid, bremsing på omtrent 4,8 m/s²). Verdensrekordene på 100 m er 10,6 s (Donald Lippincott, 1912) og 9,58 s (Usain Bolt, 2009). */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar } = BOKER["matte-10"].hj;
// De fire stegene i modellering, i ring
const RING = () => { const q = [[110, 40, "Forstå", "Hva vil du vite?", "bla"], [330, 40, "Anta", "Hva tar du for gitt?", "gul"], [330, 140, "Regn", "tall og funksjon", "gronn"], [110, 140, "Sjekk", "Kan det stemme?", "oransje"]]; return svg(440, 184, q.map(([x, y, a, b, f]) => R(x - 88, y - 32, 176, 64, f, { o: .4, r: 8 }) + tx(x, y - 2, a, { s: 19 }) + tx(x, y + 20, b, { s: 15, v: 500 })).join("") + L(200, 40, 238, 40, { b: 3, pil: true }) + L(330, 74, 330, 104, { b: 3, pil: true }) + L(240, 140, 202, 140, { b: 3, pil: true }) + L(110, 106, 110, 76, { b: 3, pil: true }), "Fire ruter i ring: forstå, anta, regn og sjekk, og tilbake til forstå", 460); };
const BREMS = [[10, .9], [15, 1.7], [20, 3.3], [25, 4.9], [30, 7.4]];
BOKER["matte-10"].mer = [...(BOKER["matte-10"].mer || []), () => [
{ navn: "Modeller", laer: [
    "Gjøre overslag når du ikke har alle opplysningene",
    "Skrive ned antakelser og bruke dem",
    "Lage en funksjon som passer til målinger",
    "Forklare hvor en modell gjelder, og hvor den slutter å gjelde",
    "Presentere en modell slik at andre kan kontrollere den"],
  inn: [D`April ble den beste måneden. 14 reparasjoner og sju solgte sykler ga et overskudd på 7620 kroner på fire uker. Telefonen ringte, og Malene begynte å drømme høyt. «Hva om vi fortsetter neste år? Finnes det nok sykler?»

    Det var et godt spørsmål uten noe sted å slå opp svaret. Ingen har telt alle ubrukte sykler i Hauksund. Likevel går det an å finne ut omtrent hvor mange det må være, på fem minutter og uten å reise seg fra stolen. Du må bare være ærlig om hva du *gjetter*.`],
  del: [
/* ---------------------------------------------------------------- 7A */
  { navn: "Overslag", ferd: ["m10-overslag"], antall: [1, 1, 0, 0, 0], inn: [
      D`Et **overslag** er en rask utregning med runde tall. Du bruker det når nøyaktige tall mangler, når du ikke trenger dem, og når du vil kontrollere et svar.

      ### Når tallene mangler
      Kunsten er å dele et umulig spørsmål opp i små spørsmål du *kan* svare omtrent på. Hvor mange ubrukte sykler finnes i Hauksund? Det er 4200 innbyggere. Bor det litt over to personer i hver husholdning, er det omtrent 2000 husholdninger. Hvor mange sykler står ubrukt i boden hos folk du kjenner? Noen har ingen, noen har fire. Si 1,5 i snitt.

      $$2000\cdot 1,5=3000$$

      Omtrent 3000 sykler. Er det 2100 eller 4500 i virkeligheten? Det vet vi ikke. Men det er ikke 30, og det er ikke 300 000. Runde to brukte 40. Det finnes altså nok sykler til mange elevbedrifter.`,
      { eks: D`Kontroller overslaget på en helt annen måte.`, los: [
        D`Tenk på personer i stedet for hus. Mange får ny sykkel tre–fire ganger før de er voksne, og de fleste gamle blir gitt bort eller kastet.`,
        D`Anta at halvparten av innbyggerne har én sykkel de ikke bruker: $4200\cdot 0,5=2100$.`,
        D`De to svarene, 3000 og 2100, har samme størrelse. Det gjør at vi stoler mer på dem. Hadde det ene vært 200 og det andre 20 000, måtte vi lett etter en feil i antakelsene.`] },
      D`Slike oppgaver kalles ofte *Fermi-oppgaver* etter fysikeren Enrico Fermi, som var kjent for å gjøre gode overslag med lite informasjon. Skriv alltid ned antakelsene. Da kan andre si «jeg tror det er 2 per hus, ikke 1,5» i stedet for bare «det tror jeg ikke på».

      ### Hvor mye kan det være feil?
      Lag to overslag til, ett lavt og ett høyt. Med 1800 husholdninger og 0,5 sykkel blir det 900. Med 2100 husholdninger og 2,5 sykler blir det 5250. Vi kan ganske trygt si *mellom 900 og 5000, og mest trolig rundt 3000*. Et svar med en slik ramme rundt seg er mer til å stole på enn et nøyaktig tall uten.`,
      { f: linje(0, 6000, { steg: 1000, alt: "Tallinje med et lavt overslag på 900, det beste på 3000 og et høyt på 5250", merk: [[900, "oransje", "lavt"], [3000, "rod", "beste overslag"], [5250, "oransje", "høyt"]] }), t: "Et overslag er ofte et område, ikke ett tall." },
      D`### Når du skal kontrollere
      Regn med ett eller to sifre før du slår inn tallene. $38,6\cdot 214$ er omtrent $40\cdot 200=8000$. Viser kalkulatoren 826,04, har du satt et komma feil. Runder du det ene tallet *opp* og det andre *ned* når du ganger, blir feilen som regel liten. Når du deler, bør du runde begge samme vei: $\frac{5870}{31}\approx \frac{6000}{30}=200$.

      Tenk også på enhetene. Går du 5 km i timen, er det rundt 1,4 meter i sekundet. En dør er 2 meter, en kopp er 2 desiliter, og et klasserom er rundt 60 kvadratmeter. Kan du noen slike tall utenat, ser du med en gang når et svar er umulig.`,
      { feil: D`Overslaget ble «ca. 3127 sykler».`, rett: D`Et overslag fra usikre tall kan ikke ha fire sikre sifre. Skriv «omtrent 3000». Regn gjerne med mer underveis, men rund av svaret til like god nøyaktighet som den dårligste opplysningen.` },
      { regel: D`1. Del spørsmålet opp i deler du kan anslå.
        2. Skriv ned antakelsene.
        3. Regn med runde tall.
        4. Lag et lavt og et høyt overslag, eller kontroller på en annen måte.
        5. Rund av svaret, og si hvor sikkert det er.`, navn: "Når lønner det seg å gjette? Når gjettingen er ærlig." }
    ], oppg: [
      O(1, D`Gjør et overslag i hodet: a) $19,8\cdot 5,1$ b) $\frac{4120}{79}$ c) $0,48\cdot 612$ d) 21 % av 7950`, D`a) ca. 100 b) ca. 50 c) ca. 300 d) ca. 1600`),
      O(2, D`Kalkulatoren viser 14 761 for $48,7\cdot 303,1$ og 1,94 for $\frac{970,2}{50,1}$. Hvilket av svarene er feil?`, D`$50\cdot 300=15\,000$, så det første er rimelig. $1000:50=20$, så det andre har feil komma: 19,4.`),
      O(2, D`Omtrent hvor mange liter vann bruker en person til dusjing på et år? Skriv ned antakelsene dine.`, D`For eksempel 8 L per minutt, 7 minutter og 300 dusjer: rundt 17 000 L.`),
      O(3, D`Hvor mange sider leser en klasse med 25 elever på skolen i løpet av et år? Lag et lavt, et middels og et høyt overslag.`, D`For eksempel 5, 10 og 20 sider per dag i 190 dager: ca. 24 000, 48 000 og 95 000 sider.`),
      O(3, D`Rommet der syklene sto, er 9 m x 12 m. En sykkel er 1,8 m lang og 0,6 m bred. Hvor mange får plass hvis du må kunne gå mellom dem? Hvorfor er ikke $108:1,08=100$ svaret?`, D`Omtrent 40 til 60. Regnestykket krever at syklene fyller gulvet helt uten ganger. Med en 1 m bred gang for hver rad går omtrent halvparten av plassen bort.`),
      O(4, D`En avis skriver at nordmenn kaster 400 millioner engangskopper i året. Er det rimelig? Bruk at det bor omtrent 5,6 millioner mennesker i Norge.`, D`$400:5,6\approx 71$ kopper per person i året, litt over én i uka i snitt, også for barn og gamle. Det er mulig, men høyt. Du bør finne kilden.`),
      O(4, D`$a$ er 20 % for stor og $b$ er 20 % for liten. Hvor mange prosent feil blir $a\cdot b$? Hva hvis begge er 20 % for store?`, D`$1,2\cdot 0,8=0,96$: 4 % for lite. $1,2\cdot 1,2=1,44$: 44 % for mye. Feil i samme retning vokser.`),
      O(5, D`Lag en egen Fermi-oppgave fra hjemstedet ditt. Løs den på to ulike måter, og sammenlikn svarene.`, D`Åpen oppgave. Eksempler: Hvor mange postkasser finnes det? Hvor mange liter melk drikkes på skolen i året? Svarene bør ha samme størrelsesorden (høyst omtrent tre ganger forskjell).`),
      O(5, D`Hvor lang tid ville det tatt å telle høyt til én million? Er det mer eller mindre enn en sommerferie?`, D`De fleste tallene har seks sifre og tar 3–4 sekunder å si. 3,5 millioner sekunder er ca. 970 timer. Teller du 8 timer om dagen, tar det rundt 120 dager. Mer enn en sommerferie på 8 uker.`)
    ] },
/* ---------------------------------------------------------------- 7B */
  { navn: "Lag en modell", ferd: ["m10-modeller"], antall: [1, 1, 0, 1, 1], inn: [
      D`En **matematisk modell** er en forenklet beskrivelse av noe virkelig, skrevet med tall, formler eller grafer. Et kart er også en modell. Det viser veiene, men ikke gjerdene, og nettopp derfor er det nyttig. Ordet *modell* har du brukt flere ganger alt: prisen på en sykkel, tiden til Vika og verdien etter noen år.

      Når du lager en modell, går du vanligvis i ring:`,
      { f: RING(), t: "Passer ikke svaret, går du en runde til med andre antakelser." },
      D`### Fra målinger til funksjon
      Før en sykkel ble solgt, prøvde de bremsene. De hadde satt opp kjegler på den stengte tomta, og Khalid bremset fra ulike hastigheter med hjelm på. Slik ble **bremselengden**:`,
      { tab: [["Fart (km/t)", "10", "15", "20", "25", "30"], ["Bremselengde (m)", "0,9", "1,7", "3,3", "4,9", "7,4"]] },
      { eks: D`Finn en funksjon som passer til målingene.`, f: graf({ x: [0, 40], y: [0, 14], b: 420, h: 270, steg: 5, vis: 2, stegY: 2, xnavn: "km/t", ynavn: "m", f: [{ f: x => .008 * x * x, navn: "0,008v²", navnX: 34, ved: 1 }], punkt: BREMS.map(([x, y]) => ({ x, y, farge: "rod" })) }), los: [
        D`*Type:* Når farten dobles fra 10 til 20, blir lengden mer enn dobbelt så stor: $\frac{3,3}{0,9}\approx 3,7$. Fra 15 til 30: $\frac{7,4}{1,7}\approx 4,4$. Det er rundt *fire* ganger. Det tyder på at farten er opphøyd i 2: $b(v)=k\cdot v^2$.`,
        D`*Tallet k:* Del hver lengde på $v^2$: $\frac{0,9}{100}=0,009$, og så 0,0076, 0,0083, 0,0078 og 0,0082. Gjennomsnittet er omtrent 0,008.`,
        D`*Modellen:* $b(v)=0,008v^2$. Punktene ligger tett på kurven, men ikke nøyaktig.`,
        D`*Bruk:* I 35 km/t blir det $0,008\cdot 1225=9,8$ meter.`] },
      D`Hvorfor ligger ikke punktene *på* kurven? Målinger har alltid små feil. Du begynner ikke å bremse akkurat ved kjeglen, og speedometeret viser hele tall. En modell skal ikke gå gjennom alle punktene. Den skal vise *mønsteret* bak dem.

      ### Med et digitalt verktøy
      Et graftegneprogram eller et regneark kan finne funksjonen som ligger nærmest punktene. Det heter **regresjon**. Du skriver inn målingene, velger funksjonstype og får uttrykket. Programmet finner alltid *et* svar, også når typen er feil. Derfor må du velge typen selv, med en grunn. Spør: Hvordan *burde* det være? Med null fart skal bremselengden være null. En rett linje gjennom disse punktene krysser $x$-aksen ved omtrent 9 km/t, og sier dermed at du kan stoppe på mindre enn null meter hvis du sykler sakte nok.`,
      { eks: D`Et dekk hadde 4,0 bar trykk. Etter én, to og tre uker var det 3,6, 3,2 og 2,9 bar. Lag en modell. Når bør dekket pumpes hvis det trengs minst 2,5 bar?`, los: [
        D`Forskjellene er 0,4, 0,4 og 0,3. Forholdene er 0,90, 0,89 og 0,91. Begge kan passe.`,
        D`*Begrunnelse:* Jo høyere trykk, desto mer luft presses ut. Når trykket synker, går det saktere. Det taler for en eksponentiell modell: $T(x)=4,0\cdot 0,9^x$.`,
        D`$T(4)\approx 2,62$ og $T(5)\approx 2,36$. Pump etter fire uker.`,
        D`Den lineære modellen $4,0-0,37x$ gir også omtrent fire uker. På kort sikt betyr valget lite. Etter ett år gir den lineære et umulig, negativt trykk.`] },
      { regel: D`1. Bestem hva du vil finne ut, og hva $x$ og $y$ er, med enhet.
        2. Velg funksjonstype ut fra *hva som skjer*, og kontroller med målingene.
        3. Finn tallene i funksjonen: fra to punkter, som gjennomsnitt eller med regresjon.
        4. Prøv modellen på en måling du *ikke* brukte.
        5. Skriv hvor den gjelder.`, navn: "Å lage en modell" }
    ], oppg: [
      O(1, D`Hva er $x$ og $y$, og hvilken type modell passer? a) Prisen på en taxitur b) Trykket i en fotball som lekker litt hele tiden c) Tiden det tar å fylle et basseng med flere like slanger`, D`a) km og kr: lineær b) tid og trykk: eksponentiell c) antall slanger og timer: brøk`),
      O(2, D`En plante er 6, 11, 16 og 21 cm etter 1, 2, 3 og 4 uker. Lag en modell, og finn høyden etter 6 uker.`, D`$h(x)=5x+1$, og $h(6)=31$ cm`),
      O(2, D`Bruk $b(v)=0,008v^2$. Hvor langt bremser du fra 18 km/t og fra 36 km/t? Hvor mange ganger så langt?`, D`2,6 m og 10,4 m: fire ganger`),
      O(3, D`Hele stopplengden er reaksjonslengden pluss bremselengden: $s(v)=0,28v+0,008v^2$. Hvorfor er reaksjonslengden $0,28v$ når du bruker ett sekund på å reagere?`, D`1 km/t er $\frac{1000}{3600}\approx 0,28$ m/s. På ett sekund kommer du altså 0,28 m for hver km/t.`),
      O(3, D`I $s(v)=0,28v+0,008v^2$ er reaksjonstiden ett sekund. Reagerer du på 2 sekunder fordi du ser på telefonen, hva blir den nye formelen? Hvor mye lengre er stopplengden i 25 km/t?`, D`$0,56v+0,008v^2$. $0,28\cdot 25=7$ m lengre: 19 m i stedet for 12 m.`),
      O(4, D`Mål diameteren og omkretsen på minst fem runde ting. Lag en modell for omkretsen, og finn tallet foran $x$. Hvor nær $\pi$ kom du? Hvor mange prosent er avviket?`, D`Åpen oppgave. Med målebånd kommer de fleste mellom 3,0 og 3,3. For 3,2 er avviket $\frac{3,2-3,142}{3,142}\approx 1,8$ %.`),
      O(4, D`En kopp te er 84, 71, 61 og 53 °C etter 0, 5, 10 og 15 minutter i et rom på 21 °C. Trekk fra 21, og undersøk om resten er eksponentiell. Skriv en modell.`, D`63, 50, 40 og 32. Forholdene er 0,79, 0,80 og 0,80 per 5 minutter. $T(x)=21+63\cdot 0,8^{x:5}$, der $x$ er minutter. Etter 30 minutter: ca. 37,5 °C.`),
      O(5, D`Slipp en ball fra ulike høyder, og mål hvor høyt den spretter. Lag en modell. Bruk den til å finne hvor mange sprett det går før den spretter lavere enn 10 cm fra 1,5 meter.`, D`Åpen oppgave. Spretthøyden er omtrent $k\cdot h$. Med $k=0,7$: $150\cdot 0,7^n<10$ gir $n=8$ ($0,7^7\approx 0,082$ gir 12,4 cm, og $0,7^8\approx 0,058$ gir 8,6 cm).`)
    ] },
/* ---------------------------------------------------------------- 7C */
  { navn: "Hvor lenge gjelder den?", inn: [
      D`Ved slutten av april satte Jesper opp tallene for reparasjonene: 2 i februar, 8 i mars og 14 i april. Det var seks flere hver måned.`,
      { eks: D`Lag modellen til Jesper, og bruk den for mai, juni og desember. La $m$ være nummeret på måneden.`, los: [
        D`Økningen er 6 per måned: $J(m)=6m+b$. $J(2)=2$ gir $b=-10$, så $J(m)=6m-10$.`,
        D`Den stemmer *nøyaktig* med alle tre: $6\cdot 3-10=8$ og $6\cdot 4-10=14$.`,
        D`Mai: 20. Juni: 26. Desember: 62.`] },
      D`I mai kom det 11, og i juni 6. Modellen stemte perfekt med fortiden og bommet på framtiden. Hvorfor?`,
      { f: kurve([["modell", [[1, -4], [2, 2], [3, 8], [4, 14], [5, 20], [6, 26]], "oransje"], ["virkelig", [[1, 1], [2, 2], [3, 8], [4, 14], [5, 11], [6, 6]], "bla"]], { x: [1, 6], y: [-5, 30], steg: 1, stegY: 5, b: 430, h: 270, prikk: true }), t: "Antall reparasjoner per måned i 2026, fra januar (1) til juni (6)." },
      D`Folk gjør sykkelen klar *én* gang, om våren. Når den er i orden, kommer de ikke tilbake. Modellen fanget opp veksten, men ikke årsaken til den. Den gir dessuten minus fire reparasjoner i januar. Der var det altså et tegn på at noe var galt, hvis Jesper hadde sett bakover også.

      ### Innenfor og utenfor
      Regner du ut en verdi *mellom* målingene dine, kalles det **interpolasjon**. Det er som regel ganske trygt. Regner du ut en verdi *utenfor*, kalles det **ekstrapolasjon**. Da antar du at mønsteret fortsetter, og det må du ha en grunn til å tro.`,
      { eks: D`I 1912 var verdensrekorden på 100 meter for menn 10,6 sekunder. I 2009 ble den 9,58. Lag en lineær modell, og finn når rekorden blir 0 sekunder.`, los: [
        D`Endring per år: $\frac{9,58-10,6}{2009-1912}=\frac{-1,02}{97}\approx -0,0105$ sekunder.`,
        D`Fra 2009 trengs det $\frac{9,58}{0,0105}\approx 910$ år til: rundt år 2920.`,
        D`Da ville løperen vært framme i samme øyeblikk som starten gikk. Regningen er riktig, men modellen kan ikke brukes så langt fram. Det finnes en grense for hvor fort et menneske kan løpe, og en modell med en slik grense må ha en annen form.`] },
      D`### Fire grunner til at modeller svikter
      1. *Du er utenfor målingene.* Reparasjonene i desember.
      2. *Noe endrer seg.* En ny konkurrent, en regnfull sommer, en ny lov.
      3. *Antakelsen var for enkel.* Ingen reparasjon tar akkurat 1,4 timer.
      4. *Dataene var skjeve eller for få.* De spurte bare folk som alt var innom verkstedet.

      At en modell svikter ett sted, betyr ikke at den er ubrukelig. $b(v)=0,008v^2$ er god for sykler i 10 til 30 km/t på tørr asfalt. Den er ubrukelig på is. En god modell kommer derfor med en bruksanvisning: *gjelder for …, når …*

      ### Hvor godt treffer den?
      Regn ut avviket i prosent av den *virkelige* verdien. I mai bommet Jesper med $\frac{20-11}{11}\approx 82$ %. Skal du velge mellom to modeller, kan du regne ut avviket for hvert punkt, legge sammen størrelsene og velge den med minst sum. Er de nesten like gode, bør du velge den enkleste.`,
      { regel: D`Tre spørsmål til enhver modell, også dem du møter i nyhetene:
        - *Hva bygger den på?* Hvor mange målinger, og fra hvor?
        - *Hva tar den for gitt?*
        - *Hvor langt utenfor målingene brukes den?*`, navn: "Når lønner det seg å stole på en modell?" },
      { feil: D`Modellen gikk gjennom alle punktene, så den må være riktig.`, rett: D`Gjennom tre punkter kan du alltid tegne en kurve som passer perfekt. Prøven er om den treffer det *neste* punktet, det du ikke brukte til å lage den.` }
    ], oppg: [
      O(1, D`Målingene er gjort for $x$ fra 5 til 40. Er dette interpolasjon eller ekstrapolasjon? a) $x=22$ b) $x=60$ c) $x=0$`, D`a) interpolasjon b) og c) ekstrapolasjon`),
      O(1, D`Et stearinlys følger $h(x)=20-1,5x$ cm. For hvilke $x$ gjelder modellen?`, D`$0\le x\le 13,3$ timer. Etterpå blir høyden negativ.`),
      O(2, D`Mange babyer har doblet fødselsvekten etter omtrent 4 måneder. Bruk modellen $3,5\cdot 2^{x:4}$ kg etter $x$ måneder. Hva veier barnet etter 2 år? Hva er feil?`, D`$3,5\cdot 2^6=224$ kg. Veksten er rask i starten og blir langsommere. Modellen gjelder bare de første månedene.`),
      O(2, D`En modell ga 240 besøkende, og det kom 300. Hvor mange prosent bommet den med?`, D`$\frac{60}{300}=20$ % for lavt`),
      O(3, D`To modeller for tallene $x=1$, 2, 3 og $y=4$, 9, 13: A er $y=5x-1$, og B er $y=4x+1$. Finn avvikene for hvert punkt og summen av størrelsene. Hvilken er best?`, D`A: 4, 9, 14: avvik 0, 0, 1. Sum 1. B: 5, 9, 13: avvik 1, 0, 0. Sum 1. Like gode her. Du trenger en ny måling for å velge.`),
      O(3, D`En nettavis skriver: «Fortsetter det slik, er skogen borte om 12 år.» Hvilke to spørsmål vil du stille?`, D`For eksempel: Hvor mange år bygger tallene på? Er det regnet med samme antall trær hvert år eller samme prosent? Vokser det opp ny skog?`),
      O(4, D`Rekorden på 100 m for menn følger $r(x)=9,4+1,2\cdot 0,98^x$, der $x$ er år etter 1912. Regn ut for 1912, 2009 og 2100. Hvilken egenskap gjør den mer rimelig enn en rett linje?`, D`10,6, ca. 9,57 og ca. 9,43 s. Den synker saktere og saktere og kommer aldri under 9,4 s, for $1,2\cdot 0,98^x$ nærmer seg null.`),
      O(4, D`Lag en bedre modell for reparasjonene enn Jesper gjorde. Du kan dele året i to deler. Hvor gjelder hver del?`, D`For eksempel $6m-10$ fra februar til april og $26-3m$ omtrent fra april til juni (14, 11, 8). Den siste gir 8 i juni mot 6 i virkeligheten.`),
      O(5, D`Finn en graf i nyhetene som viser noe om framtiden, for eksempel folketall, temperatur eller strømpriser. Hvor slutter målingene, og hvor begynner modellen? Er usikkerheten tegnet inn?`, D`Åpen oppgave. Usikkerhet vises ofte som et felt som blir bredere utover, eller som flere linjer med ulike antakelser.`)
    ] },
/* ---------------------------------------------------------------- 7D */
  { navn: "Test deg selv", inn: [
      D`De måtte også tenke på slutten. Bygget skulle være tomt tirsdag 30. juni. Hyller, dekk, skrap, benker og verktøy måtte ut, og faren til Khalid kunne låne en varebil. Hvor mange turer ble det? Ingen hadde lyst til å finne det ut den siste kvelden.

      Her finnes det ingen formel i boka å slå opp. De måtte lage den selv, og det begynner med å bestemme hva som er viktig nok til å være med. Fargen på hyllene betyr ingenting. Størrelsen på bilen betyr mye.`,
      { eks: D`Lasterommet er 2,4 m langt, 1,2 m bredt og 0,8 m høyt. De regnet med omtrent 28 m³ som skulle bort. Gjenbruksstasjonen ligger 3 km unna. Lag en modell for hvor lang tid det tar.`, los: [
        D`*Forstå:* Vi trenger antall turer og tiden per tur.`,
        D`*Anta:* Lasten fyller bare 70 % av rommet, for ingenting passer nøyaktig. En tur tar 25 minutter: 10 til kjøring og 15 til å laste og tømme.`,
        D`*Regn:* $2,4\cdot 1,2\cdot 0,8\approx 2,3$ m³, og $2,3\cdot 0,70\approx 1,6$ m³ per tur. $28:1,6=17,5$, altså 18 turer. $18\cdot 25=450$ minutter, eller 7,5 timer.`,
        D`*Sjekk:* Nesten åtte timer uten pause er lite trolig på én kveld. Fyller de bare 50 %, blir det 25 turer og over ti timer. De satte av to lørdager i mai.`] },
      D`### Slik presenterer du en modell
      En modell er til for andre. Når du legger den fram, muntlig eller skriftlig, bør mottakeren få svar på fire ting: Hva ville du vite? Hva antok du? Hva fant du? Hvor sikkert er det? Bruk helst én figur og høyst to tall. Resten kan stå i et vedlegg.`,
      { tab: [["Et middels svar", "Et bedre svar"], ["«Det tar 7,5 timer.»", "«Vi regner med 7 til 10 timer og setter av to dager.»"], ["«Vi antok litt av hvert.»", "«Den viktigste antakelsen er at bilen blir 70 % full.»"], ["«Regnestykket er riktig.»", "«Blir den bare halvfull, trengs sju turer til.»"]], t: "Begge har regnet riktig. Bare den ene er til å planlegge etter." },
      D`Forskjellen er ikke mer matematikk. Den andre forteller hva svaret avhenger av. Da vet de som skal bære hyllene, hva de må passe på: å laste godt.

      Dette bør du kunne før du går videre:
      - gjøre et overslag med antakelser du kan begrunne
      - velge funksjonstype og finne tallene i den
      - skille mellom interpolasjon og ekstrapolasjon
      - finne avviket mellom modell og virkelighet i prosent
      - si hvor en modell gjelder, og hvorfor den slutter å gjelde`
    ], oppg: [
      O(1, D`Et overslag viser at en tur tar 3 timer. Den tok 3 timer og 45 minutter. Hvor mange prosent bommet overslaget med?`, D`$\frac{45}{225}=20$ % for lavt`),
      O(1, D`Hvilken funksjonstype passer? a) Et tau blir 4 cm kortere for hver knute. b) Arealet av en kvadratisk duk med side $x$. c) Et rykte sprer seg slik at dobbelt så mange kjenner det hver dag.`, D`a) lineær b) andregrad c) eksponentiell`),
      O(2, D`En kopieringsmaskin skriver 38 ark i minuttet. Omtrent hvor lang tid tar det å kopiere en bok på 190 sider til 24 elever med to sider per ark?`, D`$95\cdot 24=2280$ ark, og $2280:38=60$ minutter. Legg til tid for papirbytte.`),
      O(3, D`Målingene er $x=2$, 4, 6 og $y=11,8$, 24,3, 35,9. Finn $k$ i modellen $y=kx$, og bruk den for $x=10$.`, D`Forholdene er 5,9, 6,08 og 5,98. $k\approx 6$, og $y(10)\approx 60$.`),
      O(3, D`Folketallet i en bygd var 1500 i 2010 og 1350 i 2020. Lag en lineær og en eksponentiell modell. Hva sier de om 2030 og 2100? Hvilken er mest rimelig langt fram?`, D`Lineær: 1200 og 150. Eksponentiell, 0,9 per tiår: 1215 og ca. 581. Etter 100 år til er den lineære negativ. Begge er usikre så langt fram.`),
      O(4, D`En kø er 40 personer lang. Hver kunde bruker 1,5 minutter, og det kommer én ny hvert 2. minutt. Lag en modell for lengden etter $t$ minutter. Når er køen borte?`, D`$L(t)=40-\frac{t}{1,5}+\frac{t}{2}=40-\frac{t}{6}$. Etter 240 minutter, altså 4 timer.`),
      O(4, D`Skriv om setningen slik at den blir ærlig: «Vi tjener 91 440 kroner neste år, for i april tjente vi 7620.»`, D`$12\cdot 7620=91\,440$. For eksempel: «I april tjente vi 7620 kr, men april er høysesong. Av de åtte månedene hittil var fire bedre enn 2000 kr, så vi venter langt mindre enn tolv ganger april.»`),
      O(5, D`Lag en modell for noe du selv vil vite, for eksempel hvor mange timer du bruker på skjerm, lekser eller trening på et år. Presenter den med de fire stegene, og la en annen finne den svakeste antakelsen.`, D`Åpen oppgave. En god modell har tydelige antakelser, et svar med riktig enhet og en setning om hvor den gjelder.`)
    ] }
  ],
  sam: [
    D`Et overslag deler et vanskelig spørsmål opp i enkle. Skriv ned antakelsene, og oppgi svaret med få sifre.`,
    D`En modell er en forenkling. Forstå, anta, regn og sjekk, og gå gjerne en runde til.`,
    D`Velg funksjonstype ut fra hva som skjer, ikke bare ut fra hva som ligger nærmest punktene.`,
    D`Mellom målingene er en modell ofte god. Utenfor må du ha en grunn til å stole på den.`,
    D`Fortell alltid hva modellen bygger på, og hvor den gjelder.`],
  samf: RING() }
]];
}
