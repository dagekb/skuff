/* KRLE 10, kapittel 4: minnemarkeringen. Ikke-religiøse livssyn (KM14624) og religiøs praksis utenfor trossamfunnene (KM14613).
   Forliset og de tre mennene er diktet opp. Ekte: Nesodden kirke 2011, markeringene etter 22. juli, NOU 2013: 1, tallene fra SSB og Nasjonalt pilegrimssenter. */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, E, R, G, TX, TL, fig, pil, lys, mork, klipp, sak, stemmer, kort, notat, TEGN } = v;
// Kaia med tre lykter
const lykter = () => fig(640, 250, klipp(R(4, 4, 632, 242, "#000", 10), R(0, 0, 640, 250, "#1d3047") + C(520, 58, 24, "#f1e6c4") + P("M0 126L70 92L128 120L210 70L300 122L388 88L470 124L560 96L640 124V150H0Z", "#142336") + R(0, 146, 640, 104, "#22405a") + [160, 172, 188].map((y, i) => L(`M${20 + i * 30} ${y}h90M${240 + i * 40} ${y + 5}h120M${470 - i * 30} ${y - 2}h100`, "#35607f", 2.4)).join("") + R(0, 200, 640, 50, "#6d5138") + L("M0 218H640M0 236H640", "#4b3625", 2.4) + [200, 320, 440].map(x => E(x, 196, 44, 15, "#f2c65a", 0, "none", `opacity=".28"`) + R(x - 14, 162, 28, 38, "#f6d678", 3, 2.6, "#1a1a1a") + L(`M${x - 18} 162h36M${x - 18} 200h36M${x} 162v38`, "#1a1a1a", 3) + P(`M${x - 12} 160L${x} 148L${x + 12} 160Z`, "#1a1a1a") + C(x, 142, 6, "none", 2.6, "#1a1a1a")).join("")), { maks: 600, alt: "Tre tente lykter på en kai om kvelden. Fjell, måne og svart vann bak." });
// Livssynsåpent og livssynsnøytralt
const rom = () => { const hus = (x, t, u, inn) => R(x, 44, 300, 170, "#f7f2e6", 6, 2.6, S) + TX(x + 150, 30, t, { s: 20, v: 800, f: FA.rod }) + inn + TX(x + 150, 240, u, { s: 17.5, v: 600 }); const st = [["kors", 60], ["maane", 120], ["stjerne", 180], ["menneske", 240]]; const tegn = (n, x) => n === "kors" ? L(`M${x} 92v56M${x - 16} 110h32`, FA.natt, 5) : n === "maane" ? P(`M${x + 12} 96a24 24 0 1 0 0 48a19 19 0 1 1 0 -48Z`, FA.gronn) : n === "stjerne" ? L(`M${x} 94l21 37h-42ZM${x} 146l21 -37h-42Z`, FA.gul, 4) : C(x, 102, 10, FA.lilla) + L(`M${x} 114v20M${x - 16} 108l16 12l16 -12M${x} 134l-12 16M${x} 134l12 16`, FA.lilla, 5); return fig(640, 256, hus(6, "Livssynsåpent", "Alle får vise hva de bærer på", st.map(([n, x]) => C(6 + x, 120, 28, "#fff", 2, "#cbbf9f") + tegn(n, 6 + x)).join("") + R(26, 176, 260, 10, "#b98f5e", 3)) + hus(334, "Livssynsnøytralt", "Ingen viser det, rommet er likt for alle", st.map(([, x]) => C(334 + x, 120, 28, "#fff", 2, "#cbbf9f")).join("") + R(354, 176, 260, 10, "#b98f5e", 3)), { maks: 600, alt: "To rom. I det livssynsåpne rommet står fire tegn synlig ved siden av hverandre: kors, halvmåne, davidsstjerne og et menneske. I det livssynsnøytrale rommet er de samme fire plassene tomme." }); };
// Innholdet i en pilegrimssekk
const sekk = () => { const m = (x, y, t, a = "start") => TX(x, y, t, { a, s: 17.5, v: 700 }); return fig(640, 250, R(222, 30, 196, 206, FA.fjord, 34, 3, S) + P("M270 32Q270 4 320 4T370 32", "none", 6, S) + R(222, 74, 196, 14, mork(FA.fjord, .2), 0, 2.4, S) + R(248, 146, 144, 76, lys(FA.fjord, .2), 10, 2.6, S) + L("M248 170H392", S, 2.4) + R(312, 80, 16, 28, FA.gul, 3, 2.2, S) + G(100, 66, 1, R(-34, -26, 68, 52, "#f6efdc", 3, 2.4, S) + C(-12, -6, 9, FA.rod, 2) + C(12, 8, 9, FA.natt, 2) + L("M6 -12h18M-22 16h16", S, 2)) + m(100, 118, "Pass med stempler", "middle") + G(100, 180, 1, P("M-28 8Q-30 -16 -4 -18T28 2Q26 18 2 18T-28 8Z", FA.graa, 2.6, S) + L("M-12 -6q10 -6 20 0", "#fff", 2.4)) + m(100, 224, "En stein hjemmefra", "middle") + G(540, 62, 1, R(-26, -30, 52, 60, FA.natt, 3, 2.4, S) + L("M0 -18v30M-10 -8h20", FA.gul, 4)) + m(540, 118, "Bestemors salmebok", "middle") + G(540, 178, 1, R(-34, -12, 68, 24, "#efc7a4", 12, 2.4, S) + R(-12, -12, 24, 24, "#e2ae85", 0, 1.6, S) + [[-5, -4], [5, -4], [-5, 5], [5, 5]].map(([x, y]) => C(x, y, 1.6, S)).join("")) + m(540, 224, "Gnagsårplaster", "middle") + pil(144, 66, 214, 84, FA.graa, 3) + pil(140, 180, 214, 168, FA.graa, 3) + pil(500, 66, 426, 84, FA.graa, 3) + pil(496, 178, 426, 168, FA.graa, 3), { maks: 580, alt: "En ryggsekk og fire ting: et pilegrimspass med stempler, en stein hjemmefra, bestemors salmebok og gnagsårplaster." }); };
return [
/* ============================== 4 ============================== */
{ navn: "Ett år etter", f: sak(4, "Hvor skal minnemarkeringen etter «Havdis» holdes?", ["I kirken i sentrum", "I kulturhuset", "På kaia"], TEGN.kai()),
  laer: ["å forklare hva ritualer gjør med folk når noen dør, i og utenfor trossamfunnene", "å gjøre rede for hvordan livssynshumanister begrunner verdier uten gud, og hva kritikerne sier", "å presentere religiøs praksis utenfor de etablerte samfunnene med respekt og et kritisk blikk", "å drøfte hva som skal til for at et felles rom blir felles"],
  inn: [
    { les: "Brev, torsdag 19. november", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Dette brevet er kort.

    Natt til onsdag 17. desember i fjor forliste fiskebåten «Havdis» utenfor Bassevárri. Tre menn omkom: Aksel Moen (23), Tomasz Zielinski (41) og Yusuf Warsame (35). Du vet det sikkert.

    Torsdag 17. desember er det ett år siden. Kommunen skal holde en markering. Familiene er spurt om hvor. De har svart hver sin ting.

    Panelet skal gi et råd. Vi møtes torsdag 26. november. Saken etter det, sak 5, flytter jeg fram til 10. desember, for den 17. er vi alle et annet sted.

    Du trenger ikke møte. På kaia er alle velkommen.

    B.S.` },
    `Moren til Aksel skrev at han var konfirmert humanistisk, og at han ville ha ledd hvis noen ba for ham. Kona til Tomasz ba om en messe. Moren til Yusuf bor i Bergen. Hun skrev bare én linje, og broren hans oversatte: «Han er ikke funnet. Havet er graven hans. Vi vil stå der han er.»`,
    { f: lykter(), t: "Kaia i Elvesund. Tegnet etter et bilde i Elvesund Blad." },
    { gjor: "Skriv **Sak 4, før**. Skriv også hvem du tenkte mest på da du bestemte deg.", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Det folk gjør når noen dør", km: "KM14613 KM14616", inn: [
    `Den første kvelden etter forliset, før noen hadde bestemt noe, sto det en lykt på kaia. Neste kveld sto det førti. Noen hadde satt fra seg et par støvler. En annen hadde lagt ned en pose lakris, for Aksel likte lakris. Ingen hadde bedt om det, og ingen ledet det.

    Slike **spontane minnesteder** finner du over hele verden, ved veikanter, skoler og hus der noe har hendt. De ligger utenfor kirker og moskeer, men de ligner på noe som skjer der inne: lys, blomster, stillhet, bilder, små ting på bakken. Mange som gjør det, er ikke religiøse. Likevel vet hendene hva de skal gjøre.

    ### Hva et ritual gjør
    Et **ritual** er en handling som følger et mønster og betyr mer enn det den gjør praktisk. Når noen dør, gjør ritualer gjerne fire ting:

    - De **samler** folk, så ingen må finne på alt alene.
    - De **sier det høyt**: Dette har hendt.
    - De gir **kroppen** noe å gjøre når ordene er brukt opp.
    - De setter en **grense** mellom før og etter.

    For religiøse mennesker gjør de også noe mer. En katolsk messe for en som er død, er en bønn til Gud *for ham*. Da er det ikke nok å si at ritualet «hjelper dem som er igjen». For den som tror, hjelper det også Tomasz.`,
    { tenk: "En fagbok skriver: «Begravelsesritualer er til for de levende.» Hvem kunne ha protestert mot den setningen, og hvorfor?", svar: "Mange troende. For en katolikk som ber for den døde, eller en hindu som ofrer til forfedrene, er handlingen også til for den døde. Setningen er en funksjonell forklaring sett utenfra. Den blir feil hvis man later som om den er hele sannheten. Man kan skrive: «Sett utenfra hjelper ritualene de levende. Mange troende mener at de også betyr noe for den døde.»" },
    `### Ettårsdagen
    Mange tradisjoner har egne skikker for årsdagen. Her er noen. Ingen av dem gjelder alle.`,
    { tab: [["Hos mange", "Når det er gått et år"], ["Katolikker", "Messe for den døde. Lys på graven 1. og 2. november."], ["Jøder", "Et lys som brenner i et døgn, og bønnen kaddisj. Dagen heter *jahrzeit*."], ["Muslimer", "Noen leser Koranen og gir mat til fattige i den dødes navn. Andre mener at årsdager ikke hører til i islam."], ["Hinduer", "*Shraddha*: mat og vann ofres til den døde av familien."], ["Buddhister", "Gaver til munkene, så noe godt kan komme den døde til del."], ["Humanister", "Musikk, minner og ord fra dem som kjente vedkommende."]], t: "Årsdagen i seks tradisjoner, svært kort" },
    `Se på handlingene i stedet for på troen: lys, mat, ord, navn. De går igjen. Forklaringene er ulike, og for den som tror, er det forklaringen som teller. Begge deler må med.

    ### Da det gjaldt som mest
    Etter terrorangrepet 22. juli 2011 fylte folk gatene med roser. I Oslo var det over hundre tusen, og toget kunne ikke gå noe sted, for gatene var fulle. Det var ingen gudstjeneste og heller ikke noe møte. Det var folk som holdt en blomst opp i luften.

    En uke senere, 29. juli, ble **Bano Rashid** gravlagt i Nesodden. Hun var 18 år, født i Kurdistan og aktiv i ungdomspolitikken. Familien ba om at det skulle skje fra kirken. Presten **Anne Marie Tronvik** og imamen **Senaid Kobilica** gikk side om side foran kisten ut av kirken og bort til den muslimske delen av gravplassen. Begge ba. Ingen av dem lot som om de var enige om alt.`,
    { regel: "Spør om tre ting når du beskriver et ritual: **Hva gjør de? Hva betyr det for dem? Hva fører det til?** Det første kan du se, det andre må du spørre om, og det tredje må du undersøke.", navn: "Tre spørsmål til et ritual" }
  ], oppg: [
    { grad: 1, sp: "Hva er et *spontant minnested*?", svar: "Et sted der folk på eget initiativ setter lys, blomster og andre ting etter en ulykke eller et dødsfall, uten at noen har bestemt eller leder det." },
    { grad: 2, sp: "Hvilke av de fire tingene ritualer gjør, kjenner du igjen i lakrisposen på kaia? Forklar.", svar: "For eksempel at den gir kroppen noe å gjøre: Man går dit og legger ned noe. Den sier også høyt at det var *Aksel*, og ikke hvem som helst, som ble borte." },
    { grad: 3, sp: "Noen muslimer markerer årsdagen, og andre mener at det ikke hører til i islam. Hvordan kan du skrive om dette uten å si at noen av dem tar feil?", svar: "For eksempel: «Mange muslimer samles på årsdagen, leser Koranen og gir mat til fattige. Andre lar være, fordi de mener at Muhammed ikke gjorde det, og at sorgen skal ha en grense.» Da er begge grunnene med, og leseren får vite at de finnes i samme religion." },
    { grad: 4, sp: "Sammenlign rosetoget i 2011 med en gudstjeneste på ett punkt du velger selv.", svar: "For eksempel *hvem som leder*: En gudstjeneste ledes av en prest etter en fast ordning, mens rosetoget knapt hadde noen plan etter at folk fylte gatene. Begge samlet folk i sorg med symboler, blomster eller lys og nattverd. Forskjellen viser at en gudstjeneste bærer noe som er eldre enn dem som er der, mens rosetoget ble til der og da. Det ene gir trygghet, det andre gir alle samme rett til å være med." },
    { grad: 5, sp: "Presten og imamen på Nesodden gikk sammen, men lot ikke som om de var enige. Hvorfor kan det være viktig å ikke viske ut forskjellene i en slik stund? Finn også et argument for det motsatte.", svar: "For eksempel: Hvis alt blir likt, forsvinner det som bærer hver av dem. En bønn som ingen kjenner igjen, trøster ingen. Å stå ved siden av hverandre med ulik tro er et sterkere bilde enn å late som om troen er den samme. På den andre siden kan forskjellene bli for store i en stund som handler om et menneske som er dødt. Da kan felles stillhet gjøre mer enn to ulike bønner. Hva som er best, må de nærmeste få si." }
  ] },

  { navn: "Godt uten gud", ferd: ["kr10-humanisme"], antall: [2, 2, 2, 2, 0], km: "KM14624 KM14619", inn: [
    `Kari Falch er medlem i Human-Etisk Forbund. På møtet spurte Grace Otieno henne, ikke uvennlig: «Hvis det ikke er noen Gud, hvorfor er det da galt å la være å lete etter dem som drukner?»

    Det er det eldste spørsmålet en humanist får. Det er også et av de beste.

    I 9. trinn lærte du hva **livssynshumanismen** er: et livssyn med mennesket i sentrum, der fornuft, medfølelse og ansvar står i stedet for en gud. Her går vi til grunnmuren.

    ### Platon stiller et ekkelt spørsmål
    I dialogen *Evtyfron* lar **Platon** læreren sin Sokrates stille et spørsmål som ingen er blitt ferdig med på 2400 år. Vi kan si det slik: **Er det gode godt fordi Gud vil det, eller vil Gud det fordi det er godt?**`,
    { f: F.filosof("platon"), t: "Platon, omkring 427–347 før vår tid", side: true },
    `Velger du det *første*, må du svare på hva som ville skje hvis Gud ville noe grusomt. Ble det da godt? Velger du det *andre*, finnes det gode uavhengig av Gud. Da kan også en som ikke tror, finne fram til det.

    Mange troende svarer at valget er falskt: Gud *er* god, så han kan ikke ville noe grusomt. Det gode er ikke en regel over ham, og heller ikke et innfall, men det han er. Humanister bruker gjerne spørsmålet til å vise at etikken kan stå på egne ben. Begge svarene er alvorlige forsøk.

    ### Karis svar
    «Jeg trenger ikke noen som sier at det er galt», sa Kari. «Jeg trenger å se for meg moren hans.»

    Så bygde hun det ut. Hun brukte tre begrunnelser, og det er de tre du oftest møter hos humanister:

    - **Fornuften:** Ville vi ha ønsket at alle sluttet å lete? Nei. Da var ingen trygge på havet.
    - **Medfølelsen:** Vi kan forestille oss hvordan det er å ligge der, og å vente hjemme.
    - **Erfaringen:** Samfunn der folk hjelper hverandre, er bedre å leve i. Det kan vi undersøke.

    «Det var et godt svar», sa Grace. «Men jeg synes fortsatt det mangler noe under.»

    «Det synes du sikkert», sa Kari. «Jeg synes gulvet holder.»`,
    { rad: [{ f: F.kilde("Fine ord om verdi og rettigheter. Men hva gjør dere hvis fornuften sier at noen er i veien?", { slag: "Innvending 1", tittel: "Grunnlaget er løst", hvem: "vanlig blant religiøse kritikere" }), t: "Humanister svarer gjerne: Også troende må bruke fornuften for å avgjøre hva Gud vil." }, { f: F.kilde("Dere satte mennesket i sentrum. Se på havet, isen og skogen. Hvordan gikk det?", { slag: "Innvending 2", tittel: "Mennesket er satt for høyt", hvem: "vanlig blant miljøtenkere" }), t: "Humanister svarer gjerne: Ansvar gjelder også dyr og natur. Det står i Amsterdam-erklæringen fra 2022." }] },
    `### Ikke ett livssyn, men flere
    «Uten gud» er en beskrivelse av hva som mangler. Den sier ikke hva som er der i stedet. Her er noen svar:

    - **Livssynshumanisme:** Mennesker har verdi og ansvar, og vi kan finne ut hva som er rett sammen.
    - **Materialisme** i filosofien: Alt som finnes, er av stoff og krefter, også tankene våre. Den indiske charvaka-skolen lærte noe slikt for over to tusen år siden.
    - **Eksistensialisme:** Livet har ingen ferdig mening. Vi må gi det en, og vi kan ikke skylde på noen.
    - **Marxisme:** Historien drives av kampen om hvem som eier og hvem som arbeider. Religionen, skrev **Karl Marx**, er «folkets opium»: Den lindrer smerten og får folk til å finne seg i den. Der marxister har hatt all makt, har religiøse ofte blitt forfulgt.

    Mange passer ikke i noen av rutene. Det er lov. **Mary Wollstonecraft** (1759–1797) kjempet for at kvinner skulle få bruke fornuften sin. Hun var kristen, og humanister regner henne likevel som en av sine viktigste forløpere.

    ### Døden uten himmel
    Hva sier et livssyn uten gud på en kai i desember? Humanister flest tror ikke at de møter den døde igjen. Trøsten må da finnes her: Han *har* levd, og det kan ingen gjøre ugjort. Noe av ham finnes i dem som lærte noe av ham. Moren til Aksel sa det slik i Elvesund Blad: «Han lærte fjorten barn å drible. De dribler fortsatt.»

    Det er ikke et svar på hvorfor. Humanister vil gjerne si at det ikke finnes noe *hvorfor* å finne. Det var is på dekket.`,
    { eks: "«Humanister tror ikke på noe.» Svar på påstanden på 30 sekunder.", los: ["**Skill mellom to ting:** «De fleste humanister tror ikke på noen gud. Det er noe annet enn å ikke tro på noe.»", "**Si hva som er der:** «De bygger på at alle mennesker har samme verdi, at vi kan tenke selv, og at vi har ansvar for hverandre.»", "**Gi et eksempel:** «Derfor har de egne seremonier for navn, konfirmasjon, vigsel og gravferd.»", "**Vis en grense:** «Kritikere spør hva verdiene hviler på når det ikke er en gud. Humanister svarer med fornuft, medfølelse og erfaring.»"] },
    `### Når det er farlig å ikke tro
    I Norge kan du si at du er ateist mens du spiser frokost. Slik er det ikke overalt. I flere land kan det straffes å forlate religionen eller å spotte den, noen steder med døden. Artikkel 18 i FNs verdenserklæring om menneskerettigheter gir alle rett til å ha en religion eller tro, til å *skifte* den, og til å la være. Humanistorganisasjoner lager hvert år en rapport om dette, *The Freedom of Thought Report*.

    Det samme gjelder motsatt vei. I land der staten har bestemt at gud ikke finnes, er det de troende som er i fare. Tros- og livssynsfriheten verner begge, og den blir raskt borte for alle når den blir borte for noen.`
  ], oppg: [
    { grad: 3, sp: "Forklar Platons spørsmål med dine egne ord. Bruk løgn eller drap som eksempel.", svar: "For eksempel: «Er det galt å drepe bare fordi Gud har forbudt det, eller har Gud forbudt det fordi det er galt?» I det første tilfellet lager Gud reglene. I det andre er det galt også uten et forbud, og da kan alle finne ut av det." },
    { grad: 4, sp: "Hvilken av de to innvendingene mot humanismen synes du er sterkest? Vis hvordan en humanist kunne ha svart, og si om svaret holder.", svar: "For eksempel innvending 2: Å sette mennesket i sentrum kan ha gjort det lett å bruke opp naturen. En humanist kan svare at bare mennesker kan ta ansvar, så *noen* må stå i sentrum for ansvaret, og at det omfatter dyr og framtidige generasjoner. Svaret holder et stykke. Men naturen får fortsatt verdi gjennom oss, og den som mener at en elv har verdi i seg selv, er ikke fornøyd." },
    { grad: 5, sp: "Grace mente at det «mangler noe under», og Kari mente at «gulvet holder». Skriv fortsettelsen på samtalen, med to replikker til hver. Begge skal bruke et *nytt* argument, og ingen av dem skal vinne.", svar: "For eksempel: *Grace:* «Når jeg er sliten etter en nattevakt og ikke føler noen ting for pasienten, hva skal bære deg da? Meg bærer det at han er Guds barn, uansett hva jeg føler.» *Kari:* «Da har jeg det jeg har bestemt meg for før jeg ble sliten. Derfor har vi rettigheter: De gjelder når ingen føler noe.» *Grace:* «Rettigheter kan flertallet stemme bort.» *Kari:* «Det kan de. Og de som har sagt at de kjente Guds vilje, har tatt fra folk rettigheter de også. Vi må passe på dem, begge to.»" },
    { grad: 5, sp: "Finn én styrke og én svakhet ved å bygge et livssyn på fornuft, medfølelse og erfaring, sammenlignet med å bygge det på en hellig tekst.", svar: "For eksempel: Styrke: Det kan rettes når vi lærer noe nytt, og alle kan være med på å prøve grunnene. Svakhet: Medfølelsen er sterkest for dem som ligner oss, og fornuften kan brukes til å forsvare det vi alt vil. En hellig tekst kan stå imot tiden og kreve noe av oss som er ubehagelig. Til gjengjeld må også den tolkes, og da er fornuft og medfølelse med likevel." }
  ] },

  { navn: "Tro i lomma", ferd: ["kr10-praksis"], antall: [1, 2, 1, 1, 1], km: "KM14613 KM14622", inn: [
    `Om bord på «Havdis» hang det tre ting i styrhuset. Et kort med jomfru Maria som Tomasz hadde fått av moren. En blå glassperle mot *det onde øyet* fra en reise i Tyrkia, som Yusuf hadde hengt opp og lo av selv. Og en regel: Ingen fikk si «hest» om bord. Det brakte uhell. Aksel, som ikke trodde på noe, passet hardest på den.

    Det er religion, og det er ikke religion. Hvor hører det hjemme?

    ### Folkereligiøsitet
    Det de lærde i en religion sier, og det folk gjør til hverdags, er ofte to ulike ting. **Folkereligiøsitet** er det siste: å tenne et lys, bære et smykke, banke i bordet, gå tur til graven med kaffe på termos og snakke litt. Mye av det er eldre enn religionen det står inne i. I mange kystbyer velsignes fortsatt båter, og i noen katolske havner bæres Maria ut til sjøen en gang i året.

    Unngå ordet *overtro*. Det betyr bare «den troen jeg ikke har». Spør heller hva handlingen gjør for den som gjør den. På et dekk med is, midt på natten, er det godt med noe som kan gjøres riktig.`,
    { f: notat(["Mio: mediterer. Tarot med vennene. Døpt.", "Wenche: engel i vinduet, kirke på julaften.", "Oskar: ingenting. Eller, lykkesokker til eksamen.", "Beata: messe søndag. Rosenkrans i bilen.", "Terje: «Jeg banker i bordet. Det teller ikke.»"], {}), t: "Mahnaz spurte rundt bordet i pausen. Dette skrev hun ned." },
    { tenk: "Hvem på listen er med i statistikken over medlemmer, og hvem ville sagt at de tilhører en religion? Hva mangler i begge tallene?", svar: "Vi vet ikke sikkert, og det er poenget. Mio og Wenche er trolig medlemmer uten nødvendigvis å si at de tilhører en religion. Beata er i begge. Det som mangler, er praksisen: meditasjonen, tarotkortene, engelen i vinduet og sokkene." },
    `### Tre måter å ha tro på utenfor trossamfunnene
    **Noen blander.** De tar litt herfra og litt derfra og lager sitt eget. Forskere kaller det gjerne *patchwork* eller **individualisert** religion. Den passer til en tid der vi velger det meste selv. Kritikere spør om noe som bare er satt sammen av det man liker, kan kreve noe av en.

    **Noen løsner en praksis fra roten.** *Yoga* har røtter i indiske religioner, og *mindfulness* bygger på buddhistisk meditasjon. I dag brukes de på treningssentre og sykehus, ofte uten et ord om opphavet. Noen hinduer og buddhister er glade for det. Andre synes at noe er tatt uten takk.

    **Noen går en gammel vei på nytt.** I 2025 ble det registrert rundt 20 000 overnattinger på de to største pilegrimsledene til Trondheim, over ti prosent flere enn året før. *Kilde: Nasjonalt pilegrimssenter.* Noen går for å be. Noen går fordi de har mistet noen. Noen går for å slå broren sin. Mange finner ut underveis at grunnen var en annen enn den de startet med.`,
    { f: sekk(), t: "Det som lå i sekken til en pilegrim på vei til Trondheim. Hva er religion her? Det kan du ikke se." },
    { eks: "En venn sier: «Jeg er ikke religiøs, jeg er åndelig.» Hva kan det bety, og hvordan spør du videre?", los: ["**Hva ordet ofte betyr:** *Åndelig* brukes av folk som er opptatt av noe større enn hverdagen, men som ikke hører til i et trossamfunn.", "**Hva det ikke sier:** Om de tror på Gud, på energi, på naturen eller på noe de ikke har ord for.", "**Dårlig spørsmål:** «Så du tror på krystaller?» Det gjetter og ler samtidig.", "**Gode spørsmål:** «Hva gjør du da?» og «Hva betyr det for deg?» Det første gir noe konkret, det andre lar vennen forklare selv."] },
    `### Tre ting å passe på
    De fleste som leter, finner noe som er godt for dem. Men et sted uten organisasjon er også et sted uten noen å klage til. Vær på vakt når noen *lover* å gjøre deg frisk, når det koster mer og mer å bli ferdig, og når du bes om å holde det hemmelig for dem hjemme. Det gjelder i en gruppe på nettet, i en stue i Elvesund og i et trossamfunn med tårn og klokker. Alarmtelefonen på 116 111 svarer hele døgnet, også på spørsmål som «er dette rart?».`,
    { visste: "Sjøfolk i Norge hadde egne *havnavn* på dyr, fisk og steder når de var ute, fordi det kunne bringe ulykke å bruke de vanlige. Slike forbud mot bestemte ord heter *tabu*. Ordet kommer fra tongansk og andre språk i Polynesia." }
  ], oppg: [
    { grad: 2, sp: "Hvorfor er *folkereligiøsitet* et bedre fagord enn *overtro*?", svar: "Folkereligiøsitet beskriver det folk gjør i hverdagen uten å dømme. *Overtro* sier at troen er dum eller falsk, og brukes mest om andres tro." },
    { grad: 4, sp: "Finn ut hva som kan være *religiøst* og hva som kan være *ikke-religiøst* ved å gå en pilegrimsled. Kan den samme turen være begge deler?", svar: "Religiøst: å be underveis, søke tilgivelse eller ville nærmere Gud ved et hellig mål. Ikke-religiøst: trening, natur, historie, sorg eller venner. Ja, den kan være begge deler, og grunnen kan forandre seg på veien. Derfor kan man ikke se på en vandrer om det er religion. Man må spørre." },
    { grad: 5, sp: "Kritikere mener at religion som er satt sammen av det man liker, ikke kan kreve noe av en. Drøft påstanden med ett eksempel for og ett mot.", svar: "For eksempel: For: Den som bare tar med meditasjonen og hopper over de etiske reglene i buddhismen, slipper det som er vanskelig. Et fellesskap kan si imot deg, og det kan ikke en hylle. Mot: Folk som har valgt noe selv, kan holde strengere på det enn folk som er født inn i det. Den som mediterer hver morgen i ti år, krever noe av seg selv. Mange medlemmer i store trossamfunn velger også ut det som passer. Spørsmålet er kanskje ikke om man velger, men om det finnes noe man lar seg bli rettet av." }
  ] },

  { navn: "Et rom for alle, eller for ingen?", km: "KM14613 KM14624 KM14612", inn: [
    `«Det enkleste er at ingen sier noe religiøst», sa Terje Krogh. «Da blir ingen støtt.»

    «Jo», sa Beata Nowak. «Jeg.»

    Terje hadde tenkt at det å ikke nevne Gud er det samme som å ikke ta stilling. Det er en vanlig tanke. Men for den som pleier å be når noen dør, er en markering uten bønn ikke nøytral. Den er en markering der hennes måte er den eneste som mangler. På samme måte er en gudstjeneste ikke et felles rom for familien til Aksel, uansett hvor hyggelig presten er.

    ### To modeller`,
    { f: rom(), t: "To måter å gjøre et rom felles på" },
    `Et **livssynsnøytralt** rom viser ingenting. Tanken er at religion hører hjemme i det private, og at staten behandler folk likt ved å holde alle symboler ute. Frankrike har gått lengst i den retningen, med en lov fra 1905 og et eget ord for det: *laïcité*. I franske offentlige skoler har det siden 2004 vært forbudt å bære tydelige religiøse symboler.

    Et **livssynsåpent** rom slipper alle til. Tanken er at mennesker ikke kan legge fra seg det de er, i garderoben. Et utvalg som var satt ned av regjeringen, brukte ordet i 2013 og la det til grunn for politikken på feltet i Norge. *Kilde: NOU 2013: 1.* Den norske modellen er at staten *støtter* mange, i stedet for å støtte ingen.

    Begge har svakheter. Det nøytrale rommet blir lett formet etter dem som ikke savner noe. Det åpne blir lett formet etter dem som er flest og roper høyest. Og i begge må noen bestemme hva som teller som religiøst. Er en krans religiøs? Er en salme alle kan, en salme eller en sang?`,
    { tab: [["Spørsmål", "Nøytralt svar", "Åpent svar"], ["Kan en ansatt på NAV ha hijab?", "Nei, og heller ikke kors", "Ja, begge deler"], ["Kan skolen gå i kirken før jul?", "Nei", "Ja, med et likeverdig tilbud"], ["Hva står i seremonirommet?", "Stoler", "Et skap der alle har noe"], ["Hvem taler på kaia?", "Ordføreren", "Tre familier, hver på sin måte"]], t: "Fire saker, to modeller. De fleste land blander." },
    { feil: "«Å si nei til all religion i det offentlige er å ikke ta stilling.»", rett: "Det er å ta stilling til hvor religion hører hjemme. Det kan være et godt standpunkt, og det finnes gode grunner for det. Men det er et standpunkt, akkurat som det motsatte er." },
    `### Det praktiske spørsmålet
    Mahnaz Rahimi hadde tenkt lenge. «Vi spør hvilket rom som passer for alle», sa hun. «Kanskje det ikke finnes. Kan vi spørre hvilket sted som passer for *dem*?»

    Så tok de familiene én for én.`,
    { f: kort([["Familien Moen", ["Ingen bønn over", "Aksel", "Musikk", "At ungene på laget", "er med"], FA.gul], ["Familien Zielinski", ["En messe", "At noen ber høyt", "Navnet hans uttalt", "riktig"], FA.natt], ["Familien Warsame", ["Å stå ved havet", "At han blir regnet", "med", "Et par ord på somali"], FA.fjord]], { alt: "Tre lister over hva familiene ba om. Familien Moen: ingen bønn over Aksel, musikk, at ungene på laget er med. Familien Zielinski: en messe, at noen ber høyt, navnet hans uttalt riktig. Familien Warsame: å stå ved havet, at han blir regnet med, et par ord på somali." }), t: "Det familiene faktisk ba om. Sammenlign med det folk trodde de ba om." },
    { tenk: "Finnes det en løsning der alle tre får det viktigste, uten at noen må høre på noe de har bedt om å slippe? Prøv før du leser videre.", svar: "For eksempel: Å dele i to. En felles del på kaia med navn, lys, musikk og et øyeblikks stillhet, der hver familie sier noe på sin måte om *sin egen*. Og deretter messe i den katolske kirken for dem som vil. Da ber ingen over Aksel, Tomasz får messen, og alle står der Yusuf er." },
    { regel: "Når dere skal lage noe felles: Spør hva folk *trenger*, ikke hva de *er*. «Katolikk» sier ikke hva Beata vil ha på kaia. Hun vet det selv.", navn: "Verdt å huske" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på *livssynsåpent* og *livssynsnøytralt*?", svar: "Livssynsåpent: Alle får vise livssynet sitt i det felles rommet. Livssynsnøytralt: Ingen gjør det, og rommet er uten religiøse tegn." },
    { grad: 2, sp: "Plasser i riktig modell: a) Et sykehus har et rom med bønneteppe, bibel, Koranen og en benk med utsikt. b) En skole har ingen markering av religiøse høytider. c) Politiet lar ansatte bruke hijab eller turban til uniformen.", svar: "a) Livssynsåpent. b) Livssynsnøytralt. c) Livssynsåpent." },
    { grad: 3, sp: "Hvorfor protesterte Beata mot forslaget om at ingen skulle si noe religiøst?", svar: "Fordi en markering uten bønn ikke er nøytral for henne. Hennes måte å sørge på ville være den eneste som manglet." },
    { grad: 4, sp: "Finn det beste argumentet *for* den franske modellen. Forklar så hva en sikh med turban kunne ha svart.", svar: "For eksempel: Når ingen viser religion i skolen, møtes elevene som likeverdige borgere, og ingen kan presse andre til å dekke seg til. En sikh kan svare: «Turbanen er ikke et symbol jeg har på. Den er en del av det å være sikh for meg. Regelen er lik på papiret, men den koster nesten ingenting for den som ikke har noe å ta av.»" },
    { grad: 5, sp: "Lag et program for markeringen på kaia, med fem punkter og et klokkeslett til hvert. Forklar for to av punktene hvem de er til for, og hvem som kan få problemer med dem.", svar: "For eksempel: 17.00 Kirkeklokkene og bilhornene er stille, tre lykter tennes. 17.05 Navnene leses av noen som kjente dem. 17.10 Hver familie sier eller spiller noe på sin måte. 17.25 Ett minutts stillhet. 17.30 Kaffe og te på fiskemottaket. Messe i den katolske kirken klokka 19. *Navnene* er til for alle tre, og for broren til Yusuf er det viktig at han regnes med. *Familienes del* kan bli vanskelig for den som ikke tåler bønn, men de ber bare over sin egen, og alle vet det på forhånd." }
  ] },

  { navn: "Test deg selv", inn: [
    `Etter møtet lå det en notatbok på stolen ved plass 7. Liten, svart, med strikk rundt. Kari Falch så den først. Hun tok den ikke opp. «Den kommer han vel tilbake etter», sa hun, og satte koppen sin ved siden av så ingen skulle sette seg på den.

    Det sto ikke navn på den. Vaktmesteren la den i kakeboksen sammen med stemmesedlene. Mandag var den borte igjen.`,
    { les: "Protokoll, sak 4", av: "Ført av Birger Solli, torsdag 26. november", tekst: `**Til stede:** Alle tolv.

    **Vedtak:** Markeringen holdes på kaia torsdag 17. desember klokka 17. Tre lykter. Navnene leses av folk som kjente dem. Hver familie bestemmer over sin del. Ingen ber over andre enn sine egne. Den katolske menigheten holder messe klokka 19, og alle som vil, kan gå dit.

    **Mindretallet** på tre ville ha kirken, fordi det er varmt der, og fordi mange i bygda er vant til å gå dit når noe er tungt. De ber om at døra står åpen hele kvelden.

    Det gjør den. Jeg har ringt.` },
    { f: stemmer([["Kirken", 3], ["Kulturhuset", 2], ["Kaia", 6]]), t: "Resultatet i sak 4" },
    `Ordføreren skulle si det aller første, før familiene slapp til. Hun hadde bedt om hjelp og fått fire forslag. Hun leste dem for panelet uten å si hvem som hadde skrevet hva.`,
    { les: "Fire forslag til den første setningen", av: "Lest høyt av ordføreren på slutten av møtet", tekst: `**A** «Vi vet at Aksel, Tomasz og Yusuf har det godt der de er nå.»

    **B** «Det finnes ingen trøst, for døden er slutten på alt.»

    **C** «Aksel Moen, Tomasz Zielinski og Yusuf Warsame gikk ut herfra for et år siden. Vi er her fordi de ikke kom hjem.»

    **D** «Vi er samlet i dag, uavhengig av tro, livssyn, bakgrunn og bosted, for å markere hendelsen den 17. desember.»` },
    `Hun valgte ett av dem med en gang. «De to første påstår noe jeg ikke vet», sa hun. «Og det siste kunne handlet om et strømbrudd.»`,
    { les: "Fra Elvesund Blad", av: "Fredag 18. desember", tekst: `Rundt sju hundre mennesker sto på kaia i går. Vinden var sterk, og det meste som ble sagt, var vanskelig å høre. Navnene hørte alle.

    Broren til Yusuf Warsame leste på somali. Etterpå sa han på norsk: «Jeg ba. Dere trenger ikke gjøre noe med det.»

    Fjorten barn fra G10 spilte ball mot veggen på fiskemottaket etterpå, slik de pleide med treneren sin. Det var ikke en del av programmet.` },
    `### Øv til samtalen: når temaet er tungt
    Du kan få et spørsmål om døden, sorg eller noe annet som ligger nær. Du trenger ikke fortelle om deg selv. En setning som setter en grense, er helt i orden, og den er ikke et minus: «Jeg vil heller bruke et eksempel fra boka enn fra mitt eget liv.»

    Velg ord som ville tålt at noen i rommet har mistet noen. Si *døde* i stedet for *gikk bort* hvis du vil være tydelig, og *mange tror* i stedet for *han er*. Vær like nøyaktig som ellers. Folk som sørger, fortjener presisjon.`,
    { gjor: "Skriv **Sak 4, etter**. Har du noen gang vært med på en markering som var god? Skriv ned én ting som gjorde den god. Du trenger ikke vise det til noen.", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre begrunnelser for etikk bruker livssynshumanister ofte?", svar: "Fornuften, medfølelsen og erfaringen." },
    { grad: 2, sp: "Er dette folkereligiøsitet, livssynshumanisme eller en løsrevet praksis? a) Et kort med Maria i styrhuset. b) En kveld med mindfulness på arbeidsplassen. c) En navnefest uten velsignelse.", svar: "a) Folkereligiøsitet. b) Løsrevet praksis med røtter i buddhismen. c) Livssynshumanisme." },
    { grad: 3, sp: "Mindretallet stemte for kirken fordi mange er *vant til å gå dit*. Forklar hvorfor det er et argument om *tilhørighet* og ikke om *tro*.", svar: "Det sier ikke at folk tror på det som blir sagt der, men at kirken er et sted de kjenner, der de vet hva man gjør når noe er tungt. Man kan høre til et sted uten å dele troen, slik det også er med mange medlemmer." },
    { grad: 3, sp: "Hvilket av de fire forslagene valgte ordføreren? Forklar hva som er galt med hvert av de tre andre i en felles markering.", svar: "C. A påstår at det finnes et liv etter døden, og det tror ikke alle. B påstår det motsatte, og er like lite felles. D støter ingen, men sier heller ikke hvem de var, eller hva som hendte. C sier bare det alle på kaia vet, og likevel det viktigste." },
    { grad: 4, sp: "Broren til Yusuf sa: «Jeg ba. Dere trenger ikke gjøre noe med det.» Hva sier setningen om hvordan mennesker med ulik tro kan være sammen?", svar: "For eksempel: At man kan gjøre sitt åpent uten å kreve noe av de andre. Han skjuler ikke bønnen, og han ber heller ikke de andre om å bli med eller mene noe om den. De andre på sin side lar ham gjøre det. Det er mer enn å tåle hverandre: Begge gjør plass." },
    { grad: 5, sp: "Du skal svare på dette i en samtale: «Klarer et samfunn seg uten religion når noe virkelig vondt skjer?» Skriv tre stikkord, og hold svaret på to minutter. Ta med ett religiøst og ett ikke-religiøst eksempel.", svar: "Stikkord kan være: rosetoget, Nesodden, begge deler. Et godt svar viser at mennesker uten religion også lager ritualer og finner trøst, for eksempel med roser eller en humanistisk gravferd. Det viser også at religionene har språk, steder og erfaring som mange griper til, også folk som ellers ikke tror. Det kan ende med at samfunnet klarer seg best når ingen av delene må gjemmes. En annen konklusjon er like god hvis eksemplene bærer den." }
  ] }
  ], sam: [
    "Et **ritual** samler folk, sier det høyt, gir kroppen noe å gjøre og setter en grense. For mange troende gjør det også noe for den døde.",
    "**Spontane minnesteder** og markeringer som rosetoget i 2011 viser at ritualer oppstår også uten trossamfunn.",
    "Platon spurte: **Er det gode godt fordi Gud vil det, eller vil Gud det fordi det er godt?** Humanister begrunner etikk med fornuft, medfølelse og erfaring.",
    "Det finnes flere **ikke-religiøse livssyn**: livssynshumanisme, materialisme, eksistensialisme og marxisme. *Ateist* sier bare noe om gud.",
    "**Folkereligiøsitet** er det folk gjør i hverdagen. **Individualisert** religion er satt sammen av den enkelte. Praksiser som yoga kan løsnes fra roten sin.",
    "**Livssynsåpent** betyr at alle får vise det, **livssynsnøytralt** at ingen gjør det. Begge er standpunkter med styrker og svakheter.",
    "**Tros- og livssynsfrihet** verner både den som tror, den som skifter tro, og den som ikke tror."
  ] }
]; }];
}
