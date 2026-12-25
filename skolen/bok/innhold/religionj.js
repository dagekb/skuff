/* Religion og etikk VG3, kapittel 10: Livets spørsmål og dialog. Hode og tegnehjelpere står i religion.js.
   Tallene om 22. juli: SNL. Kirkens unnskyldning: kirken.no 16.10.2025. Epikur og Kierkegaard er gjengitt, ikke sitert. */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl, pil, folk } = K;
// Ett «hvorfor» som viser seg å være tre: veiviser med tre armer
const skilt = () => { const arm = (y, h, t, u, f) => (h ? st(`M320 ${y}H602L628 ${y + 34}L602 ${y + 68}H320Z`, f, 2.4) : st(`M320 ${y}H38L12 ${y + 34}L38 ${y + 68}H320Z`, f, 2.4)) + te(h ? 462 : 178, y + 29, t, { s: 19.5, v: 800 }) + te(h ? 462 : 178, y + 54, u, { s: 17.5, v: 500 });
  return F.svg(640, 336, st("M0 318Q170 296 320 306T640 300V336H0Z", LYS.gronn, 2) + re(311, 34, 18, 284, "#a98662", 2, 2.4) + arm(58, true, "Hvordan kunne det skje?", "Fakta. Svar: etterforskning", LYS.bla) + arm(138, false, "Hvem har skylden?", "Rett. Svar: domstol og etikk", LYS.gul) + arm(218, true, "Hvorfor finnes det ondt?", "Mening. Svar: ditt og mitt", LYS.lilla) + ci(320, 30, 24, "#fffdf8", 2.4) + te(320, 41, "?", { s: 32, v: 800 }), { alt: "En veiviser med spørsmålstegn på toppen og tre skilt. Hvordan kunne det skje? Fakta, svaret er etterforskning. Hvem har skylden? Rett, svaret er domstol og etikk. Hvorfor finnes det ondt? Mening, svaret er ditt og mitt.", maks: 620 }); };
// Friheten som svimmelhet: en robåt på åpen fjord, med mange mulige kurser og ingen merker
const fjord = () => F.svg(640, 270, re(0, 0, 640, 270, "#cfe0e8", 8, 0) + st("M0 48L70 20L128 43L206 9L286 41L372 17L452 45L540 13L640 41V62H0Z", "#9db0ab", 2) + re(0, 62, 640, 208, "#a9c8d6", 0, 0) + st("M0 62H640", "none", 1.6) + [[150, 128, "bli"], [214, 104, "dra"], [330, 100, "si ja"], [448, 104, "si nei"], [520, 130, "vente"]].map(([x, y, t]) => `<path d="M330 198L${x} ${y + 8}" fill="none" stroke="${I}" stroke-width="2.6" stroke-dasharray="3 9" stroke-linecap="round"/>` + ci(x, y + 4, 5.5, FA.oransje, 1.6) + te(x, y - 9, t, { s: 18.5, v: 700 })).join("") +
  ci(330, 178, 11, "#e9c6a4", 2) + st("M317 214V198q13 -16 26 0V214Z", FA.lilla, 2) + st("M318 206L268 226M342 206L392 226", "none", 3.6, "#7a5a3a") + st("M272 210H388Q376 238 330 238T272 210Z", FA.brun, 2.4) + te(18, 236, "Ingen merker i sjøen.", { s: 17.5, a: "start", v: 600 }) + te(622, 236, "Ingen ror for meg.", { s: 17.5, a: "end", v: 600 }), { alt: "En person sitter i en robåt midt på en stille fjord. Fem stiplede kurser går ut fra båten: bli, dra, si ja, si nei, vente. Personen tenker: Ingen merker i sjøen. Ingen ror for meg.", maks: 600 });
// Uenighetskartet: hva de to er enige og uenige om
const uenig = () => { const R = [["Alle skal være trygge på kaia", 1], ["Troen skal kunne sies høyt", 1], ["Linja er sann for begge", 1], ["Hva et ekteskap er", 0], ["Hvem som kan avgjøre det", 0], ["Hva ordene gjør med noen i salen", 0]];
  return F.svg(640, 346, re(2, 2, 104, 342, LYS.lilla, 8, 2.2) + re(534, 2, 104, 342, LYS.gul, 8, 2.2) + te(54, 40, "Ida", { s: 21, v: 800 }) + tl(586, 40, ["Jon", "Arne"], { s: 21, v: 800 }) + ci(54, 200, 14, "#e9c6a4", 2) + st("M38 252V234q16 -26 32 0V252Z", FA.lilla, 2) + ci(586, 200, 14, "#e9c6a4", 2) + st("M570 252V234q16 -26 32 0V252Z", FA.gul, 2) +
    R.map(([t, ja], i) => { const y = 32 + i * 57, f = ja ? FA.gronn : FA.rod; return (ja ? st(`M106 ${y + 12}H534`, "none", 4, f) : st(`M106 ${y + 12}H298M342 ${y + 12}H534M298 ${y + 3}V${y + 21}M342 ${y + 3}V${y + 21}`, "none", 4, f)) + te(320, y, t, { s: 18, v: 700 }); }).join(""), { alt: "Et kart over uenigheten mellom Ida og Jon Arne. Hele streker, enige: Alle skal være trygge på kaia. Troen skal kunne sies høyt. Linja er sann for begge. Brutte streker, uenige: Hva et ekteskap er. Hvem som kan avgjøre det. Hva ordene gjør med noen i salen.", maks: 620 }); };

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 10 LIVETS SPØRSMÅL OG DIALOG ==================== */
{
  navn: "Livets spørsmål og dialog",
  f: K.blad(10, "3. november", 7, 22, ["Årsdagen for", "terrorangrepet"], K.bilder.juli(), "Stille sommerdag over fjorden i Holmvær."),
  laer: ["Kjenne igjen eksistensielle spørsmål og gjøre rede for ulike svar på dem", "Reflektere over mening, lidelse, frihet og død uten å måtte fortelle hva du selv tror", "Skille mellom debatt, dialog og forhandling", "Finne ut nøyaktig hva to mennesker er uenige om, og legge fram et syn du ikke deler, i den beste formen"],
  inn: [
    `Sekstisju sekunder.

    Så lenge er det stille etter at Ida har lagt kortet på bordet. *22. juli.* Geir har telt. Han gjør det av gammel vane, for det er ofte han som skal bryte stillheten på jobben.

    «Jeg var elleve,» sier Ida. «Vi hadde gjester. Ingen slo av TV-en.»

    Dette er en av de to dagene de har skjøvet foran seg siden september. Den andre er Pride. Den ene er vanskelig fordi alle er enige, og den andre fordi ikke alle er det.

    Handler noe av dette om deg eller noen du er glad i, kan du lese kapitlet i ditt eget tempo og hoppe over det du vil. Mental Helse svarer hele døgnet på 116 123, og Alarmtelefonen for barn og unge på 116 111.`
  ],
  del: [
  /* ---------- 10A ---------- */
  { navn: "Hvorfor er tre spørsmål", ferd: ["re-eksistens"], km: "KM1915", antall: [1, 1, 1, 1, 1], inn: [
    `Det første utkastet er skrevet av Lisa: *Vi minnes dem som døde 22. juli.*

    «Døde?» sier Geir. «Folk dør hos meg hver uke. Disse ble drept.»

    Hun endrer det. *77 mennesker ble drept 22. juli 2011.* Yusuf spør om de skal skrive av hvem. Det blir en ny stillhet. Noen mener at gjerningsmannen skal glemmes. Andre mener at det farligste er å glemme *hvorfor* han gjorde det: Han var høyreekstrem, og han gikk etter unge mennesker i et politisk parti fordi de mente det de mente. Uten den opplysningen likner det på et uvær.`,
    { f: K.utkast([{ l: "Lisa", m: 7, d: 22, navn: "22. juli", t: ["Vi minnes dem som døde."], ut: true }, { l: "Vedtatt 3. november", m: 7, d: 22, navn: "22. juli", t: ["77 mennesker ble drept av en høyreekstrem", "terrorist i 2011. De fleste var unge på", "sommerleiren til AUF."], ok: true }]), t: "Ti av tolv. 69 ble drept på Utøya og åtte i regjeringskvartalet. 33 av dem på Utøya var under 18 år." },
    `Linja svarer på hva som skjedde. Den svarer ikke på det folk spør Geir om. «Hvorfor?» sier de. «Hvorfor han?»

    «Og hva svarer du?» spør Tharsini.

    «Ingenting. Først må jeg finne ut hvilket hvorfor det er.»`,
    { f: skilt(), t: "Det samme ordet kan være tre spørsmål. Den som får svar på feil spørsmål, føler seg ikke hørt." },
    `### Spørsmål som ikke går over
    Et **eksistensielt spørsmål** handler om det å være menneske. Det angår alle, det kan ikke avgjøres med et forsøk, og svaret får følger for hvordan man lever. *Hva dør folk av?* er et faktaspørsmål. *Hvordan skal jeg leve når jeg vet at jeg skal dø?* er eksistensielt.

    ### Er meningen gitt eller laget?
    Svarene kan grovt deles i tre.

    - *Gitt:* Mange jøder, kristne og muslimer mener at Gud har skapt livet med en hensikt. Mange hinduer snakker om dharma. Aristoteles mente at naturen selv har gitt mennesket et mål.
    - *Skapt:* Mange humanister og **eksistensialister** mener at vi gir livet mening selv, sammen med andre.
    - *Sluppet:* I noen buddhistiske tradisjoner er jakten på en fast mening en del av problemet. **Nihilisten** sier at ingenting har mening eller verdi i seg selv.

    Få passer helt i én rute. En kristen kan si at meningen er gitt, men at hun må *finne* den selv.

    ### Friheten som svimler
    Søren **Kierkegaard** (1813–1855) skrev om angst i 1844. Frykt har vi for noe bestemt, som en hund. Angsten er annerledes. Han sammenlignet den med svimmelheten når man ser ned i et dyp. Det svimler fordi så mye er mulig, og fordi ingen andre kan velge for deg. Kierkegaard var kristen, og for ham endte det i et valg om tro som ingen kan ta for deg.`,
    { f: fjord(), t: "Kierkegaards tanke flyttet ut på fjorden. Har du sittet med en søknadsfrist, vet du hva han mente." },
    `Hundre år senere sa ateisten Jean-Paul **Sartre** at vi er dømt til å være frie. Han kommer i kapittel 11. Albert **Camus** (1913–1960) kalte spriket mellom vår trang til mening og en taus verden for **det absurde**. Svaret hans var å leve videre med åpne øyne, sammen med andre, uten å late som.

    Men er vi frie? **Deterministen** mener at alt som skjer, også det vi velger, er bestemt av årsaker. **Kompatibilisten** svarer at vi er frie når vi handler etter egne ønsker uten tvang, selv om ønskene har årsaker. Kristne og muslimske tenkere har strides om noe liknende: Vet Gud alt på forhånd, hvordan kan vi da ha ansvar? Et vanlig svar i begge tradisjoner er at Gud vet hva vi velger, men at det er vi som velger.

    ### Lidelsen
    Viktor **Frankl** (1905–1997) var jøde og lege og overlevde nazistenes leirer. Han mente at mennesket kan bære utrolig mye når det har noe å leve *for*. Tanken har hjulpet mange. Den kan også såre. De som døde i leirene, manglet ikke mening. De ble myrdet.

    Troende møter dette spørsmålet hardere enn andre: Hvis Gud er god og kan alt, hvorfor stanset han det ikke? Det kalles **teodiséproblemet**, etter de greske ordene for Gud og rett. Noen svarer med menneskets frihet, andre med at vi ikke kan forstå. Mange kristne peker på en Gud som selv ble korsfestet. I Jobs bok i Den hebraiske bibelen kommer vennene med kloke forklaringer på ulykkene til Job. Til slutt får *de* skjenn av Gud, og ikke Job som ropte. Buddhister spør heller hvordan lidelse oppstår og opphører, og mange humanister sier at noe lidelse er uten mening, og at svaret er å hjelpe.`,
    { tab: [["", "Etter døden", "Hva de etterlatte kan gjøre"], ["Jødedom", "Mange svar, lite fastslått", "sju dagers sorg hjemme, naboene kommer med mat"], ["Kristendom", "Håp om oppstandelse", "gravferd, tenne lys, be"], ["Islam", "Dom og liv hos Gud", "vaske den døde, rask gravlegging, bønn"], ["Hinduisme", "Gjenfødelse, til slutt moksha", "kremasjon, riter i dagene etter"], ["Humanisme", "Livet er slutt, minnene lever", "seremoni om den døde"]], t: "Grovt tegnet. Innenfor hver tradisjon tror folk ulikt, og ritualene følges av mange som er usikre på læren." },
    `Læren om de siste ting heter **eskatologi**. Mange tror at sjelen er noe annet enn kroppen og kan leve uten den. Det kalles **dualisme**. Geir merker lite til læren på jobben. «Folk spør sjelden hva som skjer *etter*,» sier han. «De spør om de kan legge ved en tegning.»

    Den greske filosofen **Epikur** mente at vi ikke har noe å frykte. Så lenge vi er til, er ikke døden her, og når den er her, er ikke vi det. Argumentet er elegant, og få sørgende har latt seg trøste av det. Hva er det Epikur ikke ser?

    ### Når liv står mot liv
    To av de tyngste spørsmålene hører hjemme her, og i begge finnes det kloke folk på flere sider.

    *Krig.* **Pasifister** mener at det alltid er galt å bruke vold mot mennesker, eller at ikkevold på sikt redder flere. Kvekere, mange buddhister og mange humanister har stått for dette. Tradisjonen om **rettferdig krig**, som går tilbake til blant andre Augustin og Thomas Aquinas, sier at krig kan være tillatt når flere krav er oppfylt: Grunnen må være rettferdig, for eksempel å beskytte uskyldige, krigen må være siste utvei, midlene må stå i forhold til målet, og sivile må aldri være mål. Liknende krav finnes i islamsk rett. Pasifisten spør: Når ble alle kravene sist oppfylt? Den andre svarer: Og hva skulle vi gjort i 1940?`,
    { eks: "Drøft: Bør dødshjelp tillates i Norge?", los: ["*Begreper først.* **Dødshjelp** er at en lege tar livet av en pasient som ber om det, eller hjelper pasienten med å gjøre det selv. Det er forbudt i Norge og tillatt på strenge vilkår i blant annet Nederland, Belgia og Canada. Å *avslutte* nytteløs behandling og å *lindre* er noe annet. Det er lov, og det gjøres hver dag.", "*For, i beste form:* Et menneske med store lidelser og kort tid igjen bør få bestemme over sin egen avslutning. Å nekte er å la andres verdier styre de siste ukene (autonomi). Det kan være barmhjertig.", "*Mot, i beste form:* Når det blir en mulighet, blir det også et spørsmål man må svare på. Gamle og syke kan føle seg til bry. Legen skal være den som aldri tar liv. Mange legger til at livet er gitt av Gud, men argumentet om press trenger ingen Gud.", "*Hva er uenigheten?* Begge vil lindre. Den gjelder om frihet for noen kan bli press på andre, og om det er forskjell på å la dø og å ta liv.", "*Uten overforenkling:* Noen kristne er for, og mange humanister er mot. Ikke gjett hva folk mener ut fra hva de tror.", "*Konklusjon med forbehold:* Et godt svar kan ende på hver side. Det må si hvilket argument det synes er vanskeligst å svare på."] },
    `Dødshjelp handler om alvorlig syke mot slutten av livet. Det er ikke svar på at livet kjennes vondt. Tenker du at du ikke vil leve, så si det til noen i dag: 116 123, 116 111, eller 113 når det haster. Slike tanker går over for de fleste, særlig når man ikke er alene med dem.`,
    { feil: "Mange tror at man må fortelle hva man selv tror når man blir spurt om livets mening på muntlig eksamen.", rett: "Du skal *gjøre rede for* og *sammenligne* svar og *reflektere* over dem. Du kan si «et svar jeg finner overbevisende, er …», eller holde deg til hva andre har ment. Troen din er ikke en del av vurderingen." }
  ], oppg: [
    { grad: 2, sp: "Tre som har mistet noen, spør «hvorfor?». Hvilken arm på skiltet peker de mot? a) «Hvorfor virket ikke medisinen?» b) «Hvorfor ble han ikke stanset ved grensen?» c) «Hvorfor akkurat hun, som var så snill?»", svar: "a) Fakta. b) Både fakta og skyld: Noen kunne ha hatt ansvar. c) Mening. Å svare på c) med medisinske fakta vil ofte kjennes kaldt, selv om fakta er riktige." },
    { grad: 3, sp: "Vennene til Job forklarer ham hvorfor han lider. Hvorfor kan det være galt å gi en forklaring, selv om man mener det godt?", svar: "De svarer på et rop som om det var et faktaspørsmål. De antyder også at han må ha gjort noe galt, slik at verden kan være rettferdig og de selv føle seg trygge. Levinas og Løgstrup ville sagt at de ser et problem og ikke et menneske. Mange nevner at vennene først satt tause hos ham i sju dager, og at det var det beste de gjorde." },
    { grad: 4, sp: "Gi det sterkeste svaret du kan på Epikur: Hvorfor kan døden være et onde selv om den døde ikke merker noe?", svar: "Man kan tape noe uten å merke det, som når noen lurer deg for penger du aldri får vite om. Døden tar framtida: vennskap, arbeid, barnebarn. Derfor synes vi at det er verre når en på 17 dør enn når en på 97 gjør det. Epikur kan svare at det ikke finnes noen som taper. Kritikeren svarer at personen *som levde*, ble fratatt noe. Dessuten gjelder argumentet bare ens egen død og ikke sorgen over andre." },
    { grad: 5, sp: "Et utvalg vil sette et skilt på minnestedet etter en ulykke: «Alt har en mening.» Drøft forslaget innenfra og utenfra, og foreslå en annen tekst.", svar: "Innenfra kan setningen være en trøst: Mange troende stoler på at Gud ser mer enn de gjør. Men også blant troende vil mange protestere, slik Job gjorde. Utenfra: Setningen er en påstand om virkeligheten på vegne av alle. En mor som har mistet barnet sitt, blir fortalt at det var til noe. Den stryker på linjeprøve 2 og 3. Den blander også *finnes* og *skapes*: Folk kan skape noe meningsfullt etterpå uten at ulykken *hadde* en mening. Forslag: navnene, datoen og «Vi savner dere.» Et godt svar viser hvorfor det enkle ofte er best, og kan også nevne at trossamfunnene har egne steder for sine ord." }
  ] },
  /* ---------- 10B ---------- */
  { navn: "Si det jeg mener, så godt du kan", ferd: ["re-dialog"], km: "KM1914 KM1912", antall: [1, 1, 1, 1, 1], inn: [
    `Den sjette stolen er opptatt denne kvelden. Jon Arne Moe er forstander i frikirken Betel. Han har lest at utvalget skal ta opp Pride, og han har ringt og spurt om å få komme.

    Ida har skrevet et utkast til 28. juni: *Vi feirer kjærligheten. Alle skal få være den de er.*

    Her følger samtalen slik den ble. Les den to ganger. Første gang for å se hva de mener. Andre gang for å se hva de *gjør*.

    ### Samtalen, del 1: å bli forstått`,
    K.replikker([["Ragnhild", "Ingen skal overbevise noen i kveld. Vi skal finne ut hva vi er uenige om. Vi snakker om dagen og om hva vi mener, ikke om hva slags folk vi er. Greit?"], ["Jon Arne", "Greit. Da sier jeg det rett ut. Jeg vil ikke ha den linja. Og så vil jeg at dere hører resten også."], ["Ida", "Si resten."], ["Jon Arne", "Jeg tror at ekteskapet er noe Gud har gitt, mellom mann og kvinne. Jeg har ikke funnet det på, og jeg kan ikke stemme over det. Men jeg har en nevø som ikke kom i bryllupet til søsteren sin, for han trodde ikke at han var velkommen. Det var han. At han ikke visste det, er min feil."], ["Ida", "Får jeg prøve å si det jeg hørte? Du mener at ekteskapet ikke er vårt å endre. Og du mener at skeive skal være trygge hos dere. De to tingene slår ikke hverandre i hjel."], ["Jon Arne", "Nesten. Jeg *håper* at de ikke gjør det. Nevøen min er ikke så sikker."], ["Ida", "Da er det min tur. Kjæresten min heter Nora. Det første året vi bodde her, gikk vi aldri hånd i hånd på kaia. Så hang det et regnbueflagg på bakeriet en uke i juni. Ingenting skjedde. Da tok vi hverandre i hånda."], ["Jon Arne", "Da sier du at flagget ikke handler om hva jeg tror om ekteskapet. Det handler om at du skal slippe å regne ut hvem som står på kaia."], ["Ida", "Ja. Akkurat det."], ["Jon Arne", "Det visste jeg ikke."]]),
    `Legg merke til to ting. Begge *gjengir* den andre før de svarer, og begge lar den andre rette. Jon Arne retter Ida («Nesten»). Ida sier «akkurat det». Prøven på **perspektivtaking** er at den andre kjenner seg igjen, og ikke at du er fornøyd med din egen gjengivelse.

    ### Samtalen, del 2: å finne uenigheten`,
    K.replikker([["Yusuf", "Så hva er det egentlig dere er uenige om?"], ["Ida", "Han mener at Gud har bestemt hva et ekteskap er. Jeg mener at det er to mennesker som lover hverandre noe."], ["Jon Arne", "Ja. Og jeg kommer til å si det jeg tror i kirken også."], ["Ida", "Og jeg kommer til å synes at det er galt, og at det gjør vondt for noen som sitter der inne og er femten."], ["Jon Arne", "Det må jeg tåle at du sier. Jeg må vel tenke på det også."], ["Lisa", "Er du mot at dagen står i kalenderen?"], ["Jon Arne", "Nei. Dagen finnes jo. Det er «vi» jeg ikke kan skrive under på. Hvem er «vi»?"], ["Ida", "Det er et godt spørsmål. Hva om det står hvem som feirer, og hva de feirer?"]]),
    { f: K.utkast([{ l: "Ida", m: 6, d: 28, navn: "Pride", t: ["Vi feirer kjærligheten. Alle skal få være", "den de er."], ut: true }, { l: "Vedtatt 3. november", m: 6, d: 28, navn: "Pride", t: ["Skeive og vennene deres feirer friheten til å", "leve åpent. Dagen minner om opprøret mot", "politiet på en bar i New York i 1969."], ok: true }]), t: "Elleve av tolv. «Det stemmer,» sier Jon Arne. Han har ikke skiftet mening om noe." },
    { f: uenig(), t: "Uenighetskartet. Hele streker er enighet, brutte er uenighet. Før samtalen trodde begge at det var brudd på alle seks." },
    `### Fire slags uenighet
    To mennesker kan snakke forbi hverandre i årevis fordi de er uenige om ulike ting. Spør derfor hva slags uenighet det er.`,
    { tab: [["Uenighet om", "Spør", "Kan den løses?"], ["fakta", "Hva vet vi?", "ofte, med gode kilder"], ["ord", "Hva mener du med «vi»?", "ofte, med en presis setning"], ["verdier", "Hva er viktigst når ikke alt går?", "noen ganger, med et kompromiss"], ["virkeligheten", "Hva er et menneske? Finnes Gud?", "sjelden. Den må leves med."]], t: "I samtalen forsvant uenigheten om ordet «vi». Uenigheten om virkeligheten sto igjen, og nå vet begge hvor den er." },
    `### Debatt, dialog, forhandling
    I en **debatt** vil du vinne, helst foran publikum. I en **dialog** vil du forstå og bli forstått. I en *forhandling* vil du bli enig om noe praktisk. Møtet i Holmvær er litt av de to siste. Det går galt når den ene tror at det er dialog, og den andre fører debatt.

    Den jødiske filosofen Martin **Buber** (1878–1965) skilte mellom å møte den andre som et *det* og som et *du*. En «det» kan plasseres, brukes og vinnes over. Et «du» kan overraske deg.

    Man må ikke mene at alle har rett for å snakke sammen. En **eksklusivist** mener at bare hennes egen religion er sann. En **inklusivist** mener at andre har del i den sannheten hun selv har. En **pluralist** mener at flere veier kan være like gode. Alle tre kan føre dialog. Pluralisten bør huske at også «alle veier fører til samme topp» er en påstand, og at mange troende ikke kjenner seg igjen i den.

    ### Hva det kostet
    Etter møtet blir Ida sittende i kantinekroken. «Det gikk bra,» sier Tharsini.

    «Ja,» sier Ida. «Han kom med en mening. Jeg kom med livet mitt.»

    Det er en viktig innvending mot dialogen. De som er få, må ofte forklare seg, og de som er mange, får gå hjem med ny innsikt. Dialog er heller ikke noe man skylder den som truer. Natta før Pride-paraden i Oslo i juni 2022 ble to mennesker drept i et terrorangrep. Da er svaret politi, domstol og folk som står sammen.

    Synet på samliv er også i bevegelse *innenfor* trossamfunnene. Den norske kirke har siden 2017 hatt en egen liturgi for å vie par av samme kjønn, og prester kan la være å bruke den. 16. oktober 2025 sa den ledende biskopen unnskyld til skeive for skam og skade kirken hadde påført dem. Den katolske kirke vier ikke likekjønnede par, og det gjør heller ikke de fleste muslimske og mange frikirkelige samfunn. I alle finnes det skeive som tror, og troende som leser tekstene på nytt.

    ### Den sterkeste versjonen
    En **stråmann** er en fordreid og svak utgave av det den andre mener. Den er lett å velte, og du lærer ingenting av det. Prøv det motsatte: Legg fram et syn du *ikke* deler, så godt at de som har det, sier takk. Her er **abort**, der stråmennene står tett.`,
    { f: K.spalter([["For selvbestemt abort", [["Et svangerskap skjer i en", "kropp og et liv. Ingen andre", "kan bære følgene for henne."], ["Fosterets status vokser", "gradvis fram."], ["Aborter blir ikke borte av", "forbud. De blir farlige."]], "bla"], ["Mot, eller for strengere grenser", [["Et nytt menneskeliv har", "begynt. Verdien kan ikke", "avhenge av uker."], ["De som ikke kan tale selv,", "trenger mest vern."], ["Samfunnet bør hjelpe, slik", "at ingen må velge det av nød."]], "gul"]]), t: "To syn i sin sterkeste form. Kjernen i uenigheten er hva fosteret er, og hvem som kan avgjøre det." },
    `Siden 1. juni 2025 har kvinner i Norge kunnet bestemme selv til og med uke 18. Fra 1970-tallet var grensen uke 12. Religionene svarer ikke likt. Den katolske kirke mener at livet skal vernes fra unnfangelsen. I jødisk tradisjon går morens liv foran så lenge barnet ikke er født. Mange muslimske lærde har skilt mellom tida før og etter at sjelen blir gitt, ofte satt til 120 dager. Human-Etisk Forbund støtter selvbestemmelse. Og i alle gruppene er folk uenige.

    I de fleste saler sitter det noen som har tatt abort, eller som har vært nær ved det. Den som snakker om dette, snakker derfor alltid *til* noen, også når man tror at man bare snakker *om* noe. Trenger du råd om graviditet eller seksualitet, kan du spørre helsesykepleieren, fastlegen eller ung.no.`,
    { feil: "Mange tror at dialog har mislyktes når ingen har skiftet mening.", rett: "Målet er å forstå og bli forstått. Et fellesskap som er uenig og likevel løser oppgaver sammen, kalles et **uenighetsfellesskap**. Der er det plass til den som sier: «Jeg mener fortsatt at du tar feil. Skal vi bære ut stolene?»" },
    { gjor: "1. Gå sammen to og to. Velg et spørsmål dere er uenige om, men ikke det mest sårbare dere vet om.\n2. A snakker i ett minutt. B gjengir: «Du mener at …» A retter til det stemmer.\n3. Bytt.\n4. Tegn et uenighetskart med minst tre hele og to brutte streker.\n5. Hva slags uenighet er de brutte: fakta, ord, verdier eller virkelighet?", navn: "Lag et uenighetskart" }
  ], oppg: [
    { grad: 2, sp: "**Test deg selv.** Hva slags uenighet er dette? a) «Ramadan er i mars i år.» «Nei, den startet i februar.» b) «Det var respektløst.» «Nei, det var ærlig.» c) «Det finnes et liv etter dette.» «Det gjør det ikke.» d) «Friheten til den ene må vike.» «Nei, fellesskapet må vike.»", svar: "a) Fakta. b) Ord (hva mener vi med respekt?), kanskje også verdier. c) Virkeligheten. d) Verdier." },
    { grad: 3, sp: "**Test deg selv.** Finn stedet i samtalen der den snur. Begrunn, og bruk ett begrep fra Buber eller Levinas.", svar: "Flere svar er gode. Mange peker på nevøen: Jon Arne slutter å være «en forstander» og blir et «du» som har gjort noe han angrer på. Andre peker på kaia: Ida blir et ansikt og ikke en sak. En tredje mulighet er «Nesten», der Jon Arne kunne ha tatt imot en for pen gjengivelse, men i stedet var ærlig." },
    { grad: 4, sp: "**Test deg selv.** En medelev sier: «Religiøse er mot abort fordi de vil kontrollere kvinner.» Hva er galt med argumentet, og hvordan kunne eleven ha sagt det bedre?", svar: "Det er en stråmann og en generalisering: Den gir motparten et skjult motiv i stedet for å svare på begrunnelsen, og den glemmer at mange religiøse støtter selvbestemmelse. Mange kvinner har dessuten selv dette synet. Bedre: «Noen troende mener at fosteret har full verdi fra starten. Jeg mener at det synet, når det blir lov, gir staten makt over kvinners kropp, også dem som ikke deler troen.» Da kritiseres *følgene* av synet, og motparten kan svare." },
    { grad: 5, sp: "**Test deg selv.** «Det finnes syn vi ikke skal legge fram i sin sterkeste form.» Drøft.", svar: "For: Å gi rasisme eller holocaustfornektelse en velformet begrunnelse kan spre dem og såre dem det gjelder. Noen påstander er usanne, og da er kilder svaret, ikke dialog. Mot: Den som bare kjenner den dumme utgaven av et farlig syn, kjenner det ikke igjen når det kommer pent kledd. For å forebygge må vi forstå hva som trekker folk. Mulig løsning: Skill mellom å *forstå* hvorfor noen mener noe, og å *invitere det til bords* som om det var likeverdig. Menneskeverdet er rammen om samtalen, ikke et av standpunktene i den. Innvending: Hvem bestemmer hvor rammen går? Eksemplet med 1741 i kapittel 6 viser at makten gjerne har kalt uønskede syn farlige." }
  ] }
  ],
  sam: ["Eksistensielle spørsmål angår alle, kan ikke avgjøres med et forsøk og får følger for hvordan vi lever.", "«Hvorfor?» kan gjelde fakta, skyld eller mening.", "Mening kan forstås som gitt, skapt eller som noe man må slippe jakten på.", "I krig og ved livets slutt står tunge verdier mot hverandre. Legg fram hvert syn i beste form.", "Prøven på perspektivtaking er at den andre sier: «Akkurat det.»", "Skill mellom uenighet om fakta, ord, verdier og virkeligheten.", "Dialog koster ikke like mye for alle, og ingen skylder dialog til den som truer."],
  samf: K.kort([["Tre slags hvorfor", ["fakta, skyld, mening"], "bla"], ["Mening er", ["gitt, skapt eller sluppet"], "gul"], ["Gjengi først", ["«Du mener at …»", "til den andre sier ja"], "gronn"], ["Fire slags uenighet", ["fakta, ord,", "verdier, virkeligheten"], "lilla"], ["Tre samtaler", ["debatt: vinne. dialog: forstå.", "forhandling: bli enige"], "oransje"], ["Stråmannen", ["Bygg den sterkeste", "versjonen i stedet."], "graa"]], { n: 2 })
}
]];
}
