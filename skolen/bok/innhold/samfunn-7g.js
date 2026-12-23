/* Samfunnsfag 7, kapittel 7: Du og de andre. Alarmtelefonen 116 111, straffeloven, markedsføringsloven, Medietilsynet 2026. */
{
const H = BOKER["samfunn-7"].h;
// Kofferten: det du fikk, det du valgte, og det du oppdager
const koffert = () => { const merke = (x, y, b, t, f, r) => `<g transform="rotate(${r} ${x + b / 2} ${y + 15})"><rect x="${x}" y="${y}" width="${b}" height="31" rx="6" fill="${FARGE[f]}" stroke="var(--ink)" stroke-width="2"/><text x="${x + b / 2}" y="${y + 21}" font-size="15" font-weight="700" text-anchor="middle" fill="#1d1a2f">${t}</text></g>`;
  return F.svg(540, 290, `<path d="M220 40V22a10 10 0 0 1 10 -10H310a10 10 0 0 1 10 10V40" fill="none" stroke="var(--ink)" stroke-width="7"/><rect x="16" y="40" width="508" height="214" rx="20" fill="${FARGE.brun}" opacity=".28"/><rect x="16" y="40" width="508" height="214" rx="20" fill="none" stroke="var(--ink)" stroke-width="3.5"/><path d="M186 42V252M354 42V252" stroke="var(--ink)" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>` + F.tx(101, 68, "Fikk jeg", { s: 17 }) + F.tx(270, 68, "Valgte jeg", { s: 17 }) + F.tx(439, 68, "Oppdager jeg", { s: 17 }) + merke(46, 86, 100, "familien", "gul", -3) + merke(36, 130, 118, "morsmålet", "gul", 2) + merke(42, 174, 116, "øyenfargen", "gul", -2) + merke(34, 214, 130, "der jeg vokste", "gul", 0) + merke(214, 92, 108, "musikken", "gronn", 3) + merke(212, 138, 116, "klesstilen", "gronn", -2) + merke(206, 186, 128, "korps, sjakk …", "gronn", 2) + merke(376, 88, 126, "hva jeg tror på", "bla", -2) + merke(382, 134, 112, "hvem jeg", "bla", 2) + merke(370, 166, 138, "blir forelsket i", "bla", 2) + merke(376, 212, 126, "hva jeg er god i", "bla", -1) + F.tx(270, 279, "Kofferten blir pakket om hele livet.", { s: 15, v: 600 }), { alt: "En koffert med tre rom. Fikk jeg: familien, morsmålet, øyenfargen, der jeg vokste opp. Valgte jeg: musikken, klesstilen, korps, sjakk. Oppdager jeg: hva jeg tror på, hvem jeg blir forelsket i, hva jeg er god i.", maks: 520 }); };
// To telefoner, samme app, samme morgen
const telefoner = () => { const tlf = (x, navn, L) => `<rect x="${x}" y="34" width="216" height="258" rx="24" fill="var(--kort)" stroke="var(--ink)" stroke-width="4"/>` + F.tx(x + 108, 22, navn, { s: 17 }) + L.map(([t, u, f], i) => `<rect x="${x + 14}" y="${50 + i * 58}" width="188" height="50" rx="8" fill="${FARGE[f]}" opacity=".85" stroke="var(--ink)" stroke-width="1.5"/><text x="${x + 24}" y="${71 + i * 58}" font-size="15" font-weight="700" fill="#1d1a2f">${t}</text><text x="${x + 24}" y="${90 + i * 58}" font-size="12.5" font-weight="600" fill="#1d1a2f">${u}</text>`).join("");
  return F.svg(500, 300, tlf(8, "Tollef", [["Gutt løfter 140 kg", "2 mill. visninger", "oransje"], ["Få store armer nå", "annonse, proteinpulver", "gul"], ["Hytte på hjul", "880 000 visninger", "gronn"], ["«Du er lat hvis du …»", "1,1 mill. visninger", "oransje"]]) + tlf(276, "Hamza", [["Katt mot agurk", "6 mill. visninger", "bla"], ["Mål fra midtbanen", "430 000 visninger", "bla"], ["Nytt antrekk i spillet", "annonse, 79 kr", "gul"], ["Hund kjører buss", "laget med KI", "lilla"]]), { alt: "To telefoner viser samme app samme morgen. Tollef får trening og kropp. Hamza får katter, fotball og spill.", maks: 480 }); };

BOKER["samfunn-7"].mer = [...(BOKER["samfunn-7"].mer || []), () => [

/* ==================== 7 DU OG DE ANDRE ==================== */
{
  navn: "Du og de andre",
  f: koffert(),
  laer: ["Forklare hva identitet er, og snakke med respekt om at mennesker er ulike", "Forklare hva samtykke er, kjenne igjen grenser og vite hva du kan gjøre når en grense er brutt", "Forklare hvordan algoritmer og reklame påvirker hva du ser, kjøper og tenker om deg selv", "Drøfte hva det vil si å bruke dømmekraft på nettet"],
  inn: [
    { rad: [{ f: H.billett({ fra: "Grenfoss", til: "Oslo Ø", dato: "3. SEP. 1979", nr: "2471", slag: "2. klasse" }) }, { f: H.bak("Steinar", "Vekk") }], t: "Billett nummer sju på tavla. Oslo Ø var hovedstasjonen for tog mot nord og øst før Oslo S åpnet i 1980." },
    `Det finnes bare ett ord bak på den: «Vekk».

    Steinar åpner døra før de rekker å banke på. Han er 66 år, har forkle på seg og baker julekaker med mannen sin. «Jeg hadde ettermiddagsjobb på stasjonen fra jeg var femten», sier han. «Bar kofferter og feide. Da jeg var nitten, tok jeg toget til Oslo og ble der i tretti år. Birgit var den eneste i Grenfoss som visste hvorfor.»`
  ],
  del: [
  /* ---------- 7A ---------- */
  { navn: "Kofferten til Steinar", ferd: ["sf7-identitet"], km: "KM14694 KM14683", inn: [
    `### Hvem er du?
    **Identitet** er svaret på spørsmålet «Hvem er jeg?». Den består av mange deler. Tegningen øverst i kapitlet viser dem som en koffert med tre rom. Noe *fikk* du uten å bli spurt. Noe har du *valgt*. Og noe *oppdager* du etter hvert, enten du leter etter det eller ikke.

    Ingen har akkurat den samme kofferten som deg. Og den blir pakket om. Tenk på hva som var viktig for deg da du var åtte. Er det i kofferten ennå?`,
    `### Det Steinar oppdaget
    Steinar spilte trombone, likte å mekke moped og var god i tysk. Da han var 16, skjønte han at han var forelsket i en gutt. «Jeg kjente ikke én eneste person som var slik», sier han. «Ikke i byen, ikke på TV. Fram til 1972 kunne menn bli straffet for å ha sex med menn. Det var bare fire år siden.»

    Her er noen ord det er fint å kunne:
    - **Heterofil:** blir forelsket i det andre kjønnet.
    - **Homofil** og **lesbisk:** blir forelsket i samme kjønn. Lesbisk brukes om kvinner.
    - **Bifil:** kan bli forelsket i flere kjønn.
    - **Trans:** kjenner seg som et annet kjønn enn det som ble registrert da han, hun eller hen ble født.
    - **Kjønnsuttrykk:** hvordan man viser seg med klær, hår og væremåte. Ingen må se ut på en bestemt måte fordi de er gutt eller jente.

    Hvem man blir forelsket i, heter **seksuell orientering** eller legning. Den velger man ikke. Noen kjenner tidlig hva som gjelder for dem, andre sent. Noen blir sjelden eller aldri forelsket. Alt dette er vanlige måter å være menneske på, og det haster ikke for noen å finne ut av det.`,
    { f: F.kilde("Jeg skrev brevet til mor og far seks ganger. I det første sto alt. I det siste sto det bare at jeg hadde fått jobb i Oslo.\n\nDet var sant, det også. Men det var ikke derfor jeg reiste.", { slag: "intervju", hvem: "Steinar", naar: "november 2026", tenkt: true }) },
    `### Å være seg selv og å høre til
    Alle mennesker har to behov på samme tid: å få være seg selv, og å høre til. De fleste har kjent at de drar i hver sin retning. Et godt fellesskap har plass til begge deler. **Gruppepress** er når du må gi slipp på noe av deg selv for å få være med.`,
    { tab: [["Godt fellesskap", "Gruppepress"], ["«Greit, vi sees i morgen.»", "«Hvis du går nå, er du ute.»"], ["Man kan være uenig", "Man ler av den som er uenig"], ["Reglene er like for alle", "Den mest populære bestemmer"], ["Nye blir bedt med", "Nye må bevise noe"]], t: "Samme vennegjeng kan være begge deler på ulike dager." },
    `Steinar fant fellesskapet sitt i Oslo: et kor, en arbeidsplass og etter hvert en mann. Loven endret seg også. I 1981 ble det forbudt å diskriminere noen fordi de er homofile. I 2009 kunne to av samme kjønn gifte seg. Samme år flyttet Steinar hjem. «Jeg var redd for hva folk ville si», forteller han. «Det var ei nabokone som kom med kake. Hun hadde skrevet *Velkommen hjem, begge to* på den.»

    Det er ikke like trygt overalt. I over 60 land er det forbudt å være sammen med en av samme kjønn. Også i Norge opplever mange skeive hets, og noen familier og trossamfunn mener at det er galt. I Norge har alle rett til å tro det de vil. Ingen har rett til å true eller plage noen.`,
    { eks: "Noen i klassen bruker «homo» som skjellsord. Han sier: «Jeg mener jo ikke noe med det.» Hva er problemet?", los: ["*Hvem hører det?* I en klasse på 25 er det trolig noen som er skeive selv eller har en skeiv i familien. De færreste sier det høyt.", "*Hva lærer de av det?* At det å være homofil er noe dårlig. Da blir det vanskeligere å fortelle.", "*Hva betyr det at han ikke mente noe?* At han kan slutte uten å miste noe. Det er lett å finne et annet ord.", "*Hva kan du si?* «Finn på noe bedre» eller «Det der er kjipt for noen her». Du trenger ikke å vite hvem."] },
    { feil: "«Du må bestemme deg for hvem du er.»", rett: "Identiteten kan endre seg gjennom hele livet. Og hva du vil fortelle, når og til hvem, bestemmer du selv. Fortell aldri videre på vegne av noen andre." },
    { regel: "Et spørsmål som hjelper: Kan jeg være meg selv her uten å late som? Og et til: Kan de *andre* være seg selv når jeg er her?", navn: "To spørsmål om fellesskap" }
  ], oppg: [
    { grad: 1, sp: "Hvilket rom i kofferten passer best: fikk, valgte eller oppdager? a) skostørrelsen b) å være med i speideren c) at man er glad i å stå på en scene d) navnet", svar: "a) fikk, b) valgte, c) oppdager, d) fikk (noen velger et nytt navn senere)" },
    { grad: 2, sp: "Fellesskap eller press? a) «Du trenger ikke å hoppe, vi kan heie i stedet.» b) «Alle må ha den samme jakka på fredag.» c) «Ta det bildet, ellers forteller vi det.»", svar: "a) fellesskap, b) press, c) press (det er også en trussel, og da bør en voksen få vite det)" },
    { grad: 3, sp: "Hvorfor skrev Steinar bare «Vekk» på billetten? Skriv det han kunne ha skrevet hvis han hadde våget å bruke tre setninger.", linjer: 4, svar: "For eksempel: Jeg reiser fordi jeg er forelsket i gutter og ikke vet om en eneste til her. Jeg er ikke sint på noen, men jeg klarer ikke å late som mer. En dag vil jeg komme tilbake og være den jeg er." },
    { grad: 4, sp: "Tenk deg at du flytter til en ny skole. Hva kan klassen gjøre den første uka for at du både kan høre til og være deg selv? Hva kan du gjøre?", linjer: 6, svar: "For eksempel: Klassen: ha en fast ledsager de første dagene, fortelle om de uskrevne reglene, spørre hva jeg liker, og la meg få være med på leken uten prøve. Jeg: si ja til å være med på noe, spørre når jeg ikke forstår, og fortelle om én ting jeg er glad i." },
    { grad: 5, sp: "Fellesskap trenger noe felles, ellers er det ikke et fellesskap. Men hvor mye må man ha felles? Drøft med eksempler fra en klasse, et lag og et land.", linjer: 9, svar: "For eksempel: Et lag trenger felles mål og regler, men trenger ikke å like den samme musikken. En klasse må være enig om å slippe hverandre til og ikke plage noen. Et land må ha felles lover og et språk så folk kan snakke sammen. Tro, mat, klær og hvem man er glad i, kan være ulikt. Mister man alt felles, går hver til sitt. Krever man at alle er like, må noen skjule seg, slik Steinar måtte." }
  ] },
  /* ---------- 7B ---------- */
  { navn: "Mine og dine grenser", ferd: ["sf7-grenser"], km: "KM14694", inn: [
    `Farah har tatt et bilde av de fire under tavla. Hamza har øynene igjen og smuler på genseren. «Kan jeg legge det ut?» spør hun. Hamza ser på det. «Ikke det», sier han. «Ta ett til.»

    Det tok fire sekunder. Likevel skjedde det noe viktig: Hun spurte, han kjente etter, han sa det han mente, og hun respekterte det.

    ### Hva er en grense?
    En **grense** er skillet mellom det som er greit og ikke greit for deg. Du har grenser for *kroppen* (hvem som får klemme deg), for *følelser* (hva du vil snakke om), for *bilder* og for *tingene* dine. De kan være helt andre enn hos bestevennen din, og de kan endre seg fra dag til dag. Du trenger ikke å begrunne dem.

    Kroppen merker det ofte først: en klump i magen, en stemme som blir borte, et skritt bakover. Lær å kjenne igjen disse tegnene hos deg selv. Og se etter dem hos andre.`,
    `### Samtykke
    **Samtykke** betyr å si ja, men ikke et hvilket som helst ja. Tre ting må være på plass:`,
    { tab: [["Et ekte ja er …", "Da er det *ikke* et ja når …"], ["**frivillig**", "noen maser, truer, blir sure eller lover en belønning"], ["**forstått**", "du ikke vet hva du sier ja til, eller hvem som får se bildet"], ["**nå**", "du sa ja i går, men har ombestemt deg i dag"]], t: "Mangler én av de tre, er det ikke samtykke. Stillhet er heller ikke et ja." },
    { f: F.chat([["Adrian", "Kan jeg sende videre det bildet av deg fra turen?"], ["Eline", "til hvem?"], ["Adrian", "Bare laget"], ["Eline", "helst ikke. ser så sliten ut haha"], ["Adrian", "Ok! Sletter det fra chatten også"], ["Eline", "takk :)"]]), t: "Eline spør først hva hun sier ja til. Så svarer hun. Adrian maser ikke." },
    `Å få et nei kan føles kjipt. Det går over. Det er lov å bli skuffet, men det er ikke lov å straffe den som sa nei. Den som kan ta imot et nei uten å bli sur, blir en person folk tør å være sammen med.

    ### Hva loven sier
    I Norge er den **seksuelle lavalderen** 16 år. Det betyr at det er forbudt å ha sex med noen som er yngre. Loven er laget for å beskytte barn og unge. Fra 1. juli 2025 sier loven også tydelig at sex med en som ikke har sagt eller vist at hun eller han vil, er voldtekt.

    Det er forbudt å dele private bilder av andre uten lov. Nakenbilder av noen under 18 år er det straffbart å dele, også for andre ungdommer, og også hvis personen sendte bildet selv. Tjenesten slettmeg.no hjelper gratis når noe må bort fra nettet.`,
    `### Når en grense er brutt
    Noen ganger går noen over grensa di. Det kan være en på din egen alder, en ukjent på nettet eller en voksen du kjenner godt. Da er dette viktig å vite:
    - Det er **aldri** din feil, uansett hva som skjedde før, hva du hadde på deg, eller om du ikke sa nei. Mange blir helt stille når noe er skremmende. Det er en vanlig reaksjon i kroppen.
    - Når en voksen gjør noe mot et barn, er det alltid den voksne som har ansvaret.
    - Det er aldri for sent å fortelle det.
    - En vond hemmelighet skal du ikke bære alene, selv om du har lovet å tie.`,
    { regel: "Alarmtelefonen for barn og unge: **116 111**. Gratis, hele døgnet, og du trenger ikke å si hva du heter. Er det fare akkurat nå, ring politiet på **112**. Du kan også gå til helsesykepleier, lærer eller en annen voksen du stoler på. Hjelper ikke den første, så gå til en til.", navn: "Her får du hjelp" },
    { eks: "En venn sier: «Jeg må fortelle deg noe, men du må love å ikke si det til noen.» Hva gjør du?", los: ["*Ikke lov det.* Si heller: «Jeg vil høre på deg, men er det noe farlig, må vi få hjelp.»", "*Hør etter.* Ikke spør om alle detaljer, og ikke avbryt. Si «Jeg tror deg» og «Det er ikke din feil».", "*Få med en voksen.* «Vi kan gå sammen til helsesykepleier i morgen. Jeg blir med.»", "*Ta vare på deg selv.* Du er venn, ikke lege eller politi. Det er lov å synes at det er tungt."] },
    `### Hvis det var du som gikk for langt
    Det kan skje de fleste. Du lånte uten å spørre, sa noe stygt eller delte noe du ikke skulle. Da hjelper det å stoppe med en gang, si hva du gjorde uten å unnskylde det («Jeg delte bildet ditt, og det var galt»), spørre hva som kan gjøre det bedre, og la være å gjøre det igjen. Et «unnskyld hvis du ble lei deg» teller ikke. Der ligger skylden fortsatt hos den andre.`,
    { feil: "«Han sa ikke nei, så det var greit.»", rett: "Det er ikke den andre som har ansvaret for å stoppe deg. Det er du som har ansvaret for å finne ut om det er greit. Er du usikker, så spør. Får du ikke et tydelig ja, er svaret nei." }
  ], oppg: [
    { grad: 1, sp: "Samtykke eller ikke? a) Hun sa ja fordi han truet med å slutte å være venn med henne. b) Han fikk se bildet, tenkte seg om og sa: «Ja, det kan du bruke.» c) Hun svarte ikke. d) Han sa ja forrige uke, men rister på hodet i dag.", svar: "a) ikke, b) samtykke, c) ikke, d) ikke" },
    { grad: 2, sp: "Skriv tre måter å si nei på som er tydelige, men vennlige. Skriv så to gode svar når det er *du* som får et nei.", linjer: 5, svar: "For eksempel: «Nei takk, ikke i dag.» «Jeg har ikke lyst, men vi kan gjøre noe annet.» «Stopp, jeg liker ikke det.» Gode svar: «Ok, helt greit!» «Takk for at du sa fra.»" },
    { grad: 3, sp: "En i klassen har fått et bilde av en annen elev i undertøyet og viser det rundt i friminuttet. Hva sier loven? Hva kan du gjøre med en gang, og hva kan du gjøre etterpå?", linjer: 5, svar: "Det er straffbart å dele slike bilder av noen under 18 år. Med en gang: ikke se på det, ikke send det videre, si at det må slettes. Etterpå: fortelle det til en voksen på skolen samme dag, og snakke med den det gjelder: «Jeg har sagt fra. Det er ikke din feil.»" },
    { grad: 4, sp: "«Unnskyld hvis du ble lei deg, men det var jo bare en spøk.» Hva er galt med denne unnskyldningen? Skriv en som er ekte.", linjer: 4, svar: "Den tar ikke ansvar. «Hvis» gjør det usikkert om noe skjedde, og «bare en spøk» gjør den andre til problemet. En ekte: «Jeg gjorde narr av stemmen din foran alle. Det var galt, og det var min feil. Jeg skal ikke gjøre det igjen, og jeg skal si til de andre at de må slutte også.»" },
    { grad: 5, sp: "Lag en plakat med fem punkter om grenser og samtykke som kunne ha hengt i garderoben på din egen skole. Punktene skal gjelde alle, ikke være pinlige og si hvor man får hjelp.", linjer: 7, svar: "For eksempel: 1) Spør først. 2) Et ja er bare et ja når det er frivillig. 3) Ingen mobil i garderoben. 4) Det er lov å ombestemme seg. 5) Har noen gått over grensa di? Det er ikke din feil. Snakk med helsesykepleier, eller ring 116 111 hele døgnet." }
  ] },
  /* ---------- 7C ---------- */
  { navn: "Hvem bestemmer hva du ser?", ferd: ["sf7-algoritmer"], km: "KM14693 KM14691", inn: [
    `Ungdomsrådet har lagt ut et klipp om stasjonen. Først ser 40 personer det. Så skriver en anonym konto: «Typisk bortskjemte unger som vil ha gratis hus.» Tretti stykker svarer, og noen av svarene er stygge. Neste morgen har 60 000 sett klippet.

    «Er det bra?» spør Tomine.

    «Det er sånn det virker», sier Tollef. «Den liker krangel.»

    «Hvem er *den*?»

    ### Oppskriften bak skjermen
    En **algoritme** er en oppskrift som en datamaskin følger. I apper med videoer og bilder er det algoritmer som velger hva du får se. De vet ikke om noe er sant, viktig eller bra for deg. De ser etter tegn på at du blir værende: hva du ser ferdig, hva du ser to ganger, og hva du svarer på. Folk reagerer sterkt på det som gjør dem sinte eller redde. Derfor får slikt ofte mest spredning.`,
    `### Hvorfor er det gratis?
    De fleste slike apper koster ingenting fordi de tjener penger på **reklame**. Jo lenger du blir, jo mer reklame ser du. Derfor begynner neste video av seg selv, og derfor er det ingen bunn på siden. Appene samler også opplysninger om deg, **digitale spor**, så annonsene treffer bedre.

    En undersøkelse fra Medietilsynet i 2026 viste at omtrent tre av fire norske 11- og 12-åringer bruker sosiale medier, enda de fleste appene har 13 års grense. Nesten fire av ti barn og unge mente at de selv brukte for mye tid på det. Når så mange synes det, er det kanskje ikke viljestyrken deres det er noe galt med.`,
    { f: telefoner(), t: "Samme app, samme morgen, to ulike verdener. Finn annonsene. Hva er de laget for å få hver av dem til å tenke?" },
    `### Reklame som ikke ser ut som reklame
    Når en **influenser** får betalt for å vise fram noe, skal det merkes tydelig som reklame. Det er forbudt å be barn direkte om å kjøpe noe eller å få dem til å mase på foreldrene. Siden oktober 2025 er det også forbudt å reklamere for usunn mat og drikke til dem som er under 18.

    Reklame selger sjelden bare en ting. Den selger en følelse: *Du mangler noe. Kjøp dette, så blir du mer som dem.* Når du ser hundre perfekte kropper før frokost, begynner hjernen å tro at det er slik folk ser ut. Det kan gjøre noe med **selvbildet**, altså hva du tenker om deg selv. Siden 2022 må reklame i Norge ha et eget merke når kropp eller hud er endret i et bilde. Men det gjelder bare reklame, og ikke det vennene dine legger ut med filter.`,
    { eks: "Hamza vil ha et nytt antrekk til figuren sin i et spill. Det koster 79 kroner.", los: ["*Hva koster det egentlig?* Han kjøper omtrent ett i måneden. 79 · 12 = 948 kroner i året.", "*Hva er trikset?* Spillet bruker egne mynter, så han tenker ikke på det som penger. Antrekket er «borte om 6 timer», så han må skynde seg.", "*Hva får han?* Figuren blir ikke bedre til å spille. Men vennene legger merke til det, og det føles bra en liten stund.", "*Hva kan han gjøre?* Han bestemmer seg for å vente i tre dager. Har han fortsatt lyst da, kan han kjøpe det. To av tre ganger har han glemt det."] },
    `### Bobler og bløff
    Når du nesten bare ser det du liker fra før, kan du havne i en **boble**. Da virker det som om alle er enige med deg. Botemiddelet er å lete selv: Søk på noe nytt, les mer enn én avis, og følg noen du er uenig med.

    **Kunstig intelligens** (KI) kan lage bilder, stemmer og filmer av ting som aldri har skjedd. En morgen i november får Farah tilsendt et bilde av stasjonen i flammer. Hun ringer Gunnar, som ser ut av vinduet. Stasjonen står der. Bildet var laget med KI av en som syntes det var morsomt. Et bilde er altså ikke lenger et bevis alene.`,
    `### Regler, normer og dømmekraft på nettet
    Loven gjelder på nettet også. Det er forbudt å true, å dele private bilder og å spre hat mot folk på grunn av hudfarge, tro eller legning. Appene har egne regler i tillegg. Resten må normene og **dømmekraften** ta seg av. Dømmekraft er å tenke seg om og velge klokt når ingen passer på.

    **Netthets** er stygge og truende meldinger. Den som skriver, ser ikke ansiktet til den andre, og derfor går det fort over grensa. Blir du utsatt for det, så ta skjermbilde, blokker og fortell det til en voksen. Ser du at det skjer med andre, så send en vennlig melding til den det gjelder. Det tar ti sekunder og blir husket.`,
    { regel: "Før du deler: Er det sant? Er det vennlig? Er det mitt å dele? Hva ville jeg ha syntes om dette handlet om meg?", navn: "Fire spørsmål på ti sekunder" },
    { gjor: "Vær forsker på din egen skjermbruk i én dag (eller følg med på en voksen som sier ja). Skriv opp hver gang mobilen blir tatt fram: klokkeslett, hvorfor, og hvor lenge. Skill mellom «jeg valgte det» og «den lokket meg» (varsel, neste video, kjedsomhet). Hvor stor del av tiden valgte du selv? Lag én regel du vil prøve i en uke.", navn: "Hvem valgte?" },
    { f: H.notat("8 av 8. Alle billettene har fått en historie.\n\nJeg spurte Steinar om B. sa noe mer. «Hun sa: Noen reiser fordi de må. Da skal noen vite det.»\n\nSå husket han noe. Hver jul kom det et kort til stasjonen. Fra Sverige. Uten avsender. Det sto det samme hvert år:\n\nTakk for turen. 417.\n\nHan spurte henne en gang hvem 417 var. «En pakke som kom fram», sa Birgit.\n\nHamza og jeg har en teori. Vi tør ikke å si den høyt ennå.", "30. november") }
  ], oppg: [
    { grad: 1, sp: "Hva hører sammen? 1) algoritme 2) boble 3) influenser 4) digitale spor. a) opplysninger du legger igjen på nettet b) en som får mange til å følge seg og kan få betalt for å vise fram ting c) en oppskrift som en datamaskin følger d) når du nesten bare ser det du er enig i", svar: "1c, 2d, 3b, 4a" },
    { grad: 2, sp: "Se på de to telefonene. a) Hvor mange annonser er det til sammen? b) Hva kan Tollef begynne å tro om hvordan gutter bør være?", linjer: 3, svar: "a) To: proteinpulveret og antrekket. b) At de skal være store og sterke, og at man er lat hvis man ikke trener hele tiden." },
    { grad: 3, sp: "Et spill sier: «BARE I DAG! Få 500 mynter for 49 kr. De fleste vennene dine har alt kjøpt!» Finn minst to triks, og forklar hvordan hvert av dem virker.", linjer: 4, svar: "For eksempel: «Bare i dag» lager hastverk, så du ikke rekker å tenke. «Vennene dine har kjøpt» bruker gruppepress. Mynter i stedet for kroner gjør at det ikke føles som ekte penger." },
    { grad: 4, sp: "Du får bestemme over en app for ungdom i én uke. Skriv tre endringer i algoritmen eller utseendet som ville ha vært bra for brukerne. Hvem kan komme til å protestere, og hvorfor?", linjer: 7, svar: "For eksempel: 1) Videoer starter ikke av seg selv. 2) Etter 30 minutter kommer det en pause. 3) Du kan velge å se bare folk du følger. De som eier appen, vil protestere, for da ser folk mindre reklame, og de tjener mindre. Noen brukere vil også synes at pausen er irriterende." },
    { grad: 5, sp: "Regjeringen har foreslått en aldersgrense på 16 år for sosiale medier. Skriv et innlegg der du er *mot* det du egentlig mener. Bruk minst tre gode argumenter. Skriv så to setninger om hva du lærte av det.", linjer: 9, svar: "For eksempel argumenter for grensa: Barn slipper presset om å være der fordi alle andre er der. De sover bedre. Firmaene får ansvaret, ikke barna. Argumenter mot: Unge har rett til å si meningen sin og få informasjon. Noen som er alene om å være annerledes på hjemstedet, finner venner på nettet. Mange vil lure seg rundt grensa. Det man ofte lærer, er at motstanderen har minst ett argument som er vanskelig å svare på." }
  ] }
  ],
  sam: ["Identitet er hvem du er. Noe får du, noe velger du, og noe oppdager du. Den kan endre seg gjennom livet.", "Folk er ulike i hvem de blir forelsket i, og i hvordan de uttrykker kjønn. Hver enkelt bestemmer selv hva de vil fortelle.", "Samtykke er et ja som er frivillig, forstått og gjelder nå. Stillhet er ikke et ja.", "Blir en grense brutt, er det aldri feilen til den det gikk ut over. Alarmtelefonen for barn og unge er 116 111.", "Algoritmer viser deg det som får deg til å bli værende, ikke det som er sant eller viktig. Mange apper tjener penger på reklame.", "Reklame kan påvirke hva du kjøper, og hva du tenker om deg selv. Dømmekraft er å stoppe og tenke før du deler, kjøper eller svarer."]
}
]];
}
