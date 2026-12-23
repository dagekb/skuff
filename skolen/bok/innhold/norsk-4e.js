/* Norsk 4, kapittel 8 og 9: Til alle lyttere (bruksanvisning, oppskrift, adverb og preposisjoner, brev, bøker) og Den tiende lytteren (stikkord, foredrag, eget program, siste sending). Bøkene i 8E finnes ikke, de er funnet på til denne boka. */
{
const { S, P, C, E, R, G, TX, fig, klipp, selma, selvann, maake, katt, sild, sol, sky, hus, boble, boka, bg, BLA, RODT, GRONT, GUL, LILLA, MORK, SJO, f4, port, skarv, sender, mik, bolger, mast, vakthus, HAVN, INNE, tb, brekk, skrift, LYS, skjema, kortrad, kasser, setn, GF, RF, YF, LF4, NF, annonse, lytterkart, O, tankekart, ruteS } = BOKER["norsk-4"].v;
// Bokforside: [tittel, farge, tegning (i 0..200 x 0..270)]
const forside = (x, y, s, tittel, farge, inni = "", { tf = "#fff", av = "" } = {}) => G(x, y, s, R(0, 0, 200, 272, farge, 8, 3.4) + `<path d="M12 0V272" stroke="${S}" stroke-opacity=".25" stroke-width="4"/>` + klipp(`<rect x="0" y="0" width="200" height="272" rx="8"/>`, inni) + brekk(tittel, 160, 29).map((l, i) => TX(106, 44 + i * 32, l, { s: 29, f: tf })).join("") + (av ? TX(106, 258, av, { s: 18, f: tf, v: 400 }) : ""));
const lysbilde = (tittel, linjer, inni = "", { h = 270, f = "#fffdf6", s = 26 } = {}) => fig(480, h, R(6, 6, 468, h - 12, f, 10, 3.4) + (tittel ? TX(240, 52, tittel, { s: 34, f: BLA }) : "") + linjer.map((l, i) => TX(28, (tittel ? 92 : 44) + i * (s * 1.35), l, { s, a: "start", v: 400 })).join("") + inni, "Lysbilde" + (tittel ? ": " + tittel : "") + ". " + linjer.join(" "));
const stol = () => R(-26, -52, 52, 10, "#b98a5c", 3) + R(-26, -108, 8, 108, "#b98a5c", 2) + R(18, -50, 8, 50, "#b98a5c", 2) + R(-26, -108, 10, 60, "#b98a5c", 3) + R(-40, -92, 16, 34, "#3f7d4a", 5, 2.6) + R(-38, -100, 12, 10, "#c8ccd4", 3, 2.2);
const skarvunge = () => P("M-16 0C-26 -22 -18 -44 -6 -50C-12 -66 2 -78 14 -72C24 -68 22 -54 16 -48C26 -34 24 -10 14 0Z", "#6b5a4e") + P("M18 -66L40 -74L22 -60ZM18 -60L38 -54L16 -54Z", "#f3b321", 2.4) + C(10, -64, 3, "#fff", 1.6) + C(11, -64, 1.6, S, 0);
Object.assign(BOKER["norsk-4"].v, { forside, lysbilde, stol, skarvunge });

BOKER["norsk-4"].mer = [...(BOKER["norsk-4"].mer || []), () => [
/* ==================== 8 ==================== */
{
  navn: "Til alle lyttere",
  f: HAVN(470, G(470, 392, 1.1, vakthus({})) + G(190, 430, 1.05, f4("leo", { munn: "trist", se: 0, h: [44, -140] })) + G(310, 430, 1.05, f4("una", { munn: "o", h: [40, -120] })) + G(700, 430, 1.05, f4("mira", { munn: "trist", v: [-42, -130] })) + G(860, 436, .86, selma({ munn: "trist" })) + boble(560, 40, 250, 76, "Hvor er han?", { til: [-30, 62], s: 30 }), "Masta er tom. Barna og Selma ser opp mot den."),
  laer: ["finne svar i ei bruksanvisning", "skrive en oppskrift andre kan følge", "si nøyaktig hvor, når og hvordan med små ord", "skrive brev og e-post", "velge ei bok som passer for deg"],
  inn: [
    { les: "Tom mast", tekst: `Den første fredagen i juni er masta tom.

Leo ser etter med kikkert. Mira ser etter uten. Una skriver «0 direktører» i boka si.

Ravdna ringer fra Skarvøya. «Er han ikke hos dere? Da er han nok her et sted. Det er hundre og trettifire skarver på øya nå, og alle er svarte.»

«Det er tre uker til sankthans», sier Leo. «Vi har åtte lyttere, og nå har Direktøren sluttet.»

«Vi sender likevel», sier Omar.

Klokka slår fem. Han skrur på bryteren.

Ingenting skjer. Den røde lampa er mørk. Senderen er helt stille. Selma legger øret mot den.

«Død», sier Selma.` }
  ],
  del: [
    { navn: "Sender S-40", ferd: ["l4-bruk"], antall: [0, 0, 0, 0, 0], inn: [
      "I en skuff ligger det et gult hefte. Selma har aldri åpnet det. «Jeg *føler* meg fram», sier Selma. Nå må noen lese.",
      { les: "Bruksanvisning for sender S-40", av: "Fra det gule heftet, 1958", f: fig(420, 224, G(0, 2, 1, sender({ tall: true, lys: true })), "Sender S-40 med tall på delene", 460), t: "1 viser · 2 og 3 knotter · 4 lampe · 5 bryter · 6 mikrofonkontakt · 7 høyttaler", tekst: `**ADVARSEL**

- Ta **aldri** på senderen med våte hender (eller luffer).
- Skru **aldri** opp lokket. Inne i den er det strøm, også når den er av.
- **Hvis** det lukter svidd: Slå av, gå unna, og hent en voksen.

**Slik starter du**

1. Sett støpselet i veggen.
2. Vri bryteren (5) til PÅ. **Når** lampa (4) lyser, er senderen klar.
3. Snakk i mikrofonen. Viseren (1) skal bevege seg.
4. Vri knott 3 til lyden er klar.` },
      { tab: [["Hva er galt?", "Hva kan det være?", "Gjør dette"], ["Lampa lyser ikke.", "Den får ikke strøm.", "Se etter støpselet."], ["Lampa lyser, men viseren står stille.", "Mikrofonen er løs.", "Trykk kontakten (6) helt inn."], ["Viseren går, men høyttaleren er stille.", "Lyden er skrudd ned.", "Vri knott 2 mot høyre."], ["Det piper.", "Mikrofonen er for nær høyttaleren.", "Flytt den minst to meter unna."]], t: "«Hva er galt?» Fra side 2 i heftet." },
      "Du leser ikke ei bruksanvisning fra begynnelsen til slutten, slik du leser en fortelling. Du leter etter **ett** svar:\n1. Hva er problemet mitt? Finn et stikkord: *lampe*.\n2. Se på overskriftene. Hvilken del handler om problemer?\n3. Finn riktig rad, og les **hele** raden.\n4. Se etter de små ordene *hvis, når, aldri* og *minst*. De er små, men de bestemmer.",
      { eks: "Hva er galt med senderen?", los: ["**Stikkord:** Lampa er mørk.", "**Riktig sted:** «Hva er galt?», første rad. *Lampa lyser ikke. Den får ikke strøm. Se etter støpselet.*", "**De ser etter.** Støpselet ligger på gulvet. I kontakten sitter det et annet støpsel. Det går til en liten, splitter ny fryseboks.", "«Silda», sier Selma."] },
      { les: "Ti minutter", tekst: `Ti minutter over fem kommer lyden tilbake. Da har telefonen ringt fire ganger. Edvard lurer på om de er syke. Samira spør om de vil ha boller. Petter sier at det var den dårligste sendinga til nå.

I døra står havnesjefen. Hun er andpusten.

«Jeg gikk tilfeldigvis forbi», sier hun. «Er det noe galt med senderen?»

«Nei, det går bra nå», sier Leo.

Una ser lenge på henne. «Hvordan visste du at det var stille?» spør hun.` },
      { feil: "«Trykk **to** ganger» ble lest som «trykk på knappen».", rett: "Tall og små ord er det viktigste i ei bruksanvisning. *Minst* to meter er noe annet enn *høyst* to meter. Les hele punktet før du gjør noe." }
    ], oppg: [
      O(1, "Bruk bruksanvisningen.\n\na) Hvilket nummer har lampa?\n\nb) Hva gjør du hvis det piper?", "a) 4, b) Flytter mikrofonen minst to meter unna høyttaleren."),
      O(2, "Viseren står stille, men lampa lyser. Hva gjør du? Hvilken rad fant du svaret i?", "Jeg trykker mikrofonkontakten (6) helt inn. Svaret står i den andre raden under overskriftene.", { linjer: 2 }),
      O(3, "Hvorfor står advarselen **først** og ikke sist?", "For eksempel: Fordi du må lese den før du tar på senderen. Står den sist, kan det være for sent.", { linjer: 2 }),
      O(4, "Kåre leste: «Ta aldri på senderen med våte hender.» Da tok han på seg våte votter. Hva har han misforstått? Skriv advarselen så tydelig at ikke engang Kåre kan ta feil.", "For eksempel: Det er vannet som er farlig, ikke hendene. Ny advarsel: Vann og strøm er farlig sammen. Alt som tar på senderen, må være helt tørt.", { linjer: 3 }),
      O(5, "Lag tabellen «Hva er galt?» for noe du kan: en sykkel, et spill eller en lillebror. Minst tre rader.", "For eksempel for en lillebror: Han skriker. Han er sulten. Gi ham banan. / Han er helt stille. Han har funnet tusjene. Løp.", { f: fig(1000, 330, R(6, 6, 988, 318, "#fffdf6", 14, 2.8) + R(6, 6, 988, 58, "#ffe3d6", 14, 2.8) + ["Hva er galt?", "Hva kan det være?", "Gjør dette"].map((t, i) => TX(170 + i * 330, 44, t, { s: 28 })).join("") + [150, 238].map(y => P(`M6 ${y}H994`, "none", 2)).join("") + [335, 665].map(x => P(`M${x} 6V324`, "none", 2)).join(""), "Tom tabell med tre kolonner") })
    ] },
    { navn: "Bland, rull og smak", ferd: ["s4-instruks"], antall: [1, 1, 0, 0, 1], inn: [
      "Samira er syk, og bakeriet er stengt. For å holde humøret oppe leser Selma en oppskrift på lufta. Det er første gang Selma sier mer enn tre setninger etter hverandre.",
      { les: "Havregrynskuler", av: "Oppskrift, omtrent 20 kuler", f: fig(1000, 220, R(4, 4, 992, 212, "#fff3cf", 18, 0) + E(270, 176, 170, 22, "#fff") + [[180, 150], [232, 156], [286, 156], [340, 150], [206, 116], [260, 118], [314, 116], [234, 82], [288, 82]].map(([x, y]) => C(x, y, 28, "#7a4a2a") + [[-10, -8], [6, -12], [12, 4], [-6, 8], [2, -1]].map(([a, b]) => `<path d="M${x + a} ${y + b}l5 3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`).join("")).join("") + P("M560 120H760C756 170 730 190 660 190C590 190 564 170 560 120Z", "#6fb6e0") + E(660, 120, 100, 18, "#7a4a2a") + `<path d="M690 116L760 34" stroke="#b98a5c" stroke-width="12" stroke-linecap="round"/>` + R(850, 90, 84, 100, "#ffd9cf", 8) + TX(892, 146, "kakao", { s: 22 }), "Et fat med havregrynskuler, en bolle og en eske kakao"), tekst: `**Du trenger**

- 100 g mykt smør
- 1 dl sukker
- 3 dl havregryn
- 2 ss kakao
- 1 ts vaniljesukker
- litt kokos

**Slik gjør du**

1. Vask hendene.
2. Rør smør og sukker sammen i en bolle.
3. Bland i havregryn, kakao og vaniljesukker.
4. Rull deigen til små kuler.
5. Trill kulene i kokos.
6. Sett dem i kjøleskapet i en halv time. Vent. (Dette er det vanskeligste steget.)` },
      "En oppskrift er en **instruks**: en tekst som får noen til å gjøre noe riktig, uten at du står ved siden av. Den har to deler, og rekkefølgen er viktig. Hadde det stått «Husk å ha smurt formen» i steg 6, var det for sent.\n\n### Verb som gir beskjed\nHvert steg begynner med verbet i **imperativ**, også kalt bydeform: *Rør! Bland! Rull!* Du lager den ved å ta bort *å* og den siste *e*-en:",
      { tab: [["Infinitiv", "Imperativ", "Legg merke til"], ["å blande, å rulle, å steke", "**bland, rull, stek**", "e-en forsvinner"], ["å ta, å gå, å snu", "**ta, gå, snu**", "ingen e å ta bort"], ["å komme, å drømme", "**kom, drøm**", "aldri to m-er til slutt i et ord"], ["å åpne, å sykle", "**åpne, sykle**", "e-en kan stå, for *åpn* og *sykl* er vanskelige å si"]] },
      { eks: "Hva mangler? *Smør brødskiva. Legg på ost. Stek i ovnen.*", los: ["**Lat som du aldri har gjort det før.** Hvor varm skal ovnen være? Hvor lenge?", "**Hva kan gå galt?** Uten tid blir skiva kull. Uten grytekluter blir fingrene det samme.", "**Bedre:** *Sett ovnen på 225 grader. Smør brødskiva, og legg på ost. Stek den midt i ovnen i fem minutter, til osten bobler. Bruk grytekluter når du tar den ut.*"] },
      { feil: "«Ta litt mel og stek til den er ferdig.»", rett: "Hvor mye er *litt*? Hvordan ser *ferdig* ut? Bruk **mål** (dl, minutter, cm) og **tegn** leseren kan se: «til osten bobler»." },
      { gjor: "**Robotleken:** Skriv en instruks for noe du gjør hver dag, for eksempel å smøre ei brødskive eller ta på en sokk. En annen er robot og gjør *akkurat* det som står, ikke mer. Hvor gikk det galt? Rett teksten, og prøv en gang til." }
    ], oppg: [
      O(3, "Skriv verbene i imperativ.\n\na) å skrelle\n\nb) å snu\n\nc) å kutte\n\nd) å gjemme", "a) skrell, b) snu, c) kutt, d) gjem (bare én m til slutt)"),
      O(4, "Skriv en oppskrift på noe som ikke kan spises: en god mandag, en krangel eller en bestevenn. Ha med *Du trenger* og *Slik gjør du*.", "For eksempel: En god mandag. Du trenger: 1 frokost, 2 sokker som er like, 1 venn. Slik gjør du: Stå opp før klokka ringer. Finn vennen. Del en hemmelighet. La det hvile til tirsdag.", { linjer: 7 })
    ] },
    { navn: "Under, bak, aldri", ferd: ["s4-adverb-prep"], antall: [1, 1, 1, 0, 0], inn: [
      "Leo gir seg ikke. Han lager en etterlysning på radio: «Savnet: Direktøren. Han er svart. Han sitter ofte. Han er der.»\n\n«Hvor er *der*?» spør Mira.\n\nLeo mangler to slags småord. De er korte, men uten dem finner ingen fram.",
      { f: HAVN(400, G(500, 350, 1.02, vakthus({})) + G(180, 372, .9, maake()) + TX(180, 300, "ved siden av", { s: 26, f: "#fff" }) + TX(720, 70, "over", { s: 26 }) + G(640, 88, .7, maake()) + G(796, 300, .7, G(0, 0, 1, P("M-60 -10H60L46 20H-46Z", "#8a5c38"))) + G(796, 294, .6, skarv({ vinger: false })) + TX(796, 340, "i båten", { s: 26, f: "#fff" }) + TX(322, 372, "foran", { s: 26, f: MORK }) + G(410, 384, .7, katt()), "Havna med en måse ved siden av huset, en måse over, en katt foran og en skarv i en båt", {}), t: "Preposisjonene sier hvor dyrene er." },
      "**Preposisjoner** står foran et substantiv eller et pronomen: **på** masta, **under** kaia, **bak** skuret, **til** henne. Mange forteller *hvor* noe er. Andre knytter ting sammen på andre måter: et brev **fra** Gudrun, ei bok **om** skarver, te **med** honning.",
      "**Adverb** sier mer om det som *skjer*:",
      { tab: [["Spørsmål", "Adverb", "Setning"], ["når og hvor ofte?", "nå, snart, ofte, alltid, aldri", "Skarven sitter **ofte** stille."], ["hvor?", "her, der, hjem, ute, borte", "Skarven er **borte**."], ["hvordan?", "sakte, fort, høyt, forsiktig", "Den fløy **sakte**."], ["ikke eller kanskje?", "ikke, kanskje, sikkert", "Den kommer **kanskje** tilbake."]], t: "Stryk adverbet, og setningen er fortsatt hel. Men meningen kan bli snudd på hodet: Prøv å stryke «ikke»." },
      { eks: "Hjelp Leo med etterlysningen.", los: ["**Hvor satt han?** *På* masta, *over* taket på vaktrommet.", "**Når og hvor ofte?** Han satt der *alltid* klokka fem.", "**Hvordan ser vi ham?** Med vingene ut, *helt* stille.", "*Savnet: Direktøren. Han er svart og stor. Han satt alltid **på** masta **ved** vaktrommet **fra** klokka fem **til** solnedgang. Nå er han **borte**. **Kanskje** har han fløyet **mot** Skarvøya.*"] },
      { feil: "«Jeg gleder meg **på** ferien.» «Vi er flinke **i** å bake.»", rett: "Preposisjoner er ofte bestemt av ordet foran: glede seg **til**, flink **til**, redd **for**, glad **i**. Det finnes ingen regel for det. Du må lære dem sammen, som et par. Lurer du, slår du opp det *første* ordet i ordboka og ser på eksemplene." },
      { snakk: "**Gjemmeleken:** Én gjemmer en liten ting og forklarer hvor den er, med bare *tre* preposisjoner. De andre leter. Bytt på." }
    ], oppg: [
      O(2, "Finn preposisjonen.\n\na) Silda ligger i fryseren.\n\nb) Vi fikk et kort fra Marek.\n\nc) Selma sover under benken.", "a) i, b) fra, c) under"),
      O(3, "Sett inn et adverb, så setningen betyr noe helt annet.\n\na) Jeg pusser … tennene.\n\nb) Kåre kan … svømme.", "For eksempel: a) Jeg pusser alltid / aldri tennene. b) Kåre kan ikke / kanskje svømme."),
      O(4, "Er ordet en **preposisjon** eller et **adverb**?\n\na) Skarven sitter **ute**.\n\nb) Skarven sitter **på** masta.\n\nc) Vi ringer **snart**.\n\nd) Her er et brev **til** Marek.", "a) adverb (hvor), b) preposisjon (foran *masta*), c) adverb (når), d) preposisjon (foran *Marek*)"),
      O(5, "Skriv veien fra døra di til et hemmelig sted, uten å si hva stedet er. Bruk minst seks preposisjoner og to adverb. La noen følge den.", "For eksempel: Gå ut av døra, forbi postkassa og over veien. Følg gjerdet sakte til du er ved siden av en stor stein. Se bak den.", { linjer: 5 })
    ] },
    { navn: "E-posten til kommunen", ferd: ["s4-brev"], antall: [0, 1, 1, 0, 0], inn: [
      "«Vi kan jo spørre kommunen om å få beholde rommet uansett», sier Mira. Hun skriver en **e-post**.",
      { f: fig(1000, 470, R(130, 6, 864, 458, "#fffdf6", 14, 3) + R(130, 6, 864, 50, "#cfe0ee", 14, 3) + [["Til:", "postmottak hos kommunen", 96], ["Emne:", "Kan Radio Skarv få beholde vaktrommet på havna?", 142]].map(([a, b, y]) => TX(156, y, a, { s: 26, a: "start", f: MORK }) + TX(246, y, b, { s: 26, a: "start", v: a === "Emne:" ? 700 : 400 }) + `<path d="M150 ${y + 14}H974" stroke="#b9c3d0" stroke-width="2"/>`).join("") + ["Hei!", "Vi er fem stykker som lager radio i det gamle vaktrommet på havna.", "Vi får bare være der hvis vi har ti lyttere til sankthans. Nå har vi åtte.", "Kan vi få beholde rommet likevel? Vi vil gjerne ha svar før 23. juni.", "Vennlig hilsen", "Mira, redaktør i Radio Skarv"].map((t, i) => TX(156, [200, 244, 282, 336, 396, 432][i], t, { s: 25, a: "start", v: 400 })).join("") + [["emne", 142, 134], ["hilsen", 200, 192], ["sak", 260, 254], ["ønske", 336, 328], ["avslutning", 412, 404]].map(([t, y]) => TX(4, y, t, { s: 24, a: "start", f: RODT })).join(""), "E-posten fra Mira med navn på delene: emne, hilsen, sak, ønske og avslutning"), t: "Delene i en e-post." },
      "Mira sier hvem de er, hva saken er, og hva hun ønsker svar på. Det tar fem setninger. Den som får tretti e-poster om dagen, er glad for det.",
      { les: "Svaret fra kommunen", av: "E-post", tekst: `Hei, Mira!

Takk for e-posten. Vaktrommet på havna står på lista over hus som skal rives, fordi ingen brukte det.

I september fikk vi brev fra havnesjefen. Hun skrev at rommet var *i bruk*, og ba oss vente. Vi ble enige om dette: Kan hun vise oss ti lyttere den 23. juni, blir huset stående.

Vennlig hilsen Terje Moen, eiendomsavdelingen` },
      "Mira leser det to ganger. Så leser hun det høyt.\n\n«Rives?» sier Leo. «Hun sa jo *tau*!»\n\n«Står det noe om tau?» spør Una.\n\nDet gjør det ikke.",
      { tab: [["", "Til en venn", "Til en du ikke kjenner"], ["**Hilsen**", "Heisann!", "Hei, / Til rektor Berg"], ["**Språk**", "Du aner ikke hva som skjedde", "Jeg skriver fordi …"], ["**Avslutning**", "Klem / Snakkes", "Vennlig hilsen + navnet ditt"]] },
      { eks: "Hva er et godt emne?", los: ["*Hei* sier ingenting. *Viktig!!!* ligner søppelpost.", "*Spørsmål* er bedre, men om hva?", "**Kan fjerdeklasse få låne gymsalen på torsdag?** Nå vet rektor hva det gjelder før hun har åpnet e-posten."] },
      { regel: "Send aldri passord eller adressen din til noen du ikke kjenner, og ikke bilder av andre uten at de har sagt ja. Får du et brev eller en e-post som sier at du må skynde deg og trykke på noe: Vis det til en voksen.", navn: "Nettvett" },
      { feil: "Å skrive hele historien fra begynnelsen: «Hei! Det begynte i fjor da Omar fant ei dør …»", rett: "Kom til saken i den **første** setningen. Resten kan komme etterpå, hvis noen spør." }
    ], oppg: [
      O(1, "Hvilken avslutning passer til rektor?\n\na) Klemklem og hadebra\n\nb) Vennlig hilsen Ibrahim, 4B\n\nc) Snakkes!", "b"),
      O(4, "Skriv en e-post til rektor eller kommunen om noe du vil spørre om. Bruk skjemaet.", "Sjekk: Forstår leseren saken etter første setning? Står det hva du ønsker, og når du trenger svar?", { f: skjema([["Emne", 1], ["Hilsen", 1], ["Saken", 2], ["Jeg ønsker", 1], ["Avslutning", 1]]) }),
      O(5, "Hva har Mira nettopp funnet ut om havnesjefen? Hvorfor sa hun «tau», tror du?", "For eksempel: Hun prøver å redde huset, og hun fikk kommunen til å vente. Kanskje sa hun tau fordi hun ikke ville at de skulle vite at huset kunne bli revet, eller fordi hun ikke vil vise at hun bryr seg.", { linjer: 4 })
    ] },
    { navn: "Bodil og de tusen bøkene", ferd: ["l4-bok"], km: "KM14166", antall: [0, 0, 0, 0, 0], inn: [
      "Det regner, og alle er litt motløse. Da er biblioteket et godt sted. «Hva slags bok vil dere ha?» spør bibliotekaren Bodil.\n\n«En god», sier Leo.\n\n«God for *hvem*?» spør Bodil.",
      "Det finnes bøker om alt, og ingen rekker å lese alle. Å finne *din* bok er en ferdighet, og du kan øve på den. Spør deg selv:\n- **Hva har jeg lyst på?** Noe skummelt, noe sant eller noe å le av? Det kalles **sjanger**: krim, fantasy, fakta, dikt, tegneserie, humor.\n- **Hva likte jeg sist?** Kanskje finnes det flere av samme forfatter.\n- **Hvor vanskelig er den?** Les en side. Er det mer enn fem ord du ikke forstår, kan boka bli tung alene. Da kan noen lese den med deg, eller du kan høre den som lydbok.",
      { f: fig(1000, 316, R(4, 4, 992, 308, "#f3e6d0", 18, 0) + forside(40, 22, 1, "Natta på Skjær 9", "#2a2f4e", R(0, 200, 200, 80, "#1c3a55", 0, 0) + P("M60 210C70 180 140 180 150 210Z", "#8d8f86", 2.6) + R(98, 140, 14, 46, "#fff", 2, 2.4) + R(94, 128, 22, 14, "#ffe08a", 3, 2.4), { av: "krim" }) + forside(280, 22, 1, "Alt om blekksprut", "#c96f8b", G(104, 176, 1, E(0, -14, 34, 40, "#f7c9a0") + [-30, -18, -6, 6, 18, 30].map(x => `<path d="M${x} 18q${x / 2} 22 ${x * .3} 40" fill="none" stroke="${S}" stroke-width="11" stroke-linecap="round"/><path d="M${x} 18q${x / 2} 22 ${x * .3} 40" fill="none" stroke="#f7c9a0" stroke-width="6" stroke-linecap="round"/>`).join("") + C(-11, -18, 6, "#fff", 2) + C(11, -18, 6, "#fff", 2) + C(-10, -17, 2.6, S, 0) + C(12, -17, 2.6, S, 0)), { av: "fakta" }) + forside(520, 22, 1, "Dragen som ikke tente", "#3f9d58", G(104, 210, 1, P("M-60 10C-70 -40 -20 -60 10 -50C20 -84 60 -80 62 -60C64 -44 40 -44 36 -34C50 -10 40 10 20 10Z", "#a9d38c") + C(44, -64, 4, S, 0) + P("M66 -58l20 -6M66 -52l18 4", "none", 3.4)), { av: "fantasy" }) + forside(760, 22, 1, "101 grusomme vitser", "#f3b321", G(106, 190, 1, C(0, 0, 46, "#fff6c9") + P("M-28 8C-14 40 14 40 28 8Z", "#8d2f45", 3) + P("M-26 -12l14 -6M26 -12l-14 -6", "none", 4)), { tf: S, av: "humor" }), "Fire bokforsider: Natta på Skjær 9, Alt om blekksprut, Dragen som ikke tente og 101 grusomme vitser"), t: "Bøkene på bordet til Bodil. (De finnes bare i denne boka, dessverre.)" },
      { les: "Fra baksida av «Natta på Skjær 9»", tekst: `Fyret har stått tomt i tolv år. Så hvem er det som tenner lyset hver natt klokka 03.09?

Ella og Jonas har fått en båt, en lykt og ett døgn på seg. Det de *ikke* har fått, er hele sannheten.` },
      "Baksida er laget for å lokke. Den er nesten en reklame. Derfor er det lurt å lese **bokomtaler** også, skrevet av noen som har lest boka. Her er to om den samme:",
      { rad: [{ f: F.ark("Terningkast 5. Jeg leste den på én kveld og måtte ha lyset på. Tidevannet er skumlere enn skurken! Slutten kom litt fort, men jeg vil lese neste bok i serien med en gang. – Petter", { tittel: "Omtale 1", farge: "gronn" }) }, { f: F.ark("Terningkast 3. Starten er spennende, men så er det tjue sider om båtmotorer. Jeg skjønte hvem som tente lyset allerede på side 40. Fin for dem som liker båter. – Una", { tittel: "Omtale 2", farge: "gul" }) }] },
      { eks: "Petter ga 5 og Una ga 3. Hvem skal du stole på?", los: ["**Begge.** Et terningkast er en mening, ikke fakta.", "**Se etter grunnen.** Petter liker at det er nifst. Una synes det er for mye om motorer.", "**Hvem ligner du på?** Liker du båter og skumle bøker, er dette kanskje boka di. Hater du å gjette slutten for tidlig, velg en annen.", "Det er begrunnelsen som hjelper deg, ikke tallet."] },
      { feil: "«Jeg må lese ferdig alle bøker jeg begynner på.»", rett: "Gi boka en sjanse, for eksempel tjue sider. Så er det lov å bytte. Bodil bytter selv hele tida. Det finnes ei bok til." },
      { les: "På vei ut", tekst: `«Forresten», sier Bodil idet de går. «Dere kjenner vel den som sitter ved bordet under vinduet? Hver onsdag. Skriver og skriver. Med blyant.»

Alle fem snur seg.

«Hvem da?» sier Mira.

Bodil smiler og stempler ei bok. «Jeg røper aldri hva lånerne mine driver med», sier hun.` },
      { gjor: "Gå til et bibliotek, og lån tre bøker: én du er sikker på, én i en sjanger du aldri har prøvd, og én du velger bare for forsida. Les ti sider i hver. Hvilken vant? Hadde du gjettet det på forhånd?", navn: "Tre bøker" }
    ], oppg: [
      O(1, "Er det fakta om boka eller en mening?\n\na) Boka har 120 sider.\n\nb) Slutten kom litt fort.\n\nc) Den handler om et fyr.\n\nd) Den er fin for dem som liker båter.", "a) fakta, b) mening, c) fakta, d) mening"),
      O(2, "Hvilken av de fire bøkene passer til hvem?\n\na) Aisha vil vite hvor mange hjerter en blekksprut har.\n\nb) Noah vil ha magi.\n\nc) Mina liker å løse mysterier.", "a) Alt om blekksprut (svaret er tre), b) Dragen som ikke tente, c) Natta på Skjær 9"),
      O(3, "Baksida av «Natta på Skjær 9» bruker tre knep for å lokke deg. Finn minst to.", "For eksempel: Den stiller et spørsmål. Den gir dem dårlig tid (ett døgn). Den sier at noe er hemmelig (ikke hele sannheten).", { linjer: 2 }),
      O(4, "Skriv baksideteksten til «Dragen som ikke tente». Lokk leseren, men ikke røp slutten.", "For eksempel: Alle drager i Askedalen spruter ild når de fyller ti. Alle unntatt Glo. Hun hikker såpebobler. Så kommer den kaldeste vinteren på hundre år …", { linjer: 4 }),
      O(5, "Skriv en omtale av ei bok du har lest. Den skal ha: hva den handler om (uten slutten), hva du mente, *hvorfor*, og hvem den passer for.", "Sjekk: Er «hvorfor» med minst to ganger? Kan en som er uenig med deg, også ha nytte av omtalen?", { linjer: 8 })
    ] }
  ],
  sam: ["**Bruksanvisning:** Finn et stikkord, riktig overskrift og riktig rad. Les hele punktet. Se etter hvis, når og aldri.", "**Instruks:** Du trenger, så stegene i rekkefølge. Verb i imperativ: rør, bland, kom.", "**Preposisjoner** står foran et substantiv: på masta, under kaia. **Adverb** sier når, hvor, hvordan eller ikke.", "**E-post:** emne, hilsen, sak, ønske, avslutning. Kom til saken med en gang.", "**Bøker:** Velg etter sjanger, baksida, en prøveside og omtaler. Terningkast er en mening. Se etter hvorfor."],
  samf: HAVN(500, G(700, 398, .92, vakthus({ rampe: true, lys: true })) + G(120, 452, .96, f4("omar", { munn: "smil" })) + G(270, 452, .96, f4("una", { munn: "smil", h: [44, -120] })) + G(410, 452, .96, f4("leo", { munn: "o" })) + boble(170, 40, 380, 76, "Åtte lyttere. To til!", { til: [-60, 96], s: 32 }), "Omar, Una og Leo på kaia. De teller: Åtte lyttere. To til!")
},
/* ==================== 9 ==================== */
{
  navn: "Den tiende lytteren",
  f: HAVN(486, G(760, 386, 1.08, vakthus({ rampe: true, lys: true })) + `<path d="M20 60Q250 120 500 60T990 60" fill="none" stroke="${S}" stroke-width="3"/>` + [...Array(14)].map((_, i) => { const x = 60 + i * 68; return P(`M${x - 18} ${78 + 14 * Math.sin(i * .9)}h36l-18 34Z`, ["#d8432a", "#f3b321", "#3f9d58", "#3f7fc1"][i % 4], 2.4); }).join("") + [["edvard", 70], ["samira", 150], ["petter", 226], ["gudrun", 302], ["elin", 384], ["marek", 466]].map(([n, x], i) => G(x, 434 + (i % 2) * 14, .92, f4(n, { munn: i % 2 ? "smil" : "ler", se: 5 }))).join("") + G(590, 438, .92, selma({ munn: "smil" })), "Sankthans på havna, med vimpler og mange lyttere foran vaktrommet"),
  laer: ["plukke ut stikkord og lage et godt lysbilde", "planlegge og holde et foredrag", "sette sammen tekst, bilde og lyd til ditt eget program", "samle spor fra en hel bok"],
  inn: [
    { les: "Ti dager igjen", tekst: `Mira har skrevet det på tavla: *Åtte lyttere. Ti dager. Huset blir revet hvis vi ikke får to til.*

«Folk vet jo ikke at vi finnes», sier Omar.

«Da må vi fortelle dem det», sier Mira. «Ikke på radio. Ansikt til ansikt.»

«Foran *folk*?» sier Leo. Han er blitt litt blek.

«Du har snakket på radio i et helt år.»

«Der ser de meg jo ikke!»

Det blir bestemt likevel. Den 23. juni, klokka fire, skal de fem holde et foredrag om Radio Skarv midt på kaia. Klokka fem sender de. Etter det kommer mannen fra kommunen for å telle.` }
  ],
  del: [
    { navn: "Færre ord på veggen", ferd: ["s4-stikkord"], antall: [1, 1, 1, 0, 0], inn: [
      "Leo har laget et lysbilde. Mira har laget et annet om det samme. Hvilket vil du helst se på mens noen snakker?",
      { rad: [{ f: lysbilde("", ["Vi begynte med Radio Skarv i september", "da vi fikk låne det gamle vaktrommet på", "havna som er fra 1958 og har en sender", "som heter S-40 og vi sender hver fredag", "klokka fem og vi har nyheter og leserbrev", "og intervjuer og fortellinger og dikt og", "Selma sier hvor mye sild det er og det er", "som regel litt og så har vi en skarv på"], "", { s: 20 }), t: "Leo sitt lysbilde" }, { f: lysbilde("Hver fredag klokka fem", [], G(150, 232, 1.05, skarv()) + bolger(330, 150, { n: 4, s: 1.4, f: RODT })), t: "Mira sitt lysbilde" }] },
      "Vi klarer ikke å lese én ting og høre en annen samtidig. Prøv selv: Les en side mens noen forteller deg noe annet. Er veggen full av tekst, leser alle ferdig, og så hører de ikke på deg.\n\nEt **lysbilde** skal hjelpe den som *ser på*: et bilde og noen få ord. **Stikkordene** er til *deg*. De står på et lite kort i hånda.",
      "### Fra setning til stikkord\nEt stikkord er et ord eller to som får deg til å huske resten. Stryk alt du kan klare deg uten:",
      { eks: "Gjør om til stikkord: *Vaktrommet ble bygd i 1958, og her satt det folk hver natt og passet på båtene.*", los: ["**Stryk de små ordene:** og, her, satt det, på.", "**Behold det du kan komme til å glemme:** tall, navn og fagord. *1958.*", "**Behold ett ord som åpner resten:** *nattevakt, båter*.", "Kortet blir: **1958 – nattevakt – båter**. Fortell setningen høyt ut fra de tre ordene. Klarer du det, er stikkordene gode."] },
      { f: fig(1000, 236, [["1", "ÅPNING", ["åtte lyttere + én skarv", "spørsmål: hvem har radio?"]], ["2", "ROMMET", ["1958 – nattevakt", "Gudrun, skodda, sangen"]], ["3", "TAKK", ["fredag kl. 5", "«Hører du?»"]]].map(([n, t, l], i) => G(170 + i * 330, 118, 1, `<g transform="rotate(${[-2, 1, -1][i]})">` + R(-152, -96, 304, 192, "#fffdf6", 10, 3) + C(-122, -66, 20, YF, 2.6) + TX(-122, -57, n, { s: 25 }) + TX(-90, -56, t, { s: 27, a: "start", f: RODT }) + l.map((q, j) => TX(-130, 0 + j * 46, q, { s: Math.min(25, 25 * 262 / tb(q, 25)), a: "start", v: 400 })).join("") + "</g>")).join(""), "Tre talekort med stikkord"), t: "Talekortene til Omar. Tallet i hjørnet er lurt å ha hvis du mister dem i gulvet." },
      { regel: "- **Ett** poeng per lysbilde.\n- Høyst **seks–sju ord**.\n- Et **bilde** som viser det du snakker om, stort nok til bakerste rad.\n- Skriv hvem som har laget bildet, hvis det ikke er deg.", navn: "Gode lysbilder" },
      { feil: "Et kult bilde av en tiger på lysbildet om havna, «fordi det er fint».", rett: "Da tenker alle på tigeren. Bildet skal **hjelpe** det du sier. Har du ikke et bilde som passer, er en tom vegg bedre." }
    ], oppg: [
      O(3, "Skriv høyst fem stikkord til dette avsnittet: *Skarven har ikke helt vanntette fjær. Derfor blir den våt når den dykker, og må sitte med vingene ut for å tørke. Det gjør den på stolper og skjær.*", "For eksempel: våte fjær – dykker – tørker vingene – stolper", { linjer: 1 }),
      O(4, "Tegn et lysbilde til avsnittet over. Høyst fem ord og én tegning.", "For eksempel en skarv med dråper og teksten «Derfor sitter den slik».", { f: lysbilde("", [], "", { h: 260 }) }),
      O(5, "Leo vil ha med alt fordi han er redd for å glemme noe. Gi ham to råd, og forklar hvorfor de virker.", "For eksempel: Skriv det på et kort i stedet for på veggen, så ser bare du det. Øv høyt tre ganger, for da husker kroppen rekkefølgen, og du trenger færre ord.", { linjer: 3 })
    ] },
    { navn: "Knærne til Leo", ferd: ["s4-foredrag"], km: "KM14154", antall: [0, 1, 1, 1, 0], inn: [
      "Et **foredrag** er å fortelle andre om noe du kan. Det har tre deler, akkurat som en god fortelling:",
      { tab: [["Del", "Hva du gjør", "Slik sa Omar det"], ["**Åpning**", "Få dem til å lure på noe. Et spørsmål, en ting eller noe overraskende.", "«Hvem av dere har hørt en ku på radio? Vent litt.»"], ["**Innhold**", "To–tre ting, én om gangen. Et eksempel til hver.", "Rommet. Sendinga. Lytterne."], ["**Avslutning**", "Det viktigste en gang til. Så takk, og spørsmål.", "«Så: fredag klokka fem. Hører du?»"]] },
      { feil: "«Hei, vi skal ha om Radio Skarv. Det er ikke så spennende, men …»", rett: "Si aldri unnskyld før du har begynt. Hopp rett inn: *I september fant vi en dør med rust på.* Nå vil alle vite hva som var bak." },
      { les: "Generalprøven", tekst: `Dagen før øver de foran Edvard. Leo skal si to setninger. Knærne hans skjelver så knappene i lomma rasler.

«Jeg er ikke nervøs», sier han. «Jeg er *kald*.»

«Det er juni», sier Mira.

Edvard lener seg fram. «Jeg spilte trompet i førti år», sier han. «Før hver eneste konsert var jeg sikker på at jeg skulle dø. Vet du hva jeg gjorde?»

«Døde?» sier Leo.

«Jeg fant ett vennlig ansikt i salen. Så spilte jeg bare til det.»

Neste gang Leo prøver, ser han på Edvard. Stemmen skjelver på det første ordet, og på det andre. På det tredje er den der.` },
      "### Når du er nervøs\nNesten alle som skal stå foran andre, er nervøse. Det er kroppen som gjør seg klar. Det går ikke an å slå det av, men du kan gjøre det lettere:\n- **Øv høyt**, stående, minst tre ganger. Inni hodet teller ikke.\n- Pust ut *lenge* før du begynner.\n- Se på ett vennlig ansikt om gangen.\n- Mister du tråden, ser du på kortet, tar en pause og går videre. Pausen føles lang for deg, men ingen andre merker den.",
      { eks: "Hvordan kan du bruke stemmen? *Så ble det helt stille.*", los: ["**Fart:** Si *Så ble det* i vanlig fart, og sakk ned på *helt stille*.", "**Pause:** Vent ett sekund etterpå. Da *hører* de stillheten.", "**Styrke:** Lavere stemme får folk til å lene seg fram. Roper du alt, slutter de å lytte."] },
      "### Med eller uten skjerm\nEt foredrag trenger ikke lysbilder. Selma tar med ei ekte sild og setter den på bordet. Det er ingen som glemmer det foredraget. Tenk på hva som hjelper: et bilde, en ting, en lyd, et kart du tegner mens du snakker, eller ingenting.",
      { regel: "**Den som hører på, har også en jobb:** Se på den som snakker. Vent med spørsmål til slutt. Spør om noe du *lurer på*, og si én ting som var bra.", navn: "Publikum" },
      { gjor: "Hold et foredrag på to–tre minutter om noe du kan. Hold det to ganger: én gang med et lysbilde eller en plakat, og én gang med bare stemmen og en ting du holder i hånda. Hva ble annerledes? Hvilken likte de som hørte på, best?", navn: "Prøv begge deler" }
    ], oppg: [
      O(1, "Hører det til åpningen, innholdet eller avslutningen?\n\na) Er det noen som har spørsmål?\n\nb) Visste dere at en skarv kan veie over tre kilo?\n\nc) For det andre bygger de reir av tang og kvister.", "a) avslutningen, b) åpningen (eller innholdet), c) innholdet"),
      O(3, "Lag to ulike åpninger til et foredrag om *tannlegen*: ett spørsmål og én overraskelse.", "For eksempel: Hvem her har løpt fra en tannlege? / Jeg har med meg en tann. Den er min.", { linjer: 2 }),
      O(4, "Planlegg foredraget ditt. Bare stikkord!", "Sjekk: Er åpningen noe som får folk til å lure? Har du høyst tre ting i innholdet? Vet du hva den siste setningen skal være?", { f: skjema([["Åpning", 1], ["Det første", 1], ["Det andre", 1], ["Det tredje", 1], ["Avslutning", 1]]) }),
      O(5, "Hold foredraget for noen. Be dem svare på: *Hva husker du best? Hva lurer du fortsatt på?* Skriv ned svarene. Hva vil du gjøre annerledes neste gang?", "Svaret er ditt eget. Husker de noe annet enn det du ville at de skulle huske? Da må det viktigste komme tydeligere fram.", { linjer: 5 })
    ] },
    { navn: "Ditt eget program", ferd: [], km: "KM14155", inn: [
      "Hele boka har du lest om Radio Skarv. Nå skal du lage *din* sending. Den trenger ingen sender. Den kan være et opptak, en forestilling i stua, et veggprogram på papir eller en tegneserie med lydord.",
      "Et program er en **sammensatt tekst**. Det betyr at flere uttrykk jobber sammen: ord, lyd, musikk, bilder. Hvert av dem gjør det *det* er best til. Et bilde viser hvordan noe ser ut på et øyeblikk. Ord kan fortelle hva noen tenker. En lyd kan si at det er natt.",
      { rad: [["", RODT, "Bare bildet."], ["HVAL I HAVNA!", RODT, "Med én overskrift."], ["Hvem snudde Kåre?", BLA, "Med en annen."]].map(([t, f, u]) => ({ f: fig(320, 240, klipp(`<rect x="4" y="4" width="312" height="232" rx="18"/>`, R(0, 0, 320, 240, "#d3ecf7", 0, 0) + G(160, 176, 1, P("M-92 22C-88 -14 -64 -30 -40 -30H52C78 -28 94 -8 100 22Z", "#3f7fc1") + `<path d="M-78 -2H92" stroke="#fff6e0" stroke-width="5"/>`) + R(0, 184, 320, 60, "#5b6f8c", 0, 0) + `<path d="M20 200q14 -9 28 0t28 0M200 214q14 -9 28 0t28 0" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round"/>`) + R(4, 4, 312, 232, "none", 18, 2.6) + (t ? TX(160, 70, t, { s: 30, f }) : ""), "Noe blått og rundt i vannet. " + t), t: u })), t: "Bildet er helt likt i alle tre. Det er ordene som bestemmer hva du ser." },
      "### Kjøreplanen\nEn **kjøreplan** er lista over alt som skal med, i rekkefølge og med tid. Her er den til den aller siste sendinga før sommeren:",
      { tab: [["Tid", "Hva", "Hvem", "Lyd"], ["0.00", "Kjenningsmelodi", "Una", "fløyte: «Skru på»"], ["0.30", "Hilsen og hva som kommer", "Omar", "–"], ["1.00", "Nyheter fra havna", "Leo", "skrivemaskin"], ["3.00", "Leserbrev", "Mira", "–"], ["4.00", "Ordverkstedet", "Mira og Marek", "sag"], ["6.00", "Fortelling eller dikt", "Omar", "vind, svakt"], ["9.00", "Fiskemeldinga", "Selma", "bølger"], ["9.10", "Takk for i dag", "alle", "fløyte"]] },
      { eks: "Hvorfor kommer fiskemeldinga til slutt?", los: ["**Rekkefølgen lager stemning.** Begynn med noe som vekker folk, og slutt med noe de husker.", "**Veksle** mellom langt og kort, alvor og tull. Tre alvorlige ting på rad blir tungt.", "**De faste postene er som et refreng.** Folk venter på dem. «Sild. Litt.» er på ti sekunder. Noen skrur på bare for det."] },
      { gjor: "1. **Idé:** Hva heter programmet? Hvem er det for?\n2. **Innhold:** Gå gjennom det du har skrevet i «Send inn til Radio Skarv». Velg to–tre tekster.\n3. **Uttrykk:** Hva skal være ord, hva skal være lyd, musikk eller bilde?\n4. **Kjøreplan:** Skriv tidene. Fem minutter er lenge.\n5. **Øv**, ta opp eller framfør, og hør på det selv én gang.\n6. **Publikum:** Hvem skal få høre det? Spør alltid før du deler stemmen eller bildet til andre.", navn: "Lag programmet" },
      { feil: "Å legge musikk under hele programmet.", rett: "Da hører vi verken musikken eller ordene. Bruk lyd til **én** ting av gangen: å begynne, å skifte tema eller å lage stemning. Stillhet er også en lyd." }
    ], oppg: [
      O(1, "Hva passer best, *bilde*, *lyd* eller *ord*?\n\na) vise hvordan en skarv ser ut\n\nb) fortelle hva Edvard tenkte\n\nc) få oss til å føle at det er storm", "a) bilde, b) ord, c) lyd (men bilde og ord kan også hjelpe)"),
      O(2, "Skriv to ulike bildetekster til det samme bildet: ei tom gynge. Den ene skal gjøre bildet trist, den andre morsomt.", "For eksempel: Trist: Den dagen Emma flyttet. Morsomt: Rekorden: Adam hoppet så langt at vi ikke har funnet ham ennå.", { linjer: 2 }),
      O(3, "Bruk kjøreplanen. Hvor lenge varer fortellingen? Hvor lenge varer fiskemeldinga?", "Fortellingen varer i tre minutter (fra 6.00 til 9.00). Fiskemeldinga varer i ti sekunder."),
      O(4, "Lag kjøreplanen til ditt eget program.", "Sjekk: Er det veksling mellom langt og kort? Slutter det med noe folk husker?", { f: fig(1000, 380, R(6, 6, 988, 368, "#fffdf6", 14, 2.8) + R(6, 6, 988, 56, "#ffe3d6", 14, 2.8) + [["Tid", 80], ["Hva", 370], ["Hvem", 690], ["Lyd eller bilde", 880]].map(([t, x]) => TX(x, 43, t, { s: 27 })).join("") + [124, 186, 248, 310].map(y => P(`M6 ${y}H994`, "none", 2)).join("") + [154, 590, 780].map(x => P(`M${x} 6V374`, "none", 2)).join(""), "Tom kjøreplan med kolonnene tid, hva, hvem og lyd eller bilde") }),
      O(5, "Ta en tekst du har skrevet, og gjør den om til et annet uttrykk: et dikt til en tegneserie, en nyhet til et hørespill eller en fabel til et bilde uten ord. Hva mistet du? Hva fikk du i stedet?", "Svaret er ditt eget. For eksempel: I tegneserien forsvant ordene om hva hun tenkte, men vi så det i ansiktet.", { linjer: 5 })
    ] },
    { navn: "Siste sending", ferd: [], km: "KM14158", inn: [
      { les: "Fem på fem", tekst: `Det er den 23. juni. Foredraget gikk bra. Leo sa ikke to setninger, men sju. Selma satte silda på bordet. Halve havna står på kaia, og klokka er fem på fem.

Mannen fra kommunen har blå skjorte og en mappe. «Ti lyttere», sier han. «Det var avtalen.»

Mira gir ham lista. Han følger navnene med pennen. *Edvard. Samira. Petter. Ravdna. Marek. Gudrun. Elin. Máret.*

«Åtte», sier han. «Det var leit.»

Ingen sier noe. Selma tar av seg lua.

«Ni», sier noen.

Det er havnesjefen. Hun har med seg en stol. Hun setter den ned på kaia, og alle ser at det er *den* stolen. Det henger en grønn termos på ryggen.

«Du?» sier Leo. «Du ville jo ha plassen til tau!»

«Tauet ligger i skuret», sier havnesjefen. «Det har ligget der siden i høst.» Hun ser på mannen fra kommunen, ikke på dem. «Huset skulle rives. De sa at ingen brukte det. Samme kveld som dere kom, skrev jeg at det var i bruk.»

«Var det *det*?» sier Mira.

«Nei», sier havnesjefen. «Men jeg tenkte at det kunne bli det.»

Una har funnet fram boka si. «Rampen», leser hun. «Ismaskinen. Stolen. *Skru på, skru på.*»

«Hvorfor sa du det ikke?» spør Omar.

Havnesjefen ser inn gjennom den åpne døra, på senderen. «Moren min satt der inne hver natt», sier hun. «Jeg sov under bordet, i ei kasse med tau. Jeg ville at noen skulle snakke i det rommet igjen. Men det nytter ikke å *be* folk om slikt. De må ville det selv.» Hun trekker på skuldrene. «Så jeg sa tau.»

Lenger bak står ei gammel dame i blå genser. «Eg sa det», sier Gudrun til Edvard. «Ho nynnar.»

«Ni», skriver mannen fra kommunen. «Men det er ikke ti.»

Klokka er to på fem.

Da løfter Elin hendene. Tolken sier det høyt: «Hva med den som skriver?»

«Hvem da?» sier Leo.

Una åpner mappa si. Der ligger de. Nyheten fra november. Lappen om *flåsete*. Fortellingen som gjorde alle stille. Alt er skrevet med blyant, og det står ikke navn på noe av det.

«Den som har skrevet dette, har vært med hele året», sier hun. «Den vet alt om oss. Og vi vet ingenting om den.»

Omar ser opp. Ikke på folkene på kaia. Forbi dem. Rett på deg.

«Alle som leser, teller», sier han langsomt. «Det sa jeg i mai.»

Selma holder fram en blyant.

«Navnet ditt», sier Selma.` },
      { f: fig(1000, 620, R(150, 8, 700, 604, "#fffdf6", 12, 3.4) + R(150, 8, 700, 74, "#ffe3d6", 12, 3.4) + TX(500, 58, "LYTTERNE TIL RADIO SKARV", { s: 36, f: RODT }) + ["Edvard Lie", "Samira Haddad", "Petter", "Ravdna", "Marek", "Gudrun Nes", "Elin", "Máret", "Havnesjefen", ""].map((t, i) => TX(200, 126 + i * 50, (i + 1) + ".", { s: 28, a: "start" }) + (t ? `<text x="256" y="${126 + i * 50}" font-size="30" font-style="italic" fill="${BLA}">${t}</text>` : "") + `<path d="M250 ${134 + i * 50}H800" stroke="${i === 9 ? RODT : "#b9c3d0"}" stroke-width="${i === 9 ? 4 : 2}"/>`).join("") + G(884, 560, 1, `<g transform="rotate(38)">` + R(-10, -120, 20, 100, "#f3b321", 2, 3) + P("M-10 -20H10L0 8Z", "#f0dcb8", 3) + R(-10, -134, 20, 16, "#e88b9a", 4, 3) + "</g>"), "Lista over lytterne. Plass nummer ti er tom."), t: "Skriv navnet ditt på plass nummer ti." },
      { les: "Klokka fem", f: HAVN(420, G(660, 366, 1.05, vakthus({ rampe: true, lys: true })) + bolger(570, 110, { n: 4, s: 1.2, f: RODT }) + G(180, 392, 1, stol()) + G(200, 398, .98, f4("sjef", { munn: "smil", sitt: true, se: 5 })) + G(320, 392, .95, f4("gudrun", { munn: "ler", se: 5 })) + G(410, 398, .8, selma({ munn: "ler" })), "Vaktrommet sender. Havnesjefen sitter på stolen sin foran, sammen med Gudrun og Selma."), tekst: `Kirkeklokka slår. Havnesjefen vrir om en nøkkel, og ismaskinen blir stille. Denne gangen ser alle at det er hun som gjør det.

Den røde lampa tennes.

«Dette er Radio Skarv», sier Omar. «Vi har ti lyttere.»

Han må vente litt, for det er mye bråk på kaia.

Så ringer telefonen. Det er Ravdna, og det suser fra Skarvøya. «Jeg har funnet Direktøren!» roper hun. «Hun sitter på et reir! Hun har tre unger, og de skriker falskere enn Leo!»

«*Hun?*» sier Leo.

«Fiskemeldinga», sier Mira og skyver mikrofonen bort til Selma.

Selma ser på havnesjefen. Selma ser på alle menneskene. Så ser Selma på lista, helt nederst, der det nettopp er kommet et navn.

«Sild», sier Selma. Det blir en lang pause.

«Mye.»` },
      { snakk: "Snakk om boka sammen, eller skriv i skriveboka:\n- Når skjønte *du* at havnesjefen hørte på? Hvilket spor var det første du la merke til?\n- Bla tilbake, og finn stedet der Una sier hva en lytter gjør. Hva betyr det når du leser det nå?\n- Hva handler boka *egentlig* om? Prøv å si temaet uten å nevne radio." },
      "Hvis du blar tilbake til begynnelsen, vil du se at sporene lå der hele tida. Slik er det med gode fortellinger: Forfatteren vet slutten, og legger den i små biter der du går forbi. Neste gang du skriver, kan du gjøre det samme."
    ], oppg: [
      O(1, "Hvilken lytter var det?\n\na) Kom med rørtang.\n\nb) Klaget på fløyta.\n\nc) Teller skarver.\n\nd) Leser manusene i vinduet.", "a) Marek, b) Edvard, c) Ravdna, d) Elin"),
      O(2, "Hvorfor trengte havnesjefen egentlig ti lyttere?", "Fordi huset skulle rives. Hun måtte vise kommunen at rommet var i bruk.", { linjer: 2 }),
      O(3, "Lag ei liste over alle sporene som viste at havnesjefen var på deres side. Finn minst fire, og skriv i hvilket kapittel du fant dem.", "For eksempel: rampen og sagflisa (1), ismaskinen og nøklene (4), stolen og termosen (5), dattera i taukassa i brevet fra Gudrun (6), nynningen (7), at hun kom da det ble stille, og brevet til kommunen (8).", { linjer: 5 }),
      O(4, "Skriv nyheten om dagen, slik den kunne stått i avisa: overskrift, ingress, brødtekst og minst ett sitat med tankestrek.", "For eksempel: Radio Skarv får bli. To minutter før tida gikk ut, fant Radio Skarv sin tiende lytter. Dermed blir det gamle vaktrommet på havna stående. – Navnet ditt, sa Selma og holdt fram en blyant.", { linjer: 7 }),
      O(5, "Hva gjør Radio Skarv til høsten? Skriv starten på neste fortelling. Den skal begynne midt i noe, og det skal ligge ett spor i den som ingen legger merke til før til slutt.", "Svaret er ditt eget. Skriv slutten først, på et kladdeark. Da vet du hvilket spor du skal gjemme.", { linjer: 9 })
    ] }
  ],
  sam: ["**Stikkord** er til deg, og **lysbildet** er til dem som ser på: ett poeng, få ord, ett bilde.", "**Foredrag:** åpning som får folk til å lure, to–tre ting i midten og en tydelig avslutning. Øv høyt.", "**Sammensatt tekst:** Ord, lyd og bilde jobber sammen. Hvert uttrykk gjør det det er best til.", "**En hel bok** kan ha spor fra første til siste side. Let etter det som kommer igjen.", "**Den som leser, lytter også.** Takk for at du hørte på."],
  samf: HAVN(500, G(480, 398, .92, vakthus({ rampe: true, lys: true, topp: skarv() })) + G(150, 446, 1, skarvunge()) + G(220, 452, .9, skarvunge()) + G(290, 446, 1, skarvunge()) + G(800, 450, .92, selma({ munn: "smil" })) + boble(730, 176, 170, 66, "Mye.", { til: [-10, 74], s: 32 }), "Skarven er tilbake på masta over vaktrommet, og tre skarvunger står på kaia sammen med Selma")
}
]];
}
