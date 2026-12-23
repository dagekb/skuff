/* KRLE 5, kapittel 6: buddhismen. Fortellingene er gjenfortalt: Kisa Gotami (kommentarene til Dhammapada), Sona og lutten (Anguttara-nikaya 6,55)
   og de to munkene ved elva (en zenfortelling fra Japan). */
{
BOKER["krle-5"].mer = [...(BOKER["krle-5"].mer || []), () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, slump, byste, FOLK, portrett, kropp, ball, drakt, tavle, protokoll, kortrad, flamme, pilrad, toRinger } = BOKER["krle-5"].v();
// Gata Kisa gikk gjennom: små leirhus med lys i døra
const stj = () => { const r = slump(7); return [...Array(26)].map(() => C(rd(r() * 1000), rd(r() * 110), 1.6, "#fff", 0)).join(""); };
const gata = () => { const hus = (x, y, k, f, v) => G(x, y, k, R(-52, -74, 104, 74, f, 2, 2.6) + P("M-66 -70L0 -122L66 -70Z", "#7a5a34", 2.6) + L("M-50 -78L0 -116L50 -78M-34 -78L0 -104L34 -78", "#a8824e", 2) + R(-16, -48, 32, 48, "#ffd98a", 2, 2.4) + (v ? R(26, -54, 16, 16, "#ffd98a", 1, 2) : R(-42, -54, 16, 16, "#ffd98a", 1, 2)) + G(-28, -4, 1, P("M-7 0Q-8 -6 0 -7Q8 -6 7 0Z", "#c9824a", 1.6) + flamme(7, -4, .42)));
  return scene(1000, 320, toning(1000, 220, "#2b2f63", "#e79a6b") + stj() + P("M0 214Q260 178 520 204T1000 190V330H0Z", "#6a5a58", 0) + P("M0 258Q300 226 560 250T1000 232V330H0Z", "#8a6f58", 0) + P("M1000 262Q700 262 480 286T0 296V320H1000Z", "#b9966c", 0)
    + hus(96, 246, .86, "#c98f62", 1) + hus(246, 236, .78, "#b97e56", 0) + hus(394, 240, .9, "#d2a071", 1) + hus(560, 244, .84, "#bd8659", 0) + hus(720, 240, .92, "#caa06f", 1) + hus(884, 236, .8, "#b97e56", 0)
    + [30, 92, 154, 216, 278, 340, 402].map((x, i) => E(x, 303 - i * 2 + (i % 2 ? 7 : 0), 7, 3.4, "#8a6a48", 0)).join("") + G(470, 306, 1, P("M-26 -6H26Q22 14 0 14Q-22 14 -26 -6Z", "#7a4a34", 2.4) + E(0, -6, 26, 6, "#4a2c20", 2)), { alt: "Ei landsbygate i kveldslys. Seks små leirhus med lys i døra. Fotspor går fra hus til hus, og en tom skål står igjen på veien." }); };
// Tre strenger på en lutt
const strenger = () => { const lutt = (x, inni, t, u, f) => G(x, 0, 1, R(4, 4, 296, 206, f, 12, 1.6) + G(60, 92, 1, E(0, 0, 44, 50, "#b9783f", 3) + C(6, 0, 13, "#4a2c1c", 2) + R(40, -10, 178, 20, "#7a4a2a", 3, 2.6) + R(212, -20, 18, 40, "#7a4a2a", 3, 2.4) + C(-26, 0, 4, "#2a2433", 0) + inni) + TX(152, 172, t, { s: 19, v: 800 }) + TX(152, 194, u, { s: 15.5, v: 600 }));
  return fig(930, 214, lutt(4, L("M-26 0H96", "#fff7e0", 3) + L("M96 0q18 -26 34 -20M220 0q-46 -6 -70 26q-14 16 -28 4", "#fff7e0", 3) + L("M104 -26l6 -12M122 -34l0 -14M140 -28l10 -10", FA.rod, 3), "For stram", "den ryker", "#ffe0da") + lutt(314, L("M-26 0Q100 34 220 0", "#fff7e0", 3), "For slapp", "den gir ingen lyd", "#e6e9f4") + lutt(624, L("M-26 0H220", "#fff7e0", 3) + L("M60 -30q8 -10 16 0t16 0M112 -34q8 -10 16 0t16 0", FA.gronn || "#4f8a4c", 3), "Passe stram", "den synger", "#dff0de"), { maks: 700, alt: "Tre lutter. På den første er strengen for stram og ryker, på den andre er den slapp, og på den tredje er den passe stram." }); };
// Lotusen: gjørme, vann og luft
const lotusen = () => fig(300, 330, R(0, 0, 300, 120, "#dcebf6") + R(0, 120, 300, 130, "#8dbfd2") + R(0, 250, 300, 80, "#6b5040") + L("M150 286C120 230 176 190 150 110", "#4f8a4c", 7) + L("M150 286q-24 12 -48 6M150 286q22 16 46 8M150 288v26", "#d9c49a", 4) + E(66, 122, 46, 9, "#5c9a56", 2.2) + E(238, 124, 38, 8, "#5c9a56", 2.2) + G(150, 108, 1, [-62, -34, 34, 62].map(v => `<g transform="rotate(${v})">` + P("M0 0Q-18 -34 0 -66Q18 -34 0 0Z", "#f3a9c4", 2.4) + "</g>").join("") + [-17, 17, 0].map(v => `<g transform="rotate(${v})">` + P("M0 0Q-17 -36 0 -72Q17 -36 0 0Z", "#f9cddd", 2.4) + "</g>").join("")) + TX(14, 30, "luft", { a: "start", s: 18 }) + TX(14, 156, "vann", { a: "start", s: 18 }) + TX(14, 318, "gjørme", { a: "start", s: 18, f: "#fff" }), { maks: 190, alt: "En lotus med røtter i gjørma, stilk gjennom vannet og blomst over vannet" });
// Pusten: inn og ut
const pusten = () => { let d = "M20 92"; for (let i = 0; i < 5; i++) d += `q42 -120 84 0q42 60 84 0`; return fig(900, 158, L("M20 92H870", "#b9b2c4", 1.6) + L(d, FA.bla, 5) + [0, 1, 2, 3, 4].map(i => TX(62 + i * 168, 22, i + 1, { s: 21, v: 800, f: "var(--ink)" }) + TX(62 + i * 168, 78, "inn", { s: 16, v: 600, f: "var(--ink)" }) + TX(146 + i * 168, 146, "ut", { s: 16, v: 600, f: "var(--ink)" })).join(""), { maks: 620, alt: "En bølgelinje som går opp når man puster inn, og ned når man puster ut. Fem pust er talt." }); };

const kap6 = { navn: "Frøet ingen kunne gi", f: tavle(["I", "", "Z", "Y", "S", "J", "A"], "hjul", ["M302 66C370 74 420 90 468 116", "M302 184C360 170 420 160 468 138"], { i: 1 }), inn: [
  `Mot Nes i mai fikk Hov straffespark i det siste minuttet. Det sto 2–2. **Minh** satte ballen på merket, tok fire skritt og skjøt over.

Den kvelden spiste han ikke. Neste dag tok han det samme sparket igjen i hodet i mattetimen, i dusjen og på bussen. Hver gang gikk ballen over.

«Du står der ennå», sa bestemor. Hun kom fra Vietnam i båt da hun var ung, og hun bruker få ord.

«Hvor da?»

«På merket. De andre har gått hjem.»

Han ble sint, for det var sant. To uker senere manglet Minh. I protokollen sto det: «Søn. 23. mai. Berg. Mangler: Minh. Grunn: vesak.» Under hadde Arvid skrevet med små bokstaver: «Han sier at alle kan bli med etter kampen.»`,
  { f: fig(900, 230, R(0, 0, 900, 230, "#4f8a4c") + R(0, 0, 900, 90, "#bfe0ee") + P("M0 90Q240 60 470 84T900 70V110H0Z", "#3f7244", 0) + R(520, 42, 260, 118, "none", 0, 7, "#fffdf7") + [...Array(12)].map((_, i) => L(`M${540 + i * 20} 44V158`, "#ffffff88", 1.4)).join("") + [...Array(5)].map((_, i) => L(`M522 ${62 + i * 20}H778`, "#ffffff88", 1.4)).join("") + E(330, 196, 16, 5, "#fffdf7", 0) + G(210, 214, .86, kropp("minh", { bak: true })) + `<path d="M330 190Q480 60 660 14" fill="none" stroke="#fffdf7" stroke-width="3" stroke-dasharray="6 8"/>` + ball(664, 18, .9), { maks: 660, alt: "Minh sett bakfra ved straffemerket. Ballen går over tverrliggeren." }), t: "Skuddet Minh tok igjen og igjen." }
], laer: ["hvordan Siddharta Gautama ble Buddha", "hva de fire edle sannhetene og den åttedelte veien går ut på", "hva buddhister mener med karma, gjenfødsel og nirvana", "hvordan buddhister mediterer og feirer, og at buddhismen er ulik fra land til land"], del: [
  { navn: "Prinsen som gikk ut", ferd: ["kr5-buddhisme"], km: "KM14609", antall: [2, 2, 2, 2, 1], inn: [
    `Buddhismen begynte i Nord-India og Nepal for omtrent 2500 år siden. Den skiller seg fra de tre religionene du nettopp har lest om: Buddhister tror ikke på én Gud som har skapt verden. I midten står et menneske som fant en vei.

Han het **Siddharta Gautama**, og fortellingen sier at han var prins. Da han ble født i **Lumbini**, sa en gammel mann at gutten kom til å bli en mektig konge eller en stor lærer. Kongen likte bare det første. Derfor bygde han høye murer og sørget for at sønnen aldri så noe trist.`,
    { f: F.bilde("siddharta", { navn: true, anim: false }), t: "Seks bilder fra livet til Siddharta. **I hvilket bilde ser han noe faren ville skjule?**" },
    `Men en dag dro Siddharta ut. Da så han fire ting. Først en **gammel** mann, bøyd over en stokk. Så en **syk**. Så en **død** som ble båret til bålet. «Skjer det med alle?» spurte han. «Med alle», sa kusken. Til slutt så han en **fattig munk** som ikke eide noe og likevel så rolig ut.

Den natta red han fra alt: palasset, kona og den lille sønnen. Han var 29 år. Han ville finne ut hvorfor mennesker lider, og om det kan ta slutt.

I seks år levde han i skogen og spiste nesten ingenting. Han ble så tynn at han kunne kjenne ryggraden gjennom magen. Det hjalp ikke. Da en jente ga ham en skål med ris og melk, spiste han den. Så satte han seg under et tre i **Bodh Gaya** og bestemte seg for ikke å reise seg før han forsto.`,
    { regel: `Etter den natta ble Siddharta kalt **Buddha**. Det betyr «den opplyste» eller «den som har våknet». Han var 35 år.

Han gikk til en dyrepark og holdt sin første tale for fem gamle venner. Resten av livet, i 45 år, gikk han rundt og underviste. Læren hans heter **dharma**. Fellesskapet av dem som følger ham, heter **sangha**.`, navn: "Den som våknet" },
    `Fortellingene ble skrevet ned lenge etter at Buddha døde. Historikerne tror at han har levd, men de kan ikke vite hva som skjedde ved hver port.`,
    `### Legens fire spørsmål
Det Buddha sa i dyreparken, kalles **de fire edle sannhetene**. De ligner på det en lege gjør. Hva er galt? Hva er årsaken? Kan man bli frisk? Hva er medisinen?`,
    { f: pilrad([["1 Livet har", "lidelse"], ["2 Lidelsen har", "en årsak"], ["3 Den kan", "ta slutt"], ["4 Det finnes", "en vei"]], { w: 176, h: 74, g: 40, s: 18 }), t: "De fire edle sannhetene." },
    `**Lidelse** er ikke bare å brekke armen. Det er også uroen når du har fått det du ønsket deg, og straks vil ha noe nytt. Årsaken er at vi **klynger oss** til ting. Vi vil at det fine skal vare, og at det vonde ikke skulle ha skjedd. Men alt forandrer seg.

Minh hadde klynget seg til et straffespark i to uker.`,
    { les: "Ved elva", av: "En zenfortelling fra Japan. Gjenfortalt.", tekst: `To munker kom til ei elv. Det hadde regnet i flere dager, og vannet gikk høyt. Ved bredden sto en ung kvinne i en fin silkekjole. Hun kom seg ikke over.

Den eldste munken løftet henne opp, bar henne gjennom vannet og satte henne ned på den andre siden. Så gikk han videre.

Den yngste sa ikke noe. Han var stille ved middag. Han var stille da de la seg i tempelet. Til slutt klarte han ikke mer.

«Munker skal ikke røre kvinner!» sa han. «Hvorfor gjorde du det?»

Den andre lå allerede med øynene igjen.

«Jeg satte henne ned ved elva», sa han. «Bærer du henne ennå?»` },
    { tenk: `Hvem av munkene fulgte regelen? Hvem hadde det best med seg selv? Hva har fortellingen med Minh å gjøre?`, svar: `Den yngste holdt fast på regelen, men han bar på sinne hele dagen. Den eldste brøt regelen for å hjelpe, og så slapp han tanken. Minh skjøt én gang, men tok sparket med seg i to uker. Du kan også mene at den yngste hadde rett i å spørre. Kanskje burde han bare ha gjort det med en gang.` },
    `### Veien med åtte deler
Medisinen er **den åttedelte veien**. Det er ikke åtte trinn etter hverandre. Det er åtte ting man øver på samtidig, som eikene i et hjul. Derfor er et **hjul med åtte eiker** symbolet for buddhismen.`,
    { f: F.bilde("attedeltevei", { navn: true, anim: false }), t: "To handler om å forstå, tre om å handle og tre om å samle tankene." },
    `Læren kalles også **middelveien**. Siddharta hadde prøvd begge ytterkantene: luksus i palasset og sult i skogen. Ingen av delene ga ham svar.

En munk som het **Sona**, øvde så hardt at føttene blødde. Han hadde spilt lutt før han ble munk. «Hvordan låt den når strengene var for stramme?» spurte Buddha. «Stygt», sa Sona. «Og når de var for slappe?» «Ikke noe lyd.» «Og når de var passe?» Sona skjønte det.`,
    { f: strenger(), t: "Lutten til Sona. **Hvilken streng ligner på en som øver til midnatt før hver prøve?**" },
    { eks: "Sindre skrev noe surt om Minh i gruppechatten etter straffesparket. Minh har skrevet et svar og er i ferd med å sende det. Hva sier **rett tale**?", los: ["**Er det sant?** «Du bommet to ganger mot Lo.» Ja, det stemmer.", "**Er det vennlig?** Nei. Det er skrevet for å svi.", "**Er det nyttig nå?** Nei. Det blir bare to som er sinte i stedet for én.", "**Hva kan jeg gjøre?** Han kan vente til i morgen og heller si «det du skrev, gjorde vondt». Det er også sant, og det hjelper."], navn: "Tre spørsmål før du sender" }
  ], oppg: [
    { grad: 1, sp: `Hva heter det?\na) prinsen som ble Buddha\nb) læren til Buddha\nc) fellesskapet av dem som følger ham\nd) byen der han satt under treet`, svar: `a) Siddharta Gautama b) dharma c) sangha d) Bodh Gaya` },
    { grad: 2, sp: `Sett strek under det Minh klynget seg til. Skriv så to andre ting folk kan klynge seg til.\n\n«Han tok det samme sparket igjen i hodet i mattetimen.»`, svar: `Det samme sparket. Andre ting kan være en krangel, en leke man har vokst fra, en rekord på et spill, eller at alt skal være som før.`, linjer: 2 },
    { grad: 3, sp: `Bruk legens fire spørsmål på noe helt vanlig: Du er misunnelig på skoene til en venn.`, svar: `Hva er galt? Jeg har det vondt når jeg ser skoene. Hva er årsaken? Jeg vil så gjerne ha dem at jeg ikke ser det jeg har. Kan det ta slutt? Ja, hvis jeg slipper tanken. Hva hjelper? For eksempel å legge merke til tanken, glede meg med vennen min, og gjøre noe annet.`, linjer: 5 },
    { grad: 4, sp: `Siddharta forlot kona og et lite barn for å finne en vei for alle mennesker. Skriv hva du synes, og hva en som er uenig med deg, kunne sagt.`, svar: `Noen vil si at det var urett mot familien, og at han hadde et ansvar for dem først. Andre vil si at det han fant, har hjulpet millioner, og fortellingen sier at både kona og sønnen sluttet seg til ham senere. Buddhister har også diskutert dette.`, linjer: 6 },
    { grad: 5, sp: `Er det alltid bra å gi slipp? Finn én ting det er lurt å slippe, og én ting det er riktig å holde fast på. Forklar forskjellen.`, svar: `For eksempel: Det er lurt å slippe en tapt kamp, for den kan ikke spilles om igjen. Det kan være riktig å holde fast på at noe var urett, helt til noen gjør noe med det. En mulig forskjell er om det du holder på, hjelper noen eller bare gnager.`, linjer: 5 }
  ] },
  { navn: "Hus etter hus", km: "KM14609 KM14610 KM14603", inn: [
    `Etter kampen mot Berg kjørte fem av spillerne til vesak-feiringen. De hadde fortsatt fotballsokker på. Ved døra satte de fra seg skoene ved siden av hundre andre par.

**Vesak** er den største høytiden for mange buddhister. Den feires rundt fullmånen i mai. I noen land minnes man fødselen, oppvåkningen og døden til Buddha på samme dag. I andre feirer man fødselsdagen for seg.`,
    { f: F.bilde("vesak", { navn: true, anim: false }), t: "Vesak. Folk øser vann over den lille Buddha og ønsker seg et rent sinn. **Hvorfor tror du mange tar med blomster som snart visner?**" },
    `Anjali øste vann tre ganger, forsiktig, som om statuen kunne bli kald. «Er dette en gud?» spurte Lukas lavt.

«Bestemor sier at han er en lærer», sa Minh. «Vi bøyer oss for å si takk. Men hun ber også til **Quan Am**, som hører dem som gråter. Så det er litt av hvert.»

De fikk risnudler med grønnsaker. Mange buddhister spiser ikke kjøtt, særlig på slike dager, fordi de ikke vil skade noe levende.`,
    { tab: [["De fem levereglene", "Hvorfor?"], ["Ikke skad noe levende.", "Alle er redde for å dø."], ["Ikke ta det du ikke har fått.", "Tillit er lett å miste."], ["Ikke sår noen i kjærlighet.", "Den du er glad i, er lettest å såre."], ["Ikke lyv.", "Du skal kunne stole på deg selv også."], ["Ikke bruk alkohol og rus.", "Hodet må være klart."]], t: "Buddha kalte dem ikke bud fra en gud. De er ting man *øver* på." },
    `### Hjulet som går rundt
Buddhister tror, som hinduer, at livet går i ring. Man dør og blir født på nytt. Ringen heter **samsara**. Det du gjør med vilje, får følger, og det kalles **karma**. Det er ingen dommer som deler ut straff. Det er mer som å så et frø: Det som vokser opp, kommer av det du la i jorda.

Målet er **nirvana**. Da slokner uroen og begjæret, omtrent som en flamme, og man er fri fra ringen.`,
    { f: F.bilde("samsara", { navn: true, anim: false }), t: "Samsara, ringen av liv." },
    { feil: "Noen sier: «Hun er syk, så hun må ha dårlig karma.»", rett: "Mange buddhister synes det er feil å bruke karma slik. Buddha sa at ting har mange årsaker, og at ingen kan regne ut hvilken handling som ga hva. Karma skal hjelpe deg å passe på hva *du* gjør. Den er ikke til for å dømme andre." },
    `### Én lære, mange land
Læren spredte seg med munker, nonner og handelsfolk, og den ble blandet med skikkene på hvert sted. Derfor ser en buddhist i Thailand noe helt annet i tempelet sitt enn en buddhist i Japan.`,
    { f: F.kart("verden", { utsnitt: [-2, 62, 44, 146], punkt: [["Lumbini", 27.47, 83.28, "rod", "v"], ["Bodh Gaya", 24.7, 84.99, "gronn", "h"], ["Lhasa", 29.65, 91.1, "bla", "h"], ["Colombo", 6.93, 79.86, "lilla", "v"], ["Kyoto", 35.01, 135.77, "gul", "v"], ["Hanoi", 21.03, 105.85, "rod", "h"]], d: -1, maks: 460 }), t: "**Hvilken vei har buddhismen gått lengst fra Bodh Gaya på kartet?**" },
    { tab: [["Retning", "Hvor?", "Litt om den"], ["**Teravada**", "Sri Lanka, Thailand, Myanmar", "Den eldste. Munker og nonner er viktige, og folk gir dem mat hver morgen."], ["**Mahayana**", "Vietnam, Kina, Korea, Japan", "Man kan vente med nirvana for å hjelpe andre først. **Zen** i Japan er en del av denne retningen."], ["**Vajrayana**", "Tibet, Bhutan, Mongolia", "Bønneflagg, mandalaer og lærere som kalles lamaer. Dalai Lama er den mest kjente."]] },
    `I mahayana finnes det et løfte som laget likte. En **bodhisattva** er en som er nesten framme ved målet, men som snur og sier: Jeg går ikke inn før alle er med. «Så ingen skal mangle», sa Rakel.

I Norge er det litt over tjue tusen medlemmer i buddhistiske samfunn. Mange har familie fra Vietnam, Thailand eller Sri Lanka. Andre er vokst opp uten religion og har begynt å meditere som voksne.`,
    { rad: [{ f: F.bilde("buddhisttempel", { anim: false }), t: "I et tempel: en Buddha-figur, røkelse, lys og en **stupa**, som man går rundt med klokka" }, { f: lotusen(), t: "**Lotusen** vokser opp gjennom gjørma. **Hva kan den være et bilde på?**" }] },
    `### Å sitte stille
Da alle hadde spist, satte en nonne seg på gulvet. «Nå skal vi gjøre det vanskeligste som finnes», sa hun. «Ingenting.»

De skulle følge pusten og telle til ti. Hver gang en tanke dro av sted med dem, skulle de bare legge merke til det og begynne på én igjen. Jovna kom til fire. Sindre kom til to, og så tenkte han på nudler. **Meditasjon** er ikke å tømme hodet. Det er å oppdage hvor det har løpt.`,
    { f: pusten(), t: "Å telle pusten." },
    { gjor: `Sett deg godt. Se ned i gulvet eller lukk øynene. Tell hvert pust til ti. Glemmer du deg, begynner du på én igjen, uten å bli sur.

Prøv i to minutter. Skriv etterpå tre ting hodet ditt ville tenke på. Hvis det kjennes ubehagelig, åpner du øynene og slutter. Mange som ikke er buddhister, bruker slike øvelser for å bli rolige.`, navn: "Prøv selv: to minutter" },
    `Før de gikk, fortalte nonnen en historie. Den er vond, og den er trist, og buddhister har fortalt den i mer enn to tusen år fordi den også trøster.`,
    { les: "Kisa og sennepsfrøet", av: "Fra de gamle buddhistiske fortellingene. Gjenfortalt.", tekst: `**Kisa** hadde en liten gutt som akkurat hadde lært å gå. Så ble han syk og døde. Hun ville ikke tro det. Hun bar ham fra hus til hus og ba om medisin.

En gammel mann sendte henne til Buddha.

«Kan du gjøre ham frisk?»

Han sa ikke nei. «Hent et sennepsfrø til meg», sa han. «Bare ett. Men det må komme fra et hus der ingen har mistet noen.»

Sennep hadde alle. I det første huset sto kona og fant fram krukka. «Har dere mistet noen her?» spurte Kisa. Kona satte krukka ned igjen. «Moren min», sa hun. «I vår.»

I det neste huset var det en bror. I det neste en datter. Noen steder satte de seg ned og fortalte. Noen steder holdt de henne bare i hånda.

Da det ble kveld, så Kisa på alle lysene i dørene. Det var ikke ett hus der ingen manglet.

Hun begravde gutten sin. Så gikk hun tilbake. «Har du frøet?» spurte Buddha.

«Nei», sa hun. «Men jeg skjønner hvorfor du ba meg gå.»` },
    { f: gata(), t: "Gata Kisa gikk gjennom." },
    `Det var stille i bilen hjem. Så begynte Sindre å fortelle om bestefaren sin, og hvordan han alltid hadde brukt feil navn på fotballagene. De andre lo og stilte spørsmål. Det tok hele veien til Hov.

Arvid ventet ved klubbhuset for å låse. Minh fortalte ham om munkene ved elva. «Bærer du henne ennå?» gjentok Arvid. Han så på nøklene i hånda.

«Noen bærer lenger enn et døgn», sa han.`
  ], oppg: [
    { grad: 1, sp: `Skriv ordet.\na) høytiden rundt fullmånen i mai\nb) at det du gjør, får følger\nc) ringen av liv, død og nytt liv\nd) målet, der uroen slokner`, svar: `a) vesak b) karma c) samsara d) nirvana` },
    { grad: 2, sp: `Hvilken leveregel passer?\na) Du finner en mobil på bussen.\nb) Du ser en veps i vinduet.\nc) Læreren spør hvem som veltet blomsterpotta.`, svar: `a) Ikke ta det du ikke har fått. b) Ikke skad noe levende. c) Ikke lyv.` },
    { grad: 3, sp: `Hvorfor sa ikke Buddha bare til Kisa at gutten var død? Hva var det hun fant ut ved å gå selv?`, svar: `Hun hadde nok hørt det fra andre uten å tro på det. Da hun gikk fra hus til hus, møtte hun folk som også hadde mistet noen. Hun fant ut at sorg finnes overalt, og at hun ikke var alene om den.`, linjer: 4 },
    { grad: 3, sp: `Finn ett bilde fra naturen som passer til karma, og ett som passer til å gi slipp. Forklar dem.`, svar: `Karma: å så frø, å kaste en stein i vannet så ringene når land, eller et ekko. Gi slipp: treet som slipper bladene om høsten, eller ei elv som ikke holder på vannet. Finn gjerne andre.`, linjer: 4 },
    { grad: 4, sp: `Sammenlign karma og budene i kristendommen. Hvor kommer reglene fra? Hva skjer når man bryter dem? Finn én likhet og to forskjeller.`, svar: `Likt: Begge vil at vi ikke skal skade, stjele eller lyve. Ulikt: I kristendommen kommer budene fra Gud, og Gud kan tilgi. I buddhismen er reglene noe man øver på, og følgene kommer av handlingen selv.`, linjer: 5 },
    { grad: 5, sp: `Nonnen fortalte om Kisa rett etter en hyggelig fest. Burde barn få høre så triste fortellinger? Skriv en grunn for, en grunn mot, og hva du kommer fram til.`, svar: `For: Alle mister noen, og da kan det være godt å ha hørt at andre har klart det. Mot: Noen kan ha mistet noen nylig og trenger å få vite det på forhånd. En mellomting er å si fra først at historien er trist, slik nonnen gjorde, og la folk velge.`, linjer: 6 }
  ] }
], sam: ["**Siddharta Gautama** så alderdom, sykdom og død, og ville finne en vei ut av lidelsen. Etter natta under treet ble han kalt **Buddha**.", "De **fire edle sannhetene**: Livet har lidelse, lidelsen har en årsak, den kan ta slutt, og det finnes en vei.", "Veien har åtte deler og kalles også **middelveien**.", "**Karma** er at handlinger får følger. Målet er **nirvana**.", "Buddhismen er ulik i Thailand, Japan, Tibet og Vietnam. **Vesak** er den største høytiden for mange.", "Å meditere er å øve på å legge merke til tankene.", "Spor om Reinert: Arvid har båret på noe lenge."] };
return [kap6];
}];
}
