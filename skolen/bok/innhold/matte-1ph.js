/* Matematikk 1P, kapittel 8: Matematikk der du bor. */
{
const { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, ferge, bolger, PREMISS, premisser } = BOKER["matte-1p"].hj;
BOKER["matte-1p"].mer = [...(BOKER["matte-1p"].mer || []), () => [
{ navn: "Matematikk der du bor", laer: [
    "Lese en sak i lokalavisa og finne det som mangler",
    "Avsløre diagrammer som lurer",
    "Lese et kommunebudsjett og regne ut eiendomsskatt",
    "Bruke rutetabeller og regler for bygging",
    "Planlegge, gjennomføre og presentere et modelleringsprosjekt",
    "Vurdere ditt eget arbeid"],
  inn: [D`Brevet tok ti minutter å skrive og åtte dager å sende. Tirsdag 5. mai sto det i Ytreposten. Klokka sju om morgenen ringte Oddvar til Ylva. «Den som retter seg selv, taper», sa han, og la på.

    Dagen etter kom det en e-post fra fylket. Den var fra Berit Aune, og den begynte slik: «Jeg leste innlegget deres på bussen.»`,
    D`Matematikken i denne boka er laget for å brukes der du bor. Kommunen bestemmer over skoler, veier og vann, og fylket over ferjer og busser. Avgjørelsene bygger på tall, og tallene er åpne for alle. I dette kapittelet leser du dem slik de faktisk ser ut, og du lærer å lage et eget prosjekt fra start til slutt.`],
  del: [
/* ---------------------------------------------------------------- 8A */
  { navn: "Tall i lokalavisa", ferd: ["m11p-lokalt"], antall: [0, 1, 1, 0, 1], inn: [
      D`En sak i lokalavisa har sjelden overskriften «Matematikk». Likevel er den full av regnestykker, og noen av dem er gale. Her er en sak slik den kunne ha stått. Les den én gang uten å regne.`,
      { les: "Slukker lyset for å spare", av: "Ytreposten (oppdiktet sak)", tekst: D`Kommunen vil slukke gatelysene fra klokka ett til seks hver natt. «Vi har 1 240 lyspunkter på 70 watt hver, så her er det mye å hente», sier kommunedirektøren.

        Med en strømpris på 1,20 kr per kWh sparer kommunen 190 000 kroner i året. «Det er en halv lærer», sier kommunedirektøren. Kommunen har 9 400 innbyggere.

        Foreldreutvalget er skeptisk. De viser til at antall ulykker i mørket er doblet på to år.` },
      { regel: D`1. **Hva er spørsmålet?** Finn det saken egentlig handler om.
        2. **Marker tallene**, og skriv hva hvert av dem betyr, med enhet.
        3. **Kontroller** det som kan kontrolleres.
        4. **Regn om** til noe du kan se for deg: per person, per dag eller i prosent.
        5. **Hva mangler?** Hvem har laget tallene, og hva vil de?`, navn: "Å lese en sak med tall" },
      { eks: D`Stemmer det at kommunen sparer 190 000 kr? Er det en halv lærer?`, navn: "Kontroll av saken", los: [
        D`Effekten til alle lysene: $1\,240\cdot 0,07=86,8$ kW.`,
        D`De slukkes 5 timer hver natt: $86,8\cdot 5\cdot 365=158\,410$ kWh i året.`,
        D`$158\,410\cdot 1,20\approx 190\,000$ kr. Det stemmer, når vi går ut fra at lysene ellers ville ha brent hver natt, også i juni.`,
        D`En lærer koster med pensjon og avgifter kanskje rundt 900 000 kr i året. 190 000 er omtrent en *femdel* av det, ikke en halv.`,
        D`Per innbygger er det $\frac{190\,000}{9\,400}\approx 20$ kr i året.`] },
      { f: stang([{ navn: "spart", d: [[190, "190 000", "gronn"]] }, { navn: "halv lærer", d: [[450, "450 000 kr", "oransje"]] }], { b: 440, hele: 470 }), t: "Sammenlikningen i avisa, tegnet i riktig størrelse." },
      D`Regnestykket var altså riktig, men sammenlikningen var gal. Det er vanlig. Folk er nøye med tallene og litt mindre nøye med det de sammenlikner med.

      Hva med ulykkene? «Doblet på to år» kan være fra én til to, eller fra femti til hundre. Prosent og «doblet» sier ingenting om hvor mange det er. Og hvor mange av dem skjedde mellom ett og seks om natta, der det var gatelys? Vi vet det ikke, og da må vi spørre.`,
      { feil: D`Antall ulykker er doblet, så veien er blitt dobbelt så farlig.`, rett: D`Med små tall kan slikt skje ved en tilfeldighet. Går det fra én ulykke til to, sier det nesten ingenting. Du trenger tall for mange år, og helst for hvor mange som ferdes der.` },
      D`### Å rette seg selv
      Et leserinnlegg er også en sak med tall. Dette sto i Ytreposten 5. mai:`,
      { les: "Vi tok feil", tekst: D`I november hengte vi opp en plakat der det sto at 67 000 mennesker bruker ferja. Det samme sto i brosjyren vår i januar. Det er feil. 67 000 er antall *reiser*. En pendler er telt over 400 ganger.

        Hvor mange mennesker det er, vet vi ikke. Vi anslår at det er et sted mellom 4 000 og 12 000.

        I brosjyren sto det også at øya taper 11,9 millioner i året. Da gikk vi ut fra at alle 140 husholdninger kjøper en bil til. Nå har vi spurt alle. 51 sa ja. Da blir tallet 6,4.

        Vi mener fortsatt at Lomvær trenger ei ferje som tar biler. Men det må ikke bygge på feil tall. Regnearket vårt ligger på nettsida til avisa. Finner du flere feil, vil vi gjerne vite det.

        Ylva, Brage, Samira og Torjus` },
      { tenk: D`Hva er det brevet gjør som gjør det lettere å stole på dem, enda det handler om at de tok feil?`, svar: D`Det sier hva som var galt, hva som er riktig, og hvorfor det ble feil. Det sier hva de ikke vet, og gir et område. Det retter også et tall ingen hadde klaget på. Og det lar andre kontrollere resten.` }
    ], oppg: [
      O(1, D`En kommune med 5 200 innbyggere bruker 1,3 millioner kr på snørydding i året. Hvor mye er det per innbygger?`, D`$\frac{1\,300\,000}{5\,200}=250$ kr.`),
      O(2, D`«Kinoen hadde 18 720 besøkende i fjor, 4 % flere enn året før.» Hvor mange var det året før?`, D`$\frac{18\,720}{1,04}=18\,000$.`),
      O(3, D`«Hver fjerde bil kjørte for fort», står det etter en kontroll der 212 biler passerte. Hvor mange var det omtrent? Avisa skriver også at tolv mistet førerkortet. Hvor mange prosent av bilene er det?`, D`Omtrent 53 biler. $\frac{12}{212}\approx 5,7\,\%$ av alle bilene.`),
      O(4, D`Finn minst to spørsmål du ville ha stilt til påstanden: «Det nye badet får 60 000 besøk i året og går med overskudd fra dag én.» Regn også om tallet på besøk til noe du kan se for deg. Skriv hva du har gått ut fra.`, D`For eksempel: Hvor kommer 60 000 fra, og hvor mange besøk har liknende bad? Hva er tatt med i utgiftene (lån, strøm, vedlikehold)? Hvem har laget regnestykket? Går vi ut fra at badet er åpent 300 dager, er det 200 besøk hver dag.`),
      O(5, D`Finn en sak med minst tre tall i avisa der du bor. Bruk de fem punktene i ramma, og skriv ti linjer om saken.`, D`Her blir svarene ulike. Et godt svar sier hva hvert tall betyr, kontrollerer minst ett av dem, regner om til noe per person eller per dag, og sier hva saken ikke forteller.`)
    ] },
/* ---------------------------------------------------------------- 8B */
  { navn: "Diagrammer som lurer", ferd: ["m11p-diagram"], antall: [1, 1, 1, 1, 1], inn: [
      D`Et diagram skal gjøre det lett å se det tallene sier. Det kan også få deg til å se noe tallene *ikke* sier. I kapittel 2 begynte aksen ikke i null. Her er tre andre måter å bli lurt på.

      ### Når størrelsen vokser i to retninger
      På side 3 i rapporten var det to sirkler. Den ene hadde diameteren 31,0 mm for ferja og den andre 19,8 mm for hurtigbåten.`,
      { f: svg(460, 178, C(110, 84, 74, "rod", { o: .3 }) + C(320, 84, 47.3, "bla", { o: .3 }) + F.tx(110, 90, "31,0 mill.", { s: 17 }) + F.tx(320, 90, "19,8 mill.", { s: 16 }) + F.tx(110, 174, "ferja", { s: 16 }) + F.tx(320, 174, "hurtigbåten", { s: 16 }), "To sirkler. Den store har 1,57 ganger så stor diameter som den lille og ser mye større ut", 480), t: "Diameteren er riktig. Inntrykket er galt." },
      { eks: D`Hvor mange ganger så dyr er ferja? Hvor mange ganger så stor er sirkelen?`, los: [
        D`Kostnaden: $\frac{31,0}{19,8}\approx 1,57$ ganger så stor.`,
        D`Arealet av en sirkel avhenger av kvadratet av diameteren: $\frac{31,0^2}{19,8^2}\approx 2,45$ ganger så stort.`,
        D`Øyet ser arealet. Leseren sitter igjen med inntrykket av at ferja er to og en halv gang så dyr.`] },
      D`Hver gang et diagram bruker sirkler, hus, mynter eller figurer i to størrelser, må du spørre om det er høyden eller arealet som følger tallet. Vanlige søyler er tryggere, for de er like brede. Da er arealet og høyden i samme forhold.

      ### Når det mangler et «per»
      Hvilken kommune har størst problem med innbrudd?`,
      { tab: [["", "Innbyggere", "Innbrudd", "Per 1000"], ["Storvik", "42 000", "189", "4,5"], ["Sørnes", "3 500", "28", "8,0"]], t: "Oppdiktede kommuner. Et søylediagram med antall innbrudd ville gjort Storvik verst." },
      D`Storvik har nesten sju ganger så mange innbrudd, men tolv ganger så mange innbyggere. Skal du sammenlikne steder av ulik størrelse, må du regne om til noe *per person*. Slik er det med ferjene også. En rapport som bare viser hva hver ferje koster, får alltid de store til å se dyrest ut. Når noe er oppgitt per 1000, betyr det bare at tallet er delt på hvor mange tusen det bor der.

      ### Når delene ikke er en helhet
      Et **sektordiagram** viser hvordan en helhet er delt. Alle delene til sammen må være 100 %. Har folk kunnet krysse av for flere svar, passer det ikke. 60 % som liker fotball og 55 % som liker film, blir 115 %, og det finnes ingen sirkel som er 115 % rund.`,
      { regel: D`Før du tror på et diagram:

        1. Hva er **målt**, og i hvilken enhet?
        2. Hvor begynner **aksen**, og er det like langt mellom årene?
        3. Er det **antall** eller noe **per** person?
        4. Hva er **utelatt**, og hvem har tegnet det?`, navn: "Fire spørsmål til et diagram" },
      { feil: D`Grafen er riktig tegnet, så den lurer ingen.`, rett: D`Alle tallene i et diagram kan være riktige, og det kan likevel gi feil inntrykk. Du kan ikke arrestere noen for en akse som begynner på 90, men du kan lese den.` },
      { tenk: D`Berit tegnet sirklene på side 3. Må hun ha gjort det for å lure noen?`, svar: D`Nei. Mange programmer lager slike figurer av seg selv, og det er lett å tro at sirkelen følger tallet. Derfor er det klokt å spørre «hva har du gått ut fra?» før du sier «du lurer oss».` }
    ], oppg: [
      O(1, D`Et sektordiagram viser hva 300 elever reiser med. Sektoren for buss er 120°. Hvor mange tar bussen?`, D`$\frac{120}{360}\cdot 300=100$ elever.`),
      O(2, D`I et diagram er to hus tegnet for å vise boligpriser: 2 millioner i 2010 og 4 millioner i 2025. Det siste huset er dobbelt så høyt og dobbelt så bredt. Hva er galt?`, D`Prisen er doblet, men huset dekker et fire ganger så stort areal. Det ser ut som om prisen er firedoblet.`),
      O(3, D`Fjellby har 12 600 innbyggere og 63 trafikkulykker. Havnes har 31 000 innbyggere og 124 ulykker. Hvilken kommune har flest ulykker per 1000 innbyggere?`, D`Fjellby: $\frac{63}{12,6}=5$. Havnes: $\frac{124}{31}=4$. Fjellby.`),
      O(4, D`En butikk viser salget så langt i år: januar 40, februar 75, mars 105 og april 130 (tusen kr). «Salget øker hver måned», sier eieren. Hva har skjedd med salget per måned?`, D`Tallene er lagt sammen. Per måned er det 40, 35, 30 og 25. Salget *synker* hver måned. En graf over «så langt» kan aldri gå ned.`),
      O(5, D`Lag to diagrammer av de samme tallene: folketallet på Lomvær i 2022, 2024 og 2026 (309, 313 og 321). Det ene skal få det til å se ut som ingenting skjer, det andre som en eksplosjon. Hvilket er mest ærlig?`, D`Med en akse fra 0 til 400 blir søylene nesten like. Med en akse fra 305 til 325 ser den siste fire ganger så høy ut som den første. Det kommer an på spørsmålet: Endringen er 3,9 % på fire år, og det bør stå i teksten uansett.`)
    ] },
/* ---------------------------------------------------------------- 8C */
  { navn: "Kommunebudsjettet", km: "KM325 KM324 KM335", inn: [
      D`Et kommunebudsjett kan være på 200 sider, men det viktigste får plass i én tabell. Her er budsjettet til kommunen Lomvær ligger i. Den er oppdiktet, men tallene er slik de gjerne ser ut i en kommune med 9 400 innbyggere.`,
      { rad: [{ f: tabell([["Inntekter", "Mill. kr"], ["Skatt på inntekt", "298"], ["Rammetilskudd", "322"], ["Eiendomsskatt", "31"], ["Gebyrer", "118"], ["Andre tilskudd", "139"], ["**Sum**", "**908**"]]), t: "Det som kommer inn" }, { f: tabell([["Utgifter", "Mill. kr"], ["Helse og omsorg", "368"], ["Skole og barnehage", "312"], ["Vei, vann og avløp", "74"], ["Administrasjon", "58"], ["Kultur", "28"], ["Renter og avdrag", "60"], ["**Sum**", "**900**"]]), t: "Det som går ut" }] },
      D`**Rammetilskuddet** er penger fra staten som kommunen kan bruke som den vil. **Gebyrer** er det folk betaler for vann, avløp, barnehage og liknende. Det som blir igjen når alt er betalt, kalles **netto driftsresultat**. Her er det 8 millioner.`,
      { eks: D`Hvor stor del av inntektene er netto driftsresultat? Hvor mye bruker kommunen per innbygger?`, los: [
        D`$\frac{8}{908}\approx 0,0088$, altså 0,9 %.`,
        D`$\frac{900\,000\,000}{9\,400}\approx 95\,700$ kr per innbygger.`,
        D`Et statlig utvalg (TBU) anbefaler at kommunene over tid har igjen 1,75 % av inntektene, så de kan betale en del av nye bygg selv. I 2025 hadde kommunene 2,3 % i snitt. Denne kommunen har lite å gå på.`] },
      D`8 millioner høres mye ut. Men av 908 er det under én prosent. En vinter med mye snø eller tre barnevernssaker til kan være nok til at alt er borte. Når noen sier at «kommunen gikk med overskudd», skal du alltid spørre: i prosent av hva?

      ### Eiendomsskatt
      Kommunen kan ta skatt av hus og hytter. Regnestykket er det samme overalt, men satsene bestemmes i hver kommune. For boliger kan satsen høyst være 4 ‰.`,
      { regel: D`1. **Grunnlaget** er høyst 70 % av boligverdien.
        2. Trekk fra **bunnfradraget**, hvis kommunen har det.
        3. Gang med satsen i promille.`, navn: "Eiendomsskatt på bolig" },
      { eks: D`Et hus er verdt 3 200 000 kr. Kommunen har et bunnfradrag på 500 000 kr og en sats på 3 ‰. Hvor stor blir skatten?`, navn: "Regningen", los: [
        D`Grunnlag: $3\,200\,000\cdot 0,70=2\,240\,000$ kr.`,
        D`Etter bunnfradraget: $2\,240\,000-500\,000=1\,740\,000$ kr.`,
        D`Skatt: $1\,740\,000\cdot 0,003=5\,220$ kr i året.`] },
      { feil: D`Satsen går opp fra 3 til 4 ‰. Det er bare én promille, så det merker ingen.`, rett: D`Det er én promille av *huset*, og en tredel av *regningen*. Skatten går fra 5 220 til 6 960 kr, altså opp 33 %.` },
      D`### Å spare i et budsjett
      Tenk deg at kommunen må spare 10 millioner. Politikerne kan ta like mange prosent fra alle, eller mye fra noen få. 10 av 900 er 1,1 %. Det høres lite ut, men husk kapittel 4: En stor del av kostnadene står fast. Renter må betales, og en klasse trenger en lærer. Det som *kan* kuttes på kort tid, er kanskje bare en femdel av budsjettet. Da er 10 millioner over 5 % av det som faktisk kan endres.

      Derfor er det de små postene som gjerne blir kuttet, som svømmehallen og fritidsklubben. De er ikke dyrest, men de er lettest å fjerne. Vil du beholde noe, hjelper det å vite nøyaktig hva det koster, og hvor mange som bruker det.`,
      { tenk: D`Helse og omsorg er 41 % av utgiftene. Hvordan kan det tallet stige selv om kommunen ikke bruker én krone mer på helse?`, svar: D`Hvis de andre utgiftene blir kuttet, blir helheten mindre, og da blir helse en større del av den. En andel kan endre seg fordi *telleren* endrer seg eller fordi *nevneren* gjør det.` }
    ], oppg: [
      O(1, D`Hvor mange prosent av inntektene i budsjettet er rammetilskudd? Og eiendomsskatt?`, D`$\frac{322}{908}\approx 35,5\,\%$ og $\frac{31}{908}\approx 3,4\,\%$.`),
      O(2, D`En hytte er verdt 1 800 000 kr. Kommunen bruker 70 % av verdien, har ikke bunnfradrag og tar 4 ‰. Hva blir skatten?`, D`$1\,800\,000\cdot 0,70\cdot 0,004=5\,040$ kr.`),
      O(3, D`Kommunen har 1 150 elever i grunnskolen, og skolen koster 172 millioner av de 312. Hva koster hver elev i året? Hva koster hver elev per skoledag når det er 190 dager?`, D`$\frac{172\,000\,000}{1\,150}\approx 149\,600$ kr. Per skoledag: omtrent 787 kr.`),
      O(4, D`Kommunen tar opp et lån på 120 millioner til en ny skole med 4,5 % rente. Hvor mye øker rentene i året? Hva skjer med resultatet på 8 millioner hvis alt annet er likt?`, D`$120\cdot 0,045=5,4$ millioner. Det blir 2,6 millioner igjen, og da er ikke avdragene på det nye lånet med.`),
      O(5, D`Lag en formel for eiendomsskatten $S$ når huset er verdt $V$ kr, bunnfradraget er 500 000 kr og satsen er 3 ‰. For hvilke hus er skatten null? Tegn grafen for $V$ fra 0 til 5 millioner.`, D`$S=0,003\cdot(0,7V-500\,000)=0,0021V-1\,500$. Den er null for $V$ under omtrent 714 000 kr. Grafen er vannrett til dit og så en rett linje opp til 9 000 kr.`)
    ] },
/* ---------------------------------------------------------------- 8D */
  { navn: "Rutetabellen og byggesaken", km: "KM325 KM326", inn: [
      D`Noen tekster fra lokalmiljøet er nesten bare tall. Rutetabellen er en av dem. Slik går ferja på hverdager:`,
      { tab: [["Fra Lomvær", "Fra Ytterneset", "Fra Lomvær", "Fra Ytterneset"], ["06.10", "06.40", "14.15", "14.45"], ["07.20", "07.50", "15.30", "16.00"], ["08.30", "09.00", "17.00", "17.30"], ["10.30", "11.00", "20.00", "20.30"], ["12.30", "13.00", "21.15", "21.45"]], t: "Overfarten tar 18 minutter. Bussen til byen går fra Ytterneset 07.45, 08.55, 10.55, 13.05, 15.55 og 17.35, og bruker 40 minutter." },
      { eks: D`Randis mor har time på sykehuset i byen klokka 12.00. Hun tar buss. Når må hun dra fra Lomvær? Hvor lenge er hun hjemmefra når timen varer en halv time, og bussen hjem går 13.30?`, navn: "Å planlegge baklengs", los: [
        D`Bussen må være framme før 12.00. 10.55-bussen er framme 11.35. Den neste er for sein.`,
        D`Ferja må være på Ytterneset før 10.55. 10.30-ferja er framme 10.48. Hun må altså dra 10.30.`,
        D`Bussen 13.30 er på Ytterneset 14.10. Ferja går 14.45 og er framme 15.03.`,
        D`Fra 10.30 til 15.03 er 4 timer og 33 minutter, for en time på 30 minutter.`] },
      D`Begynn alltid med det tidspunktet som *ikke* kan flyttes, og gå bakover. Regn med klokka i to steg: fra 10.30 til 11.00 er det 30 minutter, til 15.00 er det fire timer til, og så tre minutter. Mange regner feil fordi de bruker klokka som et desimaltall. En time har 60 minutter, ikke 100, så 15.03 minus 10.30 kan ikke tastes rett inn på en kalkulator.

      Fra Ytterneset er det i snitt 1 time og 41 minutter mellom avgangene. Men et snitt sier lite til en som står på kaia klokka 17.31. Den neste går 20.30.

      ### Byggesaken
      Naboen vil bygge garasje. Må han søke? Reglene for hele landet sier at en frittstående garasje kan bygges uten søknad når alt dette er oppfylt (2026):`,
      { tab: [["Krav", "Grense"], ["Areal", "høyst 50 m²"], ["Høyde til toppen av taket", "høyst 4,0 m"], ["Høyde der vegg møter tak", "høyst 3,0 m"], ["Etasjer", "én, uten kjeller"], ["Avstand til nabogrensa", "minst 1,0 m"], ["Avstand til andre bygg", "minst 1,0 m"]], t: "Byggesaksforskriften § 4-1, forenklet. Kommunens egne planer går foran." },
      { eks: D`Naboen tegner en garasje på 6,0 m · 8,0 m på en tomt på 700 m². Huset er 118 m². Kommuneplanen sier at høyst 25 % av tomta kan bebygges. Er det lov?`, navn: "To regler på en gang", los: [
        D`Garasjen: $6,0\cdot 8,0=48$ m². Det er under 50.`,
        D`Bebygd til sammen: $118+48=166$ m². $\frac{166}{700}\approx 23,7\,\%$. Det er under 25 %.`,
        D`Mest mulig bebygd: $700\cdot 0,25=175$ m². Han har 9 m² igjen til neste gode idé.`] },
      { f: svg(440, 250, R(20, 14, 350, 200, "gronn", { o: .12, w: 2 }) + R(50, 60, 118, 100, "gul", { o: .5 }) + R(292, 26, 60, 80, "bla", { o: .4 }) + F.tx(109, 106, "hus", { s: 17 }) + F.tx(109, 127, "118 m²", { s: 16, v: 500 }) + F.tx(284, 60, "garasje", { s: 16, a: "end" }) + F.tx(284, 81, "48 m²", { s: 16, a: "end", v: 500 }) + F.tx(236, 200, "tomt 700 m²", { s: 16 }) + maal(20, 224, 370, 224, "35 m", { dy: 20 }) + maal(388, 14, 388, 214, "20 m", { dx: 12 }), "Situasjonsplan: en tomt på 35 ganger 20 meter med hus på 118 kvadratmeter og garasje på 48 kvadratmeter", 470), t: "Situasjonsplan. Den tegnes i målestokk, ofte 1:500." },
      D`Et slikt kart kalles en **situasjonsplan**. I målestokk 1:500 er 1 cm på papiret 5 m på tomta. Garasjen blir da 1,2 cm · 1,6 cm. Er du i tvil om avstanden til grensa, måler du med linjal og ganger med 500. Husk at en strek på papiret er omtrent 0,3 mm bred, og det er 15 cm i virkeligheten.`,
      { feil: D`Garasjen er på 48 m², så naboen får 48 m² plass inne.`, rett: D`Arealet i reglene regnes utenfra. Med vegger på 15 cm er det $5,7\cdot 7,7\approx 43,9$ m² inne.` },
      { tenk: D`Hvorfor er det nyttig at reglene bruker både en grense i kvadratmeter og en grense i prosent?`, svar: D`Grensa i kvadratmeter hindrer at noen bygger svært stort uten at noen ser på det. Prosenten sørger for at små tomter ikke blir helt fulle. På en stor tomt er det den første som stopper deg, og på en liten er det den andre.` }
    ], oppg: [
      O(1, D`Hvor lang tid er det fra 15.42 til 17.30? Og fra 21.45 til 06.10 neste morgen?`, D`1 time og 48 minutter. 8 timer og 25 minutter.`),
      O(2, D`Bruk rutetabellen. Du er ferdig på skolen ved kaia 14.35. Når er du på Lomvær, og hvor lenge har du ventet?`, D`Ferja går 14.45 og er framme 15.03. Du venter 10 minutter.`),
      O(3, D`Ei tomt er 24 m · 32 m. Huset dekker 140 m². Høyst 30 % kan bebygges. Hvor stor garasje er det plass til etter den regelen? Kan den bygges uten søknad når alle de andre kravene er oppfylt?`, D`$24\cdot 32=768$ m² og $768\cdot 0,30\approx 230$ m². Det er 90 m² igjen, men uten søknad kan garasjen høyst være 50 m².`),
      O(4, D`På en situasjonsplan i målestokk 1:500 er avstanden fra garasjen til nabogrensa 2,4 mm. Hvor langt er det i virkeligheten? Er det nok? Hvor sikker er du på svaret?`, D`$2,4\cdot 500=1\,200$ mm $=1,2$ m, og kravet er 1,0 m. Men måler du 0,4 mm feil, er det 1,0 m. Mål heller på tomta.`),
      O(5, D`Lag en ny rutetabell for ferja med åtte rundturer på hverdager i stedet for ti. Elevene må rekke skolen klokka 8.15, og ferja bruker minst 12 minutter ved kai. Hvem rammes av valget ditt?`, D`Her blir svarene ulike. Et godt svar beholder 07.20 eller en avgang som passer til skolen, har minst 30 minutter mellom avgangene fra hver side, og sier tydelig hvem som får det verre, for eksempel de som jobber kveld.`)
    ] },
/* ---------------------------------------------------------------- 8E */
  { navn: "Et modelleringsprosjekt fra start til slutt", ferd: ["m11p-prosjekt"], antall: [1, 1, 1, 1, 0], inn: [
      D`I 1P skal du planlegge, gjennomføre og presentere et modelleringsarbeid på egen hånd eller i en gruppe. Mange gruer seg mest til å velge tema. Her følger du tre elever hele veien, også der det gikk galt.

      ### 1 Spørsmålet
      Vilde, Emre og Sivert skulle på skitur med klassen. De skulle møte klokka 7 og spise klokka 12. Vilde ville sove lengst mulig. Spørsmålet deres ble: *Kan vi fylle termosen kvelden før og likevel ha varm kakao til lunsj?*

      Det er et godt spørsmål, for det kan besvares med tall de kan skaffe selv, og svaret betyr noe for dem. «Hvilken termos er best?» ville ha vært for stort. «Hvorfor blir ting kalde?» hører hjemme i naturfag.`,
      { regel: D`Planen får plass på et halvt ark, og den skal svare på dette:

        1. Hva er **spørsmålet**, og hva regnes som et svar?
        2. Hvilke **tall** trengs, og hvordan får dere tak i dem?
        3. Hva **antar** dere?
        4. Hvem gjør hva, og når?`, navn: "Planen" },
      D`I planen skrev de at «varm nok» betyr minst 60 °C. Det valgte de etter å ha smakt på kakao ved 50, 60 og 70 grader. De antok at det er rundt 0 °C ute, at termosen er full, og at den ikke åpnes underveis. Kvelden før vil si klokka 21, altså 15 timer før lunsj.

      ### 2 Første runde
      Emre satte termosen ute på trappa, der det var 0 °C. Hver time åpnet han lokket og målte.`,
      { rad: [{ f: tabell([["Timer", "0", "1", "2", "3", "4"], ["°C", "92", "88", "84", "80", "77"]]), t: "Første runde: samme termos, åpnet hver time" }, { f: tabell([["Timer", "0", "4", "8", "12"], ["°C", "92", "83", "75", "68"]]), t: "Andre runde: tre termoser, hver åpnet én gang" }] },
      D`En rett linje passet bra med de fem målingene: $y=-3,8x+91,8$. Men etter 48 timer gir den minus 91 grader, og det er kaldere enn trappa. Kakao kan ikke bli kaldere enn lufta rundt. En eksponentiell modell passer bedre, for den nærmer seg null uten å gå forbi: $f(x)=92,0\cdot 0,956^x$. Den gir 60 grader etter omtrent ni og en halv time. Svaret så ut til å være nei.

      Da spurte Sivert: «Hvem åpner termosen hver time om natta?»

      ### 3 Andre runde
      Hver gang Emre løftet av lokket, slapp han ut varme. *Målingen forandret det han målte.* Derfor lånte de to like termoser til, fylte alle tre samtidig og åpnet hver av dem bare én gang: etter 4, 8 og 12 timer.`,
      { eks: D`Bruk tallene fra andre runde. Finn en modell, og svar på spørsmålet.`, navn: "Modellen", f: graf({ x: [0, 18], y: [0, 100], b: 440, h: 250, steg: 1, visX: 3, stegY: 20, xnavn: "timer", ynavn: "°C", f: [{ f: x => 91.89 * .9751 ** x, navn: "åpnet én gang", navnX: 14, ved: 1, farge: "bla" }, { f: x => 91.97 * .9559 ** x, navn: "åpnet hver time", navnX: 6.4, ved: -1, farge: "oransje" }, { f: x => 60, stiplet: true, farge: "rod" }], punkt: [...[[0, 92], [1, 88], [2, 84], [3, 80], [4, 77]].map(([x, y]) => ({ x, y, farge: "oransje" })), ...[[4, 83], [8, 75], [12, 68]].map(([x, y]) => ({ x, y, farge: "bla" }))] }), los: [
        D`Eksponentiell regresjon i GeoGebra gir $g(x)=91,9\cdot 0,975^x$. Temperaturen synker 2,5 % hver time.`,
        D`Etter 15 timer: $g(15)=91,9\cdot 0,975^{15}\approx 62,9$ °C.`,
        D`Grensa på 60 grader nås etter omtrent 17 timer.`,
        D`Svar: Ja, men det er bare 3 grader å gå på.`] },
      D`### 4 Hva svaret er verdt
      Så gjorde gruppa det som skiller et godt prosjekt fra et middels: De lette etter grunner til at de kunne ta feil. Den siste målingen er fra 12 timer, og de bruker modellen på 15. Det er litt utenfor. Termometeret viser hele grader. Og på tur er det kanskje åtte minusgrader, ikke null, så kakaoen blir raskere kald enn modellen sier.

      ### 5 Presentasjonen
      De fikk fem minutter. Vilde viste spørsmålet og planen, Emre fortalte om den første runden og hvorfor den var feil, og Sivert viste grafen. Konklusjonen sto på ett ark: «Fylt klokka 21 er kakaoen omtrent 63 grader til lunsj når det er 0 grader ute og ingen åpner lokket. Er det kaldere, bør du stå opp ti minutter før. Vi er ikke enige om det er verdt det.»

      ### 6 Vurderingen
      Slik kan en lærer ha vurdert arbeidet:`,
      { tab: [["", "Hva de viste", "Hva som mangler"], ["Spørsmål og plan", "Klart spørsmål og en grense de begrunner", "Skrev ikke hvem som gjorde hva"], ["Modell", "Prøvde to typer og forkastet én med grunn", "Bare fire punkter"], ["Vurdering", "Fant feil i egen metode og målte på nytt", "Målte ikke etter 15 timer"], ["Presentasjon", "Tydelig svar med forbehold", "Grafen manglet enhet på aksen"]], t: "Samlet: høy måloppnåelse." },
      D`Legg merke til hva som ga mest. Det var ikke regresjonen, for den gjør datamaskinen på et sekund. Det var at de oppdaget feilen selv, sa det høyt og gjorde noe med det. Hadde de skjult den første runden, ville arbeidet sett penere ut og vært dårligere.`,
      { feil: D`Prosjektet mitt ble mislykket, for modellen passet ikke.`, rett: D`En modell som ikke passer, er et resultat. Skriv hva du prøvde, hvordan du så at det var galt, og hva du ville ha gjort annerledes. Det kan gi høy måloppnåelse.` },
      { gjor: D`Velg ett: a) Hvor lang tid tar det å tømme badekaret når vannet renner ut? b) Hvor mye bremser sykkelen din på ulikt underlag? c) Hva koster det å ha mobil i tre år? Lag en plan på et halvt ark, gjør to runder, og presenter svaret på tre minutter for noen som ikke har hørt om det før.`, navn: "Ditt eget prosjekt" },
      { tenk: D`Bruker du kunstig intelligens i et slikt arbeid, må du si hva du brukte den til. Hvilke deler av prosjektet til Vilde, Emre og Sivert kunne den *ikke* ha gjort?`, svar: D`Den kunne ikke ha smakt på kakaoen, målt temperaturen eller stått på trappa. Den kunne ha foreslått modellen, men gruppa måtte selv ha oppdaget at lokket ble åpnet hver time, for det sto ikke i tallene.` }
    ], oppg: [
      O(1, D`Hvilket av disse spørsmålene passer best til et modelleringsprosjekt, og hvorfor? a) Er det dumt å kjøre moped? b) Hva koster det å ha moped i to år? c) Hvem fant opp mopeden?`, D`b) Det kan besvares med tall du kan skaffe. a) er en mening, og c) kan du bare slå opp.`),
      O(2, D`Er dette spørsmål, antakelse, metode eller feilkilde? a) Vi regner med at alle bruker like mye vann. b) Vi leste av måleren klokka 8 hver dag. c) Måleren viser bare hele kubikkmeter.`, D`a) Antakelse. b) Metode. c) Feilkilde.`),
      O(3, D`En gruppe måler at et badekar har 60 cm, 44 cm og 30 cm vann etter 0, 2 og 4 minutter. De bruker modellen $h(x)=-7,5x+60$. Hvor godt passer den? Når er karet tomt etter modellen?`, D`Den gir 60, 45 og 30, så den bommer med høyst 1 cm. $-7,5x+60=0$ gir $x=8$ minutter. I virkeligheten renner det saktere når det er lite vann igjen, så det tar trolig lengre tid.`),
      O(4, D`Bruk modellen $g(x)=91,9\cdot 0,975^x$. Når på kvelden må termosen fylles for at kakaoen skal være minst 65 grader klokka 12? Prøv deg fram med hele timer.`, D`$g(13)\approx 66,1$ og $g(14)\approx 64,5$. Den må fylles tidligst 13 timer før, altså klokka 23.`),
      O(5, D`Skriv en vurdering på fem setninger av et prosjekt der svaret er «det tar 13,3333 år før solcellene har betalt seg», og der det ikke står noe om strømprisen.`, D`Et godt svar sier at antallet desimaler gir en falsk nøyaktighet, at en viktig antakelse (strømprisen) mangler, og at en leser ikke kan kontrollere svaret. Det foreslår også hva de kan gjøre: regne med en lav og en høy pris og gi et område. Det nevner noe som er bra.`)
    ] },
/* ---------------------------------------------------------------- 8F */
  { navn: "Test deg selv", km: "KM325 KM324 KM330", inn: [
      D`Dette kapittelet har hatt få nye regler. Det du skulle lære, er en måte å lese på. Før du regner på en tekst med tall, stiller du de samme spørsmålene hver gang: Hva betyr tallet? Hva er det målt mot? Hvem har laget det? Hva mangler? Du blir raskere for hver gang, og etter en stund klarer du ikke å la være.`,
      { les: "Svar fra fylket", av: "E-post fra Berit Aune, 6. mai 2026", tekst: D`Jeg leste innlegget deres på bussen. Det første bildet i min egen presentasjon er «67 000 mennesker». Det tok jeg fra plakaten deres. Jeg kontrollerte det ikke, for det var jo et stort tall, og det talte imot meg. Nå er det borte.

        Så leste jeg vår egen rapport på samme måte. På side 9 har vi brukt passasjertallet fra 2021. Det er fem år gammelt og fra pandemien. 674 kr per passasjer skal være 463. Det retter vi.

        Hvem sa at én lastebåt i uka er nok? Jeg finner ingen som har sagt det.

        Jeg legger ved tellingen for hver avgang i hele 2025. Den er lang. Skal vi lage ett regneark sammen?` },
      D`### Ett regneark
      Det tok to uker og 31 e-poster. De var uenige om mye, men aldri om hva en celle betydde, for det sto ved siden av den. Fylket fikk skrive sine premisser, øya sine, og der de ikke ble enige, regnet de begge deler.

      Lastebåten måtte gå tre ganger i uka. Hurtigbåten trengte en båt i reserve, parkeringsplasser på begge sider og en buss som ventet. Alt dette kostet penger som ikke sto i rapporten. Men Berit hadde rett i noe også. Tellingen viste at de seineste avgangene hadde 2,1 passasjerer i snitt. Brage lette lenge etter en feil i det tallet, og fant ingen.`,
      { tab: [["Mill. kr per år", "Hurtigbåt", "Batteriferje"], ["Det som sto i rapporten", "19,8", ""], ["Mannskap", "+1,2", "14,3"], ["Strøm", "", "0,7"], ["Reservebåt, leie", "+2,9", "7,1"], ["Flere lastebåter", "+2,2", ""], ["Vedlikehold", "", "3,6"], ["Parkering, buss, kai", "+1,8", "3,4"], ["**Sum**", "**27,9**", "**29,1**"]], t: "Felles regneark, i 2026-kroner. Batteriferja er regnet uten de seineste avgangene." },
      { eks: D`Hvor mye dyrere er batteriferja enn hurtigbåten i året? Hvor mye er det per innbygger på øya, og hvor stor del av fylkets driftsbudsjett på 5,2 milliarder?`, navn: "Forskjellen", los: [
        D`$29,1-27,9=1,2$ millioner kr i året.`,
        D`Per innbygger: $\frac{1\,200\,000}{321}\approx 3\,740$ kr.`,
        D`Av budsjettet: $\frac{1,2}{5\,200}\approx 0,00023$, altså 0,23 ‰.`] },
      D`Tre tall for den samme forskjellen. 1,2 millioner høres dyrt ut. 0,23 ‰ høres ut som ingenting. 3 740 kr per innbygger høres ut som om noen får en gave. Alle er riktige, og nå vet du at den som velger tallet, også velger følelsen.

      Ingen av summene er sikre. Berit mente at hver av dem kunne bomme med to millioner. Usikkerheten var altså større enn forskjellen. Men ingen kunne lenger si at ferja var billigst, slik de selv hadde skrevet i brosjyren.

      Oddvar ringte igjen den kvelden. «Hvem sin side er dere på?» sa han. Ylva visste ikke hva hun skulle svare. Hun skrev det siste spørsmålet på lista i stedet.`,
      { f: premisser(8) },
      { tenk: D`Hvilke av tallene i regnearket ville du ha spurt mer om hvis du satt i fylkestinget?`, svar: D`For eksempel: Hva koster det å bytte batteriet, og er det med i vedlikeholdet? Hva er strømmen regnet til? Er reservebåten nødvendig hver dag? Hvor mye reiser folk hvis de seineste avgangene blir borte? Gode spørsmål gjelder tall som er store eller usikre.` }
    ], oppg: [
      O(1, D`Strømutgiftene i en kommune gikk fra 14 til 21 millioner kr. Hvor mange prosent økte de?`, D`$\frac{7}{14}=50\,\%$.`),
      O(1, D`Et søylediagram har en akse som begynner på 80. Søylene viser 82 og 86. Hvor mange ganger så høy ser den siste ut? Hvor mange prosent større er tallet?`, D`Tre ganger så høy (6 mot 2). Tallet er $\frac{4}{82}\approx 4,9\,\%$ større.`),
      O(2, D`En bolig er verdt 4 100 000 kr. Kommunen bruker 70 % av verdien, bunnfradraget er 300 000 kr og satsen er 2,8 ‰. Hvor stor er eiendomsskatten?`, D`$4\,100\,000\cdot 0,70=2\,870\,000$. Etter bunnfradraget: 2 570 000. Skatten er $2\,570\,000\cdot 0,0028=7\,196$ kr.`),
      O(3, D`Av 180 politikere og ansatte svarte 45 på en undersøkelse, og 36 av dem var fornøyd. «80 % er fornøyd», skriver kommunen. Hva bør stå i tillegg?`, D`At bare 45 av 180 svarte, altså 25 %. De 36 er 20 % av alle. Hva de andre mener, vet ingen.`),
      O(4, D`I to skoler er det slik: Skole A har 84 av 120 elever som sykler, skole B har 150 av 250. Hvilken skole har størst andel? Hvor stor andel er det for skolene samlet, og hvorfor er det ikke midt mellom?`, D`A: 70 %. B: 60 %. Samlet: $\frac{234}{370}\approx 63,2\,\%$. Skole B har flest elever, så den trekker mest.`),
      O(5, D`Skriv et kort leserinnlegg (høyst 100 ord) om batteriferja og hurtigbåten. Du skal være for den ene. Alle tallene skal være riktige, og du skal ta med minst ett tall som taler mot deg.`, D`Et godt svar bruker for eksempel at ferja koster 1,2 millioner mer i året (imot), at det er 0,23 ‰ av budsjettet, og at usikkerheten er på to millioner. Det sier hva tallene gjelder for, og skiller mellom det som er regnet ut, og det du mener.`)
    ] }
  ],
  sam: [
    D`**Les en sak:** Finn spørsmålet, marker tallene, kontroller, regn om og spør hva som mangler.`,
    D`**Per person** gjør det mulig å sammenlikne steder av ulik størrelse.`,
    D`**Diagrammer:** Se på aksen, enheten, arealet og det som er utelatt.`,
    D`**Eiendomsskatt:** 70 % av verdien, minus bunnfradrag, ganger promillesatsen.`,
    D`**Rutetabell:** Begynn med det tidspunktet som ikke kan flyttes, og gå bakover.`,
    D`**Prosjekt:** spørsmål, plan, tall, modell, vurdering og presentasjon. Vis også det som gikk galt.`],
  samf: svg(480, 150, [["31 000 000 kr", "i året", "rod", 14], ["97 000 kr", "per innbygger", "oransje", 178], ["463 kr", "per reise", "bla", 342]].map(([t, u, f, x], i) => R(x, 34, 124, 74, f, { o: .22, r: 6 }) + F.tx(x + 62, 66, t, { s: 16 }) + F.tx(x + 62, 91, u, { s: 15.5, v: 500 }) + (i < 2 ? L(x + 128, 71, x + 160, 71, { pil: true, b: 2.4 }) : "")).join("") + F.tx(240, 138, "Den samme ferja, det samme året", { s: 16, v: 500 }), "Tre bokser med den samme kostnaden: 31 millioner i året, 97 000 kroner per innbygger og 463 kroner per reise", 520) }
]];
}
