/* Samfunnsfag 7, kapittel 8: Undersøk selv. Avisene, undersøkelsen og avstemningen i Grenfoss er funnet på. Løsningen på den tomme spikeren står bare her. */
{
const H = BOKER["samfunn-7"].h;
// Undersøkelsen steg for steg, som en jernbanelinje
const linja = () => { const S = ["Spørsmål", "Metode", "Svar", "Mønster", "Konklusjon", "Vis fram"], T = ["Kan det undersøkes?", "Passer den?", "Hvem spurte vi?", "Hva går igjen?", "Hvor sikkert er det?", "For hvem?"]; return F.svg(560, 250, `<path d="M70 62H490a34 34 0 0 1 34 34v32a34 34 0 0 1 -34 34H70" fill="none" stroke="${FARGE.rod}" stroke-width="8"/>` + S.map((n, i) => { const x = i < 3 ? 90 + i * 180 : 450 - (i - 3) * 180, y = i < 3 ? 62 : 162; return `<circle cx="${x}" cy="${y}" r="17" fill="var(--kort)" stroke="var(--ink)" stroke-width="3.5"/>` + F.tx(x, y + 6, i + 1, { s: 17 }) + F.tx(x, y - 28, n, { s: 17 }) + F.tx(x, y + 39, T[i], { s: 13.5, v: 500 }); }).join("") + `<path d="M70 150v24" stroke="var(--ink)" stroke-width="5"/>` + F.tx(280, 236, "Går noe galt, kan du alltid reise tilbake til en tidligere stasjon.", { s: 14, v: 600 }), { alt: "Seks stasjoner på en jernbanelinje: spørsmål, metode, svar, mønster, konklusjon og vis fram.", maks: 540 }); };
const SPOR = [["Spor", "Kapittel"], ["Under den tomme spikeren har det aldri hengt noe.", "1"], ["Spikrene henger i rekkefølge. Den tomme er nummer fem.", "3"], ["Judith var borte da politiet kom 26. november 1942. Hun står ikke på listene.", "4"], ["Kasse 417 og melkespannene er skrevet opp med en annen håndskrift.", "4"], ["Symaskinen til Samuel er hel.", "4"], ["Kasse 417 kom aldri fram til Vardmoen. Melkespannene gjorde det.", "5"], ["I 1942 var Birgit 18 år og bodde på stasjonen.", "5"], ["Birgit veide Lan: «31. Det har jeg skrevet før.»", "6"], ["Julekort fra Sverige: «Takk for turen. 417.»", "7"]];

BOKER["samfunn-7"].mer = [...(BOKER["samfunn-7"].mer || []), () => [

/* ==================== 8 UNDERSØK SELV ==================== */
{
  navn: "Undersøk selv",
  f: linja(),
  laer: ["Sammenligne kilder om samme sak og se hvordan de prøver å påvirke", "Skille fakta, meninger og reklame i en nyhetssak og presentere saken for andre", "Gjennomføre en undersøkelse med et godt spørsmål, riktig metode og en ærlig konklusjon", "Sette sammen mange kilder til et svar, og si hvor sikkert svaret er"],
  inn: [
    `Tirsdag 1. desember. Det er ni dager til kommunestyret stemmer. På bordet i billettluka ligger to aviser, en bunke spørreskjemaer og åtte billetter.

    «Vi har tre jobber», sier Tollef. «Finne ut hva folk får vite om saken. Finne ut hva ungdommene vil. Og finne den niende reisen.»

    «I den rekkefølgen?» spør Hamza skuffet.

    «I den rekkefølgen», sier Tollef.`
  ],
  del: [
  /* ---------- 8A ---------- */
  { navn: "To aviser, én sak", ferd: ["sf7-kilder"], km: "KM14686 KM14687", inn: [
    { rad: [{ f: F.kilde("Ungdomsrådet i Grenfoss krever 14 millioner av kommunens penger til en råtten stasjon. Samtidig mangler sykehjemmet folk. Naboer frykter bråk og hærverk. «Hvem skal betale?» spør en oppgitt pensjonist.", { slag: "avis", tittel: "Vil bruke millioner på falleferdig rønne", hvem: "Grenfoss Blad", naar: "30. november 2026", tenkt: true }) }, { f: F.kilde("Fire engasjerte ungdommer kjemper for å redde byens hjerte. Den vakre stasjonen fra 1892 kan bli møteplass for hundrevis av unge. «Endelig skjer det noe her», sier en strålende elev på niende trinn.", { slag: "nett", adresse: "grenfossnaa.example", tittel: "Kjemper for drømmen", hvem: "Grenfoss Nå", naar: "30. november 2026", tenkt: true }) }], t: "Samme mandag, samme sak. Hvilken har rett?" },
    `Begge. Ingen av dem har skrevet noe som er usant. Forslaget koster 14 millioner. Huset er råttent noen steder, og det er vakkert. Sykehjemmet mangler folk. En pensjonist er oppgitt, og en niendeklassing er glad. Likevel får du to helt ulike bilder.

    ### Vinkling
    En journalist kan aldri ta med alt. Hun velger hvem hun ringer til, hva som står i overskriften, og hvilket bilde som blir brukt. Det heter **vinkling**, og det er ikke juks. Men du må vite at det skjer. Se etter tre ting:
    - **Ladde ord.** «Rønne» og «krever» får deg til å bli irritert. «Kjemper» og «byens hjerte» får deg til å heie. Nøytrale ord ville ha vært «huset» og «foreslår».
    - **Hvem som får snakke.** Den ene avisen har bare spurt en som er mot, og den andre bare en som er for.
    - **Det som mangler.** Ingen av dem nevner at en kafé vil være med og betale. Heller ikke at det koster 300 000 kroner i året å gjøre ingenting.`,
    { eks: "Hamza skriver om begge sakene til én nøytral notis. Slik gjør han det:", los: ["*Samle det begge er enige om:* 14 millioner, stasjon fra 1892, forslag fra ungdomsrådet.", "*Bytt ladde ord:* «rønne» → «huset, som trenger nytt tak». «Kjemper for» → «foreslår».", "*La begge sider få snakke:* én setning fra hver.", "*Legg til det som manglet:* de tre forslagene og hva som skjer 10. desember.", "*Resultat:* «Kommunestyret skal 10. desember avgjøre hva som skal skje med Grenfoss stasjon. Ungdomsrådet foreslår ungdomshus og museum, som vil koste 14 millioner kroner. Andre forslag er å rive huset og bygge leiligheter, eller å selge det. Noen er bekymret for prisen, og andre mener at byen mangler et sted for ungdom.»"] },
    `### Fakta, mening eller reklame?
    Lenger ned i den samme avisen står det en stor sak: «Derfor bør gamle hus bli hotell». Den har bilder, overskrift og sitater, akkurat som en nyhet. Øverst, med bitte små bokstaver, står det *Annonsørinnhold*. Den er betalt av hotellkjeden som vil kjøpe stasjonen.`,
    { tab: [["Slag", "Eksempel", "Spør"], ["**Fakta** kan sjekkes", "«Huset ble bygd i 1892.» Står i nyheter og fagbøker.", "Stemmer det?"], ["**Mening** kan diskuteres", "«Huset er byens stolthet.» Står i leserbrev og ledere.", "Er grunnen god?"], ["**Reklame** skal selge", "«Bo på vårt nye hotell!» Står i annonser og sponsede innlegg.", "Hvem tjener på det?"]], t: "En lang tekst kan ha alle tre. **Leder** i en avis er en tekst der avisen selv sier hva den mener. **Sponset innhold** er reklame som er laget for å ligne på noe annet, og det skal være merket." },
    `Noen ganger brukes kilder med vilje for å styre hva et helt folk tror. Det kalles **propaganda**. Den sensurerte avisen du leste i kapittel 4, var en del av nazistenes propaganda. Propaganda bruker sterke følelser, enkle fiender og gjentakelser, og den forteller aldri at den kan ta feil. Det siste er et godt kjennetegn: Ærlige kilder sier også hva de *ikke* vet.`,
    { feil: "«Denne kilden er god, for den sier det jeg har ment hele tiden.»", rett: "Da må du være ekstra nøye. Vi sjekker det vi er uenige i, og svelger det vi er enige i. Prøv motsatt: Let etter den beste kilden som er uenig med deg." },
    `### Slik presenterer du en nyhetssak
    1. **Velg** en sak som er ny, og som angår flere enn deg.
    2. **Finn minst to kilder** med ulik avsender.
    3. **Fortell fakta først:** hvem, hva, hvor, når og hvorfor.
    4. **Vis uenigheten:** Hva mener de ulike sidene, og hvordan begrunner de det?
    5. **Avslør vinklingen:** Hvilke ord, bilder og stemmer har kildene valgt?
    6. **Avslutt** med hva som ikke er kjent ennå, og med hva du selv mener. Si tydelig at det er din mening.`,
    { regel: "Hvem har laget det? Hva vil de? Hvordan vet de det? Hva sier andre? Og hva mangler?", navn: "Fem spørsmål til en kilde" }
  ], oppg: [
    { grad: 1, sp: "Fakta, mening eller reklame? a) «Toget gikk siste gang 27. mai 1989.» b) «Det var en tragedie at linja ble lagt ned.» c) «Bestill bord i dag og få gratis dessert!» d) «Rådhuset er stygt.»", svar: "a) fakta, b) mening, c) reklame, d) mening" },
    { grad: 2, sp: "Bytt de ladde ordene med nøytrale. a) «Bråkete ungdomsgjeng tok over torget.» b) «Kommunen raserer skolen.» c) «Heltemodig ordfører redder svømmehallen.»", linjer: 4, svar: "For eksempel: a) «En gruppe ungdommer samlet seg på torget.» b) «Kommunen vil kutte i pengene til skolen.» c) «Ordføreren foreslår å holde svømmehallen åpen.»" },
    { grad: 3, sp: "Et hotell betaler for en undersøkelse som viser at 78 prosent «er positive til nytt liv på stasjonen». Kan hotellet bruke tallet til å si at folk vil ha hotell? Forklar.", linjer: 4, svar: "Nei. «Nytt liv» kan bety hva som helst, også ungdomshus og museum. Spørsmålet var ikke om hotell. Dessuten er det hotellet som har betalt, så jeg vil vite hvem som ble spurt, og hvor mange. Jeg ville ha lett etter en undersøkelse fra noen som ikke tjener på svaret." },
    { grad: 4, sp: "Finn to nyhetssaker om det samme fra ulike aviser i dag. Lag en tabell med overskrift, hvem som får snakke, ladde ord og hva som mangler. Skriv tre setninger om forskjellen.", linjer: 9, svar: "Sjekk tabellen: Har du med hele overskriften fra begge? Har du talt hvor mange som får uttale seg for og mot? Har du funnet minst ett ladd ord eller begrunnet at det ikke er noen? Et godt svar sier også om forskjellene endrer hva leseren tror, og ikke bare at de finnes." },
    { grad: 5, sp: "Grenfoss Blad får klager og svarer: «Alt vi skrev, var sant.» Er det et godt nok svar? Bør aviser ha plikt til å vise begge sider i hver eneste sak? Drøft.", linjer: 8, svar: "For eksempel: Det er ikke godt nok, for man kan villede med sanne opplysninger når man utelater de viktigste. Men å kreve to sider i hver sak kan også bli galt. Hvis 99 forskere sier én ting og én sier noe annet, blir bildet skjevt når begge får like mye plass. Jeg mener at avisen bør rette opp når noe viktig mangler, la den som blir kritisert, svare, og holde meninger på egne sider." }
  ] },
  /* ---------- 8B ---------- */
  { navn: "214 svar", ferd: ["sf7-presenter"], km: "KM14681 KM14687", antall: [2, 2, 2, 0, 2], inn: [
    `Farah fikk viljen sin. Ungdomsrådet har spurt ungdommene i kommunen. Figuren først i kapitlet viser de seks stasjonene de måtte innom. Følg med på hva som gikk galt underveis, for det gjør det alltid.

    ### 1. Et spørsmål som går an å undersøke
    Det første forslaget var «Bør stasjonen bli ungdomshus?» Det er for stort, for ordet «bør» kan ingen telling svare på. Det andre var «Vil ikke du også ha et kult sted å være?» Det er et **ledende spørsmål**, for det forteller hva du skal svare. Til slutt ble det: *Hvor ofte ville ungdom mellom 10 og 18 år i Grenfoss ha brukt stasjonen, og til hva?* Det er tydelig, og det kan telles.

    ### 2. Metoden må passe`,
    { tab: [["Jeg vil vite …", "Metode"], ["hvor mange eller hvor ofte", "spørreskjema eller telling"], ["hvorfor, og hvordan det føles", "intervju"], ["hva folk faktisk gjør", "observasjon"], ["hvordan det var før", "gamle kilder, arkiv"]], t: "Ungdomsrådet brukte to metoder: spørreskjema til alle og intervju med åtte ungdommer og fire naboer. Når to metoder gir samme svar, blir konklusjonen sterkere." },
    `### 3. Hvem spør vi?
    De som blir spurt, heter **utvalget**. I Grenfoss er det 380 ungdommer i den riktige alderen. Skjemaet ble delt ut på alle skolene, og 214 svarte. Det er 56 prosent. Hvem svarte *ikke*? Kanskje de som ikke bryr seg om stasjonen. Da kan resultatet bli for positivt. Noe slikt, som kan ha gjort svaret galt, heter en **feilkilde**.

    Tenk også på **personvern**. Ingen skulle skrive navn, og svarene fra de fire åttendeklassingene på den minste skolen ble slått sammen med niende, så ingen kunne gjettes. Er skjemaet digitalt og ber om navn eller andre personlige opplysninger, må de voksne spørres først.

    ### 4. Se etter mønster
    Svarene ble lagt i et **regneark**. Hver rad er én person, og hver kolonne er ett spørsmål. Så kan du be regnearket telle, regne ut prosent og lage diagram.`,
    { rad: [{ f: F.soyler([["Hver uke", 96, "bla"], ["Noen ganger\ni måneden", 61, "bla"], ["Sjelden", 38, "bla"], ["Aldri", 19, "bla"]], { over: true, steg: 25, d: -1 }), t: "Hvor ofte ville du ha brukt stasjonen? (214 svar)" }, { f: F.soyler([["Være uten\nå kjøpe noe", 132, "gronn"], ["Musikk og\nverksted", 88, "gronn"], ["Kafé", 81, "gronn"], ["Lekser", 47, "gronn"]], { over: true, steg: 25, d: -1 }), t: "Hva er viktigst? (Hver person kunne velge to.)" }] },
    { eks: "Tomine skriver at «halvparten av all ungdom i Grenfoss vil bruke stasjonen hver uke». Hva må rettes?", los: ["*Regn:* 96 : 214 = 0,449, altså 45 prosent. «Nesten halvparten» er riktigere.", "*Hvem?* 45 prosent *av dem som svarte*, ikke av all ungdom. Hvis ingen av de 166 andre ville ha kommet, er det 96 av 380, og det er 25 prosent.", "*Vil og ville:* Folk svarer ofte at de vil gjøre mer enn de faktisk gjør.", "*Ny setning:* «Av de 214 som svarte, sier 45 prosent at de ville ha brukt stasjonen hver uke. Vi vet ikke hva resten mener, men det er minst 96 ungdommer.»"] },
    `### 5. Si hvor sikkert det er
    **Konklusjonen** kan ikke si mer enn tallene. Ungdomsrådet skrev: *Mange ungdommer mangler et sted å være der de ikke må kjøpe noe. Det var viktigst for 132 av 214. En kafé er også ønsket, men ikke i stedet. Naboene er mest redde for støy etter klokka 22. Vi vet ikke hvor mange som faktisk ville ha kommet.*

    Legg merke til den siste setningen. Den gjør ikke rapporten svakere. Den gjør at folk stoler på resten.

    ### 6. Vis det fram
    Skal du presentere for politikere, klassen eller besteforeldre? Det avgjør hva du tar med. Noen råd som alltid virker:
    - Begynn med det viktigste funnet, ikke med hvordan dere fikk ideen.
    - Ett diagram per bilde. Skriv hva det viser, ikke bare hva det handler om: «Nesten halvparten ville ha kommet hver uke».
    - Få ord på skjermen. Se på dem du snakker til.
    - Fortell om én person bak tallene. Ett eksempel huskes lenger enn ti prosenttall.
    - Oppgi kilder, og øv høyt to ganger med klokke.`,
    { tenk: "I diagrammet over hva som er viktigst, er summen 348, men det var bare 214 som svarte. Er det en feil?", svar: "Nei. Hver person kunne velge to ting, så det kunne ha blitt opptil 428 svar. Men det må stå tydelig ved diagrammet, ellers tror folk at noen har regnet feil." },
    { gjor: "Gjør din egen undersøkelse i liten skala. 1) Lag ett spørsmål om noe på skolen eller i nabolaget som kan telles. 2) Prøv det på to personer først. Misforsto de noe? Rett det. 3) Spør minst 15. 4) Legg svarene i et regneark, og lag ett diagram. 5) Skriv konklusjonen i to setninger og én feilkilde. 6) Vis den fram for noen som kan gjøre noe med saken.", navn: "Seks stasjoner på en uke" },
    { regel: "Et godt spørsmål kan undersøkes. Et godt utvalg ligner på dem det gjelder. En god konklusjon sier også hva vi ikke vet.", navn: "Tre kjennetegn" }
  ], oppg: [
    { grad: 1, sp: "Hvilken metode passer best? Velg mellom spørreskjema, intervju, observasjon og gamle kilder. a) Hvor mange biler kjører for fort forbi skolen? b) Hvorfor sluttet bestemor på skolen da hun var 14? c) Hvor mange i 7. trinn har egen nøkkel hjemme? d) Hva kostet brød i 1950?", svar: "a) observasjon (telling), b) intervju, c) spørreskjema, d) gamle kilder" },
    { grad: 2, sp: "Bruk diagrammet som viser hvor ofte ungdommene ville ha brukt stasjonen. a) Hvor mange ville ha brukt stasjonen hver uke eller noen ganger i måneden? b) Omtrent hvor stor del er det av dem som svarte? c) Hvor mange svarte «Aldri»?", svar: "a) 96 + 61 = 157. b) 157 av 214 er omtrent 73 prosent, altså nesten tre av fire. c) 19." },
    { grad: 3, sp: "Rett opp spørsmålene så de kan brukes i et spørreskjema. a) «Er du ikke enig i at skolematen er dårlig?» b) «Trener du mye?» c) «Liker du matte og gym?»", linjer: 4, svar: "For eksempel: a) «Hva synes du om skolematen? Svært god, god, dårlig, svært dårlig» (ikke ledende). b) «Hvor mange dager i uka trener du så du blir svett?» («mye» er uklart). c) Del i to: «Hvor godt liker du matte?» og «Hvor godt liker du gym?»" },
    { grad: 4, sp: "En gruppe spurte 20 på fotballtreningen om kommunen trenger ny kunstgressbane. 19 sa ja. De konkluderte med at 95 prosent av innbyggerne vil ha ny bane. Finn minst to feil, og foreslå hvordan de burde ha gjort det.", linjer: 6, svar: "Utvalget er skjevt: De som spiller fotball, vil oftere ha bane. De har spurt bare 20, og de sier noe om alle innbyggere uten å ha spurt andre. De kunne ha trukket ut folk i ulike aldre fra hele kommunen, nevnt hva banen koster, og skrevet: «19 av 20 spillere vil ha ny bane.»" },
    { grad: 5, sp: "Lag en plan for en undersøkelse om noe som gjelder ungdom i kommunen din. Ta med spørsmål, metode, utvalg, personvern, to mulige feilkilder, hvilket digitalt verktøy du vil bruke, og hvem du vil vise resultatet til.", linjer: 10, svar: "For eksempel: Spørsmål: Hvor trygge føler elever på 5.–7. trinn seg på vei til skolen når det er mørkt? Metode: spørreskjema og en tur langs veien der jeg teller lyktestolper. Utvalg: alle på tre skoler. Personvern: ingen navn, bare trinn. Feilkilder: De som blir kjørt, svarer kanskje «trygg». Været den dagen kan påvirke svaret. Verktøy: regneark med diagram og et kart med merker. Viser det til: ungdomsrådet og dem som har ansvar for veiene i kommunen." }
  ] },
  /* ---------- 8C ---------- */
  { navn: "Den tomme spikeren", km: "KM14681 KM14686 KM14697 KM14682", inn: [
    `Onsdag 2. desember har de spredt alt utover gulvet i billettluka: protokollene, billettene, notatboka til Tomine. Haldis sitter på en krakk ved vekta. Ute har det begynt å snø.

    Prøv selv før du leser videre. Du har de samme papirene som dem.`,
    { tab: SPOR, t: "Ni spor. Hvilke av dem hører sammen? Hva kan den niende reisen ha vært?" },
    { linjer: 4 },
    { tenk: "Hva er forskjellen på et spor, en teori og et bevis?", svar: "Et spor er en opplysning som peker i en retning. En teori er en forklaring som får mange spor til å passe sammen. Et bevis er noe som gjør at andre forklaringer faller bort. Har du bare spor, må du si «trolig»." },
    `### Teorien
    «Si det», sier Tollef til Tomine og Hamza.

    Det er Hamza som gjør det. «Det var aldri noen kasse med symaskindeler. Kasse 417 var Judith.»

    Det blir helt stille i luka.

    «Hun veide 31 kilo», sier Tomine. «Birgit skrev henne opp som gods.»

    Haldis har tatt av seg brillene. «Og jeg som var så sikker på at noen ville redde symaskinen», sier hun lavt.

    Farah er den som spør, for det er slik hun er: «Kan vi vite det sikkert?»`,
    `### Beviset
    Nordmenn som flyktet til Sverige under krigen, ble registrert på et mottak som het Kjesäter. Listene er bevart. Haldis vet hvem hun skal ringe til. Dagen etter får de en kopi av én linje: *Pike, 9 år, uten foresatte. Kom over grensen ved Vardmoen 28. november 1942. Fornavn Judith.* Bak står navnet på familien i Östersund som tok imot henne.

    Mandag 7. desember, etter seks telefoner til Sverige, ringer det i billettluka. Det er mobilen til Gunnar. Stemmen er gammel og tydelig og snakker et norsk som ingen har brukt på lenge.

    Samme kveld kommer det et brev på e-post. Barnebarnet hennes har skannet det.`,
    { f: F.kilde("Kjære alle fire,\n\nJeg er 93 år nå. Jeg har ventet på at noen skulle spørre.\n\nKvelden den 25. november fikk stasjonen beskjed om å holde to plasser på morgentoget til Oslo, en voksen og et barn. Birgit skjønte hvem barnet var. Hun gikk til Klara og hentet meg i mørket. Jeg lå to netter bak ullsekkene i godshuset.\n\nSå veide hun meg. «Alt som er i godsvognen, må stå i boken», sa hun. «Og tallene må stemme hvis noen teller.» Hun skrev symaskindeler. «For da er det nesten sant», sa hun. «Du er det som er igjen av skredderen.»", { slag: "brev", naar: "side 1", tenkt: true }) },
    { f: F.kilde("Jeg spurte om jeg ikke måtte ha billett. Hun sa: «Nei. For du reiser ikke. Husk det.»\n\nJeg satt bak melkespannene i nesten to timer. På Vardmoen åpnet konduktøren døren. Han het Birger. Han løftet ut spannene og så rett på meg. Så sa han høyt, til ingen: «Det var alt.» En mann jeg aldri fikk vite navnet på, bar meg den siste biten til Sverige.\n\nMerkelappen med 417 ligger foran meg mens jeg skriver.\n\nJudith", { slag: "brev", naar: "side 2, Östersund 7. desember 2026", tenkt: true }) },
    `En måned før må Birgit ha plukket opp billetten til Samuel fra perrongen. Den var nok den første hun tok vare på.

    Stasjonsmester Bjarne må ha sett linjen i protokollen. Han hadde kontrollert den hver kveld i elleve år. Han skrev ingenting om den, og han spurte ikke datteren om noe. Slik trengs det ofte flere for å redde én: en som handler, en som hjelper, og en som lar være å spørre.

    Ikke gjør dette til en koselig historie. De fleste som ble hentet den natta, hadde ingen som lå et skritt foran. Faren til Judith ble drept i Auschwitz. Og byen fikk aldri vite hva Birgit hadde gjort, for hun sa det aldri. Hun begynte bare å spørre folk hvorfor de reiste, og ta vare på billettene deres, resten av livet.

    ### Ni reiser
    «Ni reiser. Åtte med billett.» Nå kan de fylle ut hele tavla:`,
    { tab: [["Hvem", "Når", "Hvorfor"], ["Olava", "1893", "For å få et liv"], ["Lisbet", "1917", "For å stå sammen med andre"], ["Peder", "1931", "Kom hjem fra arbeid"], ["Samuel", "1942", "For å redde datteren. Han ble stoppet."], ["**Judith**", "1942", "For å overleve. Uten billett."], ["Gerd", "1962", "For å finne ut noe"], ["Steinar", "1979", "For å være seg selv"], ["Lan", "1981", "For å være trygg"], ["7B", "1988", "For å bli hørt"]], t: "Samuel kom aldri av gårde, men Birgit regnet reisen hans med. Kjenner du igjen skyvkreftene og trekkreftene fra kapittel 3?" },
    { snakk: "Birgit løy i en offentlig protokoll. Birger løy om hva som var i vogna. Klara skjulte et barn. Alle tre brøt loven. Hva sier det om lover, regler og samvittighet? Når bør man gjøre som dem, og hvordan kan man vite det?" },
    `### 10. desember
    Den dagen Verdenserklæringen om menneskerettigheter fyller 78 år, møtes kommunestyret. Publikum må stå langs veggene. Tre forslag ligger på bordet:`,
    { tab: [["Forslag", "Godt med det", "Vanskelig med det"], ["Rive og bygge tolv leiligheter", "Gir penger og boliger", "Huset er borte for alltid"], ["Selge til hotellkjeden", "Noen andre betaler, og det blir nye jobber", "Byen bestemmer ikke lenger over huset"], ["Ungdomshus og museum", "Et sted å være, og historien blir fortalt", "14 millioner som ikke går til noe annet"]], t: "Folk som ville det beste for Grenfoss, var for hvert av dem." },
    `Tollef har tre minutter. Han viser ett diagram og leser én setning fra brevet. Så sier han: «Vi vet at det koster. Derfor har vi snakket med kafeen, med dem som vil bygge, og med naboene.»

    Debatten varer i to timer. En representant spør hva hun skal si til dem som venter på plass på sykehjemmet. Det er et godt spørsmål, og ingen har et helt godt svar. Til slutt legger to partier som sjelden er enige om noe, fram et kompromiss. Kafeen leier første etasje og betaler for det. Ungdomshuset kommer i godshuset og stenger klokka 22. Billettluka blir et lite museum. Leilighetene bygges på den gamle godstomta, og pengene fra salget betaler halvparten av arbeidet. Hotellet får nei.

    Femten stemmer for. Tolv stemmer mot. Ingen har fått alt. Slik ser demokrati som regel ut.`,
    { f: H.tavle({ aar: true, nr: true, maks: 460 }), t: "Tavla slik den henger i dag. Nummer fem er den samme som før." },
    `Hamza vil lage en billett til den niende spikeren. Han har alt funnet pappen. Tomine ringer til Östersund for å spørre.

    «La den være tom», sier Judith. «Det er den som får folk til å spørre.»`,
    { visste: "Judith, Birgit og Grenfoss er funnet på. Men barn ble virkelig fraktet i sikkerhet i lastebiler, under presenninger og i vogner. Over tusen jøder kom seg til Sverige fordi drosjesjåfører, leger, bønder, jernbanefolk og naboer våget. De fleste av dem fortalte lite om det etterpå, og mange navn er ukjente.", navn: "Hva er sant?" },
    { regel: "Samfunnsfag handler ikke om å vite alt om verden. Det handler om å spørre hvorfor, finne ut hvem som sier hva, se saken fra flere sider og så gjøre noe med det.", navn: "Det viktigste i boka" },
    `### Til deg som snart er ferdig med barneskolen
    Etter sommeren begynner du på ungdomsskolen. Der får du flere kriger, flere land og vanskeligere ord. Men verktøyene er de samme som du har brukt her: spør, sjekk, sammenlign, begrunn. Ta dem med i kofferten.`
  ], oppg: [
    { grad: 1, sp: "Hvem var det? a) Hun skrev «symaskindeler» i protokollen. b) Han sa «Det var alt» på Vardmoen. c) Hun tok Judith til seg den dagen faren ble arrestert. d) Han kontrollerte protokollen, men sa ingenting.", svar: "a) Birgit, b) Birger, c) Klara, d) Bjarne" },
    { grad: 2, sp: "Velg fire av de ni sporene. Skriv hva hvert av dem betydde, nå som du vet svaret.", linjer: 6, svar: "For eksempel: Symaskinen var hel: Det fantes aldri noen kasse med deler. 417 kom ikke fram: Birger sa «Det var alt», så ingen skrev opp noen kasse på Vardmoen. Håndskriften: Birgit hadde skrevet det, ikke faren. Julekortene: Judith takket for at hun ble reddet." },
    { grad: 3, sp: "Hvilken rolle hadde Birgit, Birger, Bjarne og Klara, hvis du bruker tabellen med fem roller i kapittel 4? Var noen av dem i tvil, tror du?", linjer: 5, svar: "Alle fire var hjelpere, men på ulike måter. Birgit og Klara handlet selv. Birger måtte bestemme seg på et øyeblikk. Bjarne så ut som en tilskuer, men det at han tidde, var en hjelp. Trolig var alle redde. Det var farlig, og de kunne ikke vite hvordan det gikk." },
    { grad: 4, sp: "Hvor sikkert er det at kasse 417 var Judith? Skriv et avsnitt der du går fra spor til teori til bevis. Hva ville du ha konkludert med hvis brevet aldri hadde kommet?", linjer: 5, svar: "For eksempel: Sporene var vekten, håndskriften, den hele symaskinen og at kassen forsvant. Teorien var at Judith ble sendt som gods. Lista fra Sverige viste at en jente på ni år ved navn Judith kom over ved Vardmoen dagen etter. Da er det svært sannsynlig. Brevet og merkelappen gjorde det sikkert. Uten brevet ville jeg ha skrevet «nesten helt sikkert», for lista alene forteller ikke at hun kom med toget." },
    { grad: 4, sp: "Hvordan har møter mellom mennesker endret noe i denne boka? Velg to av reisene, og forklar hva som ble annerledes for dem som reiste, og for dem de møtte.", linjer: 4, svar: "For eksempel: Lisbet møtte samer fra to land i Trondheim, og de oppdaget at de hadde de samme problemene. Det førte til felles krav og på lang sikt til Sametinget. Lan møtte Birgit, Edel og de andre i Grenfoss. Lan lærte språket og ble leder på sykehjemmet, og byen fikk en ny del av historien sin." },
    { grad: 5, sp: "Lag din egen tavle. Finn tre til fem personer i familien, nabolaget eller historien som har gjort en viktig reise. Intervju dem, eller finn kilder. Lag en billett til hver med fra, til og år, og skriv to ord på baksiden. Vis fram tavla, fortell hvorfor de reiste, og si hva du er usikker på. Bruk linjene til å planlegge.", linjer: 7, svar: "Sjekk arbeidet: Har alle sagt ja til å være med? Har du brukt minst to slags kilder? Forklarer du hvorfor de reiste, med skyv og trekk? Viser du sammenhengen med noe større, som krig, arbeid eller en ny lov? Har du skrevet hva du ikke vet? Har du latt en spiker være tom for en reise ingen kjenner?" }
  ] }
  ],
  sam: ["Kilder om samme sak kan gi ulike bilder uten at noen lyver. Se etter vinkling, ladde ord, hvem som får snakke, og hva som mangler.", "Fakta kan sjekkes, meninger kan diskuteres, og reklame skal selge. Sponset innhold skal være merket.", "En undersøkelse går fra spørsmål til metode, svar, mønster, konklusjon og presentasjon.", "Utvalget bør ligne på dem det gjelder. En feilkilde er noe som kan ha gjort resultatet galt.", "Et spor peker i en retning, en teori forklarer flere spor, og et bevis utelukker andre forklaringer. Si alltid hvor sikker du er.", "I et demokrati får sjelden noen alt de ber om. Et kompromiss er en løsning flere kan leve med."]
}
]];
}
