/* KRLE 10, kapittel 6: religion i medier og populærkultur, satire og blasfemi (KM14622, KM14620). Revyen og sketsjen er diktet opp.
   Karikaturstriden omtales uten tegningene. Kilder: SNL, Grunnloven § 100, straffeloven § 185, USC Annenberg 2021, Office for National Statistics 2001/2011. */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, E, R, G, TX, TL, fig, pil, lys, mork, sak, stemmer, stolper, tidslinje, TEGN } = v;
// Bussen i sketsjen: prest, imam, humanist og sjåfør
const buss = () => { const hode = (x, hud, mer) => C(x, 104, 21, hud, 2.4) + C(x - 7, 102, 2, S) + C(x + 7, 102, 2, S) + L(`M${x - 6} 112q6 5 12 0`, S, 2.2) + mer; const x0 = [118, 226, 334]; return fig(640, 250, L("M0 222H640", FA.graa, 5) + R(40, 40, 560, 158, FA.gul, 22, 3, S) + R(40, 150, 560, 16, mork(FA.gul, .18), 0, 2, S) + [118, 226, 334].map(x => R(x - 42, 62, 84, 76, "#dcebf1", 8, 2.6, S)).join("") + P("M470 62H566Q584 62 586 82L590 138H470Z", "#dcebf1", 2.6, S) + R(390, 62, 62, 136, "#e9dcae", 4, 2.6, S) + L("M421 62V198", S, 2.2) + hode(118, "#f1cfae", P("M97 138Q100 124 118 124T139 138Z", "#23262b", 2, S) + R(111, 125, 14, 7, "#fff", 1, 1.4, S)) + hode(226, "#d6a47c", P("M205 98Q206 78 226 78T247 98Z", "#fff", 2.4, S) + P("M208 110Q212 134 226 134T244 110Q236 120 226 119T208 110Z", "#4a372b", 2, S)) + hode(334, "#f1cfae", C(326, 102, 7, "none", 2.2, S) + C(342, 102, 7, "none", 2.2, S) + P("M313 98Q314 80 334 80T355 98Q344 88 313 98Z", "#8a5a33", 2.2, S)) + hode(530, "#c98f63", P("M506 98Q500 70 530 68T554 98Q542 86 530 84T506 98Z", FA.rod, 2.6, S) + L("M512 88Q526 74 548 82", mork(FA.rod, .25), 2.4) + P("M514 112Q518 136 530 136T546 112Q540 121 530 120T514 112Z", "#2c211a", 2, S)) + [130, 510].map(x => C(x, 204, 27, "#2b2f35", 3, S) + C(x, 204, 11, "#b9bdc2", 2.4, S)).join("") + R(232, 172, 150, 22, "#fffefa", 4, 2, S) + TX(307, 189, "PARADIS", { s: 17, v: 800, f: S }), { maks: 580, alt: "Tegning av en gul buss med skiltet «Paradis». I vinduene sitter en prest, en imam og en mann med briller. Sjåføren har turban og skjegg." }); };
// Fire nivåer
const nivaa = () => { const l = [["TEMA", "Verket handler rett ut om religion", FA.rod], ["SYMBOL", "Kors, lys, vann, templer, tall", FA.gul], ["MØNSTER", "Historien er bygd som en religiøs fortelling", FA.fjord], ["FUNKSJON", "Fansen får noe som ligner på religion", FA.natt]]; return fig(640, 236, l.map(([t, u, f], i) => R(10, 6 + i * 58, 620, 48, lys(f, .82), 6, 2, f) + TX(28, 37 + i * 58, t, { a: "start", s: 18.5, v: 800, f: S }) + TX(158, 37 + i * 58, u, { a: "start", s: 18, v: 500, f: S })).join(""), { maks: 600, alt: "Fire nivåer. Tema: Verket handler rett ut om religion. Symbol: kors, lys, vann, templer, tall. Mønster: Historien er bygd som en religiøs fortelling. Funksjon: Fansen får noe som ligner på religion." }); };
// Oppsummering: hvilken vei sikter vitsen?
const sikte = () => { const p = (x, y, k, f, h) => G(x, y, k, P("M-19 0V-34Q-19 -48 0 -48T19 -34V0Z", f, 2.4) + C(0, -63, 14, h, 2.4)), s = (x, y, t, f) => R(x, y, 62, 30, "#fffefa", 9, 2.2, f) + TX(x + 31, y + 21, t, { s: 17, v: 800, f: S }); return fig(640, 206, [[108, "Oppover", "mot dem som har makt", FA.fjord], [320, "Nedover", "mot dem som har lite", FA.rod], [532, "Innover", "mot en selv", FA.gul]].map(([x, t, u, f]) => R(x - 102, 4, 204, 144, lys(f, .84), 8, 2, f) + TX(x, 174, t, { s: 18.5, v: 800 }) + TX(x, 197, u, { s: 17, v: 500 })).join("") + R(128, 92, 64, 48, FA.tre, 2, 2.2) + p(160, 92, .86, FA.lilla, "#c99a72") + p(50, 140, .86, FA.fjord, "#e7bd97") + s(20, 32, "Ha!", FA.fjord) + pil(76, 74, 122, 58, FA.fjord, 4) + R(230, 92, 64, 48, FA.tre, 2, 2.2) + p(262, 92, .86, FA.lilla, "#e7bd97") + p(384, 140, .86, FA.graa, "#8a5f42") + s(300, 20, "Ha!", FA.rod) + pil(304, 64, 352, 88, FA.rod, 4) + p(494, 140, 1, "#c98f2c", "#c99a72") + s(442, 16, "Ha!", FA.gul) + E(580, 82, 32, 52, "#e8f0f2", 4, FA.trem) + G(580, 122, .72, P("M-19 0V-34Q-19 -48 0 -48T19 -34V0Z", lys("#c98f2c", .35), 2.4, FA.graa) + C(0, -63, 14, lys("#c99a72", .35), 2.4, FA.graa)) + pil(520, 74, 544, 74, "#a87418", 4), { maks: 620, alt: "Tre tegninger av en som ler. Oppover: mot en på en pall, dem som har makt. Nedover: fra pallen mot en som står lavere, dem som har lite. Innover: mot sitt eget speilbilde, en selv." }); };
return [
/* ============================== 6 ============================== */
{ navn: "Sketsjen", f: sak(6, "Hva bør skolen gjøre med sketsjen «Bussen til paradis»?", ["Spille den uendret", "Skrive den om", "Stryke den"], TEGN.scene()),
  laer: ["å skille mellom hva som er lov å si, hva som er klokt, og hvem det rammer", "å gjøre rede for striden om blasfemi og karikaturer uten å forenkle den", "å analysere spor av religion og livssyn i film, spill, musikk og sport på fire nivåer", "å vurdere hvordan religioner blir framstilt, og hvem som får fortelle"],
  inn: [
    { les: "Brev, torsdag 21. januar", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Godt nytt år.

    Tiende klasse på Elvesund skole setter opp revyen «Himmel og hav» i februar. En av sketsjene heter «Bussen til paradis». Læreren mener den er morsom. Rektor mener også at den er morsom, men ble stille etterpå. Det er elevene *selv* som har bedt panelet om råd.

    Jeg må være nøye med dette: Panelet kan ikke forby noe. I Norge har vi ikke forhåndssensur. Rektor bestemmer over skolens egen scene, men panelet kan bare gi et råd.

    Manuset ligger ved. Det er seks sider. Jeg lo på side to, tre og fem.

    Møtet er torsdag 28. januar. Du trenger ikke møte.` },
    { f: buss(), t: "Fra plakaten til «Himmel og hav». Tegnet av en i 10B." },
    `Handlingen er slik: En buss er på vei til paradis. Presten leter etter vinen i bagasjen. Imamen spør GPS-en om retningen til Mekka hvert femte minutt. Humanisten nekter å gå på før noen har dokumentert endestasjonen. Bakerst sitter en misjonær som prøver å verve de andre til å bytte sete.

    På side fire snur sjåføren seg. Han har turban og langt skjegg. «Slapp av», sier han. «Jeg har gjort dette før. Det smeller bare én gang.»

    Harpreet Singh hadde lest hele manuset. Han er sikh, og han er bussjåfør. «Den med GPS-en er strålende», sa han. Så bladde han fram til side fire. «Hun som har skrevet dette, heter Leah. Jeg har kjørt henne til skolen i fire år.»`,
    { gjor: "Skriv **Sak 6, før**. Skriv også hvilken av de fem vitsene du lo av, eller nesten lo av. Du trenger ikke forsvare det.", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Lov, klokt og morsomt", km: "KM14622 KM14620", inn: [
    `I **Norske Lov** fra 1687 sto det at den som spottet Gud, skulle få tungen skåret ut mens han ennå levde, og deretter miste hodet. I 2015 ble den siste resten av forbudet mot blasfemi tatt ut av norsk lov. Veien mellom de to årene er en kort historie om hva et samfunn synes er for hellig til å le av.`,
    { f: tidslinje([["1687", "Dødsstraff i|Norske Lov", .03], ["1933", "Øverland blir|frikjent", .28], ["1980", "Film forbys på|norske kinoer", .52], ["2006", "Karikaturene når|Norge", .74], ["2015", "Blasfemi ikke|lenger straffbart", .95]], { alt: "Tidslinje over blasfemi i Norge. 1687: dødsstraff i Norske Lov. 1933: Øverland blir frikjent. 1980: En film forbys på norske kinoer. 2006: Karikaturene når Norge. 2015: Blasfemi er ikke lenger straffbart." }), t: "Fra dødsstraff til frihet på 328 år" },
    `**Blasfemi** betyr å spotte det som er hellig for noen. Den siste som ble tiltalt for det i Norge, var dikteren **Arnulf Øverland**. I 1933 holdt han foredraget «Kristendommen, den tiende landeplage» i Studentersamfundet i Oslo. Han ble frikjent, men saken gjorde at mange tenkte seg om. Etter det var paragrafen mest til pynt, bortsett fra da filmen *Life of Brian* ble stanset i 1980.

    ### Tre ulike spørsmål
    I dag blander folk gjerne tre spørsmål som bør holdes fra hverandre:

    **Er det lov?** Grunnloven § 100 verner ytringsfriheten. Du har lov til å kritisere og gjøre narr av religioner, livssyn og ideer. Det du *ikke* har lov til, er å true eller å spre hat mot *mennesker* på grunn av blant annet hudfarge, religion eller hvem de elsker (straffeloven § 185).

    **Er det klokt?** Det er et etisk spørsmål. Svaret avhenger av hvem du er, hvem du snakker om, og hva som følger av det. At noe er lov, er grunnen til at vi *kan* diskutere det. Det er ikke svaret på diskusjonen.

    **Er det morsomt?** Det er verken jus eller etikk, men det betyr noe. En vits som må forklares med «det er lov», har allerede et problem.`,
    { regel: "Ytringsfriheten verner retten til å si det. Den gir ingen rett til å slippe svar, og ingen plikt for andre til å gi deg en scene. *Kritikk er ikke sensur.*", navn: "Hva friheten er, og ikke er" },
    `### Opp, ned og innover
    **Satire** er kritikk forkledd som humor. Et gammelt råd er å spørre hvilken vei den sikter.

    - **Oppover:** mot dem som har makt. Biskoper, konger, imamer med mange følgere, rektorer.
    - **Nedover:** mot dem som alt har lite. Da ligner det mer på mobbing med bedre belysning.
    - **Innover:** mot en selv. Mange av de beste vitsene om religion fortelles av dem som er med i den.

    Rådet er nyttig, men ikke vanntett. Hvem som har makt, er ikke alltid lett å si. En imam kan ha stor makt i moskeen og liten på arbeidsmarkedet. Og en gruppe som *aldri* kan spøkes med, blir også holdt utenfor på et vis.`,
    { tenk: "Gå gjennom de fem figurene på bussen: presten, imamen, humanisten, misjonæren og sjåføren. Fire av vitsene handler om noe figuren *gjør*. Hva handler den femte om?", svar: "Om hvordan sjåføren *ser ut*. Presten leter etter vin, imamen etter retningen, humanisten etter bevis, og misjonæren verver. Det er vaner som folk kan kjenne igjen og le av selv. Sjåførens replikk bygger på at en mann med turban og skjegg må være terrorist." },
    `### To feil i én replikk
    Sjåføren har turban. I Norge er det oftest sikher som bruker turban til daglig. Sikhismen er en egen religion fra Punjab. Den har ikke noe med islamistisk terror å gjøre. Leah hadde blandet to religioner.

    Hadde det da vært greit hvis sjåføren var muslim? «Nei», sa Mahnaz Rahimi. «Da hadde det bare vært *én* feil.» Den første feilen er å ta sikher for muslimer. Den andre er å ta muslimer for terrorister.

    Etter angrepene i USA 11. september 2001 ble flere sikher angrepet av folk som gjorde begge feilene på en gang. Fire dager etter ble **Balbir Singh Sodhi** skutt og drept utenfor bensinstasjonen sin i Arizona. Han holdt på å plante blomster. «Derfor ler jeg ikke av akkurat den», sa Harpreet. «Jeg ler av nesten alt annet.»`,
    { feil: "«Det var ikke ment sånn, så det er ikke noe å bli lei seg for.»", rett: "Hva du mente, og hva det gjorde, er to ting. Begge teller. Leah mente ingenting vondt, og det er grunn til å si det høyt. Replikken var likevel vond for Harpreet, og det er grunn til å endre den. En god samtale har plass til begge setningene." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *blasfemi*, og når ble forbudet fjernet fra norsk lov?", svar: "Å spotte det som er hellig for noen. Forbudet ble fjernet i 2015." },
    { grad: 2, sp: "Er dette et spørsmål om *lov*, *klokt* eller *morsomt*? a) «Kan politiet stanse forestillingen?» b) «Hva tenker lillesøsteren til Harpreet når hun ser den?» c) «Er poenget tydelig nok?»", svar: "a) Lov. b) Klokt. c) Morsomt." },
    { grad: 3, sp: "Hvorfor kan man si at vitsen om imamen og GPS-en sikter *innover* eller er vennlig, mens den om sjåføren ikke er det? Bruk ordet *stereotypi*.", svar: "Vitsen om GPS-en tar utgangspunkt i noe mange muslimer faktisk gjør og selv kan le av: å finne retningen for bønnen. Vitsen om sjåføren bygger på en stereotypi, altså et fast og forenklet bilde, om at folk med turban er farlige. Den har ingenting med det sikher gjør." },
    { grad: 4, sp: "«Hvis vi må tenke på hvem som blir såret, blir ingenting morsomt.» Finn det beste i påstanden, og svar på det.", svar: "Det beste i den: Humor trenger å kunne gå over streken, og hvis alle hadde vetorett, ble det bare vitser om været igjen. Svar: Å *tenke på* det er ikke det samme som å la være. Fire av fem vitser i sketsjen klarte seg fint. Den femte falt fordi poenget var feil, ikke bare fordi noen ble lei seg. Å vite hva man gjør, gjør som regel humoren skarpere." },
    { grad: 5, sp: "Skriv en ny replikk til sjåføren som er morsom, og som Harpreet kunne ha skrevet selv. Forklar i to setninger hvilken vei den sikter.", svar: "For eksempel: «Slapp av. Jeg har kjørt i Elvesund i tjue år. Har dere klart dere gjennom rundkjøringen ved bensinstasjonen, er dere alt halvveis til himmelen.» Den sikter mot rundkjøringen, altså mot kommunen, som har makt og tåler det. Turbanen er der bare fordi han har den på seg, slik presten har snipp." }
  ] },

  { navn: "Tolv tegninger", km: "KM14622 KM14620 KM14623", inn: [
    `Den 30. september 2005 trykte den danske avisen *Jyllands-Posten* tolv tegninger under overskriften «Muhammeds ansigt». Bakgrunnen var at en barnebokforfatter hadde sagt at det var vanskelig å få noen til å tegne til en bok om Muhammed. Avisen mente at folk var begynt å sensurere seg selv av frykt for muslimer, og ville prøve det. En av tegningene viste profeten med en bombe i turbanen.

    Denne boka viser ikke tegningene. Du kan lese om dem uten å se dem, og det kommer vi tilbake til.

    ### Hvorfor er bilder av profeten vanskelige?
    I islam er det bare Gud som skal tilbes. Mange muslimer er derfor mot å avbilde Muhammed og andre profeter, for bildet kunne bli noe man ærer, eller bli en hån. Det finnes gamle malerier av ham, særlig fra Persia og Det osmanske riket, der ansiktet ofte er dekket. Men blant de fleste sunnimuslimer i dag er det en sterk grense. Den som ikke vet det, tror at striden bare handlet om bomben. For mange var *begge* deler sårende: at han ble tegnet, og at han ble tegnet slik.

    ### Et halvt år
    I de første månedene var det mest demonstrasjoner og brev i Danmark. Ambassadører fra elleve land med mange muslimer ba om et møte med statsministeren og fikk nei. Danske imamer reiste til Midtøsten med en mappe for å få støtte. I januar 2006 trykte det norske kristne bladet *Magazinet* tegningene. I februar gikk folk til angrep på de danske og norske ambassadene i Damaskus og satte dem i brann. Danske varer ble boikottet. Mange mennesker mistet livet i opptøyer, de fleste av dem muslimer i land langt fra Danmark. Noen år senere prøvde en mann med øks å drepe tegneren av den mest kjente tegningen.

    Samtidig møttes kristne og muslimske ledere i Norge. Redaktøren i Magazinet sa at han var lei seg for at tegningene hadde såret muslimer. Lederen for Islamsk Råd tok imot det og sa at redaktøren nå hadde beskyttelse fra det muslimske miljøet. De håndhilste foran kameraene. Noen mente at det var klokt. Andre mente at det var å bøye seg for trusler.`,
    { tab: [["Hvem", "Kunne si"], ["Redaktøren", "En fri presse må kunne trykke det noen vil forby."], ["En krenket muslim", "Dere gjorde det helligste jeg har, til en bombe."], ["En muslim som er for", "Troen min tåler en tegning. Vold gjør meg mer flau."], ["En tegner", "Nå tør jeg ikke lenger, og det er det som er farlig."], ["En myndighet i et annet land", "Bruk sinnet, så glemmer folk det vi ikke får til."]], t: "Fem syn på samme sak. Det finnes flere." },
    { tenk: "Den siste raden er annerledes enn de andre. Hvordan kan en regjering ha *nytte* av at folk er sinte på Danmark?", svar: "Den kan vise seg som forsvarer av troen og samle folk om seg. Da snakker færre om arbeidsløshet, korrupsjon eller valg. Det betyr ikke at sinnet var falskt, men noen gjorde det større med vilje." },
    `### Var det satire oppover eller nedover?
    Her er folk uenige på ordentlig. Sett fra redaksjonen siktet tegningene *oppover*: mot en verdensreligion og mot dem som truer med vold. Sett fra en boligblokk i København siktet de *nedover*: mot en minoritet som allerede hadde lite å si. Begge så de samme tolv tegningene.

    I januar 2015 ble tolv mennesker drept i et angrep på satirebladet *Charlie Hebdo* i Paris. Etter det er det vanskelig å snakke rolig om slike tegninger. Men to setninger må kunne stå ved siden av hverandre: Ingen skal dø for en tegning. Og man kan synes at en tegning er dårlig, sårende eller dum, uten å støtte dem som dreper.`,
    { regel: "Vold er aldri et svar på en ytring. Når det er slått fast, er alt det interessante igjen: *Hvorfor ble det laget? Hvem så det? Hva gjorde det med dem? Hva ville du ha gjort?*", navn: "Når ordet er fritt" },
    { eks: "Bør en lærebok vise tegningene? Drøft kort.", los: ["**For:** Elevene kan ikke vurdere det de ikke har sett. Å la være kan ligne på å gi etter for trusler.", "**Mot:** Boka skal brukes av alle, også elever som blir såret. Man kan forstå striden av en beskrivelse, slik man kan lære om et skjellsord uten å bruke det mot noen.", "**Hva slags avgjørelse er det?** Ikke et spørsmål om lov, for det er lov. Det er redaksjonelt: Hva trengs for å nå målet?", "**Svar:** «Denne boka lar være. En avis kan velge motsatt og ha like gode grunner. Viktigst er at grunnen blir sagt høyt.»"] }
  ], oppg: [
    { grad: 1, sp: "Hvorfor er mange muslimer mot at Muhammed blir avbildet?", svar: "Fordi bare Gud skal tilbes, og et bilde kan bli noe man ærer. Det kan også brukes til å håne ham." },
    { grad: 2, sp: "Sett hendelsene i rekkefølge: a) Ambassader brennes i Damaskus. b) Jyllands-Posten trykker tolv tegninger. c) Magazinet trykker dem i Norge. d) Angrepet på Charlie Hebdo.", svar: "b (2005), c (januar 2006), a (februar 2006), d (2015)." },
    { grad: 3, sp: "Forklar hvordan de samme tegningene kan bli sett på som satire både *oppover* og *nedover*.", svar: "Den som ser dem som et svar til en mektig verdensreligion og til folk som truer, mener at de sikter oppover. Den som ser dem fra en minoritet i Danmark som alt blir sett ned på, mener at de sikter nedover. Det avhenger av hvem man regner som målet." },
    { grad: 4, sp: "Lederen for Islamsk Råd og redaktøren i Magazinet håndhilste. Finn det beste argumentet for at det var klokt, og det beste for at det ikke var det.", svar: "For: Begge viste at man kan være dypt uenig og likevel ta vare på hverandre, og det dempet frykten i Norge. Mot: Når noen er truet, kan en beklagelse se ut som at truslene virket, og da kan den neste redaktøren bli reddere. Man kan mene at begge deler er sanne." },
    { grad: 5, sp: "«Man bør respektere mennesker, men trenger ikke respektere ideer.» Drøft. Hvor godt fungerer skillet når ideen er noe et menneske bygger livet på?", svar: "For eksempel: Skillet er nyttig, for uten det kunne ingen kritisere en religion, en ideologi eller en politiker. Loven bygger også på det. Men i virkeligheten sitter ideen i et menneske. Den som ler av bønnen min, ler lett av meg. Skillet virker derfor best når man viser det i måten man snakker på: kritiserer det som blir sagt eller gjort, med grunner, og ikke gjør personen til en vits. Det krever også noe av den troende: å tåle at noen mener at troen er feil, uten å høre det som et angrep." }
  ] },

  { navn: "Fire nivåer ned", ferd: ["kr10-populaerkultur"], antall: [2, 1, 1, 2, 1], km: "KM14622 KM14613", inn: [
    `Oskar Dahl-Nguyen er yngst i panelet og ikke religiøs. I pausen fortalte han om et spill. «Du er en lysbærer», sa han. «Du har tolv følgere. Én av dem forråder deg. Så dør du i en hage, og på tredje dagen …»

    «Jeg tror jeg har hørt den», sa Beata.

    Religion i populærkulturen er mye mer enn vitser. Du kan lete på fire nivåer. Det øverste ser alle. Det nederste overser nesten alle.`,
    { f: nivaa(), t: "Let ovenfra og ned. Mange verk har bare ett eller to av nivåene." },
    `**Tema** er når verket handler rett ut om religion. Den norske filmen *Hva vil folk si* fra 2017 handler om en jente som blir sendt til slektninger i Pakistan mot sin vilje. Filmen *Disco* fra 2019 handler om en ung danser i en streng menighet. Regissørene er norske og kritiske, og filmene har fått både takk og motstand fra folk som kjente seg igjen.

    **Symbol** er enkelttegn: et kors rundt halsen til en popstjerne, en lotus på en yogamatte, tolv ved et langbord. Et symbol alene beviser lite. Et tent lys kan være en bønn eller et strømbrudd.

    **Mønster** er når historien er bygd som en religiøs fortelling. En **messiasfigur** er en utvalgt som mange har ventet på, som ofrer seg for andre og på en eller annen måte kommer tilbake. En **apokalypse** var opprinnelig en avsløring av det skjulte, men brukes nå om verdens undergang, slik den er skildret i Johannes' åpenbaring og i omtrent halvparten av alle spill.

    **Funksjon** er når *publikum* får noe som ligner på det en religion gir: fellesskap, faste dager, sanger alle kan, drakter, reiser til et sted som betyr noe. Tenk på en fotballtribune.`,
    { visste: "I folketellingen i England og Wales i 2001 skrev 390 127 mennesker at religionen deres var «jedi», etter Star Wars-filmene. Mange gjorde det på spøk eller i protest mot spørsmålet. I 2011 var det 176 632. Er det en religion når noen mener det på alvor, og en vits når andre skriver det samme?" },
    `### Når kan du si at det er en allusjon?
    En **allusjon** er en skjult henvisning til en annen fortelling. Det er lett å se for mange. En god regel er å kreve minst **to likhetstrekk** som passer sammen, og som er vanskelige å forklare på en annen måte.`,
    { eks: "Er lysbæreren i Oskars spill en messiasfigur?", los: ["**Hva ser jeg?** Tolv følgere, et svik, død i en hage, tilbake på tredje dagen.", "**Hva viser det til?** Jesus hadde tolv disipler, ble forrådt av Judas, ble tatt til fange i hagen Getsemane, og sto ifølge evangeliene opp den tredje dagen. Fire trekk som henger sammen.", "**Hvordan er det brukt?** I spillet er oppstandelsen et ekstra liv. Alvoret i fortellingen er lånt, men ikke budskapet om tilgivelse.", "**Hva gjør det med dem som ser?** Noen kristne kan synes det er fint å kjenne igjen fortellingen. Andre kan reagere på at det helligste er blitt en spillmekanikk.", "**Svar:** «Ja. Det er mange likhetstrekk, og de kommer i samme rekkefølge som i evangeliene.»"] },
    `### Hvem får være helt vanlig?
    I 2021 undersøkte forskere 200 populære filmer. I 181 av dem var det ingen muslimske figurer som sa noe. Av 8965 figurer med replikk var 144 muslimer, under to av hundre. I virkeligheten er omtrent hver fjerde person på jorda muslim. *Kilde: USC Annenberg Inclusion Initiative.*`,
    { f: stolper([["Muslimer i verden", 26, FA.fjord, "ca. 26 %"], ["Muslimer med replikk", 1.6, FA.rod, "1,6 %"]], { venstre: 232, hoyre: 110, topptall: 30, topp: "Andel av verdens folk og av figurer i 200 filmer" }), t: "Virkeligheten og lerretet" },
    `**Riz-testen** fra 2018 er laget i Storbritannia av Shaf Choudry og Sadia Habib, etter en tale av skuespilleren Riz Ahmed. Den spør om en muslimsk figur

    - snakker om, utfører eller rammes av terror
    - er sint uten grunn
    - er overtroisk eller bakstreversk
    - framstilles som en trussel mot en vestlig måte å leve på
    - er en mann som undertrykker kvinner, eller en kvinne som er undertrykt

    Er svaret ja på ett av spørsmålene, har filmen ikke bestått. Testen er grov. En god film kan stryke, fordi den handler nettopp om et av disse temaene. En dårlig film kan bestå, fordi muslimen bare går over gaten. Den er best når du bruker den på *mange* filmer og ser etter mønsteret.`,
    { snakk: "Lag en egen test med tre spørsmål for hvordan én av disse blir framstilt på film: kristne, buddhister, samer, ateister eller folk fra Nord-Norge. Prøv den på noe dere har sett.", navn: "Snakk sammen" }
  ], oppg: [
    { grad: 2, sp: "Hvilket nivå? a) Supportere møtes hver lørdag, synger de samme sangene og drar på tur til hjemmebanen. b) En film handler om en prest som mister troen. c) En rapper har et kors tatovert på halsen.", svar: "a) Funksjon. b) Tema. c) Symbol." },
    { grad: 3, sp: "Hvorfor holder det ikke å si at en film handler om Jesus fordi hovedpersonen har langt hår og er snill?", svar: "Fordi trekkene er for vanlige og kan forklares på andre måter. Man trenger minst to likhetstrekk som henger sammen, for eksempel at han blir sveket av en venn, ofrer seg for andre og kommer tilbake." },
    { grad: 5, sp: "Er fotball en religion? Bruk både en substansiell og en funksjonell definisjon, og si hva hver av dem ser, og hva den overser.", svar: "Funksjonelt ligner det mye: fellesskap, faste dager, sanger, drakter, hellige steder og en følelse av å være del av noe større. Substansielt er det ikke religion, for det handler ikke om en gud eller noe overnaturlig og gir ikke svar på hva som skjer etter døden. Den funksjonelle ser hva fotball gjør med folk, men overser at nesten ingen av dem *tror* noe om ballen. Den substansielle ser forskjellen, men overser hvor alvorlig det er for dem det gjelder. Mange vil si at fotball har noen av funksjonene til en religion uten å være en." }
  ] },

  { navn: "Test deg selv", inn: [
    `Leah kom selv til møtet. Hun hadde med seg manuset og så ut som om hun ikke hadde sovet stort.

    «Jeg visste ikke at sikh og muslim var to ting», sa hun. «Og jeg tenkte ikke på at det var deg. Du er jo bare Harpreet.»

    «Det er det fineste noen har sagt til meg på lenge», sa Harpreet. «Og det er nettopp det som er problemet.»

    De ble sittende ved enden av bordet med hver sin penn. Etter en halvtime lo de så høyt at Birger måtte be om ro. Under kaffen etterpå snakket noen om den blanke lappen. «Det er feigt», sa Terje. «Alle vi andre står for det vi mener.» Kari var ikke enig. «Du vet ikke hvorfor», sa hun. «Du har ikke spurt.»

    Terje svarte at det var hemmelig valg, så han *kunne* ikke spørre. Det måtte Kari gi ham rett i.`,
    { les: "Utdrag fra den nye side fire", av: "Skrevet av Leah i 10B og Harpreet Singh", tekst: `SJÅFØREN: Billetter, takk.

    HUMANISTEN: Finnes det en kvittering?

    PRESTEN: Jeg har betalt på forhånd. Noen har betalt *for* meg, faktisk.

    IMAMEN: Kan vi svinge litt mot sørøst?

    MISJONÆREN: Dette setet er mye bedre enn det du har.

    SJÅFØREN (til publikum): Tjue år i Elvesund. Alle spør om turbanen er varm. Ingen spør om bussen er i rute.

    ALLE: Er den i rute?

    SJÅFØREN: Nei.` },
    `Sjåføren er blitt den morsomste i sketsjen, og det er han som eier vitsen. I den gamle versjonen lo publikum av *turbanen*. I den nye ler de av rutetabellen, og litt av seg selv, for det er de som spør om turbanen er varm. Ingenting er blitt snillere mot religionene. Misjonæren selger fortsatt, og presten har fortsatt noen som betaler for seg. Men nå må den som ler, kunne *noe* om dem for å forstå vitsen.`,
    { les: "Protokoll, sak 6", av: "Ført av Birger Solli, torsdag 28. januar", tekst: `**Til stede:** Alle tolv.

    **Råd til rektor:** Sketsjen bør spilles med ny side fire. Ingen av de andre vitsene trenger å endres. Panelet understreker at dette er et råd, og at det var elevene som spurte.

    **Mindretallet** er delt. Tre mener at elevene må få bestemme alt selv og lære av det. To mener at skolen bør la religion være i fred på scenen.` },
    { f: stemmer([["Uendret", 3], ["Skrives om", 6], ["Strykes", 2]]), t: "Resultatet i sak 6" },
    `### Øv til samtalen: beskriv før du dømmer
    Skal du snakke om en film, en sang eller en tegning, så ta det i denne rekkefølgen: *Hva ser jeg? Hva viser det til? Hvordan er det brukt? Hva gjør det med dem som ser?* Hopper du rett til det siste, får du bare sagt hva du liker.

    > «I sketsjen er det en sjåfør med turban som spøker med at bussen skal eksplodere. Det viser til islamistisk terror, men turbanen viser til sikhismen, så to religioner er blandet. Den er brukt som en rask latter. For en sikh kan den være vond, fordi sikher faktisk er blitt angrepet på grunn av akkurat den forvekslingen.»`,
    { gjor: "Skriv **Sak 6, etter**. Skriv også ned en vits du har hørt om en religion eller et livssyn som du synes tåler dagslys. Hva gjør at den tåler det?", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 1, sp: "Hva er en *allusjon*?", svar: "En skjult henvisning til en annen fortelling eller tekst." },
    { grad: 2, sp: "Presten sier: «Noen har betalt *for* meg.» Hva i kristendommen er det en allusjon til?", svar: "Til læren om at Jesus døde for menneskenes synder, altså at han «betalte» for dem." },
    { grad: 3, sp: "Hva sier replikken «Alle spør om turbanen er varm. Ingen spør om bussen er i rute» om å være minoritet?", svar: "At folk legger merke til det som skiller ham ut, og glemmer at han er en vanlig mann på jobb. Vitsen sikter mot dem som spør, ikke mot sikhen." },
    { grad: 4, sp: "Sammenlign råd og sensur på ett punkt: *hvem bestemmer til slutt?* Bruk sketsjen som eksempel.", svar: "I et råd er det den som spør, som bestemmer til slutt. Panelet sa hva det mente, og elevene og rektor valgte. I sensur er det den som har makt, som stanser ytringen, og ofte før noen har fått se den. Det er derfor det betyr noe at elevene ba om hjelp selv. Man kan innvende at et råd fra kommunen kan kjennes som et press, og at rektor faktisk har makt over skolens scene." },
    { grad: 5, sp: "Forbered en presentasjon på fire minutter: «Hvordan blir religion framstilt i …?» Velg et verk, og lag en problemstilling, en disposisjon med de fire spørsmålene og én kilde i tillegg til verket selv.", svar: "En god problemstilling kan drøftes, for eksempel: «Hvorfor er munken i spillet alltid vis og aldri sulten?» Disposisjon: 1 Hva ser jeg? 2 Hva viser det til? 3 Hvordan er det brukt? 4 Hva gjør det med dem som ser? Kilden kan være en fagartikkel om religionen, et intervju med den som laget verket, eller undersøkelsen fra 2021. Den må brukes til noe, ikke bare nevnes til slutt." }
  ] }
  ], sam: [
    "Skill mellom tre spørsmål: **Er det lov? Er det klokt? Er det morsomt?** Grunnloven § 100 verner ytringsfriheten, og straffeloven § 185 forbyr hatefulle ytringer mot *mennesker*.",
    "**Blasfemi** er å spotte det hellige. Forbudet ble fjernet i Norge i 2015.",
    "**Satire** kan sikte oppover, nedover eller innover. Det kan være uenighet om retningen, slik det var i **karikaturstriden** fra 2005.",
    "Hva noe var **ment** som, og hva det **gjorde**, er to ting. Begge teller.",
    "Let etter religion på fire nivåer: **tema**, **symbol**, **mønster** og **funksjon**.",
    "En **allusjon** bør begrunnes med minst to likhetstrekk. En **messiasfigur** er en utvalgt som ofrer seg og kommer tilbake.",
    "**Riz-testen** spør hvordan muslimer blir framstilt. Den er best når den brukes på mange verk."
  ], samf: sikte() }
]; }];
}
