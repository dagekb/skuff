/* KRLE 9, kapittel 2: Buddhismen. Tegnehjelperne ligger på boka (v) i krle-9.js. Fortellingen om vognen og lampene er etter Milindapanha 2,1 og 3,5 (egen gjenfortelling). */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, flamme, seddel, notat } = v;
// Fem lys på rad der hvert er tent med det forrige. De første er brent ned
const lysrekke = () => { const h = [16, 34, 58, 84, 112]; return fig(640, 190, R(10, 160, 620, 10, "#c9b295", 4) + h.map((q, i) => { const x = 70 + i * 125, y = 160 - q; return R(x - 17, y, 34, q, "#f3ead2", 4, 2, "#b9a97c") + (i < 4 ? L(`M${x} ${y}v-7`, S, 2.4) + (i === 3 ? flamme(x, y - 5, 1.7) : L(`M${x} ${y - 10}q-7 -9 0 -17t0 -17`, "#a9a59b", 2)) : L(`M${x} ${y}v-7`, S, 2.4) + flamme(x, y - 5, 1.7)) + (i < 4 ? L(`M${x + 34} ${y - 26}q28 -26 52 -${h[i + 1] - q > 25 ? 30 : 16}`, FA.rust, 2.4) + P(`M${x + 92} ${y - 26 - (h[i + 1] - q > 25 ? 26 : 12)}l-13 0l7 -11z`, FA.rust) : ""); }).join(""), { maks: 560, alt: "Fem lys på rad. Hvert lys er tent med det forrige. De tre første er brent ned og sluknet, de to siste brenner." }); };
return [
{ navn: "Buddhismen", f: seddel(2, () => G(-10, 0, .92, v.TING.fisk()), { av: "Hanh Tran", dato: "14. mars 1991", naar: "når klassen har klart å være stille i ti minutter" }),
  laer: ["å forklare de fire edle sannhetene og den åttedelte veien", "å forklare hva buddhister mener med at vi ikke har et fast selv", "å skille mellom de tre store retningene, også i Norge", "å sammenligne buddhismen og hinduismen uten å gjøre dem likere enn de er"],
  inn: [
    { les: "Frids liste, mandag 24. august", av: "Rom 23. Til stede: alle tre og Hanh Tran, 81", tekst: `1. **Hva er det?** Ronja trodde det var en sparegris. Det er en trefisk. Man slår på den.

2. **Hvem eier den?** Hanh Tran. Hun kom til Norge med båt fra Vietnam i 1979, og hun kom til skolen med buss i dag.

3. **Betingelsen.** Klassen skal ha vært stille i ti minutter. Det står flere tall i låneboka: «4 min. 7 min. 2 min (veps). 9 min og 40 s (Morten nøs).» Siste forsøk er fra 1999.

4. **Vedtak.** 9B skal prøve på onsdag. Hanh Tran sa at hun ikke har det travelt.` },
    `Fisken er hul, og lyden er mørkere enn man skulle tro. I mange templer i Vietnam, Kina og Japan slår en munk eller en nonne på en slik mens de andre leser hellige tekster høyt sammen. Slagene holder takten. På vietnamesisk heter den *mõ*.

    «Hvorfor en fisk?» spurte Kacper.

    «Fordi den aldri lukker øynene», sa Hanh Tran.

    Det er ikke bare en god grunn. Det er omtrent det hele religionen er oppkalt etter. **Buddha** er ikke et navn, men en tittel, og den betyr «den oppvåknede».`
  ],
  del: [
  { navn: "Legen og medisinen", km: "KM14612", inn: [
    `En buddhist trenger ikke tro at verden ble skapt på en bestemt måte. Det står ingen skapergud i sentrum. I sentrum står et problem og et forslag til hva man kan gjøre med det.

    ### Mannen som hadde alt
    Fortellingen sier at **Siddharta Gautama** vokste opp i rikdom i området der Nepal og India møtes, for rundt 2500 år siden. Faren ville at han skulle slippe å se noe trist. Så kom han ut, og på fire turer så han en gammel, en syk, en død og til slutt en fattig vandrer som så rolig ut. Han dro hjemmefra for å finne ut hva vandreren visste.

    I seks år levde han så strengt at han nesten døde av det. Heller ikke det ga svar. Da satte han seg under et tre og bestemte seg for å bli sittende til han forsto. Buddhister sier at han *våknet*. Resten av livet, omkring 45 år, gikk han fra sted til sted og fortalte hva han hadde sett.`,
    { f: F.bilde("siddharta", { anim: false }), t: "Fortellingen om Siddharta i seks bilder. De fleste forskere regner med at han har levd, men de er uenige om når. Mange detaljer kom til senere." },
    `Legg merke til hva han forsøkte før han satte seg. Først hadde han alt, så hadde han ingenting. Begge deler var en blindvei. Derfor kaller buddhister veien hans for **middelveien**.

    ### Fire sannheter
    Det han forsto, er satt opp slik en lege tenker.`,
    { tab: [["Legen spør", "De fire edle sannhetene"], ["Hva feiler det pasienten?", "Livet har **dukkha**, lidelse"], ["Hva er årsaken?", "Begjæret: Vi klamrer oss til ting som ikke varer"], ["Kan det kureres?", "Ja, dukkha kan ta slutt"], ["Hva er medisinen?", "Den åttedelte veien"]], t: "De fire edle sannhetene, lest som et legebesøk" },
    `**Dukkha** oversettes gjerne med lidelse, og da høres buddhismen dystrere ut enn den er. Ordet rommer også det lille gnaget av at noe mangler: at ferien snart er over, at den nye telefonen er blitt en vanlig telefon. Årsaken er ikke at vi *har* ting eller er glade i folk. Den er at vi vil at det skal vare, og det gjør det ikke.

    Når begjæret og uvitenheten er sluknet, når man **nirvana**. Ordet betyr rett og slett at noe slokner, som en flamme. Da er man også fri fra å bli født på nytt.`,
    { feil: "Mange tror at nirvana er buddhismens himmel, et sted man kommer til etter døden.", rett: "Det er ikke et sted. Det er en tilstand der begjær, hat og uvitenhet er borte. Buddha skal ha nådd den mens han levde og fortsatte å gå rundt på jorda i over førti år etterpå." },
    `### Åtte ting på én gang
    **Den åttedelte veien** er ikke en trapp med åtte trinn. Den er åtte ting man øver på samtidig, slik en fotballspiller trener kondisjon, teknikk og samspill i samme uke. De blir ofte delt i tre: *visdom* (rett forståelse og tanke), *etikk* (rett tale, handling og levevei) og *meditasjon* (rett anstrengelse, oppmerksomhet og konsentrasjon).

    Vanlige folk som ikke er munker eller nonner, prøver å følge **fem leveregler**: ikke drepe, ikke ta det som ikke er gitt, ikke skade andre seksuelt, ikke lyve og ikke ruse seg. De blir sagt fram som løfter man gir seg selv. Det står ikke «du skal ikke», men noe i retning av «jeg vil øve meg på å la være».`,
    { f: F.bilde("attedeltevei", { navn: true, anim: false }), t: "Den åttedelte veien tegnes ofte som et hjul med åtte eiker. Tar du bort én, blir hjulet skjevt." },
    { tenk: "«Rett levevei» betyr å ha en jobb som ikke skader andre. Hvilke yrker kan det være vanskelig å forene med det? Er det enkelt å trekke grensen?", svar: "For eksempel å selge våpen, narkotika eller mennesker, som er nevnt i gamle tekster. Grensen er vanskelig: Hva med den som lager en del til et våpen, slakteren, eller den som selger noe folk blir avhengige av? Buddhister er uenige om flere av dem." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *Buddha*, og hva het han før han fikk tittelen?", svar: "Det betyr «den oppvåknede». Han het Siddharta Gautama." },
    { grad: 2, sp: "Sett de fire edle sannhetene i riktig rekkefølge: *medisinen finnes*, *det finnes lidelse*, *det kan ta slutt*, *begjæret er årsaken*.", svar: "Det finnes lidelse, begjæret er årsaken, det kan ta slutt, medisinen finnes (den åttedelte veien)." },
    { grad: 3, sp: "Lag et eksempel på dukkha som *ikke* handler om smerte eller sorg.", svar: "For eksempel: Du har gledet deg til en konsert i et halvt år. Midt i den tenker du på at den snart er ferdig, og da blir gleden litt mindre." },
    { grad: 4, sp: "En kritiker sier: «Hvis alt begjær er dumt, bør man heller ikke ønske å hjelpe noen.» Hva kan en buddhist svare?", svar: "For eksempel at det ikke er ethvert ønske som er problemet, men å klamre seg til ting for sin egen skyld. Medfølelse og det å ville hjelpe er en viktig del av veien. Et ønske om at andre skal ha det bra, uten at man må få noe igjen, er ikke begjær i denne betydningen." },
    { grad: 5, sp: "Sammenlign løftet «jeg vil øve meg på å la være å lyve» med budet «du skal ikke lyve». Hva skjer med den som bommer, i de to tilfellene? Hvilken måte mener du virker best, og for hvem?", svar: "Et bud er brutt når du har løyet. Da handler det gjerne om skyld og tilgivelse. En øvelse kan du mislykkes med og begynne på igjen neste dag. For noen gir et klart forbud trygghet, og for andre gir øvelsen mot til å fortsette. Man kan også mene at noen regler, som å ikke drepe, bør være bud og ikke bare noe man øver på." }
  ] },

  { navn: "Flammen som flytter seg", km: "KM14612", inn: [
    `Hanh Tran satt på en pult og dinglet med beina. Ronja hadde lagt merke til arret på håndbaken hennes og lurte på om det var fra båten.

    «Det var en annen Hanh», sa hun. «Hun var trettifire og redd. Jeg husker henne godt.»

    Kacper trodde det var et språkproblem. Det var det ikke. Hun mente det nesten bokstavelig.

    ### Alt forandrer seg
    Ingenting varer, sa Buddha: ikke fjell, ikke kongeriker, ikke humøret ditt. Det heter **anicca**. Så langt er de fleste enige. Det uvanlige er neste skritt. Heller ikke *du* har en fast kjerne som er den samme hele tida. Det heter **anatta**, ikke-selv, og det er her buddhismen skiller lag med mange hinduer. De regner med atman, et selv som varer.

    Hva er du da? En kropp, følelser, inntrykk, vaner og tanker som henger sammen og påvirker hverandre, men uten noen inni som eier dem. Leter du etter deg selv, finner du en tanke, en følelse, en kløe i foten og så en ny tanke.`,
    { les: "Kongen og vognen", av: "Gjenfortalt etter Milindapanha, en samtale mellom kong Milinda og munken Nagasena, omkring 2000 år gammel", tekst: `«De kaller meg Nagasena», sa munken, «men det er bare et navn. Det finnes ingen fast person bak det.»

    «Hvem er det da jeg snakker med?» spurte kongen.

    «Kom du hit til fots?»

    «Jeg kom i vogn.»

    «Hva er vognen? Er det hjulene?» «Nei.» «Akselen? Setet? Tømmene?» «Nei.» «Er den noe annet, ved siden av delene?» «Nei, det heller ikke.»

    «Da ser jeg ingen vogn», sa munken. «Har kongen løyet?»

    «Nei», sa kongen langsomt. «Når delene er satt sammen, *kaller* vi det en vogn.»

    «Slik er det med Nagasena også.»` },
    `Kongen ga seg ikke. Hvis det ikke finnes noe fast selv, hva er det da som blir født på nytt? Svaret er det mest kjente bildet i hele buddhismen. Tenk deg at du tenner et lys med et annet lys. Har flammen flyttet seg?`,
    { f: lysrekke(), t: "Hvert lys er tent med det forrige. Er flammen til høyre den samme som den til venstre?" },
    `Ikke helt. Det er ikke *den samme* flammen, for det første lyset kan brenne videre eller være slukket. Det er heller ikke *en annen*, som om de to ikke hadde noe med hverandre å gjøre. Uten den første hadde den siste ikke vært der. Slik er det med gjenfødsel, sa Nagasena. Noe fører videre, men ingen flytter over.

    Og slik er det med den som var redd i båten i 1979, og den som sitter på pulten nå.`,
    { regel: "**Anicca:** Alt forandrer seg. **Anatta:** Det finnes ikke noe selv som er det samme hele tida. **Dukkha:** Det gjør vondt når vi later som noe annet.", navn: "Tre kjennetegn ved alt som finnes" },
    `### Hva skal man med det?
    Det kan høres ut som en trist lære. Mange buddhister opplever den som en lettelse. Den som var pinlig på klassetur i sjuende, er ikke deg, i hvert fall ikke uten videre. Den som er sint nå, trenger ikke være det i morgen. Og hvis grensen mellom meg og deg er mindre fast enn vi tror, blir det også rart å bry seg bare om den ene av oss. **Medfølelse** er derfor ikke et tillegg til læren. Den følger av den.

    I **meditasjon** øver man på å se dette selv. Man sitter i ro, følger pusten og legger merke til at en tanke kommer, blir litt og går igjen. Poenget er ikke å tømme hodet. Poenget er å slutte å hoppe på hver tanke som om den var en buss.`,
    { visste: `*Mindfulness* er hentet fra buddhistisk meditasjon og blir brukt på sykehus, i idrett og på skoler, uten noen religion. Noen buddhister er glade for at det hjelper folk. Andre synes det er som å låne hjulet og la vognen stå, fordi etikken og målet er borte.` },
    { snakk: "Finn et bilde av deg selv fra du var seks år. Hva har du felles med barnet på bildet? Hva må være likt for at du skal kunne si «det er meg»: kroppen, minnene, navnet, noe annet?" }
  ], oppg: [
    { grad: 1, sp: "Hvilket ord passer: *anicca* eller *anatta*? a) Sommerferien tar slutt. b) Det finnes ingen fast kjerne i et menneske. c) Fjell slites ned.", svar: "a) anicca b) anatta c) anicca" },
    { grad: 2, sp: "Hvorfor er en vogn et godt bilde på et menneske, slik Nagasena tenkte?", svar: "Fordi en vogn ikke er noen av delene, og heller ikke noe ved siden av dem. «Vogn» er navnet vi gir delene når de virker sammen. Slik er også et menneske mange ting som virker sammen, uten en fast kjerne." },
    { grad: 3, sp: "Forklar med dine egne ord hvorfor flammen i det siste lyset verken er den samme som den første eller en helt annen.", svar: "Den er ikke den samme, for den brenner på et annet lys og av annen voks. Den er ikke helt annerledes, for den er tent av den forrige og hadde ikke vært der uten den. De henger sammen som årsak og følge." },
    { grad: 4, sp: "En mann blir tatt for et tyveri han gjorde for tjue år siden. Han sier: «Buddhister mener at jeg er en annen nå. Dere kan ikke straffe meg.» Svar ham slik Nagasena ville ha gjort.", svar: "For eksempel: Du er ikke nøyaktig den samme, men heller ikke en annen. Den du er nå, kommer av det du gjorde da, slik et lys er tent av et annet. Derfor følger handlingen med deg, og du må svare for den." },
    { grad: 5, sp: "Et skip får byttet ut én planke i året, helt til ingen av de gamle plankene er igjen. Er det det samme skipet? Svar først slik en som tror på en fast kjerne, kan gjøre, og så slik Nagasena ville gjort. Hvem er du mest enig med?", svar: "Med en fast kjerne: Skipet er det samme så lenge noe viktig er bevart, for eksempel formen, navnet eller oppgaven. Nagasena: Det har aldri vært noe «skip» ut over delene. Vi bruker navnet fordi det er nyttig, og fordi hver utgave kommer av den forrige. Begge svar kan forsvares. Det viktigste er at du sier hva du mener må være likt." }
  ] },

  { navn: "Tre store retninger, og Lørenskog", ferd: ["kr9-buddhisme"], antall: [1, 2, 2, 2, 1], km: "KM14612", inn: [
    `Buddha skrev ingenting selv. Etter hans død husket munkene det han hadde sagt, og resiterte det sammen i flere hundre år før det ble skrevet ned. Læren reiste med handelsfolk og munker, sørover til Sri Lanka, nordover gjennom fjellene og langs Silkeveien til Kina. Hvert sted møtte den noe som var der fra før. Vi deler gjerne buddhismen i tre store retninger.`,
    { f: F.kart("asia", { farg: { LK: "oransje", TH: "oransje", MM: "oransje", KH: "oransje", LA: "oransje", CN: "bla", JP: "bla", KR: "bla", VN: "bla", BT: "rosa", MN: "rosa" }, navn: ["LK", "TH", "MM", "CN", "JP", "VN", "BT", "MN"], maks: 470, alt: "Kart over Asia. Én farge på Sri Lanka, Thailand, Myanmar, Kambodsja og Laos, én på Kina, Japan, Korea og Vietnam, og én på Bhutan og Mongolia" }), t: "Oransje: mest theravada. Blått: mest mahayana. Rosa: mest vajrayana, som også er den vanlige retningen i Tibet. Mange i Kina, Japan og Korea har ingen religion eller flere på en gang." },
    { tab: [["Retning", "Navnet betyr", "Legger vekt på"], ["**Theravada**", "de eldstes lære", "de eldste tekstene, klosterlivet og egen innsikt"], ["**Mahayana**", "den store vognen", "bodhisattvaen, som venter med nirvana for å hjelpe andre"], ["**Vajrayana**", "diamantvognen", "mahayana, med mantraer, ritualer og en personlig lærer"]], t: "Tre retninger" },
    `En **bodhisattva** er en som kunne ha gått ut av kretsløpet, men som lar være til alle andre er med. Den mest kjente heter Avalokiteshvara i India og Quan Âm i Vietnam. Hanh Tran har en liten Quan Âm av porselen i vinduskarmen. «Jeg spør henne om ting», sa hun. «Hun svarer ikke. Men hun hører godt etter.»

    **Zen** er en retning innenfor mahayana. Den legger særlig stor vekt på å sitte i meditasjon og på en lærer som bryter vanetankene dine, gjerne med et spørsmål som ikke lar seg løse.

    ### Munker, nonner og alle andre
    Mange buddhister «tar tilflukt» i **de tre juvelene**: Buddha, dharma (læren) og sangha (fellesskapet, særlig munkene og nonnene). Merk at *dharma* betyr noe litt annet her enn i hinduismen. Det samme ordet, en annen jobb.

    Forholdet mellom klosteret og folk ellers er en byttehandel uten priser. Folk gir munkene mat. Munkene gir læren videre. Å gi heter **dana**, og det regnes som en god handling for den som gir, ikke som veldedighet for den som får.`,
    { f: F.bilde("buddhistmunk", { navn: true, anim: false }), t: "Munker samler mat om morgenen. I mange land er munker og nonner en vanlig del av gatebildet, og noen er munk bare en kort tid." },
    `Kan kvinner bli fullt ordinerte nonner? Ifølge tekstene sa Buddha ja etter å ha nølt. I theravada døde den fulle ordinasjonen for kvinner ut for rundt tusen år siden. Siden 1990-tallet har noen gjenopptatt den, blant annet på Sri Lanka, og andre godtar det ikke. I vietnamesisk og kinesisk buddhisme har det vært fullt ordinerte nonner i mange hundre år.

    ### I Norge
    De første store gruppene av buddhister i Norge var flyktninger fra Vietnam, som kom etter krigen der endte i 1975. Mange hadde vært i små båter på åpent hav. Norske skip plukket opp en del av dem, og Hanh Tran var om bord i en slik båt. Senere er det kommet mange fra Thailand, og noen nordmenn har blitt buddhister som voksne. 1. januar 2026 var 22 802 personer medlem av et buddhistisk trossamfunn. *Kilde: Statistisk sentralbyrå.* Khuong Viet-tempelet i Lørenskog ble bygd i 1989 og er samlingssted for mange av dem som har bakgrunn fra Vietnam.`,
    { f: F.bilde("vesak", { navn: true, anim: false }), t: "Vesak, i mai eller juni. Da feirer mange at Buddha ble født, våknet og døde. FN anerkjente dagen i 1999." },
    { les: "Kvittering nr. 2", av: "Skrevet i låneboka", tekst: `**Trefisk med pute og kølle.** Levert tilbake til Hanh Tran onsdag 26. august.

    Betingelse: ti minutter stillhet. Resultat: 9 minutter og 51 sekunder. Da kom Magne inn med en stige.

    Hanh Tran lo så hun måtte sette seg. Hun sa at de ti minuttene var noe hun fant på i 1991. Hun trodde det kom til å ta en uke.

    *Hvem har vi glemt å spørre?* Vi spurte Magne hva han skulle med stigen. Han sa at den står her inne fordi noen trenger den i høst.` }
  ], oppg: [
    { grad: 3, sp: "*Dharma* finnes i både hinduismen og buddhismen. Hva betyr ordet i hver av dem?", svar: "I hinduismen er dharma plikten og den riktige ordenen i livet og verden. I buddhismen er det først og fremst læren til Buddha, en av de tre juvelene." },
    { grad: 4, sp: "«Å gi mat til munkene er ikke veldedighet.» Forklar hva forskjellen er, og hvem som har fordel av gaven ifølge denne tankegangen.", svar: "Veldedighet er gjerne å gi til noen som mangler noe, og giveren er den sterke. Dana er en del av et bytte: Munkene får mat, og de andre får læren og en mulighet til å øve på å gi slipp. Giveren regnes som den som har størst nytte av det." },
    { grad: 5, sp: "En bodhisattva venter til alle andre er fri. En theravadabuddhist kan si at hver enkelt må gå veien selv. Forklar hvordan begge kan mene at de følger Buddha, og finn et eksempel fra Buddhas eget liv til støtte for hver av dem.", svar: "Theravada kan vise til at Buddha satt alene under treet og måtte forstå det selv, og at ingen kunne gjøre det for ham. Mahayana kan vise til at han etterpå ikke ble sittende, men gikk rundt i 45 år for å hjelpe andre. Begge bygger på fortellingen om Buddha, men legger vekt på hver sin del." }
  ] },

  { navn: "Test deg selv", inn: [
    `Det andre løse arket er en liste. Aud delte ut lapper etter hvert stillhetsforsøk og spurte hva de hadde tenkt på. Så skrev hun av svarene.`,
    { les: "Løst ark 2: «Hva tenkte du på?»", av: "10A, våren 1996. 9 minutter og 40 sekunder", tekst: `- At jeg ikke måtte le. Så at Morten måtte le. Så lo jeg inni meg i to minutter.
- Pusten. Det gikk fint til jeg tenkte «nå tenker jeg på pusten».
- Lunsj.
- Farmor. Jeg har ikke tenkt på henne på lenge.
- At ti minutter er mye lengre enn et friminutt.
- Ingenting, helt ærlig. Eller at jeg ikke tenkte på noe. Er det å tenke på noe?
- At det var fint å ikke måtte si noe.
- Nesa. Jeg heter Morten.` },
    `Aud skrev under: «Åtte elever ble spurt. Ingen satt stille inni seg. Hanh sier at det er derfor man øver.»

    ### Å sammenligne uten å lure seg selv
    Hinduismen og buddhismen oppsto i den samme delen av verden, bruker mange av de samme ordene og blir ofte omtalt i samme setning. Det gjør dem lette å blande. En god sammenligning gjør tre ting: Den bruker de samme spørsmålene på begge. Den tar med både likheter og forskjeller. Og den passer på at like *ord* ikke blir forvekslet med like *tanker*.`,
    { tab: [["Spørsmål", "Hinduisme", "Buddhisme"], ["Grunnlegger?", "Nei", "Ja, Buddha"], ["Gjenfødsel og karma?", "Ja, for mange", "Ja, for mange"], ["Et selv som varer?", "Ja, mener mange (atman)", "Nei (anatta)"], ["Vedaene hellige?", "Ja, for mange", "Nei"], ["Målet?", "Moksha", "Nirvana"]], t: "Fem spørsmål til to religioner" },
    { eks: "En elev skriver: «Buddhisme og hinduisme er egentlig det samme. Begge tror på gjenfødsel.» Hva er bra, og hva mangler?", los: ["**Bra:** Eleven har funnet en ekte likhet. Tanken om samsara og karma finnes begge steder.", "**Mangler:** «Egentlig det samme» bygger på én likhet. Eleven har ikke spurt *hva* som blir født på nytt.", "**Bedre:** «Mange i begge religionene regner med gjenfødsel. Men mange hinduer mener at et varig selv blir født igjen, mens buddhister sammenligner det med en flamme som tenner en annen.»"] },
    `Ordet «mange» står flere steder i tabellen, og det er ikke fordi noen var redd for å ta stilling. En sammenligning av to religioner er alltid en sammenligning av to store grupper mennesker, og innenfor hver av dem er det folk som er uenige. Buddhister i Thailand kan be til hinduiske guder ved et lite alter på gatehjørnet. Hinduer i India kan regne Buddha som en avatar av Vishnu. Mange buddhister synes ikke den plassen passer for ham.

    Har du lest boka for 8. trinn, vet du at du kan beskrive en religion fra sju sider: lære, fortelling, etikk, ritual, opplevelse, fellesskap, ting og steder. Tabellen over handler bare om lære. Hva ville skjedd om du heller sammenlignet det som skjer hjemme i stua? Nila og Hanh Tran tenner begge et lys foran en figur. Begge setter fram frukt. Spør du dem om det finnes et evig selv, svarer de ulikt. Spør du hva de gjør på en fredag, blir svarene nesten like. Hvilken av de to sammenligningene som er riktigst, kommer an på hva du vil finne ut. Skriv derfor alltid hvilke sider du har sett på.`
  ], oppg: [
    { grad: 1, sp: "Rett eller galt? a) Buddha regnes som en skapergud. b) Nirvana betyr at noe slokner. c) Zen hører til mahayana. d) Den åttedelte veien er åtte trinn man tar etter hverandre.", svar: "a) galt b) rett c) rett d) galt (man øver på alle åtte samtidig)" },
    { grad: 2, sp: "Hvilket av svarene fra 10A ligner mest på det man øver på i meditasjon? Begrunn.", svar: "For eksempel det om pusten: Eleven legger merke til både pusten og tanken om pusten. Man kan også velge Farmor, for eleven merker at et minne kommer uten å ha bedt om det. Poenget er å legge merke til tankene." },
    { grad: 3, sp: "«At jeg ikke tenkte på noe. Er det å tenke på noe?» Hva ville du svart eleven?", svar: "For eksempel: Ja, da tenkte du på at du ikke tenkte. Men det gjør ikke noe. I meditasjon er poenget ikke å ha tomt hode, men å merke at tankene kommer og går." },
    { grad: 3, sp: "Finn feilen, og rett den: «En bodhisattva er en munk i theravada som har nådd nirvana og forlatt verden.»", svar: "En bodhisattva er et ideal i mahayana. Det er en som venter med nirvana og blir i verden for å hjelpe andre." },
    { grad: 4, sp: "Sammenlign Nila og Hanh Tran med dimensjonene *lære* og *ritual*. Skriv to eller tre setninger om hver dimensjon.", svar: "For eksempel: Lære: De svarer ulikt på om det finnes et varig selv. Mange hinduer sier ja, buddhister som regel nei. Ritual: Begge tenner lys og setter fram gaver foran en figur hjemme, og begge gjør det av vane og respekt for noen, ikke bare av tro. Men figurene viser ulike skikkelser, og de betyr ikke det samme." },
    { grad: 5, sp: "Kan en religion klare seg uten en gud? Bruk minst én av definisjonene fra 8. trinn (*innhold* og *funksjon*) og to eksempler fra dette kapitlet.", svar: "For eksempel: Hvis en religion må ha tro på en gud, faller deler av buddhismen utenfor, for ingen skapergud står i sentrum. Men ser vi på hva den gjør for folk, har den lære, ritualer (lesing til trefisken), fellesskap (sangha) og etikk (de fem levereglene). Den regner også med noe ut over hverdagen, nirvana. Mange vil derfor si at den klart er en religion, og at det er definisjonen som er for trang." }
  ] }
  ],
  samf: v.hylle(2),
  sam: ["**Buddha** er en tittel og betyr «den oppvåknede». **Siddharta Gautama** regnes som et menneske, ikke en skapergud.", "**De fire edle sannhetene:** Det finnes **dukkha**, årsaken er begjær, det kan ta slutt, og **den åttedelte veien** fører dit.", "**Anicca** betyr at alt forandrer seg. **Anatta** betyr at vi ikke har et fast selv. Bildet er en flamme som tenner en annen.", "**Nirvana** er ikke et sted. Det er at begjær, hat og uvitenhet er sluknet.", "**Theravada**, **mahayana** og **vajrayana** er de tre store retningene. **Zen** hører til mahayana.", "**De tre juvelene** er Buddha, dharma (læren) og sangha (fellesskapet).", "Det er rundt 324 millioner buddhister i verden (2020). I Norge hadde de buddhistiske trossamfunnene 22 802 medlemmer 1. januar 2026.", "Når du sammenligner: samme spørsmål til begge, både likheter og forskjeller, og pass på ord som ser like ut."] }
]; }];
}
