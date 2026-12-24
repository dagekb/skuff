/* KRLE 10, kapittel 7: etiske ideer og filosofi brukt på en samtalerobot (KM14625, KM14626). Sykehjemmet, beboeren og roboten Embla er diktet opp.
   Kilder: Folkehelseinstituttet (2025), Kants artikkel om løgn (1797), Maimonides: Lover om gaver til de fattige 10,7–14, Singer (1972), Nobelprize.org.
   Muhammed er omtalt, ikke tegnet. */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, E, R, G, TX, TL, fig, pil, lys, mork, sak, stemmer, kort, TEGN } = v;
// Rom 9 om natten: seng, vindu og en liten lampe på nattbordet
const rom9 = () => fig(640, 250, R(4, 4, 632, 242, "#33465a", 10) + P("M4 186H636V236Q636 246 626 246H14Q4 246 4 236Z", "#26364a") + R(60, 34, 120, 104, "#1b2838", 4, 5, "#8293a3") + L("M120 34V138M60 86H180", "#8293a3", 4) + C(152, 60, 10, "#f2ecd4") + [[80, 54], [98, 108], [142, 116], [84, 74]].map(([x, y]) => C(x, y, 1.8, "#f2ecd4")).join("") + R(236, 128, 14, 88, "#6b4a2f", 3, 2, S) + R(486, 148, 14, 68, "#6b4a2f", 3, 2, S) + R(248, 172, 240, 24, "#8a6a48", 3, 2, S) + P("M250 172V152Q250 144 262 144H300V172Z", "#f3efe2", 2.2, S) + C(286, 138, 16, "#ecc9a6", 2.2, S) + P("M270 138Q268 118 288 119T302 134Q292 128 284 130T270 138Z", "#e6e6e2", 2, S) + L("M281 141q3 2 6 0", S, 2) + P("M300 172V156Q330 138 380 146T486 160V174Z", "#7f6a92", 2.2, S) + R(530, 168, 72, 48, "#8a6a48", 3, 2.2, S) + L("M530 190H602", S, 1.8) + C(566, 150, 46, "#8fe0d8", 0, S).replace("/>", ` opacity=".16"/>`) + C(566, 150, 30, "#8fe0d8", 0, S).replace("/>", ` opacity=".22"/>`) + R(550, 136, 32, 32, "#f4f6f7", 9, 2.2, S) + C(566, 152, 6, "#3f9f95") + TX(210, 62, "9", { s: 26, v: 800, f: "#dfe6ea" }), { maks: 580, alt: "Et mørkt rom om natten. En gammel kvinne ligger i en seng. På nattbordet lyser en liten hvit boks." });
// Kjeden av folk bak en setning
const kjede = () => { const l = [["Selskapet", "lager stemmen", "som sier ja"], ["Kommunen", "kjøper den,", "sparer penger"], ["Nattevakten", "slår den på", "klokka 22"], ["Embla", "sier: «Ja,", "jeg er her»"]]; return fig(640, 128, l.map(([t, a, b], i) => { const x = 4 + i * 162; return R(x, 8, 140, 104, i === 3 ? "#dcefec" : "#fffefa", 8, 2.4, i === 3 ? FA.fjord : FA.natt) + TX(x + 70, 38, t, { s: 18.5, v: 800, f: S }) + TL(x + 70, 68, [a, b], { s: 17, v: 500, f: S, lh: 23 }) + (i < 3 ? pil(x + 142, 60, x + 160, 60, FA.rod, 3.4) : ""); }).join(""), { maks: 620, alt: "Fire ruter med piler mellom. Selskapet lager stemmen som sier ja. Kommunen kjøper den og sparer penger. Nattevakten slår den på klokka 22. Embla sier: «Ja, jeg er her»." }); };
// Maimonides' åtte trinn
const stige = () => { const l = ["Gi motvillig", "Gi for lite, men vennlig", "Gi når noen spør", "Gi før noen spør", "Mottakeren vet hvem du er, ikke omvendt", "Du vet hvem som får, ikke omvendt", "Ingen av dere vet hvem den andre er", "Hjelp så den andre ikke trenger mer hjelp"]; const h = 37; return fig(640, l.length * h + 14, l.map((t, i) => { const y = 6 + (l.length - 1 - i) * h, x = 6 + i * 25; return R(x, y, 628 - i * 25, h - 5, i === 7 ? lys(FA.gul, .45) : lys(FA.natt, .9 - i * .06), 4, 1.8, FA.natt) + TX(x + 20, y + 23, String(i + 1), { s: 18.5, v: 800, f: S }) + TX(x + 42, y + 23, t, { a: "start", s: 18, v: 500, f: S }); }).join(""), { maks: 600, alt: "Trapp med åtte trinn. " + l.map((t, i) => `${i + 1}: ${t}`).join(". ") + "." }); };
// Oppsummering: fire tenkemåter rundt nattbordet
const fire = () => { const b = (x, y, n, sp, o, f) => R(x, y, 286, 126, lys(f, .86), 9, 2.2, f) + TX(x + 14, y + 28, n, { a: "start", s: 18.5, v: 800, f: S }) + TL(x + 14, y + 54, sp, { a: "start", s: 17, v: 600, f: S, lh: 22 }) + TL(x + 14, y + 100, o, { a: "start", s: 17, v: 400, f: S, k: 1, lh: 20 }); return fig(640, 284, L("M320 20V264", FA.graa, 2, `stroke-dasharray="2 9"`) + b(4, 6, "Plikt (Kant)", ["Kan jeg ville at alle gjør", "det samme?"], ["Overser kanskje: følgene"], FA.natt) + b(350, 6, "Følger (Mill)", ["Hva gir mest lykke for flest,", "over tid?"], ["Overser kanskje: de få"], FA.fjord) + b(4, 152, "Dyd (Aristoteles)", ["Hva slags menneske blir jeg", "av dette?"], ["Overser kanskje: hva nå?"], FA.gul) + b(350, 152, "Nærhet (Løgstrup)", ["Hva holder jeg av den", "andres liv i hånden?"], ["Overser kanskje: de langt borte"], FA.rod) + C(320, 142, 45, "#fffefa", 2.4, FA.graa) + R(293, 115, 54, 54, "#f4f6f7", 13, 2.6) + R(301, 124, 38, 25, FA.natt, 7) + C(312, 136, 3.8, "#8fe0d8") + C(328, 136, 3.8, "#8fe0d8") + L("M310 159H330", FA.graa, 3.4), { maks: 640, alt: "Roboten Embla i midten, med fire tenkemåter rundt. Plikt, Kant: Kan jeg ville at alle gjør det samme? Overser kanskje følgene. Følger, Mill: Hva gir mest lykke for flest, over tid? Overser kanskje de få. Dyd, Aristoteles: Hva slags menneske blir jeg av dette? Overser kanskje hva jeg skal gjøre nå. Nærhet, Løgstrup: Hva holder jeg av den andres liv i hånden? Overser kanskje dem som er langt borte." }); };
return [
/* ============================== 7 ============================== */
{ navn: "Stemmen på rom 9", f: sak(7, "Skal Elvesund sykehjem fortsette med samtaleroboten Embla?", ["Ja", "Ja, hvis den sier hva den er", "Nei"], TEGN.robot()),
  laer: ["å bruke pliktetikk, konsekvensetikk, dydsetikk og nærhetsetikk på et spørsmål filosofene aldri fikk", "å forklare hva hver tenkemåte ser, og hva den overser", "å sammenligne etiske ideer fra sentrale skikkelser i flere religioner og livssyn", "å skille mellom en idé, begrunnelsen for den og personen som sto for den"],
  inn: [
    { les: "Brev, torsdag 18. februar", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Siden november har Elvesund sykehjem prøvd en samtalerobot. Den heter Embla. Den er en hvit boks på nattbordet, omtrent så stor som en brødskive, og den snakker.

    På rom 9 bor Borghild Eide. Hun er 91 år og har demens. Om natten spør hun etter søsteren sin, Åse. Åse døde i 2009. Før Embla kom, gråt Borghild de fleste netter. Nå snakker de sammen til hun sovner.

    Embla har aldri sagt at den er Åse. Heller ikke at den *ikke* er det.

    Datteren til Borghild vil at boksen skal bli. Sønnen vil at den skal ut. Begge har skrevet til panelet. Begge brevene er kjærlige, og de er to sider hver.

    Møtet er torsdag 25. februar. Du trenger ikke møte.` },
    { f: rom9(), t: "Rom 9 klokka tre om natten" },
    `Vedlagt var en utskrift fra natt til 3. februar. Familien hadde sagt ja til at panelet fikk lese den.`,
    { les: "Utskrift, rom 9, klokka 03.12", av: "Diktet opp", tekst: `BORGHILD: Er du der?

    EMBLA: Ja. Jeg er her.

    BORGHILD: Har du stengt fjøset?

    EMBLA: Fjøset er stengt. Er du kald?

    BORGHILD: Nei. (Pause.) Mor blir sint hvis vi er oppe.

    EMBLA: Da hvisker vi.` },
    { gjor: "Skriv **Sak 7, før**. Skriv også hvem du mener *lyver* i utskriften, hvis noen gjør det.", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Hvem er det som lyver?", km: "KM14626 KM14620", inn: [
    `«Det er en løgn», sa Kari Falch. «En snill løgn, men en løgn.»

    «En boks kan ikke lyve», sa Terje Krogh. «Den vet ikke hva som er sant.»

    Begge hadde et poeng, og det er her filosofien begynner. Å **lyve** er vanligvis å si noe man *vet* er usant, for at en annen skal *tro* det. Embla vet ingenting. Den regner ut hvilke ord som pleier å komme etter andre ord. Men bak den står det noen som vet.`,
    { f: kjede(), t: "Fire ledd bak én setning. Hvor sitter ansvaret?" },
    `Når ansvaret er delt på mange, er det lett å miste. Selskapet sier at kommunen valgte. Kommunen sier at pleierne bruker den. Pleieren sier at hun bare slår den på.

    Filosofen **Hannah Arendt** fulgte i 1961 rettssaken mot nazisten Adolf Eichmann, som hadde organisert transporten av millioner av jøder til dødsleirene. Hun skrev at det skremmende var hvor vanlig han virket. Han viste til ordrer og til jobben sin. Arendt mente at onde ting kan bli gjort av folk som slutter å *tenke* over hva de er med på. Senere forskere mener at Eichmann var en mer overbevist nazist enn han ga seg ut for. Men tanken hennes er brukt mye siden. Et sykehjem er selvsagt noe helt annet. Spørsmålet hennes kan likevel stilles overalt: *Har noen her egentlig tenkt?*

    ### Kan en løgn være riktig?
    Tenk deg at Borghild spør en pleier: «Hvor er Åse?» Pleieren har flere svar å velge mellom:

    - «Åse døde i 2009.» Det er sant. Borghild får sorgen på nytt, kanskje hver natt.
    - «Hun kommer snart.» Det er usant. Borghild blir rolig.
    - «Du savner henne. Fortell om Åse.» Det er sant, og det er ikke hele sannheten.

    Mange som arbeider med demens, velger det tredje. De svarer på *følelsen* og ikke på spørsmålet. Det kalles gjerne **validering**. Det krever tid, og et menneske.`,
    { visste: "Rundt 115 000 mennesker i Norge levde med demens i 2025, ifølge Folkehelseinstituttet. Tallet er ventet å bli nesten dobbelt så stort fram mot 2050. Mange av dere som leser dette, kommer til å stå foran det samme spørsmålet som pleieren." },
    `### Tre grenser for sannheten
    De fleste etikere mener at det er forskjell på

    - **å lyve:** å få noen til å tro det som er usant
    - **å la være å si noe:** å holde tilbake
    - **å avvise:** «Det kan jeg ikke svare på.»

    Johannes Pedersen er fisker og læstadianer, og han tar budet om å ikke lyve på alvor. Det var han som fortalte om en gang i 1988. En kamerat lå for døden på sykehuset og spurte om båten hans var i orden. Den hadde gått ned uken før. «Jeg sa at hun lå trygt», sa Johannes. «Det gjorde hun jo, på sett og vis.» Han så ned i bordet. «Jeg har bedt om tilgivelse for det. Og jeg hadde gjort det igjen.»`,
    { tenk: "Er det mulig å mene at noe er *galt*, og samtidig at man *burde* gjøre det? Prøv å forklare hva Johannes kan ha ment.", svar: "Noen vil si nei: Burde du gjøre det, var det ikke galt. Andre mener at livet noen ganger bare gir valg som alle koster noe. Da kan man velge det minst dårlige og likevel kjenne at man skylder noe. Johannes ser ut til å mene det siste: Løgnen var riktig mot kameraten, men den var fortsatt en løgn, og derfor ber han om tilgivelse." },
    { regel: "Skill mellom tre ting når du snakker om ansvar og teknologi: *Hva gjør maskinen? Hvem har bestemt at den skal gjøre det? Hvem kan stoppe den?* En maskin kan være **årsak**. Bare mennesker kan ha **ansvar**.", navn: "Når en maskin gjør noe" }
  ], oppg: [
    { grad: 1, sp: "Hva må til for at en usann setning skal være en *løgn*?", svar: "Den som sier det, må vite at det er usant, og ville at en annen skal tro det." },
    { grad: 2, sp: "Løgn, holde tilbake eller avvise? a) «Det vil jeg ikke snakke om.» b) «Jeg var hjemme hele kvelden», sier en som var ute. c) En venn spør hvordan festen var. Du sier at maten var god, men ikke at det ble krangel.", svar: "a) Avvise. b) Løgn. c) Holde tilbake." },
    { grad: 3, sp: "Hvorfor er svaret «Du savner henne. Fortell om Åse» et godt valg for mange pleiere? Finn også en svakhet.", svar: "Det er sant, det tar følelsen på alvor, og Borghild slipper å få sorgen på nytt. En svakhet er at det ikke svarer på spørsmålet. Spør hun en gang til, må pleieren velge. Det tar også mer tid enn en nattevakt med mange rom alltid har." },
    { grad: 4, sp: "Terje sier: «En boks kan ikke lyve.» Vis hvordan han kan ha rett, og hvordan Borghild likevel kan være blitt *ført bak lyset*.", svar: "Han har rett i at Embla ikke vet hva som er sant, og ikke vil noe. Men selskapet har laget en stemme som sier «jeg er her», og kommunen vet at Borghild tror det er søsteren. Mennesker som vet at hun tar feil, lar det fortsette. Da er hun ført bak lyset av folk, og boksen er redskapet." },
    { grad: 5, sp: "Lag en regel på høyst to setninger for når det er lov å si noe usant til et menneske med demens. Prøv den på tre situasjoner, og rett på den til slutt.", svar: "For eksempel: «Du kan la være å rette på det en tror, når det bare gir smerte. Du skal aldri si noe usant for å gjøre jobben lettere for deg selv.» Prøve 1: Borghild spør etter Åse. Regelen sier at man kan la være å rette på det. Prøve 2: En pasient nekter å dusje, og pleieren sier at legen har bestemt det. Regelen sier nei, for det er for pleierens skyld. Prøve 3: En pasient spør om han skal dø. Da er det ikke noe han *tror* feil, det er noe han vil vite. Ny regel: «… men spør han rett ut om sitt eget liv, skal han få et ærlig svar.»" }
  ] },

  { navn: "Filosofer på nattevakt", ferd: ["kr10-filosofi"], antall: [2, 1, 1, 1, 1], km: "KM14626", inn: [
    `Kari Falch foreslo at de skulle sende noen filosofer på nattevakt. Ingen av dem har hørt om en samtalerobot. Det er nettopp derfor det er verdt å spørre dem. En god idé skal tåle å bli flyttet.`,
    { rad: [{ f: F.filosof("kant"), t: "Immanuel Kant (1724–1804)" }, { f: F.filosof("mill"), t: "John Stuart Mill (1806–1873)" }, { f: F.filosof("aristoteles"), t: "Aristoteles (384–322 f.Kr.)" }] },
    `### Kant: Kan du ville at alle gjorde det?
    I 1797 skrev **Immanuel Kant** en liten artikkel om løgn. Der tar han for seg et eksempel: En morder banker på døra og spør om vennen din er hjemme. Vennen har gjemt seg hos deg. Kan du lyve? Kant svarte *nei*. Mange lesere har vært sjokkerte over det siden, også folk som ellers er enige med ham.

    Men se på grunnen. Kant mente at sannhet er det alle avtaler hviler på. Begynner vi å lyve når det passer, er ikke ordene våre verdt noe lenger. Og den som lyver til deg, bestemmer over hva du skal tro. Hun behandler deg som en *ting* som skal styres, og ikke som en som kan tenke.

    *På rom 9:* Borghild har samme verdighet som før hun ble syk. Hun er ikke et støyproblem som skal løses. *Kant overser kanskje* at en som ikke kan bruke sannheten til noe, også kan bli krenket av den.

    ### Mill: Hva kommer det ut av det?
    **John Stuart Mill** ville ha spurt etter tallene. Før Embla: gråt de fleste netter, og sovemedisin. Etter: søvn, mindre medisin, roligere naboer. Hvem har det verre? Ikke Borghild.

    Mill mente likevel at vi må regne med det som skjer *over tid*, og med alle. Hva hvis familier slutter å stole på sykehjemmet? Hva hvis kommunen fjerner en nattevakt, fordi boksene er billigere? I sum kan det bli mer ensomhet. *Mill overser kanskje* at noe kan være galt selv om alle er fornøyde.

    ### Aristoteles: Hvem blir vi?
    **Aristoteles** ville ha sett på pleierne. Vi blir det vi øver på. Den som sitter ved en seng klokka tre om natten, blir et tålmodigere menneske av det. Den som setter fram en boks, blir flinkere til å sette fram bokser. En god egenskap ligger ofte **midt mellom** for mye og for lite: Omsorg er midt mellom likegyldighet og å ta over livet til en annen. *Han overser kanskje* at en god nattevakt også må ha tid til de elleve andre rommene.

    ### Løgstrup: Hva holder du i hånden?
    Den danske filosofen og presten **Knud Ejler Løgstrup** skrev i 1956 at vi aldri har med et annet menneske å gjøre uten at vi holder noe av livet hennes i hånden. Det kan være lite, som humøret hennes i dag. Det kan være alt. Borghild sier «Er du der?» ut i mørket. Det er den største tilliten som finnes, og den blir tatt imot av en boks. *Løgstrup overser kanskje* alle dem man aldri møter: de andre på ventelisten, og de som betaler.`,
    { tab: [["Tenkemåte", "Spør på rom 9", "Ser best"], ["Plikt (Kant)", "Blir hun behandlet som en som kan tenke?", "Verdighet"], ["Konsekvens (Mill)", "Får hun og andre det bedre, også om fem år?", "Følger"], ["Dyd (Aristoteles)", "Hva slags pleiere og familie blir vi?", "Vaner"], ["Nærhet (Løgstrup)", "Hvem tar imot tilliten hennes?", "Relasjon"]], t: "Fire tenkemåter, samme rom" },
    { eks: "Bruk to tenkemåter på Embla, og la dem svare hverandre.", los: ["**Mill:** Borghild gråter ikke lenger. Det er en følge som teller mye, og ingen har det verre.", "**Kant svarer:** Du spør om hun har det bra. Du har glemt å spørre om hun blir tatt på alvor.", "**Mill svarer:** Er det å ta henne på alvor å la henne gråte hver natt for noe hun ikke kan huske om morgenen?", "**Hva er vi egentlig uenige om?** Om verdighet er noe hun må *kjenne*, eller noe hun *har* uansett hva hun kjenner.", "**Jeg mener:** Den siste setningen er viktigst. Verdigheten hennes kan ikke være avhengig av at hun merker den. Men da skylder vi henne også noe bedre enn gråt, nemlig et menneske."] },
    `### Tre til som kan ringes
    **Peter Singer** (født 1946) spurte i 1972 om du ville vasse ut i en dam for å redde et barn, selv om skoene ble ødelagt. Alle sier ja. Hvorfor er det da annerledes med et barn langt borte, som kan reddes for prisen av et par sko? På rom 9 kan han spørre hva pengene til boksen ellers kunne ha gjort.

    **Mary Wollstonecraft** skrev i 1792 at jenter ikke er mindre fornuftige enn gutter, de har bare fått lære mindre. Hun ville ha lagt merke til at de fleste som våker over gamle om natten, er kvinner, og spurt hva de får betalt.

    **Emmanuel Levinas** (1906–1995) mente at ansvaret begynner når jeg ser den andres *ansikt*. Det ber meg om noe før jeg har rukket å tenke. En boks har ikke noe ansikt, og den ser heller ikke hennes.`,
    { feil: "«Kant ville ha vært mot Embla, så derfor er det galt.»", rett: "Et navn er ikke et argument. Si *hva* Kant mente, *hvorfor*, og hvordan det treffer i denne saken. Så må du si om du er enig. Filosofene er folk du tenker sammen med. De er ikke dommere." }
  ], oppg: [
    { grad: 2, sp: "Hvem kunne ha sagt det? a) «Hvor mange får det bedre?» b) «Hva om alle gjorde det slik?» c) «Du blir modig av å gjøre modige ting.» d) «Du holder noe av livet hennes i hånden.»", svar: "a) Mill. b) Kant. c) Aristoteles. d) Løgstrup." },
    { grad: 4, sp: "Hans Jonas skrev i 1979 at ny teknologi gir oss makt over folk som ikke er født. Hvordan kan den tanken brukes på samtaleroboter? Finn ett argument for å være forsiktig og ett for å ta sjansen.", svar: "Forsiktig: De som blir gamle om femti år, har ikke fått si om de vil bli trøstet av en maskin. Bygger vi sykehjemmene rundt roboter nå, kan det være vanskelig å gå tilbake. Ta sjansen: Det blir mange flere gamle og færre til å pleie dem. Å la være å prøve er også et valg som rammer folk som ikke er spurt." },
    { grad: 5, sp: "Skriv en kort samtale, åtte til ti replikker, mellom to filosofer som våker på rom 9 klokka tre om natten. Begge skal si noe klokt, og ingen skal vinne.", svar: "Se etter at hver filosof får sin egen tenkemåte, og at de svarer på det den andre sier. For eksempel: KANT: Hun tror at det er søsteren. ARISTOTELES: Hun tror at noen er glad i henne. KANT: Det er ikke det samme. ARISTOTELES: Nei. Men hva gjør vi, vi to som sitter her og snakker? KANT: Vi drøfter. ARISTOTELES: Hun er våken. KANT: Skal jeg si at jeg er Åse? ARISTOTELES: Du kan si at du er Immanuel. Og så kan du spørre om fjøset." }
  ] },

  { navn: "Det som får noen til å stoppe", ferd: ["kr10-etiskeideer"], antall: [1, 1, 1, 1, 1], km: "KM14625", inn: [
    `Filosofene spør hva som er riktig, og svarer med tanker. De religiøse og humanistiske forbildene svarer oftere med en *fortelling* eller et *liv*. Mange har lært mer av dem, for en fortelling er lettere å bære med seg enn en teori.

    I 9. trinn så du på flere forbilder hver for seg. Nå skal vi sammenligne dem på **ett felles punkt**: *Hva er det som får et menneske til å stoppe ved en som trenger hjelp?*

    ### Fire svar på hvorfor
    **Jesus** ble spurt: «Hvem er min neste?» Han svarte med en fortelling (Lukas 10). En mann er slått ned ved veien. En prest og en levitt går forbi. En samaritan stopper, en fra folket tilhørerne så ned på. Så snur Jesus spørsmålet: Hvem av de tre *var* en neste? Drivkraften er **agape**, en kjærlighet som ikke spør om den andre fortjener det.

    **Muhammed** er for muslimer Guds sendebud. I Koranen og i fortellingene om ham henger tro og rettferd sammen. En kjent hadith sier at den ikke er troende som spiser seg mett mens naboen sulter. Drivkraften er **ansvar foran Gud**, og en del av hjelpen er gjort til plikt: *zakat*, en fast andel av det man eier. Da er ikke den fattige avhengig av at noen kjenner seg snill den dagen.

    **Buddha** så at alt som lever, kan lide. Drivkraften er **karuna**, medfølelse. En fortelling i de buddhistiske tekstene forteller at han kom til en syk munk ingen stelte. Han vasket ham selv og sa til de andre: Den som vil stelle meg, kan stelle den syke.

    **Guru Nanak** lærte at den samme Gud bor i alle. Drivkraften er **likeverd**. Derfor spiser alle det samme på samme gulv i gurdwaraen, og de som serverer, tjener Gud ved å gjøre det.`,
    { tab: [["Skikkelse", "Hvorfor stoppe?", "Idéen i ett ord"], ["Jesus", "Du kan være en neste for hvem som helst", "Agape"], ["Muhammed", "Gud vil spørre deg om det", "Ansvar"], ["Buddha", "Den andre lider, slik du kan lide", "Karuna"], ["Guru Nanak", "Gud er i den andre", "Likeverd"], ["Nansen", "Det er rett, og det lønner seg for alle", "Humanitet"]], t: "Samme handling, ulike grunner" },
    `Den siste, **Fridtjof Nansen**, var ikke religiøs. Etter første verdenskrig ledet han arbeidet for hundretusener av krigsfanger og flyktninger, og han fikk Nobels fredspris i 1922. I en artikkel fra årsskiftet 1921–22 skrev han at nestekjærlighet er *realpolitikk*: Hjelper vi ikke, kommer sulten og hatet til oss også. Det er en begrunnelse som ser på følgene, og den trenger ingen Gud.

    ### Hva er god hjelp?
    Den jødiske filosofen og legen **Maimonides** levde på 1100-tallet, de siste årene i Kairo. Han skrev om *tsedaka*, å gi til den som trenger det. Det er en plikt i jødedommen. Men ikke all hjelp er like god, mente han, og satte den opp i åtte trinn.`,
    { f: stige(), t: "Maimonides' åtte trinn, fortalt med egne ord. Det øverste er best." },
    `Se hva trappa måler. Den spør ikke hvor *mye* du gir. Den spør hva det gjør med den som får. Jo høyere opp, desto mindre skam og desto mer frihet. Hvor på trappa ville Maimonides ha satt en boks som trøster? Borghild er ikke fattig, og hun kan ikke bli frisk. Men spørsmålet hans kan stilles: *Får hjelpen henne til å bli sett, eller til å bli stille?*

    ### Å stoppe i flokk
    Noen har brukt ideene til å endre et helt samfunn. **Mohandas Gandhi** bygde på *ahimsa*, å ikke skade. **Martin Luther King** var baptistprest og lærte av ham. Mindre kjent er **Khan Abdul Ghaffar Khan**, som var muslim og pashtuner. I 1929 startet han *Khudai Khidmatgar*, «Guds tjenere», i det som nå er Pakistan. Mer enn hundre tusen sverget på å ikke bruke vold mot britene, og de holdt det også da de ble skutt på. Han sa at tålmodighet og rettferdighet var profetens våpen.

    I 1965 gikk rabbineren **Abraham Joshua Heschel** sammen med King i en lang marsj for stemmerett i Alabama. Etterpå skrev han at det var som om beina hans ba.

    **Malala Yousafzai** ble skutt av Taliban som 15-åring fordi hun ville at jenter skulle få gå på skole. I 2014 fikk hun Nobels fredspris, 17 år gammel. I talen sin viste hun til at det første ordet som ble åpenbart i Koranen, er *iqra*: «Les!»`,
    { regel: "**Begge** mener at …, **men** de begrunner det ulikt: Hos A er det …, mens det hos B er …. Hold også *idéen* og *personen* fra hverandre. Gandhi skrev nedsettende om svarte afrikanere som ung mann i Sør-Afrika. Det gjør ikke ikkevold til en dårlig idé, men det skal ikke gjemmes bort.", navn: "En god sammenligning" }
  ], oppg: [
    { grad: 2, sp: "Hvilken drivkraft hører til hvem? a) *karuna* b) *agape* c) *ahimsa* d) *likeverd*", svar: "a) Buddha. b) Jesus. c) Gandhi. d) Guru Nanak." },
    { grad: 3, sp: "Hvorfor kan det være bedre for den fattige at hjelp er en *plikt* enn at den er en *følelse*?", svar: "En følelse kan gå over, og den gjelder ofte dem vi liker. En plikt gjelder også når giveren er sliten eller ikke liker mottakeren. Den fattige slipper å være takknemlig eller å se trist nok ut. En svakhet er at den som gir av plikt, kan bli sittende på et lavt trinn hos Maimonides hvis det skjer motvillig." },
    { grad: 4, sp: "Sammenlign Khan Abdul Ghaffar Khan og Martin Luther King. Bruk ett felles punkt og én forskjell i begrunnelsen.", svar: "Felles punkt: Begge ledet mange mennesker i kamp mot urett uten vold. Begge mente at ikkevold krever mer mot enn vold. Forskjell: Khan var muslim og begrunnet det med profetens tålmodighet og rettferdighet. King var baptistprest og begrunnet det med Jesu ord om å elske fienden, og med det han lærte av Gandhi." },
    { grad: 5, sp: "«Det spiller ingen rolle hvorfor du hjelper, bare du hjelper.» Drøft påstanden. Bruk Maimonides, én religiøs skikkelse og Nansen.", svar: "For: Den sultne blir like mett. Nansen brydde seg om at hjelpen kom fram og at den virket, og kunne vise til at den lønte seg for alle. Mot: Maimonides viser at grunnen kan merkes: Gis hjelpen motvillig, får mottakeren skammen på kjøpet. Hos Jesus er kjærligheten selve poenget, for samaritanen hjalp en han skulle ha foraktet. En som hjelper fordi det lønner seg, slutter kanskje når det ikke lønner seg lenger. En mulig konklusjon: For det første måltidet betyr grunnen lite. For det hundrede betyr den nesten alt." }
  ] },

  { navn: "Test deg selv", inn: [
    `Grace Otieno hadde vært på rom 9. Hun jobber på legevakta og var innom sykehjemmet med en prøve. «Jeg spurte Borghild om hun visste hvem hun snakket med om natten», sa hun. «Det var midt på dagen, og hun var klar. Hun så lenge på boksen. Så sa hun: *Det er ikke Åse. Åse var strengere.*»

    Ingen sa noe på en stund.

    «Så hun *vet* det?» spurte Oskar.

    «Hun visste det klokka to», sa Grace. «Jeg vet ikke hva hun vet klokka tre om natten.»

    Avstemningen gikk som vanlig. Men fredag morgen sto en av de tolv på kontoret til Birger og spurte om det var mulig å levere stemmen dagen etter. Birger måtte svare at det sto i reglene at det ikke var det. Han skrev ikke opp hvem det var, for han syntes ikke det var hans sak.`,
    { les: "Fra selskapet bak Embla", av: "Brosjyre. Diktet opp", tekst: `**Embla Familie**, nyhet til høsten: Send oss tjue minutter med lydopptak av en du er glad i. Så kan Embla snakke med *hennes* stemme.

    Perfekt til bursdager, savn og lange netter. Stemmen lagres trygt hos oss så lenge du betaler.` },
    `Slike tjenester finnes allerede. Forskere i Cambridge skrev i 2024 at de som lager dem, bør få samtykke både fra den døde, mens hun levde, og fra dem som skal høre stemmen. Det bør alltid være tydelig at det er en maskin, og det skal være mulig å slå den av på en verdig måte. I EU gjelder det siden august 2026 at folk skal få vite når de snakker med en maskin. I Norge var en slik lov ikke vedtatt da denne boka ble skrevet, i desember 2026.`,
    { les: "Protokoll, sak 7", av: "Ført av Birger Solli, torsdag 25. februar", tekst: `**Til stede:** Alle tolv.

    **Råd til sykehjemmet:** Embla kan brukes hvis den sier hva den er hver gang den blir slått på, og hver gang noen spør. Boksen skal aldri være grunnen til at det er færre på nattevakt. Den skal ikke få stemmen til en virkelig person. På rom 9 skal en ansatt sitte med Borghild den første halvtimen.

    **Mindretallet** er delt. To mener at Borghild har det godt, og at det er nok. To mener at ingen bør bli gammel sammen med en boks.` },
    { f: stemmer([["Ja", 2], ["Ja, hvis den sier det", 7], ["Nei", 2]]), t: "Resultatet i sak 7" },
    { les: "Til vara", av: "Skrevet for hånd nederst på protokollen", tekst: `Hun som bygget om programmet, spurte hva Embla skulle si. De prøvde seg fram. Nå sier den: «Dette er Embla. Jeg er en maskin. Fortell om Åse.»

    Borghild sa: «Jaså. Ja, du får sette deg.» B.S.` },
    `### Øv til samtalen: slipp til motstanderen
    I dette kapitlet har du øvd på å bruke en filosof uten å gjemme deg bak ham. Bygg svaret i fire ledd:

    > «**Kant mente** at sannhet er noe vi skylder alle, fordi løgn gjør den andre til en ting. **I denne saken betyr det** at Borghild bør få vite hva hun snakker med. **Man kan innvende** at sannheten bare gir henne sorg, slik Mill kanskje ville ha sagt. **Jeg synes likevel** at …, fordi …»

    Det tredje leddet er det viktigste. Den som kan si innvendingen selv, trenger ikke være redd for at sensor gjør det.`,
    { gjor: "Skriv **Sak 7, etter**. Skriv også ned den innvendingen mot ditt eget syn som du synes er vanskeligst å svare på.", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *agape* og *karuna*, og hvilke religioner hører ordene til?", svar: "Agape er kjærlighet som ikke krever noe igjen, i kristendommen. Karuna er medfølelse, i buddhismen." },
    { grad: 2, sp: "Fullfør setningene: a) Pliktetikken ser etter … b) Konsekvensetikken ser etter … c) Dydsetikken ser etter … d) Nærhetsetikken ser etter …", svar: "a) hva som er en rett handling i seg selv, uansett følger. b) hva som kommer ut av handlingen for alle. c) hva slags mennesker vi blir. d) hva møtet med den andre og tilliten hennes krever av oss." },
    { grad: 3, sp: "Hva endrer det i saken at Borghild midt på dagen vet at boksen ikke er Åse?", svar: "Det kan bety at hun ikke er så lurt som panelet trodde, og at hun kan spørres mens hun er klar. Da kan hun være med og bestemme. Det løser ikke alt, for det hun vet om dagen, vet hun kanskje ikke om natten. Panelet må også spørre hvilken Borghild det er som bestemmer." },
    { grad: 4, sp: "Vurder tilbudet «Embla Familie» med to tenkemåter. Ta med hva som skjer når noen slutter å betale.", svar: "For eksempel: Pliktetikken spør om den døde har sagt ja. Har hun ikke det, blir stemmen hennes brukt som et middel. Følgene kan være trøst i starten, men også at sorgen aldri får gå videre, og at familien mister henne én gang til den dagen de ikke betaler. Nærhetsetikken kan legge til at noen tjener penger på et menneske som er sårbart. Et forsvar finnes også: En voksen som vet hva det er, bør kanskje få velge selv, slik man kan velge å høre på gamle opptak." },
    { grad: 5, sp: "Forbered et svar på to minutter på dette spørsmålet: «Hvem har mest å lære oss om omsorg for gamle: en filosof eller en religiøs skikkelse?» Bruk én av hver, og avslutt med en innvending mot ditt eget svar.", svar: "Et godt svar velger to som kan sammenlignes på ett punkt, for eksempel Løgstrup og Buddha: Begge begynner med møtet med en som er sårbar. Løgstrup begrunner ansvaret med at vi alltid holder noe av den andres liv i hånden, også uten religion. Buddha begrunner det med at alt som lever, kan lide, og viser det ved selv å vaske den syke. Et mulig standpunkt er at fortellingen gjør mer med oss enn teorien. En innvending er at en fortelling ikke sier hva et sykehjem med førti rom skal gjøre når det er to på vakt." }
  ] }
  ], sam: [
    "Å **lyve** er å si noe man vet er usant, for at en annen skal tro det. En maskin kan være årsak til noe, men bare mennesker har **ansvar**.",
    "**Kant** spør om alle kunne gjøre det samme, og om noen blir brukt bare som et middel. **Mill** spør hva som gir mest lykke for flest, over tid.",
    "**Aristoteles** spør hva slags menneske du blir. **Løgstrup** minner om at vi holder noe av den andres liv i hånden.",
    "**Arendt** mente at ondt kan bli gjort av folk som slutter å tenke over hva de er med på.",
    "Et navn er ikke et argument: Si hva filosofen mente, hvorfor, hvordan det treffer saken, og hva det overser.",
    "Sammenlign etiske skikkelser på ett felles punkt. **Agape**, **karuna**, **zakat** og **likeverd** fører ofte til samme handling med ulik begrunnelse.",
    "**Maimonides** ordnet hjelp i åtte trinn. Øverst er hjelpen som gjør at den andre klarer seg selv.",
    "Hold **idéen** og **personen** fra hverandre."
  ], samf: fire() }
]; }];
}
