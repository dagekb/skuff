/* KRLE 8, kapittel 4: Islam. Muhammed og andre profeter tegnes aldri. */
BOKER["krle-8"].mer = [...(BOKER["krle-8"].mer || []), () => {
const v = BOKER["krle-8"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, R, TX, TL, rd, fig, mork, lys } = v;
// Stolbeinmerkene i gulvet innenfor døra: dype merker bak, svake foran. Stolene vender mot døra (til venstre)
const merker = () => { const k = 150, X = 120, Y = 34, x = a => X + a * k, y = b => Y + b * k, stol = (a, b, vr) => `<g transform="translate(${rd(x(a))} ${rd(y(b))}) rotate(${vr})"><rect x="-32" y="-32" width="64" height="64" rx="5" fill="none" stroke="${FA.oker}" stroke-width="1.8" stroke-dasharray="6 5"/>` + [[-26, -26, 4], [-26, 26, 4], [26, -26, 8.5], [26, 26, 8.5]].map(([p, q, r]) => C(p, q, r, "#5b4632")).join("") + `</g>`;
  return fig(640, 392, R(x(0), y(0), 3.2 * k, 2.1 * k, "#cbd2bd") + `<ellipse cx="${x(.98)}" cy="${y(1.02)}" rx="${.86 * k}" ry="${.76 * k}" fill="#e6dfb8"/>` + R(x(0) - 12, y(0), 12, 2.1 * k, "#4a443c") + R(x(0) - 13, y(.52), 14, k, "#fffdf8") + L(`M${x(0) - 6} ${y(.52)}v${k}`, "#b9b2a4", 1.6, `stroke-dasharray="5 5"`) +
    [[.62, .66, 4], [1.22, .62, -5], [.6, 1.38, -3], [1.2, 1.42, 6]].map(a => stol(...a)).join("") + L(`M${x(2.62)} ${y(1.02)}H${x(1.86)}`, FA.rust, 5) + P(`M${x(1.76)} ${y(1.02)}l24 -12v24z`, FA.rust) + TL(x(2.55), y(.68), ["slik satt de"], { s: 19, f: "#7a3426", v: 800 }) +
    TX(x(0) - 46, y(1.02), "døra", { s: 19, r: -90, v: 800 }) + C(x(.2), y(2.1) + 26, 8.5, "#5b4632", 1, INK) + TX(x(.2) + 18, y(2.1) + 32, "dypt merke (bakbein)", { a: "start", s: 17.5, v: 500 }) + C(x(1.85), y(2.1) + 26, 4, "#5b4632", 1, INK) + TX(x(1.85) + 14, y(2.1) + 32, "svakt merke (forbein)", { a: "start", s: 17.5, v: 500 }), { maks: 580, alt: "Gulvet rett innenfor døra sett ovenfra. Merker etter fire stoler viser at bakbeina sto lengst fra døra. De som satt der, vendte ansiktet mot døra." }); };
// Fra tekst til svar: slik kan rettslærde i islam arbeide
const trapp = () => { const l = [["1", "Koranen", "Står det noe om dette?", "#83492a"], ["2", "Hadith", "Hva sa eller gjorde Muhammed?", "#a9762e"], ["3", "Enighet", "Hva har de lærde vært enige om?", "#3c6e71"], ["4", "Sammenligning", "Ligner det på noe vi har et svar på?", "#284b63"]]; return fig(640, 292, l.map(([n, t, u, f], i) => { const y = 8 + i * 71, x = 8 + i * 26; return R(x, y, 546, 60, f, 6) + C(x + 34, y + 30, 19, "#fff") + TX(x + 34, y + 37, n, { s: 21, v: 800, f }) + TX(x + 68, y + 26, t, { a: "start", s: 20, v: 800, f: "#fff" }) + TX(x + 68, y + 48, u, { a: "start", s: 17, v: 500, f: "#fff" }); }).join(""), { maks: 600, alt: "Fire trinn: Koranen, hadith, enighet blant de lærde, og sammenligning med noe som ligner." }); };
// Hvem skulle lede? Delingen mellom sunni og sjia
const deling = () => { const boks = (x, y, b, h, t, u, f) => R(x, y, b, h, f, 7) + TX(x + b / 2, y + 29, t, { s: 21, v: 800, f: "#fff" }) + TL(x + b / 2, y + 53, u, { s: 17, v: 500, f: "#fff", lh: 21 }); return fig(640, 292, L("M320 82V108M160 108H480M160 108V132M480 108V132", "#8a8274", 3) + boks(130, 8, 380, 74, "Muhammed dør i 632", ["Hvem skal lede muslimene?"], "#4a443c") + boks(8, 132, 304, 152, "Sunni", ["Den de fremste i fellesskapet", "velger. Først Abu Bakr,", "Muhammeds nære venn", "(omtrent 9 av 10 i dag)"], "#3c6e71") + boks(328, 132, 304, 152, "Sjia", ["En fra Muhammeds familie.", "Først Ali, fetteren og", "svigersønnen hans", "(omtrent 1 av 10 i dag)"], "#83492a"), { maks: 600, alt: "Da Muhammed døde i 632, mente noen at fellesskapet skulle velge en leder, og andre at lederen skulle komme fra familien hans. Slik oppsto sunni og sjia." }); };
// Ramadan flytter seg gjennom året
const ramadan = () => { const l = [[2024, 71, 30], [2025, 60, 30], [2026, 49, 30], [2027, 39, 30], [2028, 28, 30], [2029, 16, 30], [2030, 6, 30], [2031, 349, 17]], X = 74, B = 552, t = d => X + B * d / 365, m = ["jan", "feb", "mars", "april", "mai", "juni", "juli", "aug", "sep", "okt", "nov", "des"], c = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334, 365]; return fig(640, 290, m.map((n, i) => (i % 2 ? "" : R(t(c[i]), 30, t(c[i + 1]) - t(c[i]), 252, "#ece6d8")) + TX((t(c[i]) + t(c[i + 1])) / 2, 20, n, { s: 15.5, v: 600 })).join("") + l.map(([a, d, n], i) => { const y = 38 + i * 30.5; return TX(X - 12, y + 17, a, { a: "end", s: 17, v: 700 }) + R(t(d), y, B * n / 365, 22, FA.sjo, 4) + (a === 2030 ? R(t(360), y, B * 5 / 365, 22, FA.sjo, 2) : ""); }).join(""), { maks: 600, alt: "Diagram som viser når ramadan er fra 2024 til 2031. Måneden kommer omtrent elleve dager tidligere hvert år." }); };
// Tre av hundre svarte
const av100 = () => fig(640, 170, Array.from({ length: 100 }, (_, i) => C(24 + i % 20 * 31.2, 20 + Math.floor(i / 20) * 32, 11, [27, 48, 71].includes(i) ? FA.rust : "#d3cbbb")).join(""), { maks: 520, alt: "Hundre prikker. Tre av dem er farget. Tre av hundre svarte på undersøkelsen." });
return [
{ navn: "Islam", f: v.bonn(),
  laer: ["å gjøre rede for budskapet, Koranen og de fem søylene", "å forklare hva sharia, hadith og tolkning betyr", "å forklare forskjellen på sunni og sjia, og hva som er felles", "å beskrive mangfoldet blant muslimer i Norge, og å kjenne igjen fordommer"],
  inn: [
    { les: "Referat, møte 4", av: "Rom 114, tirsdag 16. mars. Til stede: alle. Sumaya hadde med kake som var igjen etter id", tekst: `**Sak 1: Vetle har løst det.** Han hadde forberedt seg, og reiste seg for å si det. Det slitte feltet innenfor døra må være etter folk som ba på gulvet. Muslimer ber på gulvet. Altså var det muslimer som brukte rommet. «Tusen takk for meg», sa han.

    **Sak 2: Sumaya hadde også forberedt seg.** Hun hadde tatt med målebånd, lommelykt og et bønneteppe. Teppet er 70 ganger 115 centimeter. Hun la det i feltet, og det passer dårlig. Den som ber mot Mekka akkurat der, må ligge på skrå med føttene mot døra og får den i hælene hver gang noen kommer inn. Dessuten har feltet merker etter noe hardt. Hun lyste på dem fra siden. Det er stolbein.

    **Sak 3:** Gjesteboka begynner i 1974. Bergljot kan ikke huske at det bodde en eneste muslim i Skarvik da. «Men vi hadde en fra Bergen», sa hun.

    **Sak 4:** Vetle satte seg.` },
    `Vetle gjorde noe som er lett å gjøre. Han visste én ting om muslimer, og så brukte han den til å forklare det han så. Slutningen gikk fra en vane hos noen til en påstand om alle, og videre til et gulv.

    Kapitlet er for den som vil vite mer enn én ting. Omtrent to milliarder mennesker er muslimer, én av fire i verden. Sumaya er en av dem, og hun har bedt om at vi ikke skriver «ifølge Sumaya mener islam at».`
  ],
  del: [
  { navn: "Én Gud, én bok, fem søyler", km: "KM14612", inn: [
    `Først tre ord som ofte blandes sammen. En **muslim** hører til religionen islam. En **araber** har arabisk språk og kultur, og kan være muslim, kristen eller noe annet. De fleste muslimer er ikke arabere. Indonesia, Pakistan og India har hver rundt 200 millioner muslimer eller mer, og ingen av landene er arabiske. Og **Allah** er det arabiske ordet for Gud. Arabiske kristne bruker det også.

    ### Muhammed
    Muslimer regner Muhammed som den siste i en lang rekke profeter. Han ble født i Mekka omtrent i år 570, mistet foreldrene tidlig og ble handelsmann. Etter islamsk tradisjon var han alene i en hule utenfor byen i år 610 da engelen Gabriel kom med de første ordene fra Gud. Han ble redd og løp hjem. Den første som trodde på ham, var kona **Khadija**, som selv drev handel og hadde vært sjefen hans.

    Budskapet var at det bare finnes én Gud, og at de rike hadde ansvar for de fattige. Mange mektige i Mekka likte ingen av delene. I **622** flyttet muslimene til byen Medina. Flyttingen heter **hijra**, og den islamske kalenderen begynner der. Legg merke til hva de valgte som år 1. De kunne ha valgt profetens fødsel. De valgte året da de ble et samfunn.`,
    { f: F.tidslinje([[570, "Muhammed blir født"], [610, "Første åpenbaring"], [622, "Hijra til Medina"], [632, "Muhammed dør"], [680, "Slaget ved Karbala"]], {}), t: "Fem årstall i den tidligste islamske historien. De første er omtrentlige." },
    { feil: "Mange tror at muslimer tilber Muhammed, omtrent slik kristne tilber Jesus.", rett: "For muslimer er Muhammed et *menneske*, og han blir ikke tilbedt. Det finnes bare én Gud. Mange muslimer viser likevel stor respekt når de nevner ham, og de fleste mener at han ikke skal avbildes. Derfor finnes det heller ingen tegning av ham i denne boka." },
    `### Koranen
    **Koranen** er for muslimer Guds egne ord på arabisk. Den har 114 kapitler, som kalles **surer**, og de er stort sett ordnet slik at de lange står først. Den som åpner boka for å lese en fortelling fra begynnelse til slutt, blir forvirret. Den er laget for å bli *hørt*. Ordet betyr omtrent «opplesning», og mange lærer deler av den utenat. De som kan hele, får en egen tittel, *hafiz*.

    Flere personer fra Bibelen er med i Koranen: Adam, Abraham (Ibrahim), Moses (Musa), Maria (Maryam) og Jesus (Isa). Maria har fått en egen sure. Jesus er en viktig profet i islam, men ikke Guds sønn. Her er kristne og muslimer uenige om noe helt grunnleggende, og begge vet det.

    ### Fem handlinger
    **De fem søylene** er handlinger som bærer troen.`,
    { f: F.bilde("femsoyler", { navn: true, anim: false }), t: "De fem søylene. Taket er troen eller livet som muslim, alt etter hvem du spør." },
    `1. **Trosbekjennelsen** (*shahada*): Det finnes ingen annen gud enn Gud, og Muhammed er hans sendebud.
    2. **Bønnen** (*salat*): fem ganger om dagen, vendt mot Mekka, etter at man har vasket seg.
    3. **Almissen** (**zakat**): Den som har nok, gir en fast del, gjerne 2,5 prosent av det man har spart, til dem som trenger det.
    4. **Fasten** (*sawm*) i måneden **ramadan**: ingen mat og drikke fra daggry til solnedgang.
    5. **Pilegrimsferden** (**hajj**) til Mekka, én gang i livet for den som har helse og råd.

    Læren sier mye om hvem som *slipper*. Syke, reisende og gravide trenger ikke å faste, og Koranen begrunner det med at Gud vil det skal være lett for dere og ikke vanskelig (etter sure 2,185). Den som ikke kan stå, ber sittende. Den som ikke kan sitte, ber liggende. På et sykehus betyr det at en bønn kan se ut som en pasient som ligger helt stille.

    ### Måneden som flytter seg
    Den islamske kalenderen følger månen. Et måneår er omtrent elleve dager kortere enn et solår, og derfor kommer ramadan tidligere for hvert år.`,
    { f: ramadan(), t: "Ramadan 2024–2031. Datoene er beregnet og kan flytte seg én dag, for måneden begynner når nymånen blir sett." },
    `I Oslo i desember er fastedagen kort. I juni varer den nesten hele døgnet. Og i Tromsø går sola ikke ned i det hele tatt om sommeren. Hva gjør man da? Koranen nevner ikke Tromsø. Muslimer der har blant annet fulgt tidene i Mekka, etter råd fra religiøse lærde. Du er alt inne på det neste delkapitlet: Noen må tolke.

    Når sola er nede, spiser man **iftar**, ofte med familie og naboer. Festen etter ramadan heter **id al-fitr**. En annen stor fest, *id al-adha*, faller sammen med hajj. Mat som er tillatt, kalles **halal**. Svinekjøtt og alkohol er ikke det.`,
    { tenk: "Koranen sier at den som er syk, ikke trenger å faste. Likevel får sykehus pasienter som gjerne vil. Hva kan grunnene være? Hva kan en sykepleier si?", svar: "Fasten er mer enn en regel: Den er et fellesskap, et minne om ramadan hjemme og en måte å være seg selv på når man er syk. En sykepleier kan spørre hva som er viktigst, si hva kroppen trenger, og tilby samtale med en imam eller en annen pasienten stoler på. Mange tar igjen dagene senere eller gir mat til fattige i stedet." }
  ], oppg: [
    { grad: 1, sp: "Hva heter det? a) kapittel i Koranen b) fastemåneden c) flyttingen til Medina i 622 d) pilegrimsferden e) måltidet etter solnedgang", svar: "a) sure b) ramadan c) hijra d) hajj e) iftar" },
    { grad: 1, sp: "Hvorfor finnes det ingen tegning av Muhammed i denne boka?", svar: "De fleste muslimer mener at han ikke skal avbildes. Det handler blant annet om respekt, og om at ingen skal tilbe et bilde." },
    { grad: 2, sp: "Rett opp: «Alle arabere er muslimer, og alle muslimer er arabere.»", svar: "Mange arabere er kristne eller har et annet livssyn, og de fleste muslimer er ikke arabere. Mange bor for eksempel i Indonesia, Pakistan og Bangladesh." },
    { grad: 2, sp: "Bruk diagrammet over ramadan. a) I hvilket år kommer ramadan to ganger? b) Omtrent når var ramadan i 2024? c) Hvorfor flytter måneden seg?", svar: "a) 2030 (i januar og igjen fra slutten av desember) b) fra omtrent 11. mars til 9. april c) Fordi den islamske kalenderen følger månen, og et måneår er omtrent 11 dager kortere enn et solår." },
    { grad: 3, sp: "Lidia måtte la være å spise før prøver på sykehuset. Elias har fastet i bibelgruppa si. Sumaya faster i ramadan. Hva er likt, og hva er forskjellig? Bruk ordet *mening*.", svar: "Alle tre lar være å spise. For Lidia har det en praktisk grunn og ingen religiøs mening. For Elias og Sumaya er det en religiøs handling, men ikke nødvendigvis med samme mening: Hos Sumaya er det en søyle som muslimer over hele verden gjør samtidig." },
    { grad: 4, sp: "Finn alle hoppene i Vetles slutning: «Feltet er slitt. Muslimer ber på gulvet. Altså var det muslimer som slet det.» Hva måtte han ha undersøkt?", svar: "Han hopper fra «noen som sliter på gulvet» til «folk som ber på gulvet» og videre til «muslimer». Mange ting sliter et gulv, og også andre enn muslimer ber på gulvet. Han måtte ha målt feltet, sett på formen og retningen, og spurt om det bodde muslimer i Skarvik da slitasjen oppsto." },
    { grad: 5, sp: "Kristne teller årene fra Jesu fødsel, muslimer fra hijra. Hva kan et år 1 fortelle om hva et fellesskap synes er viktigst? Finn på et år 1 for klassen din eller familien din, og begrunn det.", svar: "Et år 1 peker på det som gjør gruppa til en gruppe: en person, en hendelse, en flytting. Et godt svar velger noe *felles*, ikke bare noe som er gøy, og sier hva som ville blitt annerledes om man valgte noe annet." }
  ] },

  { navn: "Noen må tolke", ferd: ["kr8-islam"], km: "KM14612 KM14616", inn: [
    `Medisinen på nattbordet er en kapsel. Skallet er laget av gelatin, og gelatin er ofte laget av svin. Pasienten er muslim og spiser ikke svin. Er kapselen forbudt?

    Koranen sier ikke noe om kapsler. Noen må finne ut hva den *betyr* her.

    ### Kildene
    Etter Koranen er **hadith** den viktigste kilden. En hadith er en fortelling om noe Muhammed sa eller gjorde. Det finnes mange tusen, og muslimske lærde har brukt hundrevis av år på å sortere dem i sikre og usikre. De spurte: Hvem fortalte dette? Hvem hadde *han* det fra? Var de på samme sted samtidig? Kjenner du det igjen? Det er de fem spørsmålene til en kilde, omtrent tusen år før denne boka.

    **Sharia** betyr «vei» og er ideen om hvordan Gud vil at mennesker skal leve. Men ingen kan slå opp i den, slik du slår opp i Lovdata. Mennesker må *tolke* den. I sunniislam er det vanlig å gå fram i fire trinn.`,
    { f: trapp(), t: "Fra tekst til svar. Jo lenger ned, desto mer arbeid gjør mennesket." },
    { eks: "Kan en muslimsk pasient ta en kapsel med gelatin fra svin?", navn: "Slik kan rettslærde resonnere", los: ["**Koranen:** Svinekjøtt er forbudt. Men flere steder står det at den som er tvunget av nød, ikke gjør noe galt (for eksempel sure 2,173).", "**Hadith:** Muhammed skal ha sagt at det finnes en medisin mot hver sykdom, og at man skal bruke den.", "**De lærde:** Mange er enige om at liv og helse går foran, særlig når det ikke finnes noe annet som virker. Noen mener også at gelatinen er blitt til et helt nytt stoff. Andre er ikke enige i det.", "**Svaret:** De fleste kommer til at medisinen er lov når den trengs. Mange vil først spørre: Finnes den som tablett? Det er et spørsmål et apotek kan svare på."] },
    `Fordi mennesker tolker, finnes det flere tradisjoner. Sunniislam har fire store *lovskoler*, og de godtar hverandre selv om de er uenige. For mange muslimer handler sharia mest om bønn, mat, faste og om å være et ordentlig menneske.

    Noen land har også lover og straffer som bygger på strenge tolkninger. De blir kritisert for å bryte menneskerettighetene, blant annet av muslimer som mener at tolkningen er feil. Når noen sier «sharia» i en diskusjon, er det altså lurt å spørre: Mener du bønnetidene, eller straffeloven i et bestemt land?

    ### Hvem skulle lede?
    Da Muhammed døde i 632, hadde muslimene et problem som mange grupper får når grunnleggeren er borte.`,
    { f: deling(), t: "Den første uenigheten handlet om hvem som skulle lede. Forskjeller i ritualer og lære kom til etter hvert." },
    `Ali ble leder til slutt, som nummer fire. Sønnen hans, **Husayn**, ble drept ved Karbala i dagens Irak i **680** sammen med familie og venner. For **sjiamuslimer** er det den store sorgen i historien. Hvert år minnes de ham på dagen *ashura*, med fortellinger, tårer og opptog. Mange **sunnimuslimer** faster den samme dagen, av en annen grunn.

    Det som er felles, er mye større: én Gud, Koranen, Muhammed som profet, bønnen, ramadan og hajj. Mange muslimer svarer bare «muslim» når noen spør hvilken retning de hører til.

    **Sufismen** finnes i begge retninger. Den er veien innover, der man søker nærhet til Gud gjennom sang, dikt, dans eller stillhet. Den mest kjente dikteren heter *Rumi* og levde på 1200-tallet.`,
    { regel: "**Koranen** er for muslimer Guds ord. **Hadith** forteller hva Muhammed sa og gjorde. **Sharia** er Guds vei, slik mennesker prøver å forstå den. **Sunni** og **sjia** er de to store retningene. Alt etter Koranen krever at noen tolker, og også Koranen selv blir tolket.", navn: "Fem ord du trenger" },
    `### Den samme setningen to steder
    I Koranen står det at den som redder ett menneske, er som en som har reddet hele menneskeheten (etter sure 5,32). Samme sted står det at dette var noe Gud hadde sagt til Israels barn, altså jødene. Og ganske riktig: Nesten den samme tanken finnes i jødisk tradisjon, i Mishna (Sanhedrin 4,5).

    Lidia fant det ut, og Teodor førte det inn i referatet med to streker under. Så la han boka bort og så på døra til korridoren. På et sykehus er det ikke bare en vakker setning. Det er en arbeidsbeskrivelse.`
  ], oppg: [
    { grad: 1, sp: "Hvilken retning har flest tilhengere i verden, sunni eller sjia?", svar: "Sunni, med omtrent ni av ti muslimer." },
    { grad: 3, sp: "En nettside skriver: «Sharia er en lovbok med 114 paragrafer.» Finn feilene, og skriv en bedre setning.", svar: "Sharia er ikke en bok. Det er Koranen som har 114 deler, og de heter surer. Bedre: «Sharia er ideen om Guds vei for mennesker. Lærde tolker den ut fra blant annet Koranen og hadith, og de er ikke alltid enige.»" },
    { grad: 4, sp: "Sammenlign Talmud og hadith. Hva er likt i måten de brukes på? Nevn også en forskjell.", svar: "Likt: Begge hjelper folk å finne ut hvordan den hellige teksten skal følges, og lærde har diskutert dem i hundrevis av år. Forskjell: Hadith er fortellinger om hva én person sa og gjorde. Talmud er diskusjoner mellom mange rabbinere." },
    { grad: 5, sp: "Bruk de fire trinnene på et nytt spørsmål: En muslimsk astronaut skal be på en romstasjon som går rundt jorda seksten ganger i døgnet. Hvilke spørsmål må besvares, og hva kan man sammenligne med?", svar: "Spørsmål: Når er det «dag» når sola går opp seksten ganger? Hvor er Mekka når man er i fart? Hvordan bøye seg uten tyngdekraft? Man kan sammenligne med Tromsø (følg tidene et annet sted), med den som er på reise, og med den syke som ber så godt han kan. Lærde i Malaysia ga i 2007 ut en veiledning om akkurat dette." }
  ] },

  { navn: "Muslimer i Norge", km: "KM14612 KM14617", inn: [
    `I slutten av 1960-årene kom det unge menn fra Pakistan, Tyrkia og Marokko til Norge for å arbeide. Mange tenkte å bli noen år. Den første moskeen her i landet ble stiftet i Oslo i 1974, samme år som kapellet på Skarvik sykehus sto ferdig. Den lå ikke i et bygg med kuppel. De fleste moskeer i Norge har begynt i en leilighet, en kjeller eller et gammelt verksted.

    Siden har det kommet muslimer fra blant annet Iran, Bosnia, Kosovo, Irak, Somalia, Afghanistan og Syria, mange av dem på flukt. Mange er født her. Noen har konvertert. Ved starten av 2026 var 201 899 mennesker medlemmer i muslimske trossamfunn, viser tall fra SSB. En del muslimer står ikke i noe trossamfunn, og tallet på *muslimer* er derfor større enn tallet på *medlemmer*. Det kjenner du igjen fra kapittel 1.`,
    { f: F.bilde("moske", { navn: true, anim: false }), t: "I en moské. Nisjen (mihrab) viser retningen mot Mekka. Imamen leder bønnen." },
    `En **imam** leder bønnen og underviser. I sunniislam har han ingen makt til å bestemme hva andre skal tro, og islam har ingen pave. Moskeene i Norge har ofte medlemmer med bakgrunn fra samme land, omtrent slik de første norske kirkene i Amerika var fulle av folk fra samme dal.

    ### Hvor religiøse er de?
    Det går an å spørre. Forskningsinstituttet KIFO gjorde det i 2022. Svarene kommer fra 821 personer som selv sa at de har tilhørighet til islam.`,
    { f: v.stolper([["Faster alltid", 50, FA.sjo, "50 %"], ["Faster noen ganger", 18, "#6d9799", "18 %"], ["Kan ikke (helse, jobb)", 10, "#a9bfc0", "10 %"], ["Faster aldri", 21, FA.oker, "21 %"]], { venstre: 224, maks: 60, topp: "I ramadan" }), t: "Kilde: KIFO, «Mangfold blant norske muslimer» (2023). Nesten to prosent svarte «vet ikke»." },
    `Bønn viser det samme mønsteret. Omtrent én av fire ber flere ganger om dagen, én av fem ber daglig, og én av fem ber aldri. Mellom dem er det mange som ber av og til. «Muslimer ber fem ganger om dagen» er altså riktig som *lære* og feil som *beskrivelse*.`,
    { f: av100(), t: "Av hver hundrede henvendelse kom det tre svar. Hva mener de andre 97?" },
    { eks: "Kan vi stole på tallene fra KIFO?", navn: "Redskap 2 og 3 i bruk", los: ["**Hvem laget den, og hvorfor?** Et forskningsinstitutt som forteller åpent hvordan de gikk fram. Det er bra.", "**Hvem svarte?** De sendte ut 36 700 henvendelser. Bare 3 av 100 svarte. Da kan vi ikke vite om de andre 97 er like.", "**Hvem falt utenfor?** Undersøkelsen var bare på norsk og bare til folk med bakgrunn fra ni land. Folk som konverterte, ble ikke spurt.", "**Dommen:** Tallene viser sikkert at det er *stor variasjon*. Akkurat hvor mange prosent det er, vet vi ikke like sikkert. Forskerne skriver det selv i rapporten."] },
    `### Hijab
    Noen muslimske kvinner bruker **hijab**, et skaut som dekker håret. Andre gjør det ikke. Begge kan begrunne det med troen sin. Den ene sier kanskje at Koranen ber om det. Den andre sier at Koranen ber om å kle seg sømmelig, og at det betyr noe annet i dag. Noen steder i verden blir kvinner tvunget til å bruke hijab, og andre steder får de ikke lov. I Norge skal hver enkelt få velge selv. Presses du til å gå med noe eller la være, kan du snakke med en voksen du stoler på eller ringe 116 111.`,
    `### Fri på høytid
    De røde dagene i kalenderen er nesten alle kristne. Trossamfunnsloven fra 2020 har en løsning for andre: Har du andre religiøse høytidsdager enn de offentlige helligdagene, har du rett til fri fra skole og arbeid i opptil to dager i året (paragraf 18). Mange muslimer bruker en av dem på id al-fitr. Loven gjelder like mye for en jøde på jom kippur og for en ortodoks kristen når påsken faller på en annen dato.

    ### Fordommer
    **Muslimfiendtlighet** er fordommer eller hat mot muslimer fordi de er muslimer. HL-senteret undersøkte det i 2024. 31,3 prosent av dem som svarte, hadde utpregede fordommer mot muslimer. En tredjedel av muslimene som ble spurt, svarte at de av og til unngår å vise hva de tror på.

    Hat kan bli til vold. Den 10. august 2019 drepte en høyreekstrem mann stesøsteren sin, Johanne Zhangjia Ihle-Hansen, og dro så til Al-Noor-moskeen i Bærum for å drepe flere. Eldre menn som var der for å be, klarte å overmanne ham. Gjerningsmannen fikk lovens strengeste straff.`,
    { feil: "Mange tror at det er muslimfiendtlig å kritisere islam.", rett: "Religioner kan diskuteres og kritiseres, islam også. Det gjør muslimer selv. Grensa går ved *menneskene*: å gi en hel gruppe skylden for det noen har gjort, å true eller å si at de ikke hører til her. Det er forskjell på «Jeg er uenig i denne tolkningen» og «Sånne som deg»." },
    `Legg merke til hvor likt dette er det du leste om antisemittisme i kapittel 3. Hatet har ulik historie, men samme oppskrift: Finn en gruppe, bestem at alle i den er like, og gi dem skylden for noe.`
  ], oppg: [
    { grad: 1, sp: "Når ble den første moskeen i Norge stiftet, og i hvilken by?", svar: "I 1974, i Oslo." },
    { grad: 2, sp: "Bruk tallene fra KIFO. Riktig eller galt? a) Omtrent halvparten av dem som svarte, faster alltid i ramadan. b) Alle muslimer ber fem ganger om dagen. c) Omtrent én av fem faster aldri.", svar: "a) riktig b) galt: Omtrent én av fire ber flere ganger om dagen, og én av fem ber aldri. c) riktig" },
    { grad: 3, sp: "Forklar setningen «riktig som lære og feil som beskrivelse» med et eksempel fra en *annen* religion.", svar: "For eksempel: «Kristne går i kirken på søndager.» Det er en gammel regel og et ideal i mange kirker, men de fleste kristne i Norge gjør det sjelden. Læren er normativ. Beskrivelsen må bygge på hva folk faktisk gjør." },
    { grad: 4, sp: "Er dette kritikk av religion eller fordommer mot mennesker? Begrunn. a) «Jeg synes det er galt av en religion å ha matregler.» b) «Du får sikkert ikke bestemme noe hjemme, du som går med hijab.» c) «Moskeer bør fortelle åpent hvem som gir dem penger, slik andre organisasjoner gjør.»", svar: "a) Kritikk av religion. Man kan være enig eller uenig. b) Fordom: Taleren vet ingenting om akkurat denne personen, men antar noe på grunn av et plagg. c) Et krav som kan stilles likt til alle, og derfor kritikk eller et politisk syn. Hadde kravet bare gjeldt moskeer, måtte man ha spurt hvorfor." },
    { grad: 4, sp: "Tre elever spør om fri: Sumaya på id al-fitr, Lidia på ortodoks langfredag og en tredje på premieren til en film. Hva sier trossamfunnsloven om hver av dem? Er forskjellen rettferdig? Begrunn.", svar: "Sumaya og Lidia har rett til fri, opptil to dager i året, fordi dagene er religiøse høytider som ikke er offentlige helligdager. Den tredje må søke som andre. Noen synes at det er urettferdig. Et svar er at de kristne høytidene alt er fridager for alle, så loven retter opp en forskjell i stedet for å lage en." },
    { grad: 5, sp: "Lag en spørreundersøkelse med fem spørsmål om tro og livssyn på skolen din. Skriv også hvordan du får svar fra dem som ikke liker å svare, og hvorfor ingen skal måtte skrive navn. Er det spørsmål du lar være å stille? Hvorfor?", svar: "Gode spørsmål har svar man kan telle, og leder ikke svaret i én retning. Opplysninger om tro er spesielt beskyttet, så undersøkelsen må være frivillig og helt uten navn, og små grupper må ikke kunne kjennes igjen («1 av 1 buddhist»). For eksempel kan man la være å spørre hvem som er strengest hjemme." }
  ] },

  { navn: "Test deg selv", inn: [
    `Sumaya målte og tegnet i en halv time mens de andre spiste kaken. Etterpå la hun tegningen på bordet uten å si noe.`,
    { f: merker(), t: "Vedlegg 7: merker i linoleumen rett innenfor døra. Tegnet av Sumaya Warsame. Det slitte feltet er lysere." },
    { les: "Referat, møte 4, sak 9", av: "Rom 114, tirsdag 16. mars", tekst: `Sumaya forklarte at bakbeina på en stol lager dypere merker enn forbeina, fordi folk lener seg bakover. Her sto bakbeina lengst inn i rommet. Den som satt der, hadde altså alteret og korset ute til siden og døra rett foran seg, en drøy halvmeter unna.

    Elias: «Hvem setter seg i en kirke med ansiktet mot utgangen?»

    Bergljot: «Røykere.»

    Vetle foreslo at de kanskje ventet på noen. Det fikk stå som forslag. Lidia spurte om døra pleide å være åpen eller lukket. Bergljot sa at det var hun som hadde satt kile under den hele nittitallet, for den hadde en slik automatisk pumpe som smekker igjen, og folk klagde.` },
    `Sumayas tegning er et godt eksempel på hva faget ditt kan og ikke kan. Hun kan måle hvor stolene sto og hvilken vei folk satt. Hun kan utelukke noe: Dette var ikke spor etter bønn mot Mekka, og heller ikke etter en gudstjeneste ved alteret. Men gulvet sier ingenting om *hvorfor*. For å vite det må man enten spørre dem som satt der, eller finne noe de har skrevet. Den ene delen av faget arbeider med ting som kan måles, og den andre med hva ting betyr. Gruppa trenger begge.

    Husk også hva som fikk dem på sporet. Det var ikke at noen visste mer *om islam* enn Vetle, selv om Sumaya gjorde det. Det var at hun tok forklaringen hans på alvor nok til å prøve den. En påstand om en religion kan testes, akkurat som en påstand om et stoff i naturfag. Passer teppet? Passer retningen? Passer årstallet? Tre ganger nei er et resultat.

    Vetle tok det forresten bedre enn man kunne frykte. Han sa at det var irriterende å ta feil, men at det ville ha vært verre om det sto i innstillingen. Så spurte han om han kunne få prøve bønneteppet. Sumaya sa ja. Han satt der en stund og så ut i rommet fra gulvet, og meldte at det var trekk.

    ### Sju vers
    Til slutt en primærkilde. Dette er det første kapitlet i Koranen. Den som ber fem ganger om dagen, leser det sytten ganger i døgnet eller mer. Mange kan det utenat på arabisk uten å snakke språket.`,
    { les: "Al-fatiha, «åpningen»", av: "Sure 1 i Koranen, gjenfortalt på norsk for denne boka", tekst: `I Guds navn, han som er full av barmhjertighet og nåde.

    All lovprisning tilhører Gud, herren over alle verdener, den barmhjertige og nådige, som rår over dommens dag.

    Deg alene tilber vi, og deg alene ber vi om hjelp.

    Led oss på den rette veien, veien til dem du har vist godhet, ikke til dem som har vakt vrede, og ikke til dem som har gått seg vill.` },
    `Slik kan du repetere kapitlet: Tegn fem søyler og skriv hva hver av dem heter, og ett unntak der det finnes. Forklar så hva som skjedde i 622, 632 og 680. Til slutt velger du tre av fagordene *hadith*, *sharia*, *sunni*, *sjia*, *halal* og *hijab*, og lager én setning med alle tre som er riktig, og som ikke sier noe om alle muslimer. Den siste oppgaven er vanskeligst. Det er meningen. Mange voksne ville ha strøket på den, og noen av dem skriver i avisa. Noen av oppgavene bygger også på kapittel 3.`
  ], oppg: [
    { grad: 1, sp: "Sett årstallene på riktig plass: 610, 622, 632, 680. a) Muhammed dør b) hijra c) Husayn blir drept d) den første åpenbaringen", svar: "a) 632 b) 622 c) 680 d) 610" },
    { grad: 2, sp: "Bruk vedlegg 7. Hvordan kan Sumaya vite hvilken vei folk satt?", svar: "Bakbeina lager dypere merker enn forbeina fordi folk lener seg bakover. De dype merkene er lengst fra døra, altså satt folk med ansiktet mot døra." },
    { grad: 2, sp: "Hva heter det i jødedommen, og hva heter det i islam? a) mat som er tillatt b) huset der man ber sammen c) en viktig fastetid", svar: "a) kosher og halal b) synagoge og moské c) jom kippur og ramadan" },
    { grad: 3, sp: "Lag en tabell med jødedom og islam i to kolonner og disse radene: hellig bok, hviledag eller viktigste dag i uka, matregler, en faste, hus for bønn, religiøs leder.", svar: "Jødedom: Tanakh med Toraen · sabbat (fredag kveld til lørdag kveld) · kosher · jom kippur · synagoge · rabbiner. Islam: Koranen · fredag, med fellesbønn midt på dagen (ikke en hviledag) · halal · ramadan · moské · imam." },
    { grad: 3, sp: "Les Al-fatiha. a) Hva sier teksten om Gud? b) Hva ber den om? c) Mange muslimer kaller en oversettelse av Koranen for en *tolkning*. Hvorfor?", svar: "a) At Gud er barmhjertig, rår over alt og skal dømme til slutt. b) Om hjelp og om å bli ledet på rett vei. c) Den arabiske teksten regnes som Guds egne ord. Den som oversetter, må velge mellom flere mulige ord på norsk, og da har hen alt tolket litt." },
    { grad: 3, sp: "Hvilke tre undersøkelser gjorde Sumaya for å prøve forklaringen til Vetle? Hva ble resultatet av hver?", svar: "Teppet: Det passet dårlig i feltet. Retningen: Den som ber mot Mekka der, får døra i hælene. Merkene: De var etter stolbein, ikke etter knær og panne. (I tillegg så de på tida: Få eller ingen muslimer bodde i Skarvik i 1974.)" },
    { grad: 4, sp: "«Begge religionene er lovreligioner, så de handler bare om regler.» Drøft påstanden med ett eksempel fra jødedommen og ett fra islam.", svar: "Regler er viktige i begge, men de peker på noe: Sabbaten handler om frihet og hvile, og zakat om at de rike har ansvar for de fattige. Begge har også regler som sier når man skal *bryte* en regel, for eksempel for å redde liv. Påstanden overser dessuten fortellinger, fellesskap og bønn." },
    { grad: 4, sp: "Skriv to setninger om muslimer og ramadan: en som er riktig, og en som *høres* riktig ut, men sier for mye. Bytt med en annen, og finn hverandres feil.", svar: "For eksempel riktig: «Mange muslimer faster i ramadan, og syke er fritatt.» Sier for mye: «Muslimer spiser ikke om dagen i ramadan.» Den siste gjelder ikke alle. Ord som *mange*, *noen* og *etter læren* hjelper." },
    { grad: 4, sp: "Elias spør: «Hvem setter seg i en kirke med ansiktet mot utgangen?» Skriv ned tre mulige svar. Skriv også hva gruppa måtte ha funnet for å tro på hvert av dem.", svar: "For eksempel: Noen som ventet på å bli hentet (da kunne det stå noe om venting i gjesteboka). Noen som ikke følte seg hjemme ved alteret (da kunne man spørre folk som Hanna). Noen som ville fort ut hvis det skjedde noe (da ville stolene også stå slik om dagen). Poenget er at et godt forslag sier hvilke spor det ville ha satt." },
    { grad: 5, sp: "Rom 114 skal ha plass til bønnetepper. Skriv et forslag på ti linjer om hvor teppene skal ligge, hvordan folk skal finne retningen, og hvordan den som ikke er muslim, også skal føle seg hjemme der. Ta med én ting du er usikker på, og hvem du ville ha spurt.", svar: "For eksempel: rullede tepper i et skap, en liten pil i gulvet som viser sørøst, plass til å vaske seg ute på gangen, og stoler som kan flyttes. Pila er nyttig for flere, for retningen til Jerusalem er nesten den samme. Usikkert: om menn og kvinner vil be hver for seg. Da bør man spørre flere muslimer, ikke bare Sumaya." },
    { grad: 5, sp: "Skriv oppslagsordet *islam* til et leksikon for tiåringer. Du har 90 ord. Bruk minst fire fagord som du forklarer, og unngå «alle muslimer». Tell ordene, og stryk til det går.", svar: "Et godt svar har med én Gud, Muhammed som den siste profeten, Koranen og en eller flere av søylene. Det sier at det finnes flere retninger, og at folk lever religionen ulikt. Det hopper over detaljer som bare forfatteren synes er morsomme." }
  ] }
  ],
  sam: ["**Islam** har omtrent to milliarder tilhengere. *Muslim* handler om religion, *araber* om språk og kultur. *Allah* er det arabiske ordet for Gud.", "Muslimer regner **Muhammed** som den siste profeten. Han var et menneske og blir ikke tilbedt. **Koranen** er for muslimer Guds ord på arabisk.", "**Hijra** i 622 er år 1 i den islamske kalenderen, som følger månen.", "**De fem søylene** er trosbekjennelsen, bønnen, almissen (**zakat**), fasten i **ramadan** og pilegrimsferden (**hajj**). De har unntak for blant annet syke.", "**Hadith** forteller hva Muhammed sa og gjorde. **Sharia** er Guds vei, slik mennesker prøver å forstå den. Tolkningene er ulike.", "**Sunni** og **sjia** skilte lag i spørsmålet om hvem som skulle lede etter Muhammed. De har mest til felles.", "Muslimer i Norge har bakgrunn fra mange land og praktiserer svært ulikt.", "**Muslimfiendtlighet** er fordommer eller hat mot muslimer. Man kan kritisere en religion uten å gi en hel gruppe skylden."] }
]; }];
