/* Samfunnsfag 5, kapittel 6: reklame og penger, pubertet og grenser, og avslutningen på saken. Den siste hemmeligheten («Ekki, Sennif» baklengs) røpes bare her, etter oppgaven i 6C. */
{
const V = BOKER["samfunn-5"].v, G = "var(--ink)";
// Reisebrosjyren fra esken, med nummer på det som skal lokke
V.brosjyre = () => {
  const nr = (x, y, n) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${G}" stroke-width="2.500"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#1d1a2f">${n}</text>`, t = (x, y, s, f, tx, a = "middle") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="${a}" fill="${f}">${tx}</text>`;
  return F.svg(560, 340, `<rect x="2" y="2" width="556" height="336" rx="8" fill="${FARGE.gul}" stroke="${G}" stroke-width="2.500"/><path d="M12 206V98q120 -40 270 -12t266 -6v126z" fill="#8fd0f5"/><circle cx="470" cy="112" r="26" fill="#ff9f1c"/><path d="M470 76v-12M470 160v-12M434 112h-12M518 112h-12M445 87l-9 -9M495 87l9 -9M445 137l-9 9M495 137l9 9" stroke="#ff9f1c" stroke-width="5" stroke-linecap="round"/><path d="M12 206q60 -60 150 -56t170 56z" fill="${FARGE.gronn}"/><path d="M300 206q80 -34 248 -8v8z" fill="#e8c88a"/><path d="M96 168v-34M96 134q-22 -8 -28 6M96 134q22 -8 28 6M96 134q-10 -20 -26 -14M96 134q10 -20 26 -14" stroke="#4a6b2a" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M372 190h70l-12 14h-46zM404 190v-44l28 38h-28" fill="#fff" stroke="${G}" stroke-width="2"/>`
    + t(280, 48, 38, "#1d1a2f", "REIS TIL SENNIF!") + t(280, 78, 19, "#a3170b", "365 soldager i året") + `<g transform="rotate(-7 118 246)"><rect x="24" y="220" width="190" height="50" rx="8" fill="${FARGE.rod}"/>${t(119, 252, 21, "#fff", "BARE I DAG!")}</g><rect x="236" y="220" width="300" height="50" rx="8" fill="#fff" stroke="${G}" stroke-width="2"/>${t(386, 241, 16, "#1d1a2f", "Fotballstjernen Bo Ball:")}${t(386, 261, 16, "#1d1a2f", "«Jeg drar hver sommer!»")}` + t(156, 304, 19, "#1d1a2f", "Barn reiser GRATIS*") + t(396, 304, 19, "#1d1a2f", "Alle i 5A har vært der") + t(280, 328, 10.5, "#1d1a2f", "* når fire voksne betaler full pris, og bare på tirsdager i februar") + nr(166, 72, 1) + nr(222, 218, 2) + nr(530, 222, 3) + nr(28, 298, 4) + nr(530, 296, 5) + nr(42, 323, 6), { maks: 540, alt: "Reklame for Sennif. 1: 365 soldager i året. 2: Bare i dag. 3: Fotballstjernen Bo Ball sier at han drar hver sommer. 4: Barn reiser gratis, med en stjerne. 5: Alle i 5A har vært der. 6: Med liten skrift: når fire voksne betaler full pris, og bare på tirsdager i februar." });
};
// Klassebildet fra 2004: like gamle, svært ulikt høye
V.klassebilde = () => {
  const E = [["Frida", 152, "oransje", "#7a3b16", "#e8b98f"], ["Nils", 134, "bla", "#c9973e", "#efc7a2"], ["Amal", 146, "lilla", "#1f1a17", "#a8704a"], ["Simon", 136, "rod", "#4a2f1a", "#e8b98f"], ["Kristin", 158, "gronn", "#c9973e", "#efc7a2"], ["Lars", 142, "turkis", "#2a1c12", "#e8b98f"], ["Tuan", 148, "rosa", "#1f1a17", "#d9a877"]], Y = c => 262 - (c - 90) * 2.7;
  return F.svg(580, 296, `<rect width="580" height="296" rx="8" fill="#e4ebef"/><rect y="262" width="580" height="34" fill="#c9b58c"/>` + [120, 130, 140, 150, 160, 170].map(c => `<path d="M44 ${rd(Y(c))}H572" stroke="#8a97a3" stroke-width="1" stroke-dasharray="3 5"/>` + F.tx(38, Y(c) + 5, String(c), { s: 14, a: "end" })).join("") + E.map(([n, h, f, haar, hud], i) => { const x = 84 + i * 73, y = Y(h); return `<path d="M${x - 11} 262v-34h22v34z" fill="#4a5568"/><path d="M${x - 20} 232v-${rd(232 - y - 40)}q20 -14 40 0v${rd(232 - y - 40)}z" fill="${FARGE[f]}"/><circle cx="${x}" cy="${rd(y + 19)}" r="16" fill="${hud}"/><path d="M${x - 17} ${rd(y + 20)}q0 -21 17 -21t17 21q-9 -10 -34 0z" fill="${haar}"/><circle cx="${x - 6}" cy="${rd(y + 21)}" r="1.900" fill="#1d1a2f"/><circle cx="${x + 6}" cy="${rd(y + 21)}" r="1.900" fill="#1d1a2f"/><path d="M${x - 6} ${rd(y + 27)}q6 5 12 0" fill="none" stroke="#1d1a2f" stroke-width="1.700"/>` + F.tx(x, 283, n, { s: 15 }); }).join("") + F.tx(26, 20, "cm", { s: 14 }), { maks: 560, alt: "Sju elever i 5B i 2004 på rekke foran en målestokk. Alle er omtrent like gamle, men høyden går fra 134 til 158 centimeter." });
};
// Skiltet under kartet
V.skilt = () => F.svg(520, 176, `<rect x="4" y="4" width="512" height="168" rx="10" fill="#d9b45c" stroke="#7a5a16" stroke-width="4"/><rect x="14" y="14" width="492" height="148" rx="6" fill="none" stroke="#7a5a16" stroke-width="1.500"/>` + [[18, 34], [502, 34], [18, 142], [502, 142]].map(([x, y]) => `<circle cx="${x + (x < 100 ? 10 : -10)}" cy="${y - 6}" r="4" fill="#7a5a16"/>`).join("") + [["Europakart, trykt mellom 1993 og 2003", 46, 19], ["Øya SENNIF er tegnet av Simon, Frida og Lars, 5B, 2004", 74, 17], ["Oppdaget at den ikke finnes: 5B, 2026", 102, 19], ["Noen av grensene er også gamle. Sjekk det nye kartet!", 134, 16]].map(([t, y, s]) => `<text x="260" y="${y}" font-size="${s}" font-weight="700" text-anchor="middle" fill="#3b2a06">${t}</text>`).join(""), { maks: 500, alt: "Skilt: Europakart, trykt mellom 1993 og 2003. Øya Sennif er tegnet av Simon, Frida og Lars, 5B, 2004. Oppdaget at den ikke finnes: 5B, 2026. Noen av grensene er også gamle. Sjekk det nye kartet!" });

BOKER["samfunn-5"].mer = [...(BOKER["samfunn-5"].mer || []), () => [
/* ==================== 6 DEG SELV OG VALGENE DINE ==================== */
{
  navn: "Deg selv og valgene dine",
  laer: ["Gjennomskue reklame og bestemme selv hva pengene skal gå til", "Fortelle hva som skjer i puberteten, og at det skjer til ulik tid", "Sette grenser, kjenne igjen et ekte ja og vite hvor du får hjelp", "Gjennomføre en liten undersøkelse og vise den fram"],
  inn: [
    `Festen er bestemt til fredag 11. desember. Simon, Frida og Lars kommer alle tre. Før det har 5B tre ting igjen: en brosjyre som lover for mye, en konvolutt som ingen har åpnet, og en hemmelighet i kartet.`
  ],
  del: [
  /* ---------- 6A ---------- */
  { navn: "Reklame og penger", ferd: ["sf5-reklame"], km: "KM14691 KM14687", inn: [
    `Brosjyren fra esken er så glad at det nesten gjør vondt i øynene.`,
    { f: V.brosjyre(), t: "Laget av tre tiåringer i 2004. De hadde studert ekte reklame nøye." },
    { tenk: "Hva er det brosjyren prøver å få deg til å føle ved hvert av tallene 1 til 6? Hva er sant?", svar: "1: At det er bedre der enn her. (Men øya ligger i Nord-Atlanteren.) 2: At du må skynde deg. 3: At du kan bli lik en stjerne. 4: At du får noe for ingenting. 5: At du er den eneste som ikke har vært der. 6: Her står sannheten, med så liten skrift at få leser den. Ingenting av det andre er sant." },
    `All reklame har samme mål: Du skal **kjøpe noe** eller **like et merke**. Det er ikke farlig, og det er ikke ulovlig. Men den som har laget den, har øvd mye på å treffe følelsene dine. Kjenner du igjen trikset, kan du velge selv.

    ### Når reklamen har kledd seg ut
    En plakat er lett å se. Vanskeligere er det når reklamen ligner på noe annet:

    - En du følger på nettet, viser fram en ny genser. Har hun fått penger for det, eller fått genseren gratis, er det reklame.
    - Helten i filmen drikker en bestemt brus, og merket synes godt. Det heter **produktplassering**.
    - Et spill gir deg flere liv hvis du ser en film om et annet spill.
    - Drakten til laget ditt har navnet på en butikk på brystet.

    I Norge skal reklame være **merket**. Se etter *annonse*, *reklame* eller *betalt samarbeid*. Barn skal ha ekstra vern. Det er ikke lov å sende reklame rettet mot barn på norsk TV, og siden oktober 2025 er det heller ikke lov å lage reklame for usunn mat og drikke som er rettet mot barn og unge under 18 år.`,
    { feil: "Denne filmen står det ikke «reklame» på, så da er det ikke reklame.", rett: "Noen glemmer å merke, og noen lar være med vilje. Spør: Hvem tjener penger på at jeg ser dette?" },
    `### Bilder som ikke er ekte
    Bilder av folk i reklame er ofte **retusjert**: endret etterpå. Huden blir glatt som plast, og kroppen får en annen form. Siden 1. juli 2022 må slik reklame merkes i Norge. Den som ser et slikt bilde, kan lett tenke at det er noe galt med en selv. Det er ikke det. Ikke engang modellen ser ut som bildet.`,
    `### Trenger jeg det, eller ønsker jeg det?
    Et **behov** er noe du må ha for å leve og ha det bra: mat, klær, et sted å bo, venner. Et **ønske** er noe du har lyst på. Begge deler er lov. Men de samme pengene kan bare brukes én gang.

    Klassen har solgt lodd til festen. Oskar har funnet noe helt utrolig: «En sjokoladefontene! Den koster egentlig 799, og nå koster den 399. Vi sparer 400 kroner!»`,
    { eks: "Sparer klassen 400 kroner på fontenen? De har 600 kroner til festen.", los: ["**Hvor mye penger har de før de handler?** 600 kroner.", "**Hvor mye har de etterpå?** $600 - 399 = 201$ kroner.", "De har ikke fått 400 kroner. De har **brukt 399**, og resten av festen må klares med 201.", "**Du sparer bare på et tilbud når du skulle hatt tingen uansett.**"] },
    `Hedda foreslår at de lager et **budsjett** først: en plan for pengene som kommer inn, og pengene som går ut. Da ser alle hva de må velge mellom.`,
    { f: F.tabell([["Til festen", "Inn", "Ut"], ["Loddsalg", "450 kr", ""], ["Fra elevrådet", "150 kr", ""], ["Frukt, boller og saft", "", "310 kr"], ["Skilt til kartet", "", "120 kr"], ["Pynt", "", "60 kr"], ["Til noe uventet", "", "60 kr"], ["**Til sammen**", "**600 kr**", "**550 kr**"]]), t: "Budsjettet til 5B. Det blir 50 kroner til overs. Legg merke til raden «noe uventet»." },
    { visste: "I mange spill betaler du ikke med kroner, men med juveler, mynter eller stjerner. Da er det vanskelig å merke hvor mye du bruker. Regn alltid om til kroner først, og spør en voksen før du kjøper noe.", navn: "Hvorfor spill har egne penger" },
    { regel: "Vent til i morgen. Har du fortsatt lyst på det da, og har du råd, kan du kjøpe det. Er det «bare i dag», klarer du deg nok uten.", navn: "Sov på det" },
    { gjor: "Lag en brosjyre for et sted du kjenner godt: skolegården, bussholdeplassen eller rommet ditt. Lag først én med alle triksene du kan. Lag så én som bare forteller det som er sant. Vis begge til noen. Hvilken får dem til å ville dra dit?", navn: "To brosjyrer" }
  ], oppg: [
    { grad: 1, sp: "Behov eller ønske? *vinterjakke når det er kaldt · en genser til, fordi vennen din har den · mat · nytt spill · tannbørste*", svar: "Behov: vinterjakke når det er kaldt, mat, tannbørste. Ønske: en genser til, nytt spill." },
    { grad: 2, sp: "Bruk budsjettet til 5B.\n\na) Hva koster mest?\n\nb) Hvor mye har de igjen hvis skiltet blir 45 kroner dyrere enn de trodde?", svar: "a) Frukt, boller og saft (310 kr). b) De har 50 kroner til overs, så de har 5 kroner igjen. De har også 60 kroner til noe uventet." },
    { grad: 3, sp: "En genser koster 300 kroner. I butikk A står det «−20 %». I butikk B står det «Kjøp to, få den tredje gratis». Du trenger én genser. Hva lønner seg, og hvorfor?", svar: "Butikk A: 20 % av 300 er 60, så du betaler 240 kroner. I butikk B må du betale 600 kroner for å få noe gratis, og du trengte bare én. A lønner seg." },
    { grad: 4, sp: "Fotballstjernen Bo Ball sier: «Jeg drar til Sennif hver sommer!» Bruk detektivens spørsmål. Hvem har laget kilden? Hvorfor? Hva kan ha fått ham til å si det?", svar: "Den som selger reisene, har laget reklamen, for at folk skal kjøpe. Bo Ball har trolig fått betalt. (Og her finnes verken stjernen eller øya.) Vi kan ikke stole på en anbefaling når den som gir den, tjener på det." },
    { grad: 5, sp: "En butikk vil gi klassen gratis T-skjorter til idrettsdagen, hvis butikkens navn står stort på brystet. Bør dere si ja? Drøft: ett argument for, ett mot, og hva du mener.", linjer: 4, svar: "For: Alle får like skjorter, og ingen trenger å betale. Mot: Elevene blir gående reklame for butikken, og på skolen skal man slippe å bli påvirket til å kjøpe noe. Begge konklusjoner er greie når du svarer på den andre siden. (I virkeligheten har skolen plikt til å passe på at elevene ikke blir utsatt for reklame som kan påvirke dem mye.)" }
  ] },
  /* ---------- 6B ---------- */
  { navn: "Åtte spørsmål i en konvolutt", ferd: ["sf5-pubertet"], km: "KM14694", inn: [
    `Frida kommer dagen før festen. Hun er høy, har regnjakke og ler med hele ansiktet. Idil gir henne konvolutten der det står PRIVAT! «Vi har ikke åpnet den.»

    Frida åpner den med ryggen til. Først ler hun. Så blir hun stille.

    «Dette er spørsmål som jeg skrev da jeg var elleve,» sier hun. «Jeg turte ikke å spørre noen. Det er ni stykker. Dere kan få høre åtte.»

    «Hva med det niende?» spør Oskar.

    «Det beholder jeg.»

    Det er helt i orden. Man kan dele noe og beholde noe annet. Her er de åtte, med svar.`,
    `### 1. Hvorfor er noen i klassen så høye?`,
    { f: V.klassebilde(), t: "5B i 2004. Alle er født i det samme året." },
    `**Puberteten** er tida da kroppen forandrer seg fra barn til voksen. Noen merker det første når de er åtte eller ni år, andre når de er tretten eller fjorten. Mange jenter begynner litt før guttene. Den som er høyest i 5. klasse, er ikke alltid høyest i 10. Du kan ikke skynde på det, og du kan ikke stoppe det. Begge deler er normalt.

    ### 2. Hva er det som skjer inni kroppen?
    En liten kjertel i hodet sender beskjeder ut i blodet. Slike beskjeder heter **hormoner**. De får eggstokker eller testikler til å lage flere hormoner, og da begynner forandringene.`,
    { f: F.bilde("pubertet", { navn: true, anim: false, maks: 460 }), t: "Noe av det som forandrer seg. Ikke alt skjer med alle, og rekkefølgen kan være ulik." },
    { tab: [["De fleste", "Mange jenter", "Mange gutter"], ["vokser fort, svetter mer, får hår under armene og ved kjønnsorganene, og noen kviser", "får bryster og bredere hofter, og etter hvert mensen", "får dypere stemme og bredere skuldre, og penis og testikler vokser"]], t: "Kjønnsorganene ser ulike ut fra person til person." },
    `### 3. Hva er mensen?
    Omtrent en gang i måneden gjør livmoren seg klar til at det kan komme et barn. Når det ikke gjør det, går det ut litt blod gjennom skjeden i noen dager. Det heter **mensen**. Den første kommer ofte mellom 11 og 14 år. Man bruker bind, tampong eller mensentruse. Noen får vondt i magen, og da kan en varmepose hjelpe. Gutter får ikke mensen, men de bør vite hva det er, så ingen trenger å være flau. **Helsesykepleieren** på skolen har bind.

    ### 4. Hvorfor blir jeg så sint og lei meg?
    Hormonene og hjernen er i forandring samtidig. Da kan følelsene komme brått. Du er ikke rar. Det hjelper å sove nok, å bevege seg og å si til noen: «Jeg er i dårlig humør i dag, det er ikke din feil.» Er du trist nesten hver dag i lengre tid, bør du si det til en voksen.`,
    `### 5. Er det rart å bli forelsket i en jente når man er jente?
    Nei. Noen blir forelsket i det andre kjønnet (**heterofil**), noen i sitt eget (**homofil** eller **lesbisk**), og noen i begge (**bifil**). Noen blir ikke forelsket i det hele tatt, eller først når de er voksne. Du trenger ikke å vite det nå, og du trenger ikke å fortelle det til noen.

    ### 6. Må jeg like det som jenter «skal» like?
    Nei. Klær, hår, leker og idretter er for alle. Hvordan du viser hvem du er, kalles **kjønnsuttrykk**, og det bestemmer du selv. De fleste kjenner seg igjen i kjønnet de fikk da de ble født. Noen gjør ikke det. Et ord for dem er **transperson**. Alle skal bli kalt det de heter, og ingen skal bli ledd av.

    ### 7. Må jeg klemme tante når jeg ikke vil?
    Nei. **Du bestemmer over din egen kropp.** Du kan si: «Jeg vil heller vinke.» De voksne bør hjelpe deg med å få det til. Det gjelder i leken og i kosen også. Et ja skal være frivillig, det gjelder bare akkurat nå, og man kan ombestemme seg.`,
    { f: F.flyt(["«Er det greit at jeg …?»", "Ja, og ansiktet ser glad ut: Da er det greit.", "Nei, «vet ikke», stille eller stiv: Da stopper du.", "«Takk for at du sa fra.»"], { d: -1 }), t: "Den som vil noe, har ansvaret for å spørre og for å stoppe." },
    `### 8. Hva om noen ikke stopper?
    Noen steder på kroppen er private: munnen, brystet, rumpa og det mellom beina. Ingen voksne eller større barn har lov til å ta på deg der, be deg ta på dem, vise deg nakne bilder eller be om bilder av deg. En lege kan trenge å undersøke deg, men da skal legen forklare hvorfor, og du kan ha med deg en voksen du er trygg på.

    Noen barn opplever at det skjer likevel. Det kan være en fremmed, men oftere er det en de kjenner. **Det er aldri barnets feil.** Ikke om du ikke klarte å si nei, ikke om du syntes at noe av det var hyggelig, og ikke om du lovte å tie. Det er alltid den andre som har gjort noe galt.

    ### Hemmeligheter`,
    { tab: [["En god hemmelighet", "En vond hemmelighet"], ["er for eksempel en gave eller en overraskelse", "gir deg klump i magen"], ["tar slutt, og da blir noen glade", "skal vare for alltid, og noen sier at det går galt hvis du forteller den"], ["Den kan du beholde.", "Den skal du **ikke** ha alene. Fortell den, også om du har lovet å la være."]], t: "Kjenn etter i magen." },
    { tab: [["Hvem kan hjelpe?", "Slik får du tak i dem"], ["en voksen du stoler på", "Si det, skriv det på en lapp, eller vis dem denne siden. Hører ikke den første på deg, går du til en til."], ["helsesykepleieren", "på skolen, gratis, uten at du trenger å bestille time"], ["Alarmtelefonen for barn og unge", "ring **116 111**, gratis, hele døgnet"], ["politiet", "ring **112** når det er fare akkurat nå"]], t: "Det er aldri for sent å si det, heller ikke om det er lenge siden." },
    `«Hadde noen lest dette for meg da jeg var elleve,» sier Frida, «så hadde jeg sluppet å gå rundt og lure i to år.»`,
    { gjor: "Sett en eske med sprekk i lokket i klasserommet. Alle skriver en lapp uten navn: et spørsmål om puberteten, eller «jeg har ingen spørsmål». Da ser ingen hvem som lurer på noe. Læreren eller helsesykepleieren svarer på dem i en time.", navn: "Spørsmålsesken" }
  ], oppg: [
    { grad: 1, sp: "Hva heter beskjedene i blodet som setter i gang puberteten?", svar: "Hormoner." },
    { grad: 2, sp: "Bruk klassebildet fra 2004. Omtrent hvor stor forskjell er det på den høyeste og den laveste? Hva forteller det om puberteten?", svar: "Omtrent 24 cm (158 − 134). Alt mellom 20 og 28 er en god avlesning. Det forteller at kroppen vokser til ulik tid, også når folk er like gamle." },
    { grad: 3, sp: "Er det et ekte ja? Forklar.\n\na) «Ja, du kan låne sykkelen min.»\n\nb) «Eh … ok, da, siden du maser sånn.»\n\nc) Hun sa ja til å bli kilt i går. I dag vrir hun seg unna.\n\nd) Han svarer ikke.", svar: "a) Ja. b) Nei. Den som gir etter for mas, har ikke valgt fritt. c) Nei. Ja-et i går gjelder ikke i dag. d) Nei. Stillhet er ikke et ja." },
    { grad: 4, sp: "En venn sier: «Jeg må fortelle deg noe, men du må love å ikke si det til noen.» Det viser seg å være en vond hemmelighet. Hva kan du si, og hva bør du gjøre?", linjer: 3, svar: "Du kan si: «Jeg er glad for at du sa det. Det er ikke din feil. Dette er for stort for oss to, så vi må si det til en voksen. Jeg kan bli med deg.» Det er riktig å fortelle det videre til en trygg voksen, også når du har lovet noe annet." },
    { grad: 5, sp: "Frida leste åtte spørsmål høyt og beholdt ett. Hva har det med grenser å gjøre? Skriv om forskjellen på *hemmelig* og *privat*, og gi et eksempel på hver.", linjer: 4, svar: "Privat er noe du selv bestemmer om du vil dele, for eksempel hvem du er forelsket i. Det er ikke noe galt med det, og andre skal ikke mase. Hemmelig er noe man passer på at andre ikke får vite. Det kan være hyggelig, som en overraskelse, men hvis hemmeligheten er vond, skal den fortelles til en voksen. Frida satte sin egen grense, og de andre godtok den." }
  ] },
  /* ---------- 6C ---------- */
  { navn: "Saken lukkes", ferd: [], km: "KM14681 KM14686", inn: [
    `Biblioteket er fullt. Heddas far følger med på tolken, det står lapper på alle fatene, og Jakubs bestemor har tatt med noe hun kaller pierniki. Lars ruller bort til kartet, som henger på et stativ for anledningen. Han stryker over de egyptiske tallene med fingeren.

    «Jeg er lei for det,» sier han. Han sa det på telefonen også. Men det er noe annet når man ser hverandre.

    «Jeg vet det,» sier Frida.

    Så reiser Simon seg. «Det er én hemmelighet igjen. Den var Fridas idé, og hun har bestemt at dere skal få den nå.»

    Han skriver to ord på en tavle, akkurat slik de står på kartet: først hovedstaden, så øya.`,
    { f: F.svg(420, 72, `<rect x="3" y="3" width="414" height="66" rx="8" fill="#23413a" stroke="#8a5a2a" stroke-width="5"/><text x="210" y="48" font-size="34" font-weight="700" text-anchor="middle" fill="#fff" letter-spacing="3">Ekki, Sennif</text>`, { maks: 400, alt: "En tavle der det står: Ekki, Sennif" }), t: "«Dere har sett det hver dag siden august,» sier Frida." },
    { tenk: "Hva står det egentlig på tavla? Begynn i den andre enden.", svar: "Les bokstavene baklengs, fra siste til første: f-i-n-n-e-s i-k-k-e. Ekki, Sennif blir «finnes ikke»." },
    `Det blir helt stille. Så begynner Risten å le, og så ler alle.

    Kartet hadde sagt sannheten hele tiden. Øya het det den var.

    «*Ekki* betyr til og med ‘ikke’ på islandsk,» sier Simon. «Det visste ikke vi. Det var bare flaks.»`,
    `### Slik ble saken løst
    Klassen henger opp en plansje. Den viser at en gåte ikke løses med ett genialt svar, men med mange små spor.`,
    { tab: [["Hemmelighet eller spor", "Hvordan klassen fant det ut", "Svar"], ["Ti feil på arket", "Kart, klima, historie og leksikon", "Øya finnes ikke."], ["Grenser, liste, euro, Torunn", "Sammenlignet fire kilder", "Tegnet mellom 2002 og 2009"], ["Egyptiske tall", "Nøkkelen med strek, bue og spiral", "Eske 124"], ["Greske bokstaver", "Alfabettabellen", "Simon, Frida og Lars"], ["Romertall", "MMIV", "2004"], ["Hvem tegnet 124?", "Lars fortalte det", "Lars, med dårlig samvittighet"], ["Navnene på øya og byen", "Lest baklengs", "finnes ikke"]], t: "Hele saken på én plansje." },
    `### Skiltet
    Rektor har skrudd opp et nytt kart ved siden av det gamle. Under det gamle henger det nå et skilt. Hvert ord på det er sant.`,
    { f: V.skilt(), t: "Teksten er vedtatt i 5B. 19 stemte for, 3 ville ha en morsommere tekst." },
    `### Nå er det din tur
    Du trenger ikke en øy som ikke finnes. Det er nok av ting rundt deg som ingen har undersøkt ordentlig: et rart gatenavn, en mur i skogen, et gammelt bilde uten navn, en ting i skuffen til bestefar. Bruk den samme framgangsmåten som 5B.`,
    { f: F.flyt(["**Spørsmål:** Hva vil du finne ut?", "**Kilder:** Hvem kan vite noe? Hvor kan det stå?", "**Samle:** Spør, let, mål og ta bilder. Skriv ned hvor alt er fra.", "**Sammenlign:** Hva er kildene enige om?", "**Vis fram:** Hva vet du, hva tror du, og hva vet du ikke?"], { d: -1 }), t: "En undersøkelse i fem steg." },
    { eks: "Hvorfor heter veien Meieriveien, når det ikke finnes noe meieri der?", los: ["**Spørsmål:** Lå det et meieri her? Når, og hvor?", "**Kilder:** En gammel nabo, et eldre kart, flyfoto fra 1960-årene, en bok om bygda på biblioteket.", "**Samle:** Naboen sier at det lå «der garasjene er nå», og at det luktet surt om sommeren. Flyfotoet fra 1964 viser et stort hus akkurat der. Boka sier at meieriet ble lagt ned i 1971.", "**Sammenlign:** Naboen og flyfotoet er enige om stedet. Bare boka har årstallet, men det passer med at huset sto der i 1964.", "**Vis fram:** Vi vet hvor meieriet lå. Vi tror at det ble lagt ned i 1971. Vi vet ikke hvorfor. Det er neste spørsmål."] },
    { tab: [["Her kan du lete", "Der finner du"], ["folk i nærheten", "minner, bilder og historier"], ["biblioteket", "bøker om stedet der du bor"], ["norgeibilder.no", "flyfoto av hele landet, også gamle"], ["digitaltmuseum.no", "gjenstander og bilder fra museene"], ["kommunen eller historielaget", "gamle kart, papirer og folk som kan mye"]], t: "Gå sammen med en voksen på nettet og når du skal snakke med noen du ikke kjenner." },
    `**Slik viser du det fram:** Lag en digital presentasjon, en film på to minutter, et lydopptak eller et digitalt kart med punkter man kan åpne. Ha med tre ting uansett hva du velger: et bilde eller en gjenstand, ei liste over kildene, og en setning som begynner med «Vi vet ikke …». Spør før du tar bilde av noen eller spiller inn stemmen deres.`,
    { gjor: "Velg et sted eller en ting nær deg, og følg de fem stegene. Bruk minst tre kilder av ulike slag: én muntlig, én skriftlig og ett bilde eller én gjenstand. Sett av to uker. Inviter noen til å se på når du er ferdig.", navn: "Din egen sak" },
    `### Helt til slutt
    Når alle har gått, står Simon igjen foran kartet. Oskar henter jakka si.

    «Er det flere feil på det?» spør Oskar.

    Simon smiler. Han lyver aldri.

    «Det vet jeg faktisk ikke,» sier han. «Du får se etter.»`
  ], oppg: [
    { grad: 1, sp: "Tre andre øyer sier også sannheten om seg selv. Hva heter de egentlig?\n\na) Isatnaf\n\nb) Moskil\n\nc) Yøllut", svar: "Baklengs blir det a) fantasi, b) liksom, c) tulløy." },
    { grad: 2, sp: "Hvem kan du spørre, og hvor kan du lete, hvis du vil finne ut hvor gammelt huset eller blokka der du bor, er? Finn tre kilder.", svar: "For eksempel: naboer eller tidligere eiere, kommunens papirer om bygget, gamle flyfoto på norgeibilder.no, en bok om stedet eller et årstall på selve huset." },
    { grad: 3, sp: "Sorter: vet, tror eller vet ikke.\n\nEn klasse undersøker en mur i skogen. De har målt at den er 40 meter lang. En nabo mener at den var et gjerde for sauer. Ingen har funnet ut hvem som bygde den.", svar: "Vet: Muren er 40 meter lang. Tror: Den var et gjerde for sauer (én muntlig kilde). Vet ikke: hvem som bygde den, og når." },
    { grad: 4, sp: "Skriv teksten til et skilt for et sted i nærheten av deg. Den skal ha høyst 30 ord, alt skal være sant, og den skal gjøre folk nysgjerrige.", linjer: 4, svar: "Et godt skilt sier hva det er, når det er fra, og én ting folk ikke visste. Sjekk hvert ord: Hvor vet du det fra?" },
    { grad: 5, sp: "Lag din egen øy: et kart med gradnett, et navn, en hovedstad, klima, historie og tre lover. Gjem nøyaktig fem feil som kan oppdages med det du har lært i denne boka. Skriv fasiten på baksiden, og gi øya til en annen.", linjer: 5, svar: "Gode feil kan sjekkes, for eksempel: en by på 95° nord, palmer på 70° nord, en mynt merket «f.Kr.», poteter i Romerriket, eller et flagg med nordisk kors på en øy som skal ligge i Middelhavet. Merk den «laget for øving»." }
  ] }
  ],
  sam: [
    "Reklame vil at du skal **kjøpe noe** eller **like et merke**. Den skal være **merket**.",
    "Du sparer bare på et tilbud når du skulle hatt tingen uansett. Et **budsjett** viser hva du må velge mellom.",
    "**Puberteten** starter til ulik tid, og alle tidspunkt er normale. **Hormoner** setter den i gang.",
    "Du bestemmer over din egen kropp. Et ekte **ja** er frivillig og kan tas tilbake.",
    "Bryter noen grensene dine, er det **aldri din feil**. En vond hemmelighet skal du ikke ha alene. Ring **116 111**, eller 112 når det er fare.",
    "En undersøkelse: spørsmål, kilder, samle, sammenligne, vise fram. Si alltid hva du **ikke** vet.",
    "Saken er lukket. Øya finnes ikke. Vennskapet finnes."
  ]
}
]];
}
