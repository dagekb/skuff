/* Norsk 10, kapittel 5: Eigne ord (l10-nynorsk, s10-nynorsk-sterke, -smaaord, -valfri). Garborg: «Fred» (1892) etter Bokselskap. Resten er skrevet for boka. Formene er slått opp i Nynorskordboka. */
{
const { nn, r10, c10, p10, t10, ark10, aapner10, boks10, avsn10, merk10, setn10, igjen10, saaLangt10, SV10, ROD10, NES10, BOTN10, GRO10, GRA10, LIL10, KANT10, BRUN10, BRUNM10 } = BOKER["norsk-10"].v;
const FRED1 = nn(`Yvi det heile spanar Himilen seg vid og graa, fraa Fjellgarden til Havs og so vidt ein ser, – det einaste ljose yvi Tilvære. Den hev ein for Augo kvar ein gjeng. Full av Skyir og Storm heng han mest alltid. Stundom sig han aat Jordi og sveiper Lande i Regn og Skodd som i ein Duk. Og det rigner og rigner til Lande fløymer.`);
const UTKAST5 = nn(`På Botn skule hadde vi inga kantine. Vi hadde bord, og dei stod der det var plass. To stod i gangen. Eitt stod i biblioteket, for biblioteket var eit rom med ein omn og fire hyller bøker. Når klokka var halv tolv, drog vi fram stolar.

Vi åt aldri berre med klassen vår. Dei minste fekk dei beste plassane, for dei rakk ikkje ned til golvet andre stader. Vaktmeisteren sat ved døra. Det var han som visste når bussen var sein, og kvifor.

Ingen hadde bestemt kvar nokon skulle sitje. Likevel visste alle det. Vi åt der vi sat, og vi sat der vi høyrde til. Det låg ikkje i bordet. Det låg i at nokon drog seg litt til sides når du kom.

Då skulen vart stengd, fekk vi ta med oss fem bord. Vi bar dei ut sjølve. Dei var tyngre enn vi trudde, og dørene var for smale.

På Nesbotn sette vi dei ved døra, for der var det ledig. Eg har tenkt mykje på det sidan. Vi hugsa å flytte borda, men vi gløymde det andre. Vi gløymde å dra oss til sides.`);
const BRANN = nn(`Skulen brann natt til andre sundag i advent. Eg var ni år. Far reiv opp døra og skreik at vi måtte ut og hjelpe. Det var så kaldt at vatnet fraus i bøttene før vi rakk fram. Vi stod i rekkje og bar, og ingen sa noko. Då taket fall, song det i alle vindauga på ein gong.

Om morgonen gjekk læraren rundt og leitte. Han fann éin ting som var heil, og det var skuleklokka. Han batt skjerfet sitt rundt henne og bar henne heim.

Resten av vinteren hadde vi skule i stova vår. Vi sat på golvet, åt av den same gryta og skreiv på kneet. I mars kom det bjørkeplank med båten, og foreldra skar og høvla i tre veker. Borda vart tunge, for det var ingen som visste kor tynt det var lov å gjere det. Då det første var ferdig, drakk far kaffi ved det. Det kjem til å stå her når vi er borte, sa han.

Han fekk rett.`);
const REGLAR = nn(`1. Dette bordet er ikkje min eller din. Det er vårt.
2. Nokre må hente vatn. Det går på omgang.
3. Kvart dag er det lov å setje seg ein ny stad.
4. Eige mat er lov å dele, men det er ikkje eit krav.
5. Alle har rett til ei annan meining.
6. Denne reglane gjeld til vi finn på betre.`);
// Fem mønstre for sterke verb
const monstre = () => { const R = [["i – ei – i", "bite", "beit", "bite", ROD10], ["y – au – o", "bryte", "braut", "brote", NES10], ["i – a – u", "finne", "fann", "funne", GRO10], ["e – a – o", "bere", "bar", "bore", BOTN10], ["e/i – a – e", "lese", "las", "lese", LIL10]], x = [4, 172, 326, 480];
  return ark10(640, 290, ["Mønster", nn("å …"), nn("i går"), nn("har …")].map((s, i) => t10(x[i] + (i ? 75 : 4), 20, s, { s: 18, v: 700, a: i ? "middle" : "start" })).join("") + R.map((r, i) => { const y = 34 + i * 51, f = r[4]; return r10(4, y, 632, 43, `color-mix(in srgb,${f} 13%,var(--kort))`, 6, `stroke="${f}" stroke-width="2"`) + t10(14, y + 28, r[0], { s: 19, a: "start", v: 700, f }) + r.slice(1, 4).map((o, k) => t10(x[k + 1] + 75, y + 28, nn(o), { s: 21, v: k === 1 ? 700 : 500 })).join(""); }).join(""), "Fem mønstre: bite, beit, bite. Bryte, braut, brote. Finne, fann, funne. Bere, bar, bore. Lese, las, lese.", 600); };
// Ordet inni ordet
const delt = L => `<div style="display:grid;grid-template-columns:auto auto 1fr;gap:7px 12px;max-width:600px;margin:0 auto;text-align:left;align-items:center">${L.map(([o, i, b]) => `<b style="font-size:1.12em">${escT(nn(o))}</b><span style="background:color-mix(in srgb,${BOTN10} 15%,var(--kort));border:2px solid ${BOTN10};border-radius:5px;padding:2px 8px">${T(nn(i))}</span><span>${T(b)}</span>`).join("")}</div>`;
const normliste = (navn, l) => boks10(`<b style="display:block;margin-bottom:.35em">${escT(navn)}</b>${l.map(x => `<p style="margin:.15em 0">${T(x)}</p>`).join("")}`, { bg: "#fffdf4", ekstra: "box-shadow:2px 3px 0 rgba(60,45,20,.12)" });

BOKER["norsk-10"].mer = [...(BOKER["norsk-10"].mer || []), () => [
{ navn: "Eigne ord", f: aapner10(5), laer: ["å lese krevende nynorsk uten å oversette ord for ord", "å bøye sterke verb etter fem mønstre", "å bøye småord som *min, annan, eigen* og *nokon*", "å velge mellom valgfrie former og holde på valget"],
  inn: [`Torsdag 3. desember kom Åsne med to papirposer. I den ene lå det lapper der det sto *nynorsk*. I den andre lå det også lapper der det sto *nynorsk*.

«Denne gongen er det likt for alle», sa hun.

Iben hadde aldri skrevet mer på nynorsk enn hun måtte. Hun var god i norsk, og det hadde hun papir på. Nå fikk hun igjen teksten sin med så mye blyant i at det så ut som noen hadde barbert seg over den. Halvard fikk sin med én strek. Han så på arket hennes og ble rød, slik man blir når man ser noen gå inn i en glassdør.

«Hver gang jeg skriver, har jeg det sånn», sa han på bokmål. Det tok litt tid å få det sagt. «På den andre måten. Dere merker det bare ikke, for det står på alle skiltene.»

Jostein kom med kosten og spurte om de var ferdige. Det var de ikke.`],
  del: [
    { navn: "Løyndom", ferd: ["l10-nynorsk"], km: "KM14193 KM14201 KM14197", inn: [
      `Halvards utkast var det femte i rekka, og det var hans tur til å bestemme stilen. Han valgte ingen. Teksten er på 187 ord, og for ham var det mye.`,
      { les: nn("Vi åt der vi sat (utkast 5)"), av: nn("Halvard, 10. trinn"), tekst: UTKAST5 },
      `Det tar ikke lang tid å forstå hva som skjer her. Det finnes ett eller to ord du kanskje må tenke på: *omn* er ovn, *rakk* er nådde, *til sides* er til side. Ellers er dette lett å lese, og likevel er teksten krevende. Det vanskelige er ikke ordene. Det er å finne ut hva han *mener*.

### Er det ordene eller tankene?

Når en nynorsktekst kjennes tung, bør du først finne ut hvilken av de to det er. Til hver av dem hører det sin egen måte å lese på:`,
      { tab: [["Det som er vanskelig", "Hjelper", "Hjelper ikke"], ["**ordene**", "se på ordet inni ordet, les videre til sammenhengen svarer, slå opp *ett* ord", "å oversette hver setning"], ["**tankene**", "les avsnittet en gang til, si det med egne ord, spør hvorfor det står der", "ordboka"]] },
      `Mange skylder på ordene når det er tankene som er tunge. Prøv derfor denne kontrollen: Ville du ha forstått avsnittet hvis det sto på bokmål? Hvis ikke, er det bare å gjøre det samme som du ellers gjør med vanskelige tekster.

### Ordet inni ordet

Bokmål har lånt mange ord for tanker og følelser fra tysk, gjennom dansk: *hemmelighet, bevisst, erfaring, ensomhet*. Nynorsk har ofte ord som er bygd av noe du kjenner fra før. Tar du dem fra hverandre, forklarer de seg selv:`,
      { f: delt([["løyndom", "løynt = gjemt", "hemmelighet"], ["einsemd", "ein = én, alene", "ensomhet"], ["medviten", "vite", "bevisst, som vet hva man gjør"], ["røynsle", "røyne = prøve, kjenne på", "erfaring"], ["framlegg", "leggje fram", "forslag"], ["vørdnad", "vørde = sette høyt", "respekt"]]), t: "Ordet i ramma er det du kan se etter." },
      `Lær deg gjerne tre av dem så godt at du bruker dem. *Røynsle* er vanskelig å oversette helt. En erfaring kan være hva som helst, men ei røynsle har kostet noe.

### Når nynorsken er gammel

**Arne Garborg** (1851–1924) kom fra Jæren og skrev romaner, dikt og avisartikler på landsmål. I romanen *Fred* fra 1892 begynner han med landskapet. Det går over en side før vi møter et eneste menneske. Les høyt, og ikke stopp ved et ord du ikke kan:`,
      { les: nn("Fra Fred"), av: "Arne Garborg, 1892", tekst: FRED1 },
      `Hva så du? De fleste ser en lav, grå himmel og mye regn, og da har du fått med deg det viktigste. Etterpå kan du gå tilbake. *Spanar seg* er strekker seg, *Tilvære* er tilværelsen, *stundom* er av og til, *aat Jordi* er ned mot jorda, og *Skodd* er tåke. Endelsen *-i* (*Jordi*) er den gamle måten å skrive *jorda* på, og substantivene har stor bokstav, slik de hadde på dansk og fortsatt har på tysk.

Så kommer det som *ikke* er vanskelig å slå opp, men som er verdt å tenke på. Himmelen er det eneste lyse, og den er grå. Den legger seg rundt landet «som i ein Duk». Det høres nesten omsorgsfullt ut. En duk kan man svøpe et barn i. Man kan også svøpe en død i den.

Romanen handler om en mann som blir knust av sin egen strenge tro. Det vet ikke leseren ennå. Men landskapet vet det.`,
      { eks: `Du møter setningen ${nn("«Ho hadde ein løyndom, og han tyngde.»")} Hvordan leser du den?`, f: null, los: ["**Ordet inni ordet:** *løyndom* kommer av noe som er løynt, altså gjemt. En hemmelighet.", "**Se på «han».** Det viser ikke til en mann. *Ein løyndom* er hankjønn, og på nynorsk viser vi til hankjønnsord med *han*, også når det er en ting.", "**«Tyngde»** ligner *tung*. Hemmeligheten var tung å bære på.", "**Da blir meningen:** Hun hadde en hemmelighet, og den tynget henne.", "**Hva mister vi?** På bokmål blir det *den*. På nynorsk er hemmeligheten nesten en person som er med henne overalt."] },
      { feil: "Teksten er vanskelig fordi den er på nynorsk.", rett: "Teksten er vanskelig fordi Garborg beskriver landskapet i lange setninger før han sier hva det skal brukes til.\n\nSi *hva* som er vanskelig, så vet du også hva du skal gjøre med det." },
      { regel: "- Les hele avsnittet før du stopper.\n- Spør: Er det **ordene** eller **tankene** som er tunge?\n- Let etter **ordet inni ordet**.\n- *Han, ho* og *det* kan vise til ting. Finn substantivet.\n- Gamle former: *aa* = å, *-i* = -a, store bokstaver i substantiv. Les høyt.", navn: "Husk" },
      { tenk: "Halvard skriver at vaktmesteren «sat ved døra» og visste ting. Hvorfor tror du han er med i en så kort tekst?", svar: "Det kan være for å vise at alle voksne og barn hørte sammen på Botn, også de som ikke var lærere. Det kan også være et tegn på hva man får vite når man spiser med noen: Han visste hvorfor bussen var sein. Du kan ha andre svar." }
    ], oppg: [
      { grad: 1, sp: "Finn ordet i Halvards tekst som betyr\na) gulv\nb) spiste\nc) hvorfor\nd) glemte", svar: nn("a) golvet (golv) b) åt c) kvifor d) gløymde") },
      { grad: 2, sp: `Hva betyr ordene? Forklar hvilket ord som er gjemt inni.\na) ${nn("samkjensle")}\nb) ${nn("ettertanke")}\nc) ${nn("sjølvstende")}\nd) ${nn("arbeidsløyse")}`, svar: "a) *Sam-* og *kjensle* (følelse): å føle sammen med noen, sympati. b) *Etter* og *tanke*: å tenke seg om etterpå. c) *Sjølv* og *stå*: å stå selv, selvstendighet. d) *Arbeid* og *laus*: å være uten arbeid, arbeidsløshet. *-løyse* er å mangle noe." },
      { grad: 3, sp: "Hva er det «andre» som de glemte, i slutten av Halvards tekst? Finn det ordrett, og forklar hva han mener med egne ord.", svar: `Det er ${nn("«å dra oss til sides»")}. Han mener at det som gjorde bordene gode, var at folk gjorde plass til hverandre uten at noen ba om det. På den nye skolen tok de med møblene, men ikke vanen. Det gjelder ham selv også. Han skriver *vi*.` },
      { grad: 4, sp: "Sammenlign åpningen hos Garborg med avsnittet om golvet i Halvards tekst, eller med «Første dag» i kapittel 1. Hvordan brukes *stedet* til å si noe om menneskene? Skriv 120–150 ord.", svar: "Et godt svar siterer kort fra begge. Hos Garborg ligger den grå himmelen over alt og svøper landet inn. Det varsler noe trykkende. Hos Halvard er stedet trangt og tilfeldig (gangen, biblioteket), men det gir nærhet. I «Første dag» er gulvet stort og blankt og gjør avstanden synlig. Begge forfatterne lar rommet si det personene ikke sier." },
      { grad: 5, sp: "Skriv en side på nynorsk om et sted der du hørte til uten å tenke over det. Bruk minst tre av ordene i ordbildet. Du skal ikke bruke ordet *føle* eller *kjensle*.", svar: "Et godt svar har ett bestemt sted og noen faste vaner som viser at du hørte til. Ordene er brukt fordi de trengs: *røynsle* om noe som er lært på kroppen, *løyndom* om noe bare de på stedet visste. Slutten kan være det du oppdaget da stedet ble borte, eller da du kom tilbake." }
    ], antall: 1 },
    { navn: "Natta skulen brann", ferd: ["s10-nynorsk-sterke"], km: "KM14191 KM14194", inn: [
      `Halvard spurte bestemoren sin hvor de brune bordene kom fra. Hun fortalte det over telefonen mens hun steikte fisk, og han skrev det ned slik hun sa det.`,
      { les: nn("Natta skulen brann"), av: nn("fortalt til Halvard av bestemora hans"), tekst: BRANN },
      `Tell verbene i fortid. Nesten alle er **sterke**, for eksempel *brann, reiv, skreik, fraus, rakk, stod, bar, fall, song, gjekk, fann, batt, sat, åt, skreiv, skar, drakk*. Sterke verb har ingen endelse i preteritum. De bytter vokal i stedet, og på nynorsk er det flere av dem enn på bokmål.

På niende trinn lærte du de uregelrette ordene ett for ett. Nå skal du slippe det. De aller fleste sterke verb går etter **mønstre**, og kan du ett verb i mønsteret, kan du resten.`,
      { f: monstre(), t: "Fem mønstre. Si dem høyt på rad, som et vers." },
      { tab: [["Mønster", nn("Fleire verb som går slik")], ["**i – ei – i**", nn("skrive, gripe, skrike, rive, drive, stige, skine, svike")], ["**y – au – o**", nn("fryse, flyte, krype, nyte, skyte, stryke")], ["**i – a – u**", nn("binde, springe, vinne, drikke, brenne (brann), syngje (song)")], ["**e – a – o**", nn("skjere, stele")], ["**e/i – a – e**", nn("ete (åt), sitje (sat), liggje (låg), drepe (drap)")]], t: "Noen er litt på siden av mønsteret. De står med formen sin i parentes." },
      `Noen få verb går i en sjette gruppe: ${nn("*dra – drog – drege, slå – slo – slege, fare – fór – fare*")}. Andre går helt sin egen vei: ${nn("*sjå – såg – sett, stå – stod – stått, gå – gjekk – gått, få – fekk – fått*")}. Dem må du lære for seg.

### Presens er kort

Den vanligste feilen er ikke fortida. Det er nåtida. På bokmål ender nesten alle verb på *-r*. Sterke verb på nynorsk gjør **ikke** det:

- ${nn("*Ho skriv, han drikk, dei les, det brenn, eg bit.*")}
- Noen skifter også vokal: ${nn("*kome – kjem, sove – søv, halde – held, gråte – græt*")}.
- De helt korte får likevel *-r*: ${nn("*går, ser, får, står, slår*")}.

### Etter «har» og etter «er»

Etter *har* ender de sterke verbene i mønstrene på **-e**: ${nn("*har skrive, har brote, har funne, har bore*")}. De helt korte har *-tt*: ${nn("*har gått, fått, stått, sett*")}. Etter *er, blir* og *vart* er ordet blitt en slags beskrivelse, og da retter det seg etter substantivet, slik du lærte i fjor: ${nn("*Døra var riven opp. Bordet var bore ut. Alle bøkene var brende.*")}

Se på det siste. *Brende*? Det finnes to verb: **Noe brenner** (sterkt: *huset brann, har brunne*), og **noen brenner noe** (svakt: *dei brende bøkene, har brent*). Slik er det med flere par, og det er ganske praktisk. Det ene forteller hva som skjedde, og det andre hvem som gjorde det:`,
      { tab: [["Det skjer av seg selv (sterkt)", "Noen gjør det (svakt)"], [nn("Skulen brenn, brann, har brunne."), nn("Dei brenner, brende, har brent papira.")], [nn("Isen sprekk, sprakk, har sprokke."), nn("Ho sprekkjer, sprekte, har sprekt ballongen.")], [nn("Koppen søkk, sokk, har sokke."), nn("Dei søkkjer, søkkte, har søkkt båten.")]] },
      { eks: `Sett hele setningen i preteritum og så i perfektum (med *har*): ${nn("«Han skriv brevet, bind det saman og ber det ut.»")}`, f: null, los: ["**Finn mønsteret for hvert verb.** *Skrive* går som *bite*. *Binde* går som *finne*, men får *batt*. *Bere* står i figuren.", nn("**Preteritum:** «Han skreiv brevet, batt det saman og bar det ut.»"), nn("**Perfektum:** «Han har skrive brevet, bunde det saman og bore det ut.»"), "**Kontroll:** Alle tre slutter på *-e* etter *har*. Det er ingen *-et*. Skriver du *skrevet* eller *båret*, er du tilbake på bokmål."] },
      { feil: "Ho skriver at isen har brotet, og at ho sprang heim.", rett: nn("Ho skriv at isen har brote, og at ho sprang heim.") + "\n\nPresens uten *-er*, og *-e* uten *-t* etter *har*. *Sprang* er riktig." },
      { regel: "1. Finn et verb du kan, som ligner. Bruk mønsteret.\n2. **Presens:** kort, uten *-er*.\n3. **Preteritum:** ny vokal, ingen endelse.\n4. **Etter har:** *-e* (men *gått, fått, stått* og *sett*).\n5. **Etter er, blir, vart:** bøy etter substantivet.\n6. Er du i tvil: ordbokene.no viser alle formene.", navn: "Slik bøyer du sterke verb" },
      { gjor: "Lag en regle av mønstrene med verb fra din egen dag, og lær den bort til noen. For eksempel: " + nn("*Eg bit – beit – har bite* i brødskiva, *eg bryt – braut – har brote* ei avtale …") }
    ], oppg: [
      { grad: 1, sp: `Sett inn preteritum:\na) ${nn("Vi ___ (drikke) kakao.")}\nb) ${nn("Dei ___ (krype) under gjerdet.")}\nc) ${nn("Ho ___ (stige) av bussen.")}\nd) ${nn("Eg ___ (stele) ei peparkake.")}`, svar: nn("a) drakk b) kraup c) steig d) stal") },
      { grad: 2, sp: `Finn de fire feilene, og rett dem: ${nn("«Han drikk mjølk»")} er riktig. Men hva med disse?\na) Ho finner ikkje nøkkelen.\nb) Vi har skrevet under.\nc) Eg skrivde i går.\nd) Dei har bitt i det sure eplet.`, svar: nn("a) Ho finn ikkje nøkkelen. b) Vi har skrive under. c) Eg skreiv i går. d) Dei har bite i det sure eplet.") },
      { grad: 3, sp: `Forklar forskjellen: ${nn("«Skulen brann» og «Dei brende skulen».")} Hva ville det ha betydd for fortellingen til bestemor hvis hun hadde brukt det andre?`, svar: "I det første tilfellet tok det fyr. Ingen har skylda, eller vi vet det ikke. I det andre har noen tent på. Hadde bestemor brukt det, ville hele fortellingen ha handlet om hvem som gjorde det." },
      { grad: 4, sp: "Skriv på nynorsk, i fortid, om en gang noe gikk i stykker. 120–150 ord med minst tolv sterke verb fra minst fire av mønstrene. Strek under dem.", svar: nn("For eksempel: «Det var februar, og vassrøyret fraus og sprakk. Mor skreik. Vatnet rann ned trappa, og katten sprang …»") + " Sjekk hvert verb mot mønsteret, og slå opp dem du er i tvil om." },
      { grad: 5, sp: "Finn ti sterke verb som er sterke på nynorsk, men som mange bøyer svakt på bokmål eller i dialekten sin. Spør noen over 60 år hvilke former de bruker. Hva finner du ut? Skriv 100 ord.", svar: "Mulige funn: *skar/skjærte, fraus/frøs, kraup/krøp/krabbet, las/leste, låg/lå, svei/svidde, hjelpte/halp* (på nynorsk *hjelpte*). Mange finner at eldre bruker flere sterke former, og at de sterke formene lever lengst i de vanligste verbene. Et godt svar sier hvor mange du har spurt, og trekker ikke for store slutninger av det." }
    ], antall: 1 },
    { navn: "Vårt, ditt og andres", ferd: ["s10-nynorsk-smaaord"], km: "KM14191 KM14194", inn: [
      `Ved det blandede bordet ble det krangel om en appelsin, og Iben foreslo å lage regler. Siden det var nynorskmåned, skrev hun dem på nynorsk, og siden hun var Iben, skrev hun dem med tusj.`,
      { f: merk10(`1. Dette bordet er ikkje **min** eller **din**. Det er vårt. [1]\n\n2. **Nokre** må hente vatn. Det går på omgang. [2]\n\n3. **Kvart** dag er det lov å setje seg ein ny stad. [3]\n\n4. **Eige** mat er lov å dele, men det er ikkje eit krav. [4]\n\n5. Alle har rett til ei **annan** meining. [5]\n\n6. **Denne** reglane gjeld til vi finn på betre. [6]`, [nn("*Eit bord*, altså *mitt* og *ditt*. *Vårt* er rett."), nn("Berre éin hentar: *nokon*."), nn("*Ein dag*, altså *kvar dag*."), nn("*Ein mat*, altså *eigen mat*."), nn("*Ei meining*, altså *anna*."), nn("Fleire reglar: *desse*.")], { tittel: "Reglar for bordet", bg: "#fffdf4" }), t: "Første utgave, med Hodans merknader. Alle seks er feil i det samme: Småordet passer ikke til substantivet." },
      `Hodan gikk gjennom dem med rødt. «Du kan jo det her», sa hun. «Du gjer berre ikkje det siste steget.»

Det siste steget er å spørre: Er det **ein**, **ei** eller **eit**? De fleste småordene på nynorsk retter seg etter substantivet de hører til. På bokmål gjør de også det, men der kan mange skrive *boken min* og slippe unna med to kjønn. På nynorsk er det tre, og hunkjønn er ikke frivillig.

### Bøy dem på rekke`,
      { tab: [["ein (bil)", "ei (bok)", "eit (hus)", "fleire"], ...nn("min mi mitt mine|din di ditt dine|nokon noka noko nokre|ingen inga inkje ingen|annan anna anna andre|eigen eiga eige eigne|liten lita lite små|denne denne dette desse|kvar kvar kvart –").split("|").map(r => r.split(" "))], t: "Ni rekker. *Inkje* er litt høytidelig. De fleste sier og skriver *ikkje noko hus*." },
      `Les tabellen loddrett, så ser du noe nyttig: Hunkjønn har ofte **-a** (*noka, inga, anna, eiga, lita*), og intetkjønn har ofte **-t** eller **-tt** (*mitt, ditt, kvart, dette*). De to som roter det til, er *annan*, der hunkjønn og intetkjønn er like, og *eigen*, som har fire ulike former.

### Nokon, noko og nokre

På bokmål dekker *noen* tre ting som nynorsk holder fra hverandre:

- **${nn("Nokon")}** er en person du ikke vet hvem er: ${nn("*Det er nokon på døra.*")} Det brukes også om flere i spørsmål og nektelser: ${nn("*Har du nokon spørsmål? Eg såg ikkje nokon feil.*")}
- **${nn("Noko")}** er en ting, eller noe som ikke kan telles: ${nn("*Det er noko i skoen. Vil du ha noko vatn?*")}
- **${nn("Nokre")}** er flere du kan telle: ${nn("*Det stod nokre bord ved døra.*")}

I regel 2 mente Iben at én person skal hente vann om gangen. Skrev hun *nokre*, ville det blitt trangt ved kranen.

### Hvem er ordet knyttet til?

Småordet følger **substantivet**, ikke personen som eier. Vilde kan si ${nn("*bordet mitt*")} og ${nn("*boka mi*")}, og Halvard sier akkurat det samme. Når substantivet er langt unna, må du lete: ${nn("*Den einaste meininga som ingen torde å seie høgt, var Iben si eiga*")}. Det er *ei meining*, altså *si* og *eiga*.

Den siste setningen viser også en vanlig nynorsk måte å si hvem som eier noe: ${nn("*meininga til Iben, Iben si meining*")}. Genitiv med *-s* (${nn("*Ibens meining*")}) er mest i bruk ved navn og steder, og det skal ikke være for mye av den. Den vanligste løsningen er **til**: ${nn("*bordet til Hodan, broren til Vilde*")}.`,
      { eks: "Skriv på nynorsk: «Ingen annen skole har sitt eget skilt med to skrivemåter.»", f: null, los: [`**Finn substantivene:** ${nn("*ein skule*")} (hankjønn) og ${nn("*eit skilt*")} (intetkjønn).`, `**Ingen annen skole:** hankjønn gir ${nn("*ingen annan skule*")}.`, `**Sitt eget skilt:** intetkjønn gir ${nn("*sitt eige skilt*")}.`, `**To skrivemåter:** ${nn("*to skrivemåtar*")}.`, nn("**Ferdig:** «Ingen annan skule har sitt eige skilt med to skrivemåtar.»"), "**Kontroll:** Bytt ut *skilt* med *ei grind*, og se hva som må endres: " + nn("«Ingen annan skule har si eiga grind.»")] },
      { feil: "Eg har lånt sykkelen til ei annan jente, og boka min ligg att i eigen veske.", rett: nn("Eg har lånt sykkelen til ei anna jente, og boka mi ligg att i eiga veske.") + "\n\n*Ei jente, ei bok, ei veske*: Alle tre er hunkjønn, og alle tre småordene må følge etter." },
      { regel: "- Spør alltid: **ein, ei eller eit?** Så velger du småordet.\n- Hunkjønn: ofte *-a* (*mi, anna, eiga, lita, inga*).\n- *Nokon* (én), *noko* (ting eller mengde), *nokre* (flere).\n- *Kvar dag*, men *kvart år*.\n- Eieform: helst *til* (*boka til Halvard*).", navn: "Husk" },
      `Slik ble reglene til slutt, og slik hang de på veggen i to dager før noen spurte om de var ment for alle.`,
      { les: nn("Reglar for bordet, andre utgåve"), av: nn("Iben, retta av Hodan"), tekst: nn(`1. Dette bordet er ikkje mitt eller ditt. Det er vårt.

2. Nokon må hente vatn. Det går på omgang.

3. Kvar dag er det lov å setje seg ein ny stad.

4. Eigen mat er lov å dele, men det er ikkje eit krav.

5. Alle har rett til ei anna meining.

6. Desse reglane gjeld til vi finn på betre.`) }
    ], oppg: [
      { grad: 1, sp: `Velg riktig form:\na) ${nn("hytta (mi / min)")}\nb) ${nn("(kvar / kvart) barn")}\nc) ${nn("ei (anna / annan) løysing")}\nd) ${nn("(denne / desse) stolane")}`, svar: nn("a) mi b) kvart c) anna d) desse") },
      { grad: 2, sp: `Sett inn *nokon, noko* eller *nokre*:\na) ${nn("Det er ___ som ringjer.")}\nb) ${nn("Eg kjøpte ___ eple.")}\nc) ${nn("Har du ___ å drikke?")}\nd) ${nn("Vi såg ___ rart.")}`, svar: nn("a) nokon b) nokre c) noko d) noko") },
      { grad: 3, sp: "Skriv på nynorsk: «Hver elev har sin egen stol. Noen har også sin egen kopp. Ingen har sitt eget bord.»", svar: nn("«Kvar elev har sin eigen stol. Nokre har òg sin eigen kopp. Ingen har sitt eige bord.»") + " *Nokre* fordi det er flere. *Sin* og *eigen* fordi det heter *ein stol* og *ein kopp*, *sitt* og *eige* fordi det heter *eit bord*." },
      { grad: 4, sp: "Lag seks regler på nynorsk for et sted du bruker sammen med andre: en buss, en garderobe, en gruppe på nett. Bruk minst seks ulike småord fra tabellen. Bytt med en annen og rett hverandre.", svar: nn("For eksempel: «Kvar spelar ryddar etter seg. Tek du ei anna flaske enn di eiga, så seier du frå. Nokon har alltid nøkkelen …»") + " Rett svar er der hvert småord passer til kjønnet på substantivet. Finn kjønnet i ordboka når du er i tvil." },
      { grad: 5, sp: "På bokmål kan man velge mellom *boka mi* og *boken min*. På nynorsk er det bare ett valg. Drøft om det er en fordel eller en ulempe med færre valg i et skriftspråk. Skriv 150 ord på nynorsk.", svar: "Et godt svar har argumenter på begge sider: Færre valg er lettere å lære og gir jevnere tekster. Flere valg lar folk skrive nærmere sin egen tale. Det kan også nevne at nynorsk har stor valgfrihet på andre områder (se neste delkapittel). Drøftingen må ende med et standpunkt eller et tydelig «det kommer an på», og språket må ha riktige småord." }
    ], antall: 1 },
    { navn: "Du bestemmer, men bare én gang", ferd: ["s10-nynorsk-valfri"], km: "KM14191 KM14195", inn: [
      `«Du skriver *skule*», sa Iben. «Åsne skriver *skule*. Men læreboka skriver *skole*. Hvem har rett?»

«Ja», sa Halvard.

Nynorsk har mange **valgfrie former**. Det er skrivemåter som er like riktige, og der du selv kan velge. *Skule* og *skole* står begge i ordboka. Det gjør *vi* og *me* også, og *først* og *fyrst*. Grunnen er at nynorsk ble laget for å passe til dialekter fra hele landet. Da Ivar Aasen samlet ord på 1840-tallet, fant han ikke ett norsk talemål, men mange som var i slekt. Et skriftspråk som skal være felles for alle, må ha litt slingringsmonn.

Bokmål har det samme. Iben kan velge mellom *boka* og *boken* og mellom *fram* og *frem*. Rådet er det samme på begge målformene: **Velg, og hold på det.**`,
      { tab: [["Velg én av disse", "Kommentar"], [nn("skule / skole"), "*skule* er vanligst i nynorsk"], [nn("vi / me"), "følg gjerne det du sier selv"], [nn("å lese / å lesa"), "gjelder *alle* verb i teksten"], [nn("vart / blei"), "fortid av *bli*"], [nn("setje / sette, tenkje / tenke"), "med eller uten *j*, i alle slike verb"], [nn("sommar / sumar"), "*sommar* er mye vanligere"]], t: "Ingen av dem er riktigere enn den andre. Noen er bare vanligere." },
      `### To elever, to normer

Se på den samme setningen skrevet av Halvard og av Sjur. Begge er helt riktige:`,
      { rad: [{ f: boks10(avsn10(nn("Eg vil **setje** meg ved det **første** bordet. **Vi** treng ikkje **spørje** nokon.")), { bg: "#fffdf4" }), t: "Halvard: *e* i infinitiv, *vi*" }, { f: boks10(avsn10(nn("Eg vil **setja** meg ved det **fyrste** bordet. **Me** treng ikkje **spørja** nokon.")), { bg: "#fffdf4" }), t: "Sjur: *a* i infinitiv, *me*" }] },
      `Men dette er *ikke* riktig, enda hvert eneste ord finnes i ordboka:

> ${nn("Eg vil setje meg ved det fyrste bordet. Me treng ikkje spørja nokon, for vi har jo ein plass.")}

Her har skribenten byttet norm tre ganger på to linjer. Leseren forstår det, men begynner å lure på om det betyr noe at *me* ble til *vi*. Det gjør det ikke.

### Slik lager du en normliste

En **normliste** er en lapp med valgene dine. Den tar to minutter og sparer deg for femti små avgjørelser siden. Lag den etter tre spørsmål:

**1. Hva sier jeg?** Sier du *eg vil lesa*, så velg *-a*. Sier du *eg vil lese*, så velg *-e*. Noen dialekter har *kløyvd infinitiv*, som betyr at noen verb får *-a* og andre *-e* etter et fast mønster. Det er også lov, men vanskelig hvis du ikke har det i munnen fra før.

**2. Hva kommer jeg til å bruke mye?** Skriver du om skolen, må *skule/skole* med. Skriver du om en strand, spiller det ingen rolle.

**3. Hva ligger lengst fra bokmål uten å kjennes fremmed?** Er du sidemålselev, er dette et godt råd. Velger du *skule, sommar, setje* og *byrje*, minner ordene deg på hvilket språk du er i. Velger du de formene som ligner mest på bokmål, sklir du lettere over.`,
      { f: normliste("Normlista til Iben, desember", [nn("infinitiv: **-e** (å lese, å kome)"), nn("**vi**, ikkje *me*"), nn("**skule, sommar, først**"), nn("**vart**, ikkje *blei*"), nn("med **j**: setje, tenkje, spørje, byggje"), nn("*hugse*, for *å huske* er å gynge!!")]), t: "Seks linjer, tapet fast på innsiden av permen." },
      `### Valgfritt betyr ikke fritt fram

At noe er valgfritt, betyr at ordboka har *flere* svar, ikke at den har *alle*. ${nn("*Ikkje, eg, noko, kva*")} og ${nn("*frå*")} har ingen valgfrie søsken på nynorsk. *Melk* finnes ikke i Nynorskordboka, men ${nn("*mjølk*")} gjør det. *Huske* finnes også, men da sitter du som regel i en huske.

På ordbokene.no kan du søke i begge ordbøkene samtidig. Står ordet i begge, må du likevel se etter om det *betyr* det samme.`,
      { eks: `Teksten skal ha e-infinitiv, *vi* og *vart*. Rett den:\n\n${nn("«Me byrja å gå klokka åtte. Det blei seint før vi kom fram, og då måtte me venta på å få koma inn. Eg blei glad då eg endeleg fekk setja meg.»")}`, f: null, los: [`**Pronomenet:** To ganger *me* og én gang *vi*. Alt blir ${nn("*vi*")}.`, `**Infinitivene:** ${nn("*venta → vente, koma → kome, setja → setje*")}. *Gå* og *få* er korte og like uansett.`, `**Fortid av bli:** ${nn("*blei → vart*")} begge stedene.`, nn("**Ferdig:** «Vi byrja å gå klokka åtte. Det vart seint før vi kom fram, og då måtte vi vente på å få kome inn. Eg vart glad då eg endeleg fekk setje meg.»"), "**Pass på «byrja»:** Det er preteritum av *byrje*, ikke infinitiv, og skal stå."] },
      { feil: "Nynorsk har valgfrie former, så «eg veit ikke noe om det» er greit.", rett: nn("Eg veit ikkje noko om det.") + "\n\n*Ikke* og *noe* er bokmål. Valgfrie former er former som *begge* står i Nynorskordboka." },
      { regel: "- Lag en **normliste** på fem–seks linjer før du skriver.\n- Velg helst det du sier selv.\n- Samme valg fra første til siste linje.\n- Søk i teksten etter den formen du *ikke* valgte, når du er ferdig.\n- Du retter ikke andres valg. Du retter bare når de blander.", navn: "Husk" },
      { f: igjen10(5) },
      { gjor: `**Din setning nr. 5.** Skriv en halv side på nynorsk om et sted der folk gjorde plass til hverandre. Bruk normlista di. Behold én setning. Er nynorsk hovedmålet ditt, prøver du med en annen norm enn den du pleier.` }
    ], oppg: [
      { grad: 1, sp: `Hvilke av disse er *begge* lov på nynorsk?\na) ${nn("sommar / sumar")}\nb) ikkje / ikke\nc) ${nn("me / vi")}\nd) mjølk / melk\ne) ${nn("byggje / bygge")}`, svar: "a, c og e. *Ikke* og *melk* er bokmål." },
      { grad: 2, sp: `Skriv om til a-infinitiv, *me* og *blei*: ${nn("«Vi ville kjøpe is, men det vart for kaldt til å ete ute.»")}`, svar: nn("«Me ville kjøpa is, men det blei for kaldt til å eta ute.»") },
      { grad: 3, sp: "Lag din egen normliste på seks linjer, og skriv én linje om hvorfor du valgte hvert av dem.", svar: "Et godt svar bruker egen tale som begrunnelse der det går, og har med valg som virkelig kommer til å dukke opp. Alle formene må stå i Nynorskordboka." },
      { grad: 4, sp: "Finn en nynorsktekst i en avis på nettet. Lag normlista skribenten må ha brukt. Finner du steder der hen har blandet?", svar: "Se etter infinitiv (*-e* eller *-a*), *vi/me*, *vart/blei*, *skule/skole* og verb med *j*. Aviser har ofte sin egen norm, så de er som regel konsekvente. Finner du en blanding, kan det være et sitat fra en person som snakker slik. Det er ikke en feil." },
      { grad: 5, sp: "«Valgfrie former gjør nynorsk vanskeligere å lære, og derfor bør de bort.» Drøft påstanden på nynorsk, 180–200 ord. Bruk normlista di.", svar: "For: Færre former er enklere for dem som lærer nynorsk som sidemål, og ordboka blir tynnere. Mot: Valgfriheten lar folk fra Vestlandet, Østlandet og Trøndelag kjenne seg igjen, og ingen er nødt til å bruke mer enn ett sett. En god drøfting kan spørre hvem språket er til for, og om det er valgene eller for lite øving som er vanskelig. Teksten skal følge én norm hele veien." }
    ], antall: [0, 1, 1, 1, 1] },
    { navn: "Test deg selv", km: "KM14193 KM14191 KM14194", inn: [
      `Åsne hadde fått et brev i posten. Det kom fra en som hadde lest reglene på kantineveggen og ville vite hvorfor de ikke sto på «vanlig norsk». Hun svarte i *Fjordnytt*:`,
      { les: nn("Vanleg norsk"), av: nn("Åsne Tveit, norsklærar ved Nesbotn"), tekst: nn(`Ein forelder spør kvifor eit oppslag i kantina ikkje er skrive på «vanleg norsk». Eg har tenkt på spørsmålet i ei veke, og eg trur det er eit godt spørsmål, for det er ikkje så lett å svare på.

Kva er vanleg? Eg voks opp i ei bygd der alle skreiv nynorsk. Presten gjorde det, og handelsmannen gjorde det, og mor mi skreiv «mjølk» på lista. Vi tenkte aldri at vi skreiv noko særskilt. Først då eg kom til byen for å studere, fekk eg vite at eg hadde eit språk som måtte forklarast.

Det vanlege er altså det vi er vane med. Slik er det med bordet òg. For borna frå Nes er eit bord kvitt. For borna frå Botn er det brunt. Ingen av dei tek feil, men begge trur at det er dei andre som har fått eit rart bord.

Eg skal ikkje be nokon om å bli glad i nynorsk. Eg ber berre om det same som eg gjer kvar dag når eg les skilta på butikken, brevet frå banken og bruksrettleiinga til kaffitraktaren. Eg les det eg får, og eg forstår det, og eg spør aldri om dei kan skrive det på vanleg norsk.`) },
      `### Les slik

Teksten er et **lesarbrev**, altså et leserbrev. Språket er enkelt. Det som krever noe, er måten hun argumenterer på. Før du svarer på oppgavene, legg merke til tre ting:

- Hun sier at spørsmålet er *godt*. Hva oppnår hun med det?
- Hun bruker bordet som sammenligning. Hvor lenge varer den, og når slutter den?
- Den siste setningen er lang og har tre ganger *og eg*. Prøv å lese den høyt uten å bli litt flau på noens vegne.

### Repeter reglene`,
      { tab: [["Regel", "Eksempel fra lesarbrevet"], ["Kort presens i sterke verb", nn("tek, les, ber, får")], ["Ny vokal i preteritum", nn("skreiv, voks, fekk")], ["Partisipp etter *er* bøyes", nn("«oppslag … er skrive» (eit oppslag)")], ["Småord følger kjønnet", nn("noko særskilt, begge, kvar dag")], ["Én norm hele veien", nn("vi, -e i infinitiv, *først*")]] },
      `En av dem er verdt å se på en gang til. *Voks* er preteritum av *vekse*, som bøyes *veks – voks – vakse*. Det står ikke i noen av de fem mønstrene, men du forsto det likevel. Slik lærer man de siste uregelmessige verbene: ved å møte dem i tekster man bryr seg om, mens man egentlig holder på med noe annet. Derfor lønner det seg å lese litt nynorsk ofte, og ikke mye én gang.

Her er en liten prøve på hvor du står. Dekk til høyre side av tabellen, og finn eksemplene selv i brevet. Klarer du fire av fem, kan du gå rett til oppgavene. Klarer du to, vet du hvilke delkapitler du skal lese om igjen, og det er mye mer nyttig å vite enn at du «er dårlig i nynorsk». Ingen er dårlig i nynorsk. Noen er usikre på partisipp.`
    ], oppg: [
      { grad: 1, sp: `Finn i lesarbrevet:\na) et sterkt verb i preteritum med *ei*\nb) et ord som betyr *spesielt*\nc) et ord som betyr *også*`, svar: nn("a) skreiv b) særskilt c) òg") },
      { grad: 2, sp: "Rett de seks feilene:\n\n«Eg har skrevet eit brev til ei annan skule. Der har kvart elev sin eiga bord. Dei ansatte finner det rart.»", svar: nn("«Eg har skrive eit brev til ein annan skule. Der har kvar elev sitt eige bord. Dei tilsette finn det rart.»") + " Feilene var *skrevet, ei annan* (ein skule), *kvart elev* (ein elev), *sin eiga* (eit bord), *ansatte* og *finner*." },
      { grad: 3, sp: "Hvordan argumenterer Åsne? Finn påstanden, belegget og hjemmelen. Bruk det du lærte i kapittel 4.", svar: "Påstand: Nynorsk er like vanlig som bokmål. Belegg: I bygda hennes skrev alle nynorsk, og hun leser selv bokmål hver dag uten å klage. Hjemmel (usagt): Det som er rimelig å kreve av den ene, er rimelig å kreve av den andre. Hun bygger etos ved å kalle spørsmålet godt." },
      { grad: 4, sp: "Hva er *undertekst* og *ironi* i det siste avsnittet? Skriv et avsnitt på 100–120 ord, på nynorsk.", svar: "Et godt svar ser at hun later som hun ber om svært lite, men at hun sier noe skarpt: Nynorskbrukere leser bokmål hele tida, og ingen legger merke til det. Ironien ligger i rekka av hverdagslige ting (skilt, bank, kaffetrakter). Den siste setningen gjentar forelderens egne ord, slik at de blir merkelige. Språket skal ha riktige verb og småord." },
      { grad: 5, sp: "Skriv et svar til Åsne fra forelderen, på nynorsk, 150–180 ord. Forelderen er ikke overbevist, men høflig. Bruk det du kan om tilsvar, og følg normlista di.", svar: "Et godt tilsvar gir Åsne rett i noe (at «vanlig» er det vi er vant til) og peker på et punkt hun ikke har svart på, for eksempel at reglene skal forstås av alle, også dem som nettopp har lært norsk, eller at oppslaget kunne ha vært på begge. Da er forelderen verken dum eller slem. Språket er konsekvent." }
    ] }
  ],
  sam: ["Er det ordene eller tankene som er vanskelige? De krever hver sin måte å lese på.", "Se etter ordet inni ordet: *løyndom, einsemd, medviten*.", "Fem mønstre: *bite–beit, bryte–braut, finne–fann, bere–bar, lese–las*.", "Kort presens, og *-e* etter *har*.", "Spør *ein, ei eller eit?* før du velger småord.", "Lag en normliste, og hold på den."],
  samf: BOKER["norsk-10"].v.under10(saaLangt10(5), monstre()) }
]];
}
