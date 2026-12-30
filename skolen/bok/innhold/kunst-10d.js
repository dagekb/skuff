/* Kunst og håndverk 10, kapittel 4: Kunst og samfunn. Rammen, tabellene og hjelperne er forklart i kunst-10.js */
{
const { S, ROD, GRONN, BLA, GUL, GRA, TRE, FINER, STAL, MORK, KJOK, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, spor, arbeid, sjekk, tegn, kv, steg, papir } = BOKER["kunst-10"].v;

const folk = (x, y, s, klaer, har, o = {}) => G(x, y, s, P("M-26 78Q-26 34 0 34T26 78Z", klaer, 2, "#3b3b3b") + (o.slips ? P("M-5 35H5L3 66L0 72L-3 66Z", "#3b3b3b", 0) + P("M-9 34L0 46L9 34", "#f3f3f3", 1.4, "#3b3b3b") : o.krage ? P("M-11 36L0 48L11 36", "#f3f3f3", 1.4, "#3b3b3b") : "") + E(0, 16, 14, 17, "#e4e2dd", 2, "#3b3b3b") + (o.hatt ? P("M-22 8H22M-14 8V-4Q0 -12 14 -4V8Z", "#6d6d6d", 2, "#3b3b3b") : P(har, "#6d6d6d", 1.8, "#3b3b3b")) + C(-5, 17, 1.6, "#3b3b3b", 0) + C(5, 17, 1.6, "#3b3b3b", 0) + strek("M-4 25Q0 27 4 25", "#3b3b3b", 1.6));
const HAR = ["M-15 18Q-18 -6 0 -6T15 18Q13 2 0 2T-15 18Z", "M-16 24Q-20 -7 0 -7T16 24Q16 4 6 3Q-8 8 -12 6Z", "M-15 14Q-16 -5 0 -5T15 14Q8 4 0 4T-15 14ZM-6 -6a7 7 0 1 1 12 0Z"];
const foto58 = () => fig(640, 330, R(0, 0, 640, 330, "#cfcdc8", 0, 0) + R(60, 10, 520, 120, "#aeaca6", 0, 1.6, "#3b3b3b") + seri(24, i => R(80 + (i % 12) * 41, 24 + Math.floor(i / 12) * 48, 26, 24, "#e9e7e1", 0, 1.4, "#3b3b3b")) + R(0, 236, 640, 94, "#9d9b95", 0, 0) + seri(12, i => folk(45 + i * 50, 138 + (i % 2) * 8, .98, ["#dedcd6", "#b9b7b1", "#c9c7c1"][i % 3], HAR[(i * 2) % 3], { krage: i % 3 === 0 })) + [150, 320, 490].map((x, i) => folk(x, 200, 1.5, "#565550", "", { slips: true, hatt: i !== 1 }) + (i === 1 ? G(x, 200, 1.5, P("M-14 12Q-16 -4 0 -4T14 12Q8 3 0 3T-14 12Z", "#6d6d6d", 1.8, "#3b3b3b")) : "")).join("") + R(3, 3, 634, 324, "none", 0, 8, "#f6f4ee"), "Et svart-hvitt fotografi foran en ny blokk. Tre menn i mørke dresser står foran. Bak dem står en rekke kvinner.");
const kullsteg = () => fig(640, 220, [0, 1, 2].map(i => { const b = ["#8b8781", "#4a4743", "#2c2a28"][i]; return G(10 + i * 212, 6, 1, R(0, 0, 196, 160, b, 0) + (i ? P("M150 0H196V30Z", "#f3efe6", 0) + P("M60 160V100Q60 78 96 78T132 100V160Z", i > 1 ? "#6d6963" : "#8b8781", 0) + C(96, 52, 24, i > 1 ? "#8d8982" : "#9d9992", 0) + P("M104 30Q124 40 119 62Q112 74 100 75Q112 52 104 30Z", "#f3efe6", 0) : "") + (i > 1 ? P("M112 82Q132 88 132 106V160H122Q126 110 112 82Z", "#f3efe6", 0) + P("M40 132H156L150 148H46Z", "#d8d3c8", 0) + E(72, 128, 15, 9, "#f3efe6", 0) + P("M60 160V100Q60 78 84 78Q66 100 74 160Z", "#1b1a19", 0) : "") + TX(98, 188, ["1 grå grunn", "2 visk ut lyset", "3 legg inn det svarte"][i], { s: 19 })); }).join(""), "Tre steg i kull. Først et helt grått ark. Så er lyset visket fram på et ansikt. Til slutt er skyggene gjort nesten svarte.");
const kart = () => fig(620, 230, [0, 1].map(i => G(10 + i * 310, 6, 1, R(0, 0, 290, 176, "#eef0e6", 0) + P("M0 130Q70 110 120 140T290 120V176H0Z", "#c6dbe4", 1.8) + P("M150 96Q180 40 230 70T280 90", "none", 1.8, GRA) + P("M166 98Q190 56 226 80T266 96", "none", 1.8, GRA) + (i ? seri(4, k => R(170 + k * 25, 84 - (k % 2) * 8, 18, 9, S, 0, 0)) + TX(212, 60, "Lia", { s: 22 }) : TX(206, 46, "Kvernhaugen", { s: 20, v: 500 })) + TX(70, 60, "Kvernsund", { s: 20, v: 500 }) + TX(145, 206, i ? "bykart 1960" : "bykart 1950", { s: 19 }))).join(""), "To kart over det samme stedet. På kartet fra 1950 heter høyden Kvernhaugen. På kartet fra 1960 er det tegnet fire blokker der, og navnet er Lia.");
const strimmel = () => fig(640, 200, R(10, 10, 620, 110, "#f7f2e4", 2) + R(30, 26, 580, 78, "none", 0, 1.4, GRA, 'stroke-dasharray="7 6"') + strek("M40 92H600", "#b7a98c", 2.6, 'stroke-dasharray="8 5"') + [80, 104, 128].map(x => P(`M${x} 90V72h12v18ZM${x - 3} 73l9 -9l9 9`, "none", 2, S)).join("") + P("M260 90V74h12v16ZM257 75l9 -9l9 9", "none", 2) + strek("M276 66l10 -8M282 76l12 -4", S, 2) + P("M340 64q9 -10 17 0q8 -10 17 0M400 48q9 -10 17 0q8 -10 17 0M456 58q9 -10 17 0q8 -10 17 0", "none", 2.6, S) + P("M540 40q9 -10 17 0q8 -10 17 0", "none", 2.6, S) + mm(10, 142, 630, 142, "400 ferdig, 440 klippet", { under: true }) + "", "En smal, brodert strimmel. Til venstre står tre små hus. Mot høyre blir hustakene til fugler som flyr. Det meste av flaten er tom.");
const kopper = () => fig(640, 200, seri(12, i => G(36 + i * 51.6, 30, 1, strek("M0 0V14", MORK, 3) + P("M-17 20H17V46Q17 60 0 60T-17 46Z", i > 2 ? "#fffdf6" : "#dfe7ea") + P("M17 26q14 0 14 11t-15 11", "none", 3) + (i < 3 ? TX(0, 46, ["O", "A", "B"][i], { s: 18 }) : ""))) + R(6, 14, 628, 10, FINER, 0) + TX(110, 130, "tre med navn", { s: 19 }) + TX(420, 130, "ni uten", { s: 19 }) + strek("M20 104H190M196 104H624", GRA, 2) + TX(320, 176, "utkast til «Dugnadskaffe», Jakub, 10D", { s: 18, v: 500 }), "Tolv hvite kopper på rekke under en hylle. De tre første har en bokstav malt på seg. De ni andre er blanke.");

BOKER["kunst-10"].mer = [...(BOKER["kunst-10"].mer || []), () => [
{ navn: "Kunst og samfunn", laer: ["å plassere et kunstverk i tid og si hvorfor det ser ut som det gjør", "å fortelle hvordan samiske kunstnere har brukt kunst i kampen for rettigheter", "å lage et verk som sier noe om din egen tid"],
  inn: [
    `Etter jul får klassen en bærepose fra biblioteket i Kvernsund. I den ligger det tre bøker om byen og en lapp: «Kanskje noe her?»

    Dette kapitlet handler om hvem som får være med på bildet. Det gjelder i kunsthistorien, i lærebøker og i Kvernsund.`,
    { f: F.kunsttid({ ider: ["baldishol", "ginevra", "ester", "ruysch", "hestemarked", "morisot", "savio_sarvvis"], tittel: true }), t: "Sju verk fra denne boka i tid", stor: true },
    `Se på tidslinjen før du leser videre. Fire av verkene er laget av kvinner, og ett av en samisk kunstner. Ett har vi ikke noe navn på i det hele tatt. Spør læreren hvor mange av dem som sto i en vanlig kunsthistorie for femti år siden.`
  ],
  del: [
    { navn: "Hvem kom med i historien?", ferd: ["kh10-kunsthistorie"], km: "KM13552 KM13553", antall: [2, 2, 2, 2, 1], inn: [
      `Kunsthistorie er mer enn årstall. Spør **hvorfor** det så slik ut akkurat da. Hva hadde de av materialer? Hvem betalte? Hva var forbudt? Hva var nettopp funnet opp? Malingstuben, toget og fotografiet endret kunsten like mye som ideene gjorde: Med tuber i veska og en togbillett kunne en maler plutselig arbeide ute.`,
      { tab: [["Retning", "Omtrent når", "Kjennetegn"], ["barokk", "1600–1750", "sterkt lys mot mørke, drama"], ["realisme", "fra 1850", "hverdag og arbeid slik det var"], ["impresjonisme", "1870–1890", "raske strøk, lyset akkurat nå"], ["ekspresjonisme", "1905–1920", "følelser, sterke farger, forenkling"], ["kubisme", "fra 1907", "flere synsvinkler samtidig"], ["popkunst", "1950–1970", "reklame, varer, gjentakelse"]], t: "Seks europeiske retninger. Grensene er glidende, og navnene er ofte satt på etterpå." },
      `### To rom fulle av folk`,
      kv("nattevakten", 440),
      `**Se etter:** Rembrandt van Rijn fikk i oppdrag å male et kompani i borgervakten i Amsterdam. Hvem får lyset? Hvem må nøye seg med en hatt bak en skulder? Bildet er nesten fire meter høyt, og det var de avbildede som betalte. Gruppebilder var som regel en rekke ansikter ved siden av hverandre. Her er alle på vei et sted.`,
      kv("ester", 440),
      `**Se etter:** Artemisia Gentileschi maler øyeblikket da Ester går uoppfordret inn til kongen for å redde folket sitt. Mål avstanden mellom de to med fingrene. Hva fyller den? Lyset er på henne, selv om det er han som har makten. Begge bildene er barokk. Hva er likt i måten lyset er brukt på?`,
      `### Portene
      Hvem fikk lære å male slik? I London tok akademiet inn den første kvinnen i 1860, etter at hun hadde søkt med bare initialene sine. I Paris ventet de til 1897, i Berlin til 1919. En viktig grunn var at undervisningen brukte nakne modeller, og det ble regnet som upassende for kvinner. Uten den opplæringen kunne de vanskelig lage de store bildene med mange mennesker, og det var de som ga mest status.

      Harriet Backer og Kitty Kielland fikk ikke gå på akademiet i München. De tok privattimer.

      I 1971 spurte kunsthistorikeren Linda Nochlin hvorfor det ikke hadde vært noen store kvinnelige kunstnere. Svaret hennes var at det ikke handlet om evner. Det var **skolene og reglene** som hadde stengt dem ute.`,
      { feil: "«Det var ikke noen kvinner som malte før i tida.»", rett: "Det var det. Artemisia Gentileschi, Judith Leyster og Rachel Ruysch levde av å male på 1600-tallet. Leysters bilder ble etterpå solgt som om andre hadde laget dem. Når noen mangler i historien, kan det være fordi de ikke fikk lage noe, fordi det ble borte, eller fordi ingen skrev det opp. Det er tre ulike ting." },
      `Europa er heller ikke hele historien. Edofolkets støpere i Benin by, i dagens Nigeria, laget plater og portretter i metall på 1500-tallet. I 1897 plyndret britiske soldater byen. Flere land har siden overført eierskapet til Nigeria. British Museum hadde per 2026 ikke gjort det.`,
      { eks: "Dagrun viser et bilde uten navn: en ung kvinne ved et gjerde, en liten jente med ryggen til, og hvit damp bak stengene. Oliwia skal plassere det i tid.", los: ["Tingene: Dampen kommer fra tog. Da er bildet laget etter at jernbanen kom til byene, altså etter omtrent 1840.", "Klærne: hatt med blomster, lang kjole med knapper. Det passer med 1860–1890.", "Måten det er malt på: Tynne, raske strøk i dampen, men tydelige ansikter. Hverdag, ikke helter.", "Gjetning: 1860–1890, realisme på vei mot impresjonisme.", "Kontroll hos museet: *Jernbanen* av Édouard Manet, 1873. Hun bommet ikke, og hun kunne si hvorfor."] },
      arbeid(13, "hverdag i barokklys", { tid: "tre økter", trenger: "et ark kraftig, ru papir (A3), trekull i pinne og litt sammenpresset kull, knetgummi, papirtørkle, malerteip, en skrivebordslampe og en venn som sier ja til å sitte.", bytt: "Uten kull: svart fettstift, eller blyant 6B lagt på siden. Uten knetgummi: vanlig viskelær skåret til en spiss.", trygt: "Kull støver. Bank støvet ned i søpla, og blås det ikke ut i rommet." }),
      { f: kullsteg(), t: "Du begynner midt i skalaen og arbeider begge veier", stor: true },
      `1. Finn en hverdagsting folk gjør: å skrelle en appelsin, lese en melding, knyte en sko.
      2. Slå av taklyset. Sett én lampe høyt på den ene siden. Fotografer tre oppstillinger, og velg den der halve ansiktet er borte.
      3. Teip arket fast. Gni kull ut over hele arket med papirtørkle til det er jevnt grått.
      4. Tegn omrisset med svake streker. Mål med blyanten på strak arm: Hvor mange hoder høy er figuren?
      5. **Visk fram lyset.** Knetgummien er tegneredskapet nå. Begynn med det lyseste: kanten av kinnet, en knoke, papiret personen holder.
      6. **Legg inn det svarte.** La store deler av bakgrunnen og skyggesiden smelte sammen. Der trenger du ikke omriss.
      7. Gå tre meter bakover og mys. Ser du bare tre–fire flekker? Da er det bra. Er det flekker overalt, slår du sammen noen av dem.
      8. Skriv tittel, og sett bildet i en ramme (arbeid 6) eller mellom to kartonger.`,
      sjekk("Bildet", "øyet går til ett sted først, og en som ikke kjenner motivet, kan si hva personen gjør.", "Blir alt grått, mangler du det helt svarte. Bruk presset kull på ett sted, og sammenlign. Er ansiktet flatt, har du tegnet begge øynene like tydelig. La det ene forsvinne.", "Barokkens lys gjorde helter av helgener og konger. Hvem i hverdagen din fortjener det?"),
      `### Kvernsund bygger
      Den ene boka i posen er tykk, har gullskrift på ryggen og kom ut i 1983: *Kvernsund bygger. 25 år med Lia*. På side 14 er det et bilde.`,
      { f: foto58(), t: "«Fra åpningen av Lia i 1958. Foran fra venstre ordfører Olaf Dyrnes, arkitekt Arnfinn Berg og byggmester Bernt Kleiv. Damene bak er ikke navngitt.»", stor: true },
      `Nour leser høyt fra teksten. Den forteller om arkitekt Bergs «geniale lille kjøkken», der «hver centimeter er gjennomtenkt». Det står ingenting om hvordan han tenkte det gjennom.

      «Tell dem», sier Oliwia.`,
      { tenk: "Tell personene bak. Hvor har dere møtt det tallet før? Skriv én setning om det bildet *viser*, og én om det bildeteksten *gjør*.", svar: "Det er tolv. Det er tolv rader på skapdøra og tolv kroker i gangen. Bildet viser tolv kvinner foran Lia. Teksten gir navn og yrke til tre av femten og gjør resten til bakgrunn. At det er de samme tolv, vet vi ikke ennå." },
      tegn(8, "fem valører", "Tegn fem ruter på rad. Den første er papiret, den siste er så svart du får det. Lag de tre i midten så hoppene blir like store. Bruk så bare disse fem til å tegne et egg på et hvitt ark, med lampe fra siden. Hvor er skyggen mørkest: på egget, eller på papiret under? Skyggen under egget får igjen litt lys fra papiret. Finn det stedet.", F.kroppsform("kule", { lys: "venstre", stil: "blyant" }))
    ], oppg: [
      { grad: 1, sp: "Hvilken retning passer best? a) En kopp sett forfra og ovenfra samtidig. b) Suppebokser på rekke. c) Et ansikt i skarpt lys mot et svart rom.", svar: "a) kubisme b) popkunst c) barokk" },
      { grad: 2, sp: "Hvor mange år gikk det fra akademiet i London tok inn den første kvinnen, til Berlin gjorde det? Skriv én grunn til at det tok så lang tid.", svar: "1919 − 1860 = 59 år. En grunn var at undervisningen brukte nakne modeller, og det ble regnet som upassende for kvinner." },
      { grad: 3, sp: "Hvordan kan malingstuben og toget ha ført til nye motiver?", svar: "Med ferdig maling i tuber kunne malerne ta med seg fargene ut. Toget tok dem raskt til strender, landsbyer og forsteder. De malte derfor vær, fritid og nye steder på stedet, og ikke bare i atelieret." },
      { grad: 4, sp: "Sammenlign lyset i *Nattevakten* og *Ester foran kong Ahasverus*. Hvem peker det på, og passer det med hvem som har makten i bildet?", svar: "I Nattevakten faller lyset på de to foran og på jenta i gult, altså både på dem med rang og på en som ikke ser ut til å høre til. I bildet av Ester får hun lyset, enda kongen har makten. Lyset forteller hvem fortellingen handler om, ikke hvem som bestemmer." },
      { grad: 5, sp: "En lærebok fra 1970 har åtti kunstnere, og tre av dem er kvinner. Forlaget sier: «Vi tok med de viktigste.» Skriv et svar som bruker Nochlin, og foreslå to ting forlaget kunne gjort uten å pynte på historien.", svar: "Et godt svar spør hvem som har bestemt hva som er viktig, og peker på at skoler og regler stengte kvinner ute, så utvalget bygger på et utvalg. Forslag: ta med kunstnerne som var kjent i sin egen tid og siden glemt, og skriv åpent om hvem som ikke fikk utdanning. De kan også ta med tekstil og annet arbeid som lenge ikke ble regnet som kunst." }
    ] },

    { navn: "Kunst og rettigheter i Sápmi", ferd: ["kh10-samisk"], km: "KM13553 KM13552", antall: [2, 2, 2, 1, 2], inn: [
      `Fra midten av 1800-tallet og langt inn på 1900-tallet førte den norske staten en politikk der samer, kvener og skogfinner skulle bli norske i språk og levemåte. Det kalles **fornorsking**. I 2023 la Sannhets- og forsoningskommisjonen fram rapporten sin, og 12. november 2024 ba Stortinget om unnskyldning.

      Mye samisk kunst handler om det som ble tatt, og om det som lever. **Sápmi** (nordsamisk) er det samiske området i Norge, Sverige, Finland og Russland.`,
      kv("savio_sarvvis", 440),
      `John Savio (1902–1938) skar tresnitt av mennesker, rein og ulv i en tid da få andre viste samisk liv innenfra. Han solgte lite mens han levde. I dag har han sitt eget museum i Kirkenes. **Se etter:** Tauet til mannen foran er bare en tynn strek, og likevel den viktigste i bildet. Hva hadde skjedd om det var tykkere? Hva er hvitt i dette bildet: papiret eller blekket?`,
      `### En hel generasjon på én gang
      I 1978 flyttet åtte unge kunstnere sammen i bygda Máze (nordsamisk; norsk: Masi). De kalte seg **Mázejoavku**, Masi-gruppen. De ville at samisk kunst skulle være samtidskunst på egne vilkår, ikke et tillegg til norsk kunst.

      Samtidig ville staten bygge ut elva mellom Kautokeino og Alta. Høsten 1979 satte samiske aktivister opp en lavvo foran Stortinget og sultestreiket. Kraftverket ble bygd likevel. Men saken førte til at sameloven kom i 1987, og at Sametinget ble åpnet i 1989.`,
      { tab: [["Kunstner", "Verk", "Grep"], ["Britta Marakatt-Labba", "*Garjját* (nordsamisk: Kråkene), 1981", "en flokk kråker blir til politifolk, i broderi"], ["Synnøve Persen", "utkast til samisk flagg, 1977", "et flagg sier: Vi er her"], ["Hans Ragnar Mathisen", "kart over Sápmi", "samiske stedsnavn på kartet"], ["Máret Ánne Sara", "*Pile o'Sápmi*, fra 2016", "reinskaller stablet foran makten"], ["Joar Nango", "*Girjegumpi*, fra 2018", "et bibliotek på reise"]], t: "Fem kunstnere og fem grep. Verkene er vernet, så vi viser dem ikke her. Søk dem opp hos Nasjonalmuseet." },
      `Det felles samiske flagget ble vedtatt i 1986 og er tegnet av Astrid Båhl. Ringen står for sol og måne.

      I 2025–26 fylte Máret Ánne Sara den store hallen i Tate Modern i London med *Goavve-Geabbil*, laget av blant annet skinn, bein, lyd og lukt. Samisk kunst er altså ikke noe som *var*. Den er på de største scenene nå.

      ### Duodji
      **Duodji** (nordsamisk) er samisk håndverk og kunsthåndverk, både det å skape og det som blir laget. På lulesamisk heter det *duodje* og på sørsamisk *duedtie*. Den som lager, er en **duojár** (nordsamisk). Materialet bestemmer ikke om noe er kunst eller håndverk, og mange kunstnere arbeider med begge deler samtidig.`,
      { regel: "Du kan lære av **grepet**: en flokk som blir til noe annet, et kart med dine egne navn, mye tomrom rundt små figurer. Du kopierer **ikke** gákti (nordsamisk: kofte), bånd som hører til en slekt, eller tegn fra samiske trommer. De er ikke pynt som ligger klar til bruk. Nevn kunstneren som ga deg ideen. Er du i tvil, spør du en som kan duodji.", navn: "Lær av grepet, ikke kopier tegnet" },
      { eks: "Sverre vil lage noe om et skogholt der han lekte som liten. Nå er det parkeringsplass. Han har sett *Garjját*. Hvordan låner han grepet uten å låne bildet?", los: ["Hva er grepet? Noe kjent forvandler seg gradvis til noe annet fra den ene siden til den andre.", "Hva er hans egen sak? Trærne som ble borte, og navnet på holtet, som ikke står på noe kart.", "Hva kan forvandle seg? Stammene til streker på asfalten. Begge er loddrette og står på rekke.", "Hvor er vendepunktet? To tredeler ut, der én strek fortsatt har greiner.", "Hva sier han i teksten? «Etter Britta Marakatt-Labbas måte å la én ting bli til en annen.»"] },
      arbeid(14, "en brodert fortelling på førti centimeter", { tid: "fem til seks økter", trenger: "ubleket lin eller bomull på 440 × 140 mm, broderigarn i svart og én farge, broderinål, liten broderramme, blyant 2H og strykejern.", bytt: "Et gammelt laken er fint broderistoff. Uten garn kan du tegne strimmelen med tusj i samme mål.", trygt: "Fest nåla i stoffet når du tar pause, og tell nålene før du går." }),
      { f: strimmel(), t: "Et utkast: hustak som blir til fugler", stor: true },
      `1. **Saken.** Velg noe der noen har mistet et sted, et navn eller retten til å bestemme. Det kan være lite. Skriv den i én setning.
      2. **Utkast.** Tegn strimmelen i full størrelse, 400 × 100 mm. Bruk små figurer, og la minst halvparten av flaten være tom.
      3. Sett kryss der forvandlingen skjer. Tegn figuren i fem mellomtrinn på et annet ark, og velg to av dem.
      4. Legg stoffet over utkastet mot et vindu, og før over med blyant 2H.
      5. Sy de lange linjene med stilkesting, de korte med attersting. Hold tråden kortere enn underarmen, og bruk to av de seks trådene i garnet.
      6. Bruk svart til alt, og den andre fargen på ett eneste sted. Hvor?
      7. Press fra baksiden på et håndkle, så stingene ikke blir flate. Brett 20 mm rundt, og fald for hånd.
      8. Sett strimlene fra hele klassen etter hverandre. Tjuefire strimler blir 24 · 40 cm = 9,6 m. *Historjá* av Marakatt-Labba er nesten 24 m.`,
      { f: F.teknikkark("stilkesting", { min: 210 }), stor: true },
      sjekk("Strimmelen", "en annen kan peke på stedet der noe forandrer seg, og si hva det handler om.", "Rynker stoffet seg, strammer du for hardt eller syr uten ramme. Skjønner ingen forvandlingen, mangler det et mellomtrinn. Sprett opp og legg det inn.", "Tekst er også bilde. Kan ett navn sys inn der det har vært borte?"),
      `### Navnet på høyden
      Bok nummer to i posen er en samling gamle bykart. Klassen legger to av dem ved siden av hverandre.`,
      { f: kart(), t: "Samme sted med ti års mellomrom", stor: true },
      `«Kvernhaugen», leser Nour. Hun har bodd der hele livet og aldri hørt det. Ingen sultestreiket for det navnet, og hun vet at det ikke kan sammenlignes. Men hun skriver spørsmålet i feltmappa: *Hvem bestemte det?* Det er det samme spørsmålet hver gang noe får nytt navn.`,
      { snakk: "Finnes det steder, retter, leker eller personer hos deg som har mistet navnet sitt eller fått et nytt? Hvem bestemte det, og hvem husker det gamle?" }
    ], oppg: [
      { grad: 1, sp: "Hva betyr ordene? a) duodji (nordsamisk) b) Sápmi (nordsamisk) c) fornorsking", svar: "a) samisk håndverk og kunsthåndverk b) det samiske området i Norge, Sverige, Finland og Russland c) politikken som skulle gjøre samer, kvener og skogfinner norske i språk og levemåte" },
      { grad: 2, sp: "Sett i tidsrekkefølge: Sametinget åpner · Masi-gruppen starter · felles samisk flagg vedtas · sultestreiken foran Stortinget", svar: "Masi-gruppen starter (1978) · sultestreiken (1979) · flagget vedtas (1986) · Sametinget åpner (1989)" },
      { grad: 3, sp: "Hvorfor kan et kart være politisk kunst?", svar: "Et kart viser hvem som har fått bestemme navnene og grensene. Når Hans Ragnar Mathisen tegner samiske stedsnavn på kartet, gjør han synlig at stedene var i bruk og hadde navn før de norske kom på kartet." },
      { grad: 4, sp: "Saken om elva ble tapt, men mange mener den likevel førte til en seier. Forklar hvordan, og hva kunst kan gjøre i en slik sak som en lov ikke kan.", svar: "Kraftverket ble bygd, men saken førte til sameloven og Sametinget. En lov kan gi rettigheter. Kunsten kan få folk til å kjenne hva saken gjelder, holde den levende etterpå og gi dem som sto i den, et felles bilde." },
      { grad: 5, sp: "En klasse vil bruke tegn fra en samisk tromme på fanen sin «for å vise respekt». Skriv til klassen. Forklar hva du ville gjort i stedet, og begrunn det med noe fra historien.", svar: "Et godt svar er vennlig og konkret. Mange trommer ble brent eller tatt fra eierne under misjonen på 1600- og 1700-tallet, og tegnene hører til tro og bestemte mennesker. Å bruke dem som pynt gjentar at noen tar noe uten å spørre. Klassen kan heller vise verk av samiske kunstnere med navn, bruke egne tegn på fanen, eller spørre en samisk forening om et samarbeid." }
    ] },

    { navn: "Ditt eget verk om samtida", ferd: ["kh10-samtid"], km: "KM13553", antall: [2, 2, 1, 1, 1], inn: [
      `Kunst om samtida begynner med noe du ikke er ferdig med å tenke på. Noe som er urettferdig, rart, pinlig, nytt eller i ferd med å forsvinne. «Miljø» er for stort til å lage noe av. «Alle jakkene i mistet-kassen» går an.`,
      `### Fra sak til idé
      1. **Saken** i én setning. «Folk blir sittende alene i kantina.»
      2. **Det konkrete:** en ting, et sted, en lyd, et tall. En tom stol.
      3. **Grepet:** forstørre, gjenta, bytte materiale, fjerne, snu på hodet.
      4. **Møtet:** Hvor treffer folk verket, og hva gjør de da?

      En **metafor** lar én ting stå for noe annet. Den som ser, må gjøre litt av arbeidet selv. Et slagord gjør det for dem, og er glemt ved neste hjørne.`,
      { tab: [["Grep", "En stol blir til", "Da handler det om"], ["forstørre", "en stol på fire meter", "å føle seg liten"], ["gjenta", "førti like stoler, én snudd", "å skille seg ut"], ["bytte materiale", "en stol av is", "noe som ikke varer"], ["fjerne", "en stol uten sete", "et løfte som ikke holder"], ["flytte", "en stol midt i en rundkjøring", "å ikke høre til"]], t: "Én ting, fem grep" },
      `Materialet snakker også. Olafur Eliasson og geologen Minik Rosing lot ekte is fra Grønland smelte på torg i København, Paris og London. Hannah Ryggen vevde politikk i ull. Det tar lang tid å veve, og den tida ligger i bildet. Hva betyr det at verket ditt er av papp, hår, brød eller lys?`,
      kv("stieglitz", 330),
      `Alfred Stieglitz tok bildet på et skip i 1907. De nederst reiste på den billigste plassen. **Se etter:** Landgangen deler bildet i to. Følg den med fingeren. Hvem er over, og hvem er under? Ingen i bildet gjør noe spesielt. Likevel handler det om hvem som får stå hvor.`,
      kv("syke_barn", 340),
      `Edvard Munch malte *Det syke barn* etter at han hadde mistet søsteren Sophie. **Se etter:** Malingen er skrapt og malt over mange ganger. Hvorfor kan det passe bedre til dette minnet enn en glatt overflate? Materialet forteller sammen med motivet.`,
      `### Modig og redelig
      Kritiser makt, ordninger og vaner, ikke enkeltpersoner i klassen. Handler verket om noens liv, må de ha sagt ja. Skal du vise noe sårt, tenker du på hva en som har opplevd det, vil møte. Du trenger aldri å fortelle noe privat om deg selv.`,
      { eks: "Jakub vil lage noe om dem som gjør arbeidet uten å bli nevnt. Hvordan går han fra sak til verk?", los: ["Saken: «På bildet fra 1958 har tre av femten navn.»", "Det konkrete: Hver gang noe blir åpnet, er det noen som koker kaffen. En kopp.", "Grepet: gjenta. Tolv like, hvite kopper på rad. Tre har en bokstav, ni er blanke.", "Møtet: Koppene henger ved kaffebordet. Folk må ta en for å få kaffe. Tar de en med navn, eller en uten?", "Test: Fem personer prøver. Fire tar en blank, «for de andre er vel noens». Det var ikke planlagt, og det er det beste ved hele verket."] },
      { f: kopper(), t: "Utkastet til Jakub", stor: true },
      arbeid(15, "én ting, ett grep", { tid: "fire økter", trenger: "en hverdagsting du kan forandre, det grepet krever (saks, sag, maling, lim, tråd, gips), kamera og en avtale om et sted å vise det.", bytt: "Ting fra bruktbutikken, mistet-kassen (etter at fristen er ute) eller kjelleren.", trygt: "Skal du ta fra hverandre noe, velger du ikke ting med ledning, batteri, trykk eller glass. Heng ingenting over hodet på folk uten at en voksen har sjekket festet." }),
      `1. Skriv ti ting som irriterte eller undret deg denne uka. Stryk de som kan passe på en T-skjorte.
      2. Velg én. Finn tre ting som kan stå for den. Velg den kjedeligste.
      3. Tegn tingen med alle fem grepene fra tabellen, to minutter på hver.
      4. Prøv det beste i papp eller på et foto. Vis det til én, og spør: «Hva ser du?», og så: «Hva tenker du på?» Ikke forklar.
      5. Lag det ferdige verket. Gjør bare *ett* grep, og gjør det skikkelig. Slurv blir en del av meningen enten du vil eller ikke.
      6. Velg sted. Avtal det med den som har ansvar for stedet.
      7. Stå et stykke unna i en halvtime. Skriv hvem som stopper, og hva de sier.
      8. Bestem deg: Skal verket bli tydeligere, eller skal det få være åpent?`,
      sjekk("Verket", "minst tre stopper, og to av dem sier noe om saken uten at du har nevnt den.", "Går alle forbi, står det for høyt, for mørkt eller for likt omgivelsene. Ler alle når det er alvor, er kontrasten for stor. Sier alle det samme som du har skrevet på lappen, trenger du kanskje ikke lappen.", "Lag det om igjen for en annen tid. Hva hadde tingen vært i 1957?"),
      `### En uke i februar
      Koppene henger på prøve ved kaffebordet på lærerrommet. Etter tre dager har noen vasket alle tolv og satt dem i skapet. På lappen står det: «Hvem sine er disse?»

      Jakub tar bilde av lappen. Han er ikke sikker på hvordan den skal med, men han er helt sikker på at den skal det.`,
      { tenk: "Er lappen fra lærerrommet en del av verket? Hvem har i så fall laget den?", svar: "Her finnes ikke ett riktig svar. Noen vil si at verket er koppene slik Jakub hengte dem opp. Andre vil si at verket er det som skjer rundt dem, og da hører lappen til. Den som skrev den, visste ikke at hen laget kunst. Et godt svar sier hva du mener et verk er, og bruker det begge veier." }
    ], oppg: [
      { grad: 1, sp: "Hvilket grep er brukt? a) En blyant på tre meter. b) Hundre par sko på en trapp. c) En hammer av ull.", svar: "a) forstørre b) gjenta c) bytte materiale" },
      { grad: 2, sp: "Gjør saken mindre: «Verden er urettferdig.» Skriv tre setninger som går an å lage noe av.", svar: "For eksempel: «Alle i klassen vet hvem som blir valgt sist.» «Vaskeren hilser på alle, og tre hilser tilbake.» «Bussen til Lia går én gang i timen, bussen til sentrum går fire.»" },
      { grad: 3, sp: "Tjue kopper der bare tre har hank. Skriv to ulike ting verket kan handle om.", svar: "For eksempel: hvem som får hjelp og hvem som brenner seg, eller at noe er laget så bare noen få kan bruke det." },
      { grad: 4, sp: "Et verk skal minne om noen som har vært mobbet. En gruppe vil bruke ekte meldinger fra elever på skolen, uten navn. Vurder ideen, og foreslå noe som er minst like sterkt.", svar: "Selv uten navn kan de som skrev og fikk meldingene, kjenne dem igjen, og de har ikke sagt ja. Da kan verket skade dem det skulle støtte. Noe like sterkt kan være en mobil som vibrerer mot et trebord uten at noen kan se hva som står, eller egne setninger som gruppa har skrevet sammen." },
      { grad: 5, sp: "Noen sier: «Må du forklare kunsten, er den ikke god.» Andre sier: «Uten forklaring er den bare for dem som alt vet.» Skriv din mening, og bruk koppene til Jakub i begge retninger.", svar: "Koppene virker uten forklaring fordi folk må velge en kopp, og valget sier noe. Men den som ikke vet om bildet fra 1958, går glipp av hvorfor det er tolv. Et godt svar finner en vei imellom, for eksempel at verket må gi noe uten tekst, og at en kort tekst kan gi mer til den som vil." }
    ] },
    { navn: "Test deg selv: kapittel 4", km: "KM13553 KM13552", inn: [
      `### Slik viser du det: å skrive om et kunstverk
      En bildeanalyse er ikke å gjette hva kunstneren «egentlig» mente. Du skal vise hvordan bildet virker, så en annen kan følge blikket ditt. Fire avsnitt holder lenge.

      1. **Fakta:** hvem, hva, når, teknikk, størrelse, hvor det er. To setninger.
      2. **Beskrivelse:** Hva ser du? Begynn med det største, og gå mot detaljene. Ikke tolk ennå.
      3. **Virkemidler:** Hvordan er det laget? Velg to eller tre som betyr mest, og si hva de *gjør*.
      4. **Tolkning og sammenheng:** Hva handler det om, og hva har det med sin tid å gjøre?

      Setningen som skiller en god analyse fra en vanlig, har tre ledd: **virkemiddel, hvor i bildet, virkning.** «Diagonalen» er en liste. «Tauet går på skrå gjennom bildet og binder mannen til reinen, så vi kjenner draget» er en analyse.`,
      { tab: [["Svakt", "Bedre"], ["Det er brukt mye mørkt.", "Mørket fyller halve bildet, så hånda i lyset blir det eneste vi ser."], ["Bildet er spennende.", "Vi vet ikke hva hun ser på, og leter etter det utenfor kanten."], ["Kunstneren vil si at …", "Det kan leses som …, fordi …"]], t: "Bytt ut meninger med noe som kan pekes på" },
      `Bruk etternavnet på alle kunstnere, også på kvinner. Skriv *kan*, *virker som* og *tyder på* når du tolker, men ikke når du beskriver. Står det en hest i bildet, trenger du ikke skrive at det virker som en hest.

      Tre feil går igjen. Den første er å fortelle hele livet til kunstneren. Ta bare med det som hjelper oss å se bildet. Den andre er å nevne ti virkemidler uten å si hva noen av dem gjør. Den tredje er å slutte før siste avsnitt, så leseren sitter igjen med alle delene og ingen helhet.

      Øv muntlig først. Dekk til bildet, og la en venn tegne det etter det du sier. Der tegningen blir feil, mangler det noe i beskrivelsen din.

      Når du sammenligner to verk, trenger du et spørsmål som gjelder begge: Hvem får plass? Hvor er lyset? Hva skjer rett utenfor kanten? Med et slikt spørsmål slipper du å skrive to analyser og lime dem sammen. Du skriver én, og bildene får svare hver sin gang.

      Husk til slutt at størrelsen forsvinner i en bok. Et bilde på fem meter og et på sytti centimeter blir like store på siden. Se etter målene, og prøv å kjenne på det: Fem meter er omtrent lengden på en stor bil. Foran et slikt lerret må du gå for å se alt. Foran det andre kan du stå stille. Det gjør noe med hvordan bildene virker, og det er lett å få med i analysen: én setning om størrelsen, og én om hvor du måtte stå.

      ### Saken
      Galleriet skal ha et lite kort ved to reproduksjoner som henger i gangen. Begge er malt av kvinner på 1800-tallet. Kortet skal ha høyst 90 ord til sammen.`,
      { f: F.sammenlign("hestemarked", "musikkinterior", { tittel: true }), stor: true },
      `*Hestemarkedet* er over fem meter bredt. Rosa Bonheur gikk på markedet i Paris for å tegne. Hun hadde på seg herreklær, og det måtte hun ha tillatelse fra politiet til. *Musikkinteriør* er omtrent 73 × 75 cm. Asta Nørregaard var mest kjent for portretter.`
    ], oppg: [
      { grad: 1, sp: "Hva hører til beskrivelsen, og hva hører til tolkningen? a) Hestene går i en bue. b) Dyrene er sterkere enn menneskene som skal styre dem. c) Det er sol på gulvet.", svar: "a) og c) er beskrivelse. b) er tolkning." },
      { grad: 2, sp: "*Hestemarkedet* er 244,5 × 506,7 cm. Hvor stort blir det i 1:20?", svar: "244,5 : 20 ≈ 12,2 cm høyt og 506,7 : 20 ≈ 25,3 cm bredt." },
      { grad: 3, sp: "Skriv to setninger etter mønsteret virkemiddel, hvor, virkning. Én om hvert bilde.", svar: "For eksempel: Hestene er malt i en bue som svinger forbi oss, så markedet virker som en virvel vi står midt i. Solflekkene på gulvet og veggen er de lyseste stedene i rommet, så det stille rommet får liv uten at noen beveger seg." },
      { grad: 4, sp: "Bonheur måtte ha tillatelse for å gå i bukser på hestemarkedet. Hvordan henger det sammen med hvilke motiver kvinner ellers malte på den tida? Bruk begge bildene.", svar: "Mange steder i byen var ikke åpne for kvinner på samme måte som for menn, og de kunne heller ikke kle seg som de ville. Da ble hjemmet, familien og stuer nærliggende motiver, slik som i Musikkinteriør. Det sier noe om hvor de fikk være, ikke om hva de kunne eller ville." },
      { grad: 5, sp: "Skriv kortet på høyst 90 ord. Det skal få folk til å se på begge bildene, og det skal ikke stå at noen var «flinke til tross for at de var kvinner».", svar: "For eksempel: «Det ene bildet er fem meter bredt, det andre er mindre enn en stuedør. For å tegne til Hestemarkedet måtte Rosa Bonheur ha politiets tillatelse til å gå i bukser. Asta Nørregaard fant motivet sitt innendørs. Gå nær begge, og let etter det lyseste stedet. Hvem får stå i det?» Kortet peker på noe man kan se, gir én opplysning som endrer blikket, og slutter med et spørsmål." }
    ] }
  ],
  sam: ["Plasser et verk ved hjelp av ting, klær, teknikk og måten det er malt på. Si hvorfor.", "Skoler og regler bestemte lenge hvem som fikk bli kunstner, og bøkene bestemte hvem som ble husket.", "Samisk kunst er samtidskunst. Lær av grepet, og la tegn og drakter være.", "Gjør saken liten nok til at den kan bli en ting. Så gjør du ett grep.", "Virkemiddel, hvor i bildet, virkning: Da har du en analyse."] }
]];
}
