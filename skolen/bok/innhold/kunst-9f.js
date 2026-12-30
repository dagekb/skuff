/* Kunst og håndverk 9, kapittel 5: kunst og samfunn, første halvdel (5A–5C). Resten ligger i kunst-9g.js. Svaret på gåten kommer til slutt i 5C */
{
const V = BOKER["kunst-9"].v, { S, ROD, BLA, GRONN, GUL, GRA, PAPIR, STAL, TRE, MORK, KROPP, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, klemme, ting, tingfig, rekke, verksted, etter, verk, steg, skisse, logg } = V;

/* ---------- Figurer ---------- */
// En fortellende remse på 10 x 100 cm: huset på kaia som ble revet
const remse = () => { const hus = (x, h, f) => P(`M${x} 70V${70 - h}l14 -12l14 12V70Z`, f, 1.8); return fig(640, 150, R(0, 20, 640, 66, "#f7f2e4", 0, 2) + strek("M0 71H640", S, 1.6) + hus(30, 22, "#d8c7a0") + hus(64, 28, "#c9a27a") + G(112, 71, 1, KROPP(18, MORK)) + G(124, 71, 1, KROPP(18, MORK)) + G(134, 71, 1, KROPP(12, MORK)) + P("M186 71h44l8 -10h-60Z", "#7a8b94", 1.6) + strek("M206 61V38l16 18h-16", S, 1.6) + seri(5, i => strek(`M${168 + i * 16} 80q8 -5 16 0`, BLA, 1.8)) + hus(292, 28, "#c9a27a") + strek("M348 71l28 -44l26 10M376 27l-4 44M402 37v14", ROD, 3) + P("M340 71h40v-9h-40Z", ROD, 1.4) + strek("M286 40l40 28M286 68l40 -28", ROD, 2) + seri(4, i => G(462 + i * 18, 71, 1, KROPP(18, MORK) + (i % 2 ? strek("M5 -14l8 -14", MORK, 2) + R(8, -38, 16, 11, "#fff", 0, 1.4) : ""))) + P("M572 71v-16h8v-8h10v8h10v-14h12v30Z", "#b9b2a2", 1.4) + strek("M584 47q6 -14 0 -20M590 40q10 -4 12 -12", GRONN, 2) + [[80, "begynnelse"], [365, "vendepunkt"], [592, "slutt"]].map(([x, t]) => pil(x, 114, x, 92, BLA, 2) + TX(x, 134, t, { s: 18, f: BLA })).join(""), "Et smalt papir med små figurer og mye tomrom. Først hus, folk og en båt, så en gravemaskin foran et hus med kryss over, så folk med plakater, og til slutt en ruin der noe vokser. Under er begynnelse, vendepunkt og slutt merket."); };
const materialsak = () => fig(620, 190, [["kvitteringer", "sak: hva ting koster", seri(7, i => R(-36 + i * 11, -44 + (i * 7) % 16, 12, 76 - (i * 5) % 20, "#fbfaf5", 0, 1.2) + strek(`M${-33 + i * 11} -20h6M${-33 + i * 11} -10h6M${-33 + i * 11} 0h6`, GRA, 1.4))], ["bruskorker", "sak: søppel i fjæra", seri(12, i => C(-33 + (i % 4) * 22, -28 + Math.floor(i / 4) * 24, 10, ["#b5503f", "#2f6f9f", "#d9a02e", "#5f7d5b"][(i * 3) % 4], 1.6))], ["avbrutt tråd", "sak: bussruta som ble borte", strek("M-60 0q20 -30 40 0t34 0", S, 4) + strek("M34 -6q14 -12 26 6", S, 4, 'stroke-dasharray="4 7"') + C(-60, 0, 5, ROD, 0) + C(62, 2, 5, ROD, 0)]].map(([a, b, s], i) => G(104 + i * 206, 62, 1, R(-90, -56, 180, 112, "#efeade", 4, 1.6, GRA) + s + TX(0, 84, a, { s: 19, v: 700 }) + TX(0, 108, b, { s: 16, v: 500 }))).join(""), "Tre små verk der materialet hører til saken: kvitteringer for priser, korker for søppel i fjæra, og en tråd som stopper for en bussrute som er lagt ned.");
// Mønster fra en arvet detalj
const blad = (x, y, k = 1, v = 0) => G(x, y, k, P("M0 30Q-24 6 0 -30Q24 6 0 30Z", "#2f6f7f", 0) + strek("M0 26V-20M0 8l9 -9M0 8l-9 -9", "#fbf8ee", 2.4), v);
const monster = () => fig(640, 236, G(6, 6, 1, R(0, 0, 132, 170, "#efe6d2", 4, 1.8) + R(18, 18, 96, 134, "#e2d3b2", 2, 1.4) + blad(66, 84, .9) + strek("M30 30h72M30 140h72", "#7a6440", 2.4) + TX(66, 198, "1 detaljen", { s: 18 }) + TX(66, 220, "(en gammel dør)", { s: 16, v: 500 })) + G(168, 36, 1, R(0, 0, 110, 110, "#fbf8ee", 0, 2) + blad(55, 55, 1.2, 45) + C(20, 20, 8, "#c67a4a", 0) + C(90, 90, 8, "#c67a4a", 0) + TX(55, 168, "2 rapport", { s: 18 }) + TX(55, 190, "8 × 8 cm", { s: 16, v: 500 })) + G(312, 6, 1, seri(12, i => { const x = (i % 4) * 56, y = Math.floor(i / 4) * 56; return G(x, y, 1, R(0, 0, 56, 56, "#fbf8ee", 0, 0) + blad(28, 28, .6, (i + Math.floor(i / 4)) % 2 ? -45 : 45) + ((i + Math.floor(i / 4)) % 2 ? C(46, 10, 4, "#c67a4a", 0) + C(10, 46, 4, "#c67a4a", 0) : C(10, 10, 4, "#c67a4a", 0) + C(46, 46, 4, "#c67a4a", 0))); }) + R(0, 0, 224, 168, "none", 0, 2.2) + TX(112, 198, "3 annenhver speilvendt", { s: 18 }) + TX(112, 220, "32 × 24 cm, tolv trykk", { s: 16, v: 500 })) + G(556, 40, 1, R(0, 0, 76, 100, "#fff", 4, 2) + TX(38, 40, "bak:", { s: 16 }) + TX(38, 62, "kilden", { s: 17, v: 700 }) + TX(38, 158, "4 skriv hvor", { s: 16 })), "Fra detalj til mønster: et blad skåret i en gammel dør, det samme bladet tegnet på skrå i en rute på 8 ganger 8 centimeter, og ruten gjentatt tolv ganger der annenhver er speilvendt. Til sist en lapp med kilden på baksiden.");
// Den tomme stolpen
const haand = (f = "#e3b793") => P("M-150 -20Q-90 -34 -58 -34Q-30 -56 2 -50Q18 -46 10 -34Q-6 -34 -16 -22L-10 24Q4 30 14 30Q26 34 20 44Q4 52 -20 46Q-52 44 -66 28L-150 34Z", f, 2.4) + strek("M-16 -22Q-26 0 -10 24M-30 40q8 -6 12 -14", "#8a5f42", 1.8);
const tomstolpe = () => fig(560, 270, R(330, 0, 44, 270, "#6d747a", 0, 2.4) + strek("M343 0V270", "#a5acb1", 4) + R(326, 88, 52, 11, "#8b9297", 1, 0, S, 'opacity=".55"') + R(326, 172, 52, 11, "#8b9297", 1, 0, S, 'opacity=".55"') + strek("M326 92h52M326 178h52", "#4d5459", 1.6, 'stroke-dasharray="4 4"') + P("M0 96L150 104V166L0 178Z", "#8f979c", 2.4) + P("M150 104h16v62h-16Z", "#79828a", 2) + P("M166 112Q220 96 252 104Q300 100 322 112Q336 120 326 128Q312 128 296 124Q318 134 326 142Q332 154 318 154Q300 146 288 142Q306 154 310 164Q310 174 298 172Q280 158 268 152Q250 168 210 162L166 160Z", "#e3b793") + strek("M296 124q-12 -4 -22 -2M288 142q-10 -6 -18 -6M268 152q-6 -4 -12 -4", "#8a5f42", 1.8), "En hånd med grått jakkeerme legger fingrene flatt mot en tom stolpe. På stolpen er det to lyse ringer der klemmene har holdt støvet unna.");
Object.assign(V, { haand });

BOKER["kunst-9"].mer.push(() => [
{ navn: "Kunst og samfunn", laer: ["å snakke om samisk kunst og duodji med riktige ord og respekt", "å bruke materiale og størrelse til å si noe om en sak", "å avgjøre når et lån er greit, og når noe burde gis tilbake", "å lage et portrett som sier noe sant uten å vise ansiktet", "å planlegge, gjennomføre og vise fram et større arbeid"],
  inn: [
    `I mai begynner det å haste. Høringsfristen er tirsdag 25. mai, møtet tirsdag 1. juni. Klassen har femten sider om ni ting og kan si nøyaktig hvordan de er laget, hvor de henger, hvor langt det er mellom dem, og hvordan de låter.

    De kan ikke si hvem som eier dem. Og på punktet *Bruk* står det fortsatt «ikke undersøkt».

    «Vi må bestemme oss for hva vi mener», sier Rønnaug. «Helst for noe som er sant.»`
  ],
  del: [
    { navn: "Samisk samtidskunst", ferd: ["kh9-samisk"], antall: [1, 1, 1, 1, 1], inn: [
      `Et broderi på lin, nesten 24 meter langt og bare 39 centimeter høyt. Gudinner, reinflokker, skoger og opprør går fra den ene enden til den andre, sting for sting. Britta Marakatt-Labba brukte årene fra 2003 til 2007 på *Historjá*.

      Hvorfor sy en historie i stedet for å skrive den? Kanskje fordi du må *gå* langs den. Den tar tid i kroppen din også.`,
      `### Duodji og dáidda
      **Duodji** (nordsamisk) er samisk håndverk og kunsthåndverk. På lulesamisk heter det *duodje* og på sørsamisk *duedtie*. **Dáidda** (nordsamisk) er et nyere ord for kunst. Skillet er ikke skarpt. Mange samiske kunstnere bruker kunnskapen fra duodji i verk som vises på store museer. Den som arbeider med duodji, heter en **duojár** på nordsamisk.

      Duodji er ikke noe fra gamle dager. Det blir laget nå, av folk som har lært det av noen, tatt utdanning i det eller begge deler. En *guksi* er en kopp skåret av en utvekst på bjørka. Veden vokser i virvler der, så koppen sprekker ikke så lett. Den som lager den, tenker på hvordan den ligger i hånda, på leppa og i lomma. Først når alt det stemmer, er den fin å se på også.`,
      { f: F.gjenstand("guksi", { b: 230, navn: true }), side: true },
      `Å vurdere duodji bare etter bilder er derfor som å vurdere en sang etter noteheftet. Mye av kunnskapen sitter i bruken.`,
      `### John Savio
      John Savio (1902–1938) skar bilder av livet med rein i tre. Han solgte lite mens han levde. I dag har han sitt eget museum i Kirkenes.`,
      verk("savio_sarvvis", "Sarvvis (nordsamisk) er en ung reinokse. Følg tauet med fingeren fra hånda til dyret. Hva skjer med bildet om du dekker det til?", 540),
      `I et **tresnitt** skjærer du bort det som skal bli hvitt. Himmelen her er derfor laget av kutt etter kniven. Se hvordan strekene får vinden til å blåse.`,
      `### Kunst på egne vilkår
      I 1978 startet åtte unge kunstnere **Mázejoavku**, Masi-gruppen. De ville at samisk kunst skulle være samtidskunst på egne vilkår. Samtidig pågikk kampen mot utbyggingen av Alta-Kautokeinovassdraget. I *Garjját*, «Kråkene», fra 1981 lar Marakatt-Labba kråker lande og bli til politifolk. Hun sier ikke at politiet *er* kråker. Hun lar det ene stå for det andre, og det heter en **metafor**. Så må du selv finne ut hva de har til felles.

      Bak mye av dette ligger **fornorskingen**: Gjennom lang tid presset staten samer og kvener til å gi opp språk og kultur, blant annet på skolen. Mange familier mistet språket. Kunsten har vært en av måtene å snakke om det på, og å ta noe tilbake.`,
      { tab: [["Kunstner", "Verk", "Grep"], ["Synnøve Persen", "utkast til samisk flagg, 1977", "et symbol som kan løftes"], ["Hans Ragnar Mathisen", "kart over Sápmi", "samiske navn på stedene"], ["Iver Jåks", "skulpturer av tre, bein og skinn", "lar noe av det forgå"], ["Máret Ánne Sara", "*Pile o'Sápmi*, 2016", "reinskaller i en rettssak"]], t: "Verkene er vernet, så de vises ikke her. Søk dem opp hos museene." },
      `Máret Ánne Sara stablet reinskaller i Tana og senere foran Stortinget mens broren hennes hadde sak mot staten om hvor mange rein han kunne ha. Verket kan ikke skilles fra saken. Hadde skallene ligget i en skog, hadde de betydd noe annet.`,
      `På Veneziabiennalen, en av verdens største kunstutstillinger, har mange land sin egen bygning, en **paviljong**. I 2022 ble den nordiske paviljongen gjort om til *Den samiske paviljongen*. Pauliina Feodoroff, Máret Ánne Sara og Anders Sunna viste arbeider om land, rein og retten til å bestemme over begge deler. Sápmi går over fire land. Den sommeren fikk det ett hus.`,
      { regel: `Du kan arbeide med de samme *temaene*: hjem, dyr, urett og fellesskap. Men **gákti** (nordsamisk; *gáppte* på lulesamisk, *gapta* på sørsamisk), tegnene på de samiske trommene og bånd som viser slekt og sted, er ikke mønstre å låne. De hører til noen.

      Si hvem som har inspirert deg, og oppgi hvilket språk ordene er på.`, navn: "Tema er åpent, tegn er ikke" },
      `Åsne har skrevet noe på siden av arket sitt. Ikke om *Historjá*, men om koppen: *Laget for hånda. Fin å se på etterpå.* Hun setter strek under, uten helt å vite hvorfor.`,
      verksted(16, "En historie på en meter", { tid: "to til tre skoletimer", trenger: "papirremse 10 × 100 cm (lim sammen fire A4-strimler med 1 cm overlapp, og klipp til), blyant, svart tusj, én farge.", bytt: "Bruk en remse av gammelt laken og bakesting eller forsting i stedet for tusj. Regn med tre ganger så lang tid." }),
      { f: remse(), t: "En ferdig remse, sterkt forminsket: huset på kaia som ble revet", stor: true },
      `1. Finn noe som har **skjedd** der du bor. Det kan være stort eller lite: en storm, et butikkhjørne som ble borte, en kamp som ble vunnet. Spør en som var der.
      2. Skriv historien med ti ord. Strek under ordet der alt snur. Det er vendepunktet.
      3. Mål opp remsen, og merk av tre steder: 10 cm fra starten, vendepunktet og 10 cm fra slutten.
      4. Tegn **små** figurer, høyst 3 cm. La det være mye tomt mellom dem. Tomrom er tid som går.
      5. La én linje gå gjennom alt: en vei, en bølge, en tråd.
      6. Sett fargen bare på det ene som historien handler om.
      7. Ingen ord. Hverken i bildet eller i forklaringen når du viser det.`,
      etter("en annen kan peke på begynnelsen, vendepunktet og slutten uten å spørre", "Fylte du remsen på midten, var figurene for store. Klipp den over, og sett inn 20 cm tomrom", "Fest endene sammen til en ring. Hvor begynner historien nå?")
    ], oppg: [
      { grad: 1, sp: "Hva betyr *duodji*, og hvilket språk er ordet på?", svar: "Samisk håndverk og kunsthåndverk. Ordet er nordsamisk." },
      { grad: 2, sp: "Hva er en metafor? Forklar med *Garjját*, og finn så på en egen for en travel morgen.", svar: "En metafor lar én ting stå for en annen. I *Garjját* står kråkene for politiet. En travel morgen kan være en maurtue, et tog som kjører før dørene er lukket, eller et vaskestativ i storm." },
      { grad: 2, sp: "I et tresnitt skjærer du bort noe av plata. Blir det du skjærer bort, svart eller hvitt på papiret?", svar: "Hvitt (papirets farge), for der tar plata ikke farge." },
      { grad: 3, sp: "Historjá er nesten 24 meter lang. Hva gjør formatet med måten du opplever fortellingen på, sammenlignet med en bok?", svar: "Du må bevege deg langs den, og du ser ikke alt på én gang. Fortellingen får en retning og en varighet i kroppen. Du kan også stå på avstand og se mange hendelser samtidig, og det kan du ikke i en bok." },
      { grad: 4, sp: "En klassekamerat vil trykke tegn fra en samisk tromme på en hettegenser fordi de er fine. Hva sier du, og hva foreslår du i stedet?", svar: "Tegnene hører til en religion og en historie der trommene ble tatt fra folk. De er ikke pynt. Forslag: lag egne tegn for det som er viktig i *ditt* liv, eller kjøp en genser laget av en samisk designer. Et godt svar forklarer hvorfor og har et alternativ." },
      { grad: 5, sp: "Hans Ragnar Mathisen tegnet kart med samiske stedsnavn. Er et kart kunst, håndverk, politikk eller informasjon? Argumenter for to av svarene.", svar: "Informasjon: Det viser hvor steder ligger og hva de heter på samisk. Politikk: Når navnene har vært borte fra de offisielle kartene, er det å sette dem tilbake et krav om å bli sett. Kunst: Utforming, tegning og valg av vinkel er hans. Et godt svar viser at det kan være flere ting på én gang." }
    ] },

    { navn: "Kunst som protesterer", ferd: ["kh9-protest"], antall: [1, 1, 1, 1, 1], inn: [
      `Klassen skriver første utkast til en uttalelse. Selina leser høyt: «Vi krever at kommunen lar byens nye kunst henge.»

      «Krever?» sier Jostein.

      «Foreslår sterkt.»

      Rønnaug spør hvordan de kan si det uten å skrive. Det har noen prøvd før.`,
      `### Størrelsen er en påstand
      Christian Krohg malte *Kampen for tilværelsen* i 1888–89, da mange var sultne i Kristiania. Folk står i kø for å få brød. Lerretet er over tre meter høyt. Så store bilder ble vanligvis brukt til konger og helter.`,
      { f: F.detalj("kampen", [[8, 47, 9, "hendene"], [74, 56, 9, "mannen i gata"], [62, 66, 11, "de som ser opp"]]), t: "Christian Krohg: Kampen for tilværelsen, 1888–89, olje på lerret, 300,7 × 226,2 cm. Nasjonalmuseet/Børre Høstland (CC BY 4.0). Hvem i bildet ser på deg?", stor: true },
      `### Fire måter å si nei på
      - **Vise** det andre ikke vil se.
      - **Minnes** noen som er borte.
      - **Snu** noe på hodet, så folk ler og så tenker.
      - **Forstyrre** et sted folk går forbi hver dag.

      Alle fire har virket. Å peke på noe som er galt i samfunnet, heter **samfunnskritikk**, og den kan være stille.

      ### Å vise det som skjer
      Lewis Hine fotograferte barn på arbeid i USA tidlig på 1900-tallet. Bildene ble brukt i kampen for lover mot barnearbeid. Han la kameraet i barnas høyde. Slike bilder kalles **dokumentarfoto**: De viser noe som faktisk skjedde. Fotografen velger likevel hvor hun står, når hun trykker, og hvilket av førti bilder du får se.`,
      `### Kunst mot krig
      I hundrevis av år viste mange krigsbilder vinneren til hest. Francisco de Goya gjorde noe annet. *3. mai 1808*, malt i 1814, viser spanjoler som blir skutt av Napoleons soldater. Soldatene har ryggen til oss og er helt like. Mannen de sikter på, har hvit skjorte og armene ut, og lyset faller på ham. **Antikrigskunst** spør ikke hvem som vant. Den spør hvem det gikk ut over.

      Pablo Picasso malte *Guernica* i 1937, noen uker etter at den spanske byen ble bombet fra lufta. Bildet er nesten åtte meter bredt og bare i svart, hvitt og grått, som en avis. Der finnes ingen fly og ingen fiende. Bare de som var der nede.

      I Norge satte Kjartan Slettemark i 1965 opp et bilde mot Vietnamkrigen ved Stortinget. Noen gikk løs på det med øks. Mange synes slike bilder viser **avmakt**, følelsen av å ikke kunne gjøre noe. Andre mener at det å lage dem *er* å gjøre noe.`,
      { tab: [["Uttrykk", "Slik virker det", "Fare"], ["satire", "overdriver til folk ler", "treffer feil person"], ["dokumentarfoto", "viser at det skjedde", "kan vise folk uten at de har sagt ja"], ["aksjon", "gjør noe på et bestemt sted og tidspunkt", "saken blir borte i bråket"], ["boikott", "lar være å kjøpe eller delta", "ingen merker det hvis ingen vet hvorfor"], ["polemisk plakat", "svarer noen direkte, skarpt og kort", "de uenige slutter å lese"]], t: "Fem måter til. **Polemisk** betyr at noe er laget for å ta en diskusjon." },
      verk("syke_barn", "Edvard Munch malte minnet om søsteren Sophie, som døde 15 år gammel. Det er ingen protest. Eller er det det? Se på hvordan han har skrapt i malingen.", 420),
      `Et bilde trenger ikke være ment som protest for å bli det. Da *Det syke barn* ble vist i 1886, var kritikken hard. Mange mente det var uferdig. Slik skulle man ikke male sorg.`,
      `### Materialet kan være budskapet
      Kunstneren Olafur Eliasson og geologen Minik Rosing satte ut isblokker fra Grønland på torg i København, Paris og London fra 2014 til 2018. Verket heter *Ice Watch*. Folk tok på dem mens de smeltet. Ordene «isen smelter» hadde alle hørt. Kulda i hånda var ny.

      Hannah Ryggen vevde politikk. *Etiopia* fra 1935 ble vist på verdensutstillingen i Paris i 1937. Delen som viste diktatoren Mussolini, ble gjemt mot veggen. Når noen vil skjule et bilde, sier det hvor sterkt det er.

      I USA har gruppa **Guerrilla Girls** siden 1985 gått med gorillamasker og laget plakater om hvem som får plass på museene. Materialet deres er *tall*. De teller hvor mange av kunstnerne som er kvinner, og trykker svaret i store bokstaver. Det er vanskelig å krangle med en telling.`,
      { f: materialsak(), t: "Tre skisser der materialet gjør halve jobben", stor: true },
      `### Protest eller propaganda?
      **Propaganda** vil styre hva du mener med sterke virkemidler, og skjuler ofte det som ikke passer. God protestkunst tåler spørsmål: Hvem snakker? Hva vet vi? Hva mener de som er uenige?

      ### Hva har du lov til?
      **Ytringsfriheten** står i Grunnloven § 100. Du har rett til å si, skrive og vise det du mener, også når det er upopulært, og særlig når det gjelder dem som bestemmer. Når noen med makt stopper noe på forhånd fordi de ikke liker innholdet, heter det **sensur**. At en avis lar være å trykke tegningen din, er ikke sensur. Den bestemmer over sine egne sider.

      Friheten har grenser. Trusler er ikke lov, og heller ikke å hetse folk for hudfarge, tro, funksjonsnedsettelse eller hvem de er glad i. Kritiser handlinger, regler og makt. Ikke heng ut enkeltpersoner. Og spør eieren før du setter opp noe på en vegg. Uten lov er det **skadeverk**, uansett hvor god saken er.`,
      { tenk: "Er tingene i Straumhamn en protest? Bruk de fire måtene over. Hva taler for, og hva taler imot?", svar: "For: De er satt opp uten lov på steder folk går forbi. Imot: De forstyrrer nesten ingen, de viser ikke til noen sak, og de er festet så de ikke gjør skade. En protest vil bli sett. Disse har hengt i åtte måneder uten at noen har fått vite hva de er til." },
      verksted(17, "En sak på tretti centimeter", { tid: "tre skoletimer", trenger: "plate av papp eller finer, høyst 30 × 30 cm, et materiale som hører til saken (samle i en uke), lim, tråd, saks.", bytt: "Har saken ikke noe materiale, har den et sted, en lyd eller en størrelse. Bruk det.", trygt: "Vask det du har plukket ute. Ikke noe skarpt, og ingen batterier eller sprayflasker." }),
      `1. Velg en sak i **nærmiljøet**. Skriv den i én setning som kan være feil: «Bussen til Neset går for sjelden.»
      2. Sjekk den. Finn ett tall eller snakk med én som vet. Endre setningen hvis den ikke stemte.
      3. Hva er saken laget *av*? Samle det.
      4. Legg materialet ut på plata på fem ulike måter, og ta bilde av hver. Bruk rutenett, haug, linje, tomrom, orden mot uorden.
      5. Velg den der noen stopper lengst. Prøv på tre.
      6. Fest alt. Bruk høyst tre ord, eller ingen.
      7. Skriv på baksiden hva du vet, hvordan du vet det, og hva de som er uenige, ville sagt.`,
      etter("en som ikke kjenner saken, kan si hva den handler om og stiller et spørsmål", "Blir folk bare flaue, er det for høyt: Ta bort halvparten. Tror de det er pynt, er materialet for pent ordnet", "Lag det samme om igjen for motparten, med like god samvittighet")
    ], oppg: [
      { grad: 1, sp: "Hva sa Krohg bare ved å gjøre bildet tre meter høyt?", svar: "At fattige mennesker er like viktige som konger og helter, som vanligvis fikk så store bilder." },
      { grad: 2, sp: "Sensur eller ikke? a) En regjering forbyr en utstilling fordi den er kritisk. b) En kafé vil ikke ha plakaten din i vinduet. c) En konge får malt over en vits om seg selv.", svar: "a) sensur b) ikke sensur, for kafeen bestemmer over sitt eget vindu c) sensur" },
      { grad: 3, sp: "Hvorfor er det viktig at *Guernica* ikke viser hvem som bombet?", svar: "Da handler bildet om dem det gikk ut over, og det kan gjelde andre kriger også. Noen vil mene at det er en svakhet fordi de skyldige slipper unna. Begge svar er gode når de viser til noe i bildet." },
      { grad: 2, sp: "Hva er forskjellen på protestkunst og propaganda?", svar: "Propaganda vil styre meningen din og skjuler det som ikke passer. God protestkunst viser en sak og tåler at du stiller spørsmål." },
      { grad: 3, sp: "Finn et materiale som kunne passet til hver av sakene: a) for lite søvn, b) for mye reklame, c) stengt svømmehall.", svar: "For eksempel: a) tomme kaffekapsler eller kalendersider b) reklameark flettet til en vegg c) tørre badehetter eller sprukne fliser. Det viktigste er at materialet kommer fra saken." },
      { grad: 4, sp: "Kommunen maler over et veggbilde som er laget uten lov, men som mange liker. Skriv ett argument for hver side, og foreslå en ordning som kunne hindret det neste gang.", svar: "Kommunen: Alle må følge de samme reglene, ellers bestemmer den som er raskest. Folk i strøket: Bildet hadde fått verdi for dem som bor der, og de ble ikke spurt. Ordning: lovlige vegger, eller at det som har hengt en tid, tas opp til vurdering før det fjernes." },
      { grad: 5, sp: "Klassens utkast sier: «Vi krever at kommunen lar byens nye kunst henge.» Finn det i setningen som klassen ikke vet, og skriv den om så alt er sant.", svar: "De vet ikke at det er kunst. De vet heller ikke om den som eier tingene, vil at de skal henge. For eksempel: «Vi ber kommunen vente med å fjerne tingene til noen har funnet ut hvem som eier dem, og hva de er til.»" }
    ] },

    { navn: "Kulturarv og lån", ferd: ["kh9-arv"], antall: [1, 1, 1, 1, 1], inn: [
      `Mandag 10. mai ringer Kåre Myhre, og han er ikke blid. En stolpe og en port skulle males, og malerne fikk en liste med feil dato. Nummer 4 og nummer 7 er skrudd ned. Så begynte det å regne, og malerne gikk hjem med halve stolpen igjen. Pinnsvinet og Skjeen ligger i en pappeske på kontoret hans.

      «De er like hele», sier han. «Det er bare det at jeg ikke vet hvem jeg skal si unnskyld til.»

      Eske på et kontor, eier ukjent. Det er slik en stor del av verdens museer også er fylt.`,
      `### Arv og lån
      **Kulturarv** er det en gruppe fører videre. Noe av den kan du ta på, som en stavkirke. Annet er kunnskap, sanger og måter å gjøre noe på. Det heter **immateriell** kulturarv, og UNESCO har en liste. Der står nordisk klinkbåttradisjon (2021) og bunad (2024).

      Hva som regnes som arv, er også noe folk har bestemt. På 1800-tallet lette mange etter det norske. Adolph Tidemand og Hans Gude malte *Brudeferden i Hardanger* i 1848, med folkedrakter, fjord, bre og blikkstille vann. Retningen heter **nasjonalromantikk**. Bildet er vakkert og bygd sammen i et atelier. Fisk, regn og fattigdom fikk ikke plass.

      Når noe gammelt er i stykker, kan det **restaureres**. Da setter du det i stand med så lite nytt som mulig, og det nye skal kunne skilles fra det gamle av den som ser nøye etter. Å pusse det til det skinner, er noe annet. Da forsvinner sporene som gjorde det gammelt.

      Kultur flytter seg dessuten. På 1800-tallet kom japanske tresnitt til Paris. Malere der så store, rene flater og båter som ble kuttet av bildekanten. Snart gjorde de det samme på sin måte.`,
      { f: F.sammenlign("bolgen", "baatturen", { maks: 640 }), t: "A: Katsushika Hokusai, Bølgen, ca. 1831. B: Mary Cassatt, Båtturen, 1893–94. Finn tre ting Cassatt kan ha lært av japanske tresnitt.", stor: true },
      `Arv kan også **lages om igjen**. Frida Hansen hentet motivet til dette teppet fra en gammel folkevise, men formen er helt hennes egen tid. Hun fant opp en måte å veve åpne tepper på og tok patent på den.`,
      verk("olaf_liljekrans", "Teppet er 3,58 meter høyt. Hvilken del ville du laget et eget mønster av?", 270),
      { rad: [{ f: F.kunstverk("jordbaertyv", { tittel: true, maks: 260 }), t: "William Morris så trosten stjele jordbær i hagen. Finn stedet der mønsteret begynner på nytt." }, { f: F.kunstverk("rutevev", { tittel: true, maks: 250 }), t: "Åkle i rutevev. Teknikken lager bare trapper, aldri skrå linjer. Hvem som vevde det, vet ingen." }] },
      `### Når er et lån greit?
      1. Hvem har laget det?
      2. Er det hellig eller personlig?
      3. Har vi spurt?
      4. Sier vi hvor det kommer fra?
      5. Lager vi noe **eget**?

      Å ta noe fra en kultur på en urettmessig måte kalles **kulturell appropriering**. Det gjelder oftest når den som tar, har mest makt. Loven er en annen ting: **Opphavsretten** varer i kunstnerens liv og 70 år etter. Et mønster som har gått i arv i to hundre år, har ofte ingen kjent opphaver og er fritt etter loven. Men lov og greit er ikke alltid det samme.`,
      `### Det som ikke var lån
      Støperne i kongedømmet Benin, i dagens Nigeria, laget denne platen til palasset. I februar 1897 angrep britiske soldater byen og plyndret den. Flere tusen kunstverk ble spredt til museer i Europa og USA.`,
      { rad: [{ f: F.kunstverk("benin_plate", { tittel: true, maks: 300 }), t: "Den viktigste er størst. Hvordan er de andre plassert?" }, { f: F.kunstverk("idia", { tittel: true, maks: 180 }), t: "Idia var mor til kongen. Masken ble tatt i 1897." }] },
      `For hver ting i en samling finnes det en historie om hvem som har eid den, og hvordan den kom dit. Den heter **proveniens**. Står det «kjøpt i 1903», er det lurt å spørre: av hvem, og hvor fikk *de* den fra?

      Noe er på vei hjem. Det kalles **tilbakeføring**. I 2022 overførte Tyskland eierskapet til over 1000 gjenstander, og Horniman Museum i London til 72. British Museum har rundt 900 og har per 2026 ikke gitt dem tilbake. En britisk lov hindrer museet i å gi bort ting fra samlingen.`,
      { snakk: "En plate har stått trygt på et museum i 125 år. Millioner har sett den. Den ble plyndret. Fordel rollene: museet, en etterkommer av støperne, en skoleklasse fra Benin by og en turist. Hver får ett minutt. Etterpå bytter dere roller og svarer på det beste argumentet mot dere selv." },
      verksted(18, "Fra en arvet detalj", { tid: "tre skoletimer", trenger: "ruteark, blyant, myk skumplast eller tykk papp til stempel, plankebit 8 × 8 cm, saks, lim, to farger stoff- eller blokktrykkfarge, svamp, stoff eller papir 32 × 24 cm.", bytt: "Skjær stempelet av en stor potet eller en rot. Det varer én dag." }),
      { f: monster(), stor: true },
      `1. Finn **én ting med en historie** hjemme eller i nærheten. Spør noen hvor den kommer fra. Skriv svaret ned ord for ord.
      2. Tegn tre detaljer: en kant, en skrue, et hjørne, et blad.
      3. Velg én. Forenkle den til du kan klippe den ut på fem minutter.
      4. Sett den i en rute på 8 × 8 cm. Dette er **rapporten**.
      5. Klipp ut, lim på klossen, og prøvetrykk fire. Snu annenhver. Ser du noe nytt mellom dem?
      6. Regn: 32 : 8 = 4 bortover og 24 : 8 = 3 nedover. 4 · 3 = 12 trykk. Merk opp med blyant.
      7. Trykk. Rull eller dupp på ny farge for hvert trykk. La det tørke, og stryk på baksiden hvis det er stoff.
      8. Skriv **kilden** på baksiden: hva, hvor, hvem som fortalte det.`,
      etter("noen kan se slektskapet mellom tingen og mønsteret, men aldri ta feil av dem", "Blir trykket flekkete, er det for lite farge eller for hardt underlag: Legg et håndkle under. Går det skjevt, merket du ikke opp", "Bryt rapporten ett sted. Hvor lang tid tar det før noen oppdager det?"),
      `### Torsdag 13. mai
      Tarek og Åsne er på vei til Åpent verksted. Det regner litt. Utenfor bakeriet står stolene ute, og ved den halvmalte stolpen står kvinnen fra loggen. Grå jakke, stokk.

      Hun har stanset midt på fortauet. Hun løfter den venstre hånda og legger den på stolpen, omtrent der hoften er. Så flytter hun den. Litt opp. Litt ned. Rundt på baksiden. Der er det ingenting.`,
      { f: tomstolpe(), stor: true },
      `Hun står slik lenge. Så tar hun et skritt fram, og stokken slår borti en stol.

      «Unnskyld», sier Tarek. «Leter du etter noe?»

      «Ja», sier kvinnen. Hun snur seg mot stemmen, ikke mot ham. «Det skal henge en ting her. Med spikre.»

      Åsne ser på stokken. Den er hvit. Det sto det ingenting om i loggen.

      Tarek sier etterpå at det kjentes som når du endelig ser hva et bilde forestiller. Ingen av brikkene er nye. De har hatt dem alle sammen, noen siden januar. *Hånda. Hånda, ikke øynene.*

      «Vi vet hvor den er», sier Åsne. «Den ligger i en eske. Den er like hel. Vi kan følge deg.»

      «Det hadde vært fint», sier kvinnen. «Jeg heter Oddbjørg.»`
    ], oppg: [
      { grad: 1, sp: "Materiell eller immateriell kulturarv? a) en stavkirke b) å kunne bygge en klinkbåt c) et åkle d) en vuggesang", svar: "a) materiell b) immateriell c) materiell d) immateriell" },
      { grad: 2, sp: "Hva er proveniens, og hvorfor holder ikke «kjøpt i 1903» som svar?", svar: "Historien om hvem som har eid en ting, og hvordan den kom dit den er. Den som solgte den i 1903, kan ha stjålet den eller fått den av en som gjorde det." },
      { grad: 2, sp: "En duk er 48 × 40 cm, og rapporten er 8 × 8 cm. Hvor mange trykk?", svar: "48 : 8 = 6 og 40 : 8 = 5. 6 · 5 = 30 trykk." },
      { grad: 3, sp: "En kunstner døde i 1960. Når blir verkene fri for opphavsrett i Norge?", svar: "Vernetiden er 70 år etter dødsåret. 1960 + 70 = 2030, og den varer ut året. Fra 1. januar 2031 er de frie." },
      { grad: 4, sp: "Et klesmerke selger skjorter med et mønster fra et urfolk uten å nevne det. Bruk de fem spørsmålene, og gi merket et råd.", svar: "Et godt svar går gjennom spørsmålene: De har ikke sagt hvem som har laget det, ikke spurt, og ikke sagt hvor det kommer fra. Er mønsteret personlig eller hellig, bør det ikke brukes i det hele tatt. Råd: Trekk skjorta, ta kontakt, og lag heller noe nytt sammen med folk derfra mot betaling." },
      { grad: 5, sp: "Bla tilbake i boka før du leser videre. Skriv en liste over alt du nå forstår på en annen måte. Du bør finne minst sju ting.", svar: "Lista kommer i 5D. Har du funnet høyden, hakkene, det blanke feltet, baksidene, fredagene, mørket i metallrommet og hvorfor plakaten ikke fikk svar, har du sett mer enn klassen gjorde på fire måneder." }
    ] },
    ...V.kap5del()
  ],
  sam: ["Duodji er samisk håndverk, og det lages nå. Tema kan deles, men tegn som hører til slekt og tro, skal ikke lånes.", "Størrelse, sted og materiale kan si det ordene ikke klarer.", "Protestkunst tåler spørsmål. Propaganda gjør det ikke.", "Spør: Hvem laget det, er det hellig, har vi spurt, sier vi hvor det kommer fra, og lager vi noe eget?", "Opphavsretten varer i livet og 70 år etter.", "Et portrett er et valg, også når det er av deg selv.", "Begynn med et spørsmål, lag prøver, før logg, og sett av en femdel til det som går galt.", "«Ukjent» og «ingen» er ikke det samme."] }
]);
}
