/* KRLE 10, kapittel 10: etikk i kommunikasjon, uenighet og andres perspektiv (KM14620, KM14618, KM14626). Kontoen «Elvesund usensurert» er diktet opp.
   Kilder: Medietilsynet: Barn og medier 2026, straffeloven §§ 185 og 267 a, Talmud: Eruvin 13b, Popper (1945), Iversen: Uenighetsfellesskap (2014). */
{
BOKER["krle-10"].mer = [...(BOKER["krle-10"].mer || []), () => { const v = BOKER["krle-10"].v(), { FA, S, INK, SVAK, P, L, C, E, R, G, TX, TL, fig, pil, lys, mork, sak, stemmer, stolper, kort, TEGN } = v;
// Lov og rett: fire felt
const felt = () => { const r = (x, y, f, t, l) => R(x, y, 254, 96, f, 8, 2, S) + TX(x + 127, y + 30, t, { s: 18.5, v: 800, f: S }) + TL(x + 127, y + 56, l, { s: 17, v: 500, f: S, lh: 22 }); return fig(640, 262, TX(243, 24, "Lovlig", { s: 19, v: 800 }) + TX(505, 24, "Ulovlig", { s: 19, v: 800 }) + TX(102, 92, "Rett", { a: "end", s: 19, v: 800 }) + TX(102, 196, "Galt", { a: "end", s: 19, v: 800 }) + r(116, 38, lys(FA.fjord, .75), "Si fra om makt", ["Avsløre at noen får", "oppdrag av slekta"]) + r(378, 38, lys(FA.gul, .7), "Sivil ulydighet?", ["Bryte en urettferdig lov", "åpent og ta straffen"]) + r(116, 144, lys(FA.rod, .72), "Henge ut", ["Si noe sant og privat", "for å få flere til å le"]) + r(378, 144, lys(FA.rod, .42), "Hets og trusler", ["Offentlig hat mot folk", "for den de er"]), { maks: 600, alt: "Fire felt. Lovlig og rett: si fra om makt. Ulovlig, men kanskje rett: sivil ulydighet. Lovlig, men galt: henge ut. Ulovlig og galt: hets og trusler." }); };
// To som ser samme tall: 6 eller 9
const seks = () => { const m = (x, f, hud, a) => G(x, 196, 1, C(0, -104, 20, hud, 2.6, S) + P("M-26 0V-56Q-26 -78 0 -78T26 -56V0Z", f, 2.6, S) + a); return fig(640, 214, L("M20 198H620", FA.graa, 4) + E(320, 176, 96, 18, "#fffefa", 2.4, S) + `<g transform="translate(320 176) scale(1.5 .36)">` + L("M12 -26Q-22 -20 -22 8Q-22 28 0 28T22 8Q22 -8 2 -8Q-14 -8 -20 6", FA.rod, 9) + `</g>` + m(120, FA.fjord, FA.hud, L("M22 -52L56 -34", FA.hud, 7)) + m(520, FA.lilla, "#8a5f42", L("M-22 -52L-56 -34", "#8a5f42", 7)) + P("M156 24H262Q272 24 272 34V62Q272 72 262 72H182L150 88L160 70Q148 66 148 58V34Q148 24 156 24Z", "#fffefa", 2.2, S) + TX(210, 56, "Et sekstall", { s: 18, v: 700, f: S }) + P("M484 24H378Q368 24 368 34V62Q368 72 378 72H458L490 88L480 70Q492 66 492 58V34Q492 24 484 24Z", "#fffefa", 2.2, S) + TX(430, 56, "Et nitall", { s: 18, v: 700, f: S }), { maks: 540, alt: "To mennesker står på hver sin side av et tall som er malt på bakken. Den ene sier: Et sekstall. Den andre sier: Et nitall." }); };
return [
/* ============================== 10 ============================== */
{ navn: "Elvesund usensurert", f: sak(10, "Hva skal panelet gjøre med kontoen «Elvesund usensurert»?", ["Svare åpent", "Overse den"], TEGN.mobil()),
  laer: ["å skille mellom lov, klokt og rett når noen ytrer seg", "å drøfte anonymitet, varsling, uthenging og kunstig intelligens med etiske begreper", "å finne ut hva en uenighet egentlig handler om, og svare det sterkeste argumentet", "å forklare hva et uenighetsfellesskap er, og hvor grensene går"],
  inn: [
    { les: "Brev, torsdag 20. mai", av: "Fra Birger Solli, sekretær. Til vara, plass 13", tekst: `Hei.

    Det er kommet en konto på nettet som heter «Elvesund usensurert». Ingen vet hvem som står bak. Den hadde 412 følgere på tirsdag og 1 900 i dag. Det bor 6 300 mennesker i kommunen.

    Jeg legger ved utskrift av de fire siste innleggene. Det fjerde handler om panelet.

    Noen har foreslått at vi skal finne ut hvem det er. Det kommer ikke til å skje på mitt kontor.

    Møtet er torsdag 27. mai. Du trenger ikke møte. Du bør kanskje la være å lese kommentarene.` },
    { les: "Fire innlegg", av: "Elvesund usensurert, 14.–19. mai. Diktet opp", tekst: `**1.** «Visste du at firmaet som skal bytte taket på skolen, eies av svogeren til en i kommunestyret? Han stemte for. Se vedlagte møtebok, side 4.»

    **2.** «Bilde fra kantina. Gjett hvem som må ha aktivitetskort, haha»

    **3.** (Bilde av Mahnaz Rahimi som river ned et norsk flagg.) «Dette er hun som bestemmer over badet ditt.»

    **4.** «Jeg har lest alle protokollene. Tolv møter opp, og elleve stemmer. Hver gang, i ni måneder! Hvem er FEIGINGEN?»` },
    `Bildet i innlegg 3 var falskt. Det var laget med kunstig intelligens. Mahnaz har aldri hatt en slik jakke. «Og jeg river ikke ned flagg», sa hun. «Jeg har *sydd* tre av dem.»`,
    { gjor: "Skriv **Sak 10, før**. Ranger de fire innleggene fra best til verst. Skriv én grunn til hver.", navn: "Din stemme, før" }
  ],
  del: [
  { navn: "Fire innlegg", ferd: ["kr10-nettetikk"], antall: [1, 1, 1, 1, 0], km: "KM14620 KM14626", inn: [
    `Den som sier at «kontoen» er bra eller dårlig, har allerede gjort en feil. De fire innleggene er fire ulike handlinger. Et godt begrep her er **kommunikasjonsetikk**: spørsmålet om hva vi skylder hverandre når vi snakker, skriver, deler og tier.

    I kapittel 6 skilte du mellom lov og klokt. Nå trenger du et tredje ord: **rett**. Noe kan være lovlig og likevel galt. Noen ganger kan også det ulovlige være rett.`,
    { f: felt(), t: "Lov og rett er to ulike spørsmål. Feltet øverst til høyre er folk mest uenige om." },
    `### Innlegg 1: Avsløringen
    Det stemte. Svogeren eier firmaet, og han i kommunestyret skulle ha gått ut av rommet da saken ble behandlet. Å være **inhabil** er å stå for nær en sak til å avgjøre den.

    Her gjorde anonymiteten nytte. Å **varsle** er å si fra om noe kritikkverdig, og den som gjør det i en liten kommune, kan miste både jobb og venner. Loven gir arbeidstakere som varsler, vern mot gjengjeldelse. Men loven sitter ikke ved siden av deg i kantina.

    ### Innlegg 2: Bildet
    Det var også *sant*. Gutten på bildet har aktivitetskort. Og likevel er innlegget det verste av dem alle, mente Wenche. Han er tretten.

    Mange tradisjoner har tenkt på nettopp dette: at noe kan være sant og likevel ikke ditt å si.`,
    { tab: [["Tradisjon", "Tanken om ord"], ["Jødedom", "*Lashon hara*, «ond tunge»: Det er galt å spre noe nedsettende om noen, selv om det er sant. Unntaket er når det trengs for å hindre skade."], ["Buddhisme", "*Rett tale*: Er det sant? Er det til nytte? Er det vennlig ment? Er dette rette tid?"], ["Islam", "En kjent hadith: Den som tror på Gud, skal si noe godt eller tie."], ["Kristendom", "Jakobs brev kaller tungen en liten ild som kan tenne en stor skog."]], t: "Fire gamle tanker som passer på en ny ting" },
    `Se på unntaket i den første raden. Med det kan du skille innlegg 1 fra innlegg 2. Begge er sanne, og begge sier noe nedsettende. Men det første *hindrer skade*: Noen med makt misbruker den. Det andre *gjør* skade, og den det rammer, har ingen makt i det hele tatt.

    ### Innlegg 3: Det falske bildet
    Et bilde, en lyd eller en film som er laget med kunstig intelligens for å se ekte ut, kalles gjerne en **deepfake**. Her er det løgn om et bestemt menneske, det spiller på fordommer mot folk fra Iran, og kommentarfeltet fylte seg med ting ingen skal måtte lese om seg selv. Noen av kommentarene kunne være straffbare etter straffeloven § 185, om hatefulle ytringer.

    Slike bilder gjør skade på to måter. Noen tror på det falske. Og så slutter noen å tro på det *ekte*. Den som blir avslørt på et ekte opptak, kan bare trekke på skuldrene: «Det er sikkert KI.»

    ### Innlegg 4: «Feigingen»
    Det er sant at én lapp har vært blank. Det er ikke sant at noen vet hvorfor. Innlegget gir et *svar*, feig, på et *spørsmål* ingen har stilt. Det er en vanlig og lur måte å lyve på: å bruke et sant faktum som krok og henge en gjetning på den.

    «Jeg har selv sagt at det er feigt», sa Terje Krogh. Han var rød i ansiktet. «Men det er *vår* feiging.»`,
    { regel: "**Er det sant? Trenger noen å vite det? Hvem har makten her: den som skriver, eller den det skrives om? Og ville jeg ha satt navnet mitt under?**", navn: "Fire spørsmål til et innlegg" },
    { feil: "«Det var jo offentlig, så da er det fritt fram.»", rett: "At noe *kan* ses, betyr ikke at det er *ment* for alle. Gutten i kantina visste at de andre i kantina så ham. Han visste ikke at 1 900 gjorde det. Å flytte noe fra et lite rom til et stort er en handling, og den som gjør det, har ansvar for den." }
  ], oppg: [
    { grad: 2, sp: "Hvilket felt i figuren hører de hjemme i? a) Innlegg 1. b) Innlegg 2. c) En kommentar som ber folk om å skade Mahnaz fordi hun er muslim.", svar: "a) Lovlig og rett. b) Galt. Det er mange som vil si lovlig, men galt. Det kan også være ulovlig, for man skal som hovedregel ha samtykke før man deler bilde av en person. c) Ulovlig og galt." },
    { grad: 4, sp: "Bør det være lov å være anonym på nettet? Gi det beste argumentet for og det beste mot, og foreslå en regel som tar hensyn til begge.", svar: "For: Folk som varsler, som er i mindretall, eller som har det vanskelig hjemme, kan trenge å skrive uten navn for å være trygge. Mot: Den som ikke må stå for ordene sine, blir lettere grov, og den som rammes, kan ikke svare noen. Regel: Man kan være anonym for andre, men tjenesten må vite hvem man er og kunne gi det til politiet ved lovbrudd." },
    { grad: 5, sp: "Skriv innlegg 1 på nytt slik at det kunne ha stått på trykk i avisen med navn under. Behold det viktige, og ta ut det som bare pirker. Forklar hva du endret.", svar: "For eksempel: «Kommunestyret valgte i april hvem som skal bytte taket på skolen. Ifølge møteboka stemte et medlem som er svoger til eieren av firmaet. Etter reglene for habilitet skulle han trolig ha gått ut. Jeg mener at vedtaket bør behandles på nytt. Medlemmet er spurt, men har ikke svart ennå.» Endret: «Visste du at» er borte, for det frister leseren til å tro at noe er skjult. Det står hva kilden er og hvilken regel det gjelder, og den det handler om, har fått sjansen til å svare." },
    { grad: 5, sp: "Hvem har ansvar for skaden av innlegg 3? Fordel 100 prosent på disse, og begrunn: den som laget bildet, den som eier KI-tjenesten, nettstedet som viste det til flest mulig, de som delte det, og de som så det og ikke gjorde noe.", svar: "Det finnes ingen fasit, men begrunnelsen må henge sammen. Mange vil gi mest til den som laget bildet, fordi det var gjort med vilje. Nettstedet kan få en stor del, fordi det tjener penger på å vise det som gjør folk sinte. De som delte, fikk det ut til mange. De som så på, har et ansvar forover, slik Iris Marion Young skriver, selv om de ikke er skyldige. Man kan også innvende at ansvar ikke er en kake: At én har mye, gjør ikke at en annen har lite." }
  ] },

  { navn: "De som ikke sier noe", km: "KM14620 KM14618", inn: [
    `Mahnaz hadde fått 340 kommentarer. «Det var ikke dem jeg telte», sa hun. «Jeg telte dem jeg kjenner som hadde sett det, og som ikke sa noe til meg. Det var *elleve*.»

    Kommunikasjon er også det som ikke blir sagt. Når noen blir hengt ut, er det tre grupper: den det går ut over, de som gjør det, og de som ser det. Den siste er alltid størst.`,
    { f: stolper([["Gjorde ingenting", 33, FA.natt, "33 %"], ["Slettet kommentaren", 25, FA.fjord, "25 %"], ["Skrev noe stygt tilbake", 25, FA.rod, "25 %"], ["Blokkerte personen", 24, FA.fjord, "24 %"], ["Rapporterte det", 18, FA.fjord, "18 %"], ["Sa fra til en voksen", 8, FA.gul, "8 %"]], { venstre: 236, hoyre: 76, rad: 37, topp: "Hva de gjorde sist noen skrev noe stygt til dem" }), t: "9–18 år, flere svar mulig. Bare 164 svarte på akkurat dette, så tallene er usikre. *Kilde: Medietilsynet, Barn og medier 2026.*" },
    { tenk: "Bare åtte av hundre sa fra til en voksen. Finn minst tre mulige grunner. Hvilken av dem kan *voksne* gjøre noe med?", svar: "Mulige grunner er at de ikke brydde seg så mye, at de skammet seg, at de var redde for å miste mobilen, at det ville bli verre, eller at de tenkte at voksne ikke forstår. Den om mobilen kan voksne gjøre noe med: De kan love på forhånd at den som sier fra, ikke blir straffet for det." },
    `### Hva stillhet gjør
    Når én blir hetset og ingen svarer, lærer alle som ser på, noe. De lærer at det koster å stikke seg fram. Neste gang lar noen være å skrive, stille til valg eller fortelle hva de tror på. Forskere kaller det gjerne en **nedkjølingseffekt**. Ingen har forbudt noen å snakke. Det er bare blitt kaldere i rommet.

    Slik kan ytringsfriheten til den ene gjøre den mindre for en annen, helt uten at loven er brutt. Mill, som du kjenner fra før, skrev at man taper noe hver gang en mening blir borte. Er den sann, mister vi sannheten. Er den feil, mister vi sjansen til å forstå *hvorfor* den er feil.

    ### Å svare uten å bli lik dem
    Det finnes noe mellom å tie og å skrike. Panelet prøvde å skrive et svar i fellesskap. Beata skrev ned hva som ble strøket underveis: *«patetisk», «vi vet godt hvem du er»* og *«alle vet jo at»*.`,
    { les: "Utkast til svar", av: "Skrevet av panelet. Kari førte pennen", tekst: `**Til Elvesund usensurert.**

    *Innlegg 1* er riktig. Takk. Kommunen har satt saken om taket opp på nytt, uten ham.

    *Innlegg 2* bør du ta ned. Han er tretten.

    *Innlegg 3* er ikke ekte. Mahnaz Rahimi har aldri gjort det bildet viser. Vi har meldt det til nettstedet, og de groveste kommentarene er anmeldt.

    *Innlegg 4:* Avstemningene våre er hemmelige, og det gjelder også den som ikke stemmer.

    Vil du si noe til oss, er døren åpen den siste torsdagen i måneden. Du trenger ikke si at det er deg.

    **Tolv navn**` },
    `Legg merke til fire ting ved svaret. Det gir motparten *rett* der det er grunn til det, og det kommer først. Det sier hva som er galt, uten å si noe om hva slags menneske som står bak. Det er kort. Og det har navn under.

    ### Hva du kan gjøre
    Du trenger ikke skrive noe offentlig for å være en som gjør noe. Det viktigste er ofte det minste: en melding til den det gjelder. *Så det. Det var stygt gjort. Vil du at jeg skal si noe?*

    Ta vare på bevis, meld fra til nettstedet og til en voksen. Nettstedet **slettmeg.no** hjelper deg med å få fjernet noe som er delt mot din vilje. Er det nakenbilder, trusler eller hat, kan politiet kontaktes på **02800**. Det er straffbart å dele krenkende bilder av andre, og det er aldri den som er på bildet, som har gjort noe galt. **116 111** svarer hele døgnet.`,
    { snakk: "Fire i panelet mente at svaret ga kontoen akkurat det den ville ha: oppmerksomhet. Når bør man *ikke* svare? Lag en regel dere er enige om.", navn: "Snakk sammen" }
  ], oppg: [
    { grad: 1, sp: "Hva er en *nedkjølingseffekt*?", svar: "At folk lar være å si det de mener, ikke fordi det er forbudt, men fordi de har sett at det koster for mye." },
    { grad: 2, sp: "Hvor mange ganger så vanlig var det å gjøre ingenting som å si fra til en voksen, ifølge figuren? Rund av til et helt tall.", svar: "33 : 8 er litt over 4, altså omtrent fire ganger så vanlig." },
    { grad: 3, sp: "Hvorfor er det lurt at panelet *begynner* med å si at innlegg 1 er riktig?", svar: "Det er ærlig, og det viser at panelet leser og ikke bare forsvarer seg. Da er det lettere for motparten og andre lesere å ta kritikken av de tre andre innleggene på alvor. Det viser også at panelet er uenig i handlinger og ikke i at noen kritiserer kommunen." },
    { grad: 4, sp: "Figuren bygger på 164 svar. Hva kan du si ut fra den, og hva kan du ikke si? Skriv én forsiktig setning og én som går for langt.", svar: "Forsiktig: «Blant dem som ofte eller av og til får stygge kommentarer, ser det ut til at få sier fra til en voksen.» For langt: «Bare åtte prosent av norsk ungdom tør å si fra.» Spørsmålet ble bare stilt til dem som hadde fått slike kommentarer, og med så få svar kan tallene være noen prosentpoeng feil hver vei." },
    { grad: 5, sp: "«Den som tier, samtykker.» Drøft ordtaket. Bruk en situasjon der det stemmer, en der det ikke gjør det, og én etisk tenkemåte.", svar: "Det kan stemme når du har makt og det er trygt å si noe: En kaptein som hører en i laget bli hetset og ikke sier noe, viser de andre at det er greit. Det stemmer ikke når den som tier, er redd, i sjokk eller selv kan bli den neste. Det stemmer heller aldri når det gjelder sex: Taushet er ikke et ja, og det sier loven også. En nærhetsetiker kan si at den som sitter der alene, uansett trenger at noen gjør noe. Det trenger ikke skje høyt. En melding etterpå bryter også tausheten." }
  ] },

  { navn: "Den andre siden av tallet", ferd: ["kr10-perspektiv"], antall: [1, 1, 1, 2, 1], km: "KM14618 KM14620", inn: [
    `I ni måneder har de tolv vært uenige om nesten alt. Likevel har de møtt opp hver gang. Hva er det som holder dem sammen, når det ikke er enighet?`,
    { f: seks(), t: "En kjent tegning i ny utgave. Men stemmer det at begge har rett?" },
    `Bildet blir ofte brukt til å si at alt avhenger av hvor du står. Det er halvparten av sannheten. Noen har malt tallet, og hun mente enten seks eller ni. Du kan spørre henne, eller se etter hvilken vei de andre tallene på plassen står. Perspektiver er viktige. De er ikke det samme som at alle svar er like riktige.

    ### Tre slags uenighet
    Finn alltid ut *hva* dere er uenige om, før dere krangler videre:

    - **Fakta:** «Det var svogeren hans.» Sjekk det. Da er den uenigheten ferdig.
    - **Ord:** «Er det *feigt* å ikke stemme?» Bli enige om hva ordet betyr.
    - **Verdier:** «Åpenhet er viktigere enn ro.» Her finnes det ikke noe å slå opp. Forklar hvorfor, og let etter noe begge kan leve med.

    Mange krangler varer fordi den ene snakker om fakta og den andre om verdier, uten at noen av dem har merket det.

    ### Hillel og Shammai
    For omtrent to tusen år siden var det to jødiske skoler som var uenige om det meste, oppkalt etter lærerne **Hillel** og **Shammai**. Talmud forteller at de i tre år var uenige om hvem man skulle følge. Så kom en stemme fra himmelen og sa: *Begge er den levende Guds ord.* Men i praksis, sa stemmen, skal dere følge Hillel.

    Hvorfor det, spør teksten, hvis begge har rett? Svaret er ikke at Hillels skole var klokere. Det er at de var vennlige og ydmyke. Og at de alltid lærte bort *motpartens* syn sammen med sitt eget. De la til og med Shammais fram først. (Eruvin 13b.)`,
    { eks: "Gjør som Hillels elever med saken om kvinnetimen. Terje var mot, og Wenche var for.", los: ["**Wenche sier Terjes syn først:** «Du er redd for at barna skal lære at kvinner og menn ikke kan være i samme basseng. Og du synes at en bane som er åpen for alle, er noe av det beste vi har.»", "**Hun spør:** «Har jeg forstått deg riktig?» Terje: «Ja. Det var bedre enn da jeg sa det.»", "**Så kommer hennes:** «Da skjønner du kanskje at jeg også er redd for noe. For at jeg aldri kommer til å svømme igjen.»", "**Hva er endret?** Ingen har skiftet mening. Men nå er de uenige om det *samme*."] },
    `### Uenighetsfellesskap
    Den norske forskeren **Lars Laird Iversen** har gitt oss et nyttig ord. Et **uenighetsfellesskap** er en gruppe mennesker med ulike meninger som er i en felles prosess for å løse et problem eller en utfordring. Det som binder dem sammen, er ikke felles verdier. Det er at de har noe å løse som ingen av dem kommer unna. En skoleklasse er det. Et borettslag er det. En menneskehet med ett klima er det.

    Tros- og livssynssamfunnene i Norge har gjort det til en vane. Siden 1996 har kristne, muslimer, jøder, buddhister, humanister og flere møttes i **Samarbeidsrådet for tros- og livssynssamfunn**. De er uenige om Gud, men de er blitt enige om mye annet, som skolefag, gravplasser og lover.

    ### Dialog og debatt
    I en **debatt** prøver du å overbevise dem som hører på. I en **dialog** prøver du å forstå den du snakker med. Begge trengs. Et valg uten debatt er ikke et valg, og et naboskap uten dialog blir fort kaldt. Problemet oppstår når den ene tror at dere har en dialog, og den andre er midt i en debatt. Si gjerne høyt hvilken det er: «Jeg prøver ikke å vinne nå. Jeg prøver å skjønne.»

    Å forstå noen er ikke det samme som å være enig. Det er heller ikke et løfte om å bli det.

    ### Må vi tåle alt?
    Filosofen **Karl Popper** forlot Østerrike i 1937, året før nazistene overtok landet. I 1945 skrev han om **toleransens paradoks**: Et samfunn som tåler *absolutt alt*, også dem som vil ødelegge det med vold, kan ende med at toleransen forsvinner. Det betyr ikke at vi skal forby alt vi er mot. Popper mente at vi skal møte meninger med argumenter så lenge det går. Men vi må ha rett til å si stopp når noen svarer med neven.

    Et godt skille er dette: Alle **mennesker** har krav på respekt. Det har ikke alle **påstander**.`,
    { tab: [["Tankefeil", "Slik høres det ut", "Svar"], ["Stråmann", "«Så du vil at barn skal drukne?»", "«Det sa jeg ikke. Jeg sa at …»"], ["Personangrep", "«Du er jo bare 17.»", "«Ja. Hva mener du om forslaget?»"], ["Skråplan", "«Neste gang stenger de hele badet.»", "«Hvorfor skulle det føre til det?»"], ["Falskt valg", "«Enten er du med oss, eller mot oss.»", "«Finnes det en tredje mulighet?»"]], t: "Fire tankefeil og fire rolige svar" },
    { regel: "**1.** Si den andres syn så godt at hun nikker. **2.** Finn ut om dere er uenige om fakta, ord eller verdier. **3.** Si ditt eget, med grunn. **4.** Spør hva dere kan gjøre *selv om* dere er uenige.", navn: "Uenighet i fire trinn" }
  ], oppg: [
    { grad: 2, sp: "Fakta, ord eller verdier? a) «Er en konto med 1 900 følgere et *medium*?» b) «Hvor mange stemte for svømmetimen?» c) «Er det viktigere å verne den enkelte enn å avsløre makt?»", svar: "a) Ord. b) Fakta. c) Verdier." },
    { grad: 3, sp: "Hvorfor fulgte man Hillels skole, ifølge fortellingen i Talmud? Hva kan en skoleklasse lære av det?", svar: "Fordi de var vennlige og ydmyke, og fordi de lærte bort motpartens syn sammen med sitt eget og la det fram først. En klasse kan lære at den som kan forklare det andre mener, blir mer til å stole på, og at det ikke er nok å ha rett." },
    { grad: 4, sp: "Er en skoleklasse et *uenighetsfellesskap*? Bruk definisjonen, og finn noe som passer og noe som ikke passer helt.", svar: "Det passer at elevene har ulike meninger og ikke har valgt hverandre, og at de må løse ting sammen, for eksempel hvordan de skal ha det i timene. Det passer ikke helt at læreren har mer makt enn de andre og kan avgjøre mye alene. Da er ikke alle like mye med på å løse problemet." },
    { grad: 5, sp: "Hvor går grensen for hvem som skal få snakke på en skole? En politisk ungdomsgruppe med svært upopulære meninger vil ha stand i friminuttet. Bruk Popper og ett motargument.", svar: "Et godt svar skiller mellom upopulære meninger og oppfordring til vold eller hat mot mennesker. Popper kan brukes til å si at skolen bør la gruppen snakke og møte den med argumenter, men si stopp hvis den truer eller nekter andre å svare. Et motargument er at noen elever kan bli gjort mindre verd av meningene, også uten trusler, og at de ikke kan gå fra skolen. En mulig regel er at gruppen må tåle spørsmål, at den følger de samme reglene som andre, og at skolen er tydelig på hva som er lovbrudd." }
  ] },

  { navn: "Test deg selv", inn: [
    `Svaret ble lagt ut fredag. Det fikk 71 tommeltotter og 212 nye kommentarer. De fleste handlet om noe annet.

    Mandag morgen var innlegg 2 og 3 borte. Birger fikk en e-post uten navn.`,
    { les: "E-post til folkepanelet", av: "Fra en adresse Birger ikke kjente igjen", tekst: `Hei. Jeg visste ikke at det med flagget var laget. Noen sendte det til meg, og jeg syntes det passet. Det burde jeg ha tenkt på, at det *passet*.

    Bildet fra kantina var bare dumt.

    Det med svogeren står jeg for.

    Det med den blanke lappen lurer jeg fortsatt på, men dere har rett i at det ikke er min sak. Jeg skal slutte å skrive FEIG med store bokstaver.

    Jeg er ikke den dere tror. Jeg er ganske sikker på at dere tror feil.

    E.U.` },
    `«Kjenner noen igjen skrivemåten?» spurte Oskar.

    «Ja», sa Kari Falch. Hun har undervist halve kommunen. «Og det kommer dere aldri til å få vite.»

    Kari har vært lærer i tretti år, og hun har ett råd til den som får en slik e-post: Les det som er *bra* først. E.U. innrømmer to feil og holder fast ved én sak. Det er mer enn de fleste får til på fire avsnitt. Hen kunne ha skrevet «beklager hvis noen ble såret». Det gjorde hen ikke.`,
    { les: "Tre svar som ikke ble sendt", av: "Fra utkastene på bordet", tekst: `**1.** «Så du mener altså at det er greit å ødelegge livet til folk?»

    **2.** «Du skriver som en tolvåring.»

    **3.** «Hvis vi lar dette gå, er det snart ingen som tør å stille til valg i hele landet.»` },
    `Alle tre ble skrevet av folk som hadde rett til å være sinte. Ingen av dem ville ha fått E.U. til å forstå noe som helst. Den som er såret, har ofte en god sak og et dårlig første utkast. Det er derfor det er lurt å la det ligge til dagen etter.`,
    { les: "Protokoll, sak 10", av: "Ført av Birger Solli, torsdag 27. mai", tekst: `**Til stede:** Alle tolv.

    **Vedtak:** Panelet svarer åpent, med navn, én gang. Etter det svarer det bare på nye fakta. Panelet leter ikke etter hvem som står bak.

    **Mindretallet** mener at stillhet er det eneste en slik konto ikke kan leve av.

    **Neste møte** er det siste. Saken blir ikke sendt ut på forhånd, for den gjelder panelet selv.` },
    { f: stemmer([["Svare åpent", 7], ["Overse den", 4]]), t: "Resultatet i sak 10" },
    { les: "Til vara", av: "Skrevet for hånd nederst på protokollen", tekst: `Den som pleier å levere blankt, var den eneste som ba om å få lese innlegg 4 en gang til. Så lo han eller hun. Mer sier jeg ikke. B.S.` },
    `### Øv til samtalen: når noen er uenig med deg
    I en muntlig samtale kan sensor si imot deg med vilje. Det er ikke fordi du har svart galt. Det er for å se om tanken din bærer. Da hjelper det å ha noen setninger klare:

    > «Det er et godt poeng. **Det beste i det er** at …»

    > «**Jeg tror vi er uenige om** hva som er viktigst, ikke om hva som er sant.»

    > «Når jeg tenker meg om, vil jeg **justere** det jeg sa: …»

    Den siste er den modigste. Å skifte mening fordi grunnen er god, er noe av det beste du kan vise.`,
    { gjor: "Skriv **Sak 10, etter**. Skriv så ned den saken i hele boka der du *helst* ville ha hørt mer fra den andre siden.", navn: "Din stemme, etter" }
  ], oppg: [
    { grad: 1, sp: "Hva er et *uenighetsfellesskap*?", svar: "En gruppe mennesker med ulike meninger som må løse noe sammen. Det er det felles problemet, og ikke felles verdier, som binder dem sammen." },
    { grad: 2, sp: "Hvilken tankefeil er det i hvert av de tre svarene som ikke ble sendt?", svar: "1: Stråmann. Ingen har sagt at det er greit å ødelegge liv. 2: Personangrep. 3: Skråplan." },
    { grad: 3, sp: "E.U. skriver at bildet *passet*, og at det burde ha vært et varsel. Forklar hva hen mener.", svar: "Når noe passer perfekt med det vi alt mener, slutter vi å sjekke det. Det gjør oss lette å lure. Akkurat da bør vi være ekstra kritiske." },
    { grad: 4, sp: "Finn det beste argumentet til de fire som ville overse kontoen, og svar på det slik Hillels elever ville ha gjort.", svar: "Det beste argumentet: Kontoen lever av oppmerksomhet. Et svar med tolv navn gjør den større og viktigere, og folk som ikke hadde sett bildet av Mahnaz, går og leter etter det. Svar: «Det er riktig at noen så det *på grunn av* oss, og det er en ekte pris. Likevel tror jeg at det var viktigere for Mahnaz og for gutten at noen sa høyt at det var galt. De som så på og lurte, fikk også vite hva som var sant.»" },
    { grad: 5, sp: "«Alle meninger fortjener respekt.» Er du enig? Drøft med Popper, Mill og ett eksempel fra denne boka.", svar: "Et godt svar skiller mellom mennesker og meninger. Alle mennesker fortjener respekt, men en påstand må tåle å bli prøvd. Mill mente at selv feil meninger bør få komme fram, fordi vi forstår vårt eget syn bedre når det blir utfordret. Å høre på noe er altså ikke det samme som å respektere det. Popper setter en grense ved dem som bruker vold eller vil ta friheten fra andre. Eksempel: Det falske bildet av Mahnaz var ikke en mening, men en løgn, og den som laget det, kunne ikke kreve respekt for det. Den som var mot svømmetimen, hadde derimot en mening som fortjente et ordentlig svar." }
  ] }
  ], sam: [
    "**Kommunikasjonsetikk** handler om hva vi skylder hverandre når vi snakker, skriver, deler og tier. Skill mellom **lov**, **klokt** og **rett**.",
    "Noe kan være sant og likevel ikke ditt å si. *Lashon hara* og *rett tale* er gamle ord for det. Å **varsle** er å si fra om noe kritikkverdig.",
    "En **deepfake** skader to ganger: Noen tror på det falske, og noen slutter å tro på det ekte.",
    "Når hets får stå uimotsagt, kan det gi en **nedkjølingseffekt**. En melding til den det gjelder, er også å gjøre noe.",
    "Finn ut om dere er uenige om **fakta**, **ord** eller **verdier**. Si den andres syn så godt at hun nikker.",
    "Et **uenighetsfellesskap** bindes sammen av et felles problem, ikke av felles verdier. **Popper** skrev om **toleransens paradoks**.",
    "Alle mennesker har krav på respekt. Det har ikke alle påstander. Hjelp: **slettmeg.no**, **02800** og **116 111**."
  ] }
]; }];
}
