/* KRLE 9, kapittel 6: Andre urfolk, med lån nr. 7. Tegnehjelperne ligger på boka (v) i krle-9.js. Jeanette er diktet opp. Det folk i ulike urfolk sier her, er enten sitert med kilde eller gjengitt i egne ord. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, TING, seddel, notat, tidslinje, lys, mork } = v;
// To ting som skulle passe på et barn
const toVern = () => fig(640, 268, [["Komsekule", "Sápmi", "Klirrer og blinker. Skal verne", "mot de underjordiske.", 8, "#e6eef0", FA.sjo, G(98, 200, 1, TING.kule())], ["Nett på vugga", "Ojibwe, Nord-Amerika", "Fanger det vonde, slik et", "spindelvev fanger fluer.", 326, "#f3e8da", FA.oker, C(98, 122, 44, "none", 7, "#7a5638") + [0, 45, 90, 135].map(a => { const c = 41 * Math.cos(a * Math.PI / 180), s = 41 * Math.sin(a * Math.PI / 180); return L(`M${98 - c} ${122 - s}L${98 + c} ${122 + s}`, "#a5432a", 1.8); }).join("") + [12, 22, 32].map(r => { let d = ""; for (let i = 0; i <= 8; i++) { const a = i * 45 * Math.PI / 180; d += (i ? "L" : "M") + (98 + r * Math.cos(a)).toFixed(1) + " " + (122 + r * Math.sin(a)).toFixed(1); } return L(d, "#a5432a", 1.8); }).join("") + L("M98 78V58", "#7a5638", 4)]].map(([a, b, c, d, x, bg, f, t]) => R(x, 6, 306, 256, bg, 10, 2.4, f) + G(x + 58, 14, .98, t) + TX(x + 153, 32, a, { s: 20, v: 800, f: S }) + TX(x + 153, 54, b, { s: 16.5, v: 500, f: "#5c564c" }) + TL(x + 153, 230, [c, d], { s: 17, v: 500, f: S, lh: 21 })).join(""), { maks: 600, alt: "To ting som skulle passe på et barn i vugga. Komsekula fra Sápmi klirrer og blinker og skal verne mot de underjordiske. Nettet på vugga hos ojibwefolket fanger det vonde, slik et spindelvev fanger fluer." });
return [
{ navn: "Andre urfolk", f: seddel(7, () => G(0, 0, 1, TING.fanger()), { av: "Jeanette, 9B", dato: "10. september 1996", naar: "når jeg begynner å drømme igjen" }),
  laer: ["å forklare hva urfolk er, og hvorfor det ikke finnes én urfolksreligion", "å gjøre rede for hellige steder hos blant andre anangu, maori og quechua", "å forklare hva forbud, internatskoler og assimilering gjorde med religionen til urfolk", "å kjenne igjen stereotypier og undersøke hvor et sitat kommer fra"],
  inn: [
    { les: "Frids liste, mandag 14. september", av: "Rom 23. Til stede: alle tre og Jeanette, 44", tekst: `1. **Hva er det?** En drømmefanger. Plast, fjær og blå perler. På baksiden: «Made in Taiwan».

2. **Hvem eier den?** Jeanette. Hun gikk i 9B, akkurat som oss. Hun er fysioterapeut og bor to kilometer unna. Kacper ringte, og hun kom på sykkel.

3. **Betingelsen.** «Når jeg begynner å drømme igjen.» Ronja spurte om det var en vits. Det var det ikke.

4. **Merknad.** Aud har skrevet: «Laget på fabrikk. Solgt på en campingplass i Telemark. Handler om et folk ingen av oss har møtt. Hjalp Jeanette.» De fire setningene står under hverandre, som et regnestykke uten svar.` },
    `Jeanette snudde ringen mellom fingrene. Faren hennes flyttet ut den sommeren hun fylte fjorten, og hun hadde mareritt hver natt i tre uker. På en campingplass sa damen i kiosken at denne kom fra indianerne, og at den fanget vonde drømmer. Den kostet 69 kroner.

    «Den natta sov jeg», sa hun. «Jeg har aldri funnet ut hvem jeg skulle takke for det.»`
  ],
  del: [
  { navn: "Hvem kom det fra?", km: "KM14614", inn: [
    `«Indianerne» er ikke noe svar. Det finnes flere hundre urfolk i Nord-Amerika, med ulike språk, religioner og historier. Ordet kom fra europeere som trodde de var kommet til India.

    Drømmefangeren kommer fra **ojibwefolket**, som bor ved de store sjøene på begge sider av grensen mellom USA og Canada. Et av navnene på den er *asabikeshiinh*, som er ordet for edderkopp. I fortellingene er det **Asibikaashi**, Edderkoppkvinnen, som passer på folket og særlig på barna. Da folket spredte seg over store områder, kunne hun ikke rekke over alle. Derfor vevde mødre og bestemødre små nett som ble hengt på vugga.

    I 1929 beskrev forskeren Frances Densmore slike nett. De var på størrelse med en håndflate, laget av plantefiber på en ring av tre, og de fanget det vonde «slik et spindelvev fanger alt som kommer borti det». Fjærene, perlene og størrelsen er stort sett kommet siden.`,
    { f: toVern(), t: "To folk, et helt hav fra hverandre, og den samme bekymringen" },
    `Frid la merke til det først. «Det er jo komsekula», sa hun. «Nesten.»

    Det er ikke den samme religionen, og ingen har lært det av den andre. Men foreldre har alltid hengt noe over et barn som sover, fordi de selv ikke klarer å være våkne hele natta. Når du sammenligner religioner, kan du gjerne begynne der: med *hva folk er redde for*, og hva de gjør med det.

    ### Ett ord, mange folk
    **Urfolk** er folk som bodde i et område før statsgrensene eller nye folk kom, og som har tatt vare på egne tradisjoner. Det finnes omtrent 476 millioner av dem i rundt 90 land, altså seks av hundre mennesker på jorda. De fleste bor i Asia. *Kilde: FN.* Mange opplevde **kolonisering**: En stat utenfra tok kontroll over landet deres.`,
    { f: F.kart("verden", { farg: { NO: "bla", NZ: "gronn", AU: "oransje", JP: "rosa", PE: "gul", BO: "gul", US: "lilla", CA: "lilla" }, punkt: [["samer", 69, 24], ["maori", -39, 176], ["anangu", -25.3, 131], ["ainuer", 43.5, 143], ["quechua", -14, -71], ["ojibwe", 47, -88]], alt: "Verdenskart med seks urfolk markert: samer, maori, anangu, ainuer, quechua og ojibwe" }), t: "Seks av verdens mange tusen urfolk. Alle seks er med i denne boka." },
    `Finnes det da en «urfolksreligion»? Nei. Men noen trekk går igjen mange steder. Bruk dem som *spørsmål* du kan stille, ikke som en fasit:`,
    { tab: [["Spørsmål", "Vanlig svar mange steder", "Men husk"], ["Hvordan læres troen videre?", "Muntlig: Noen forteller, synger og viser", "Noen har skrift, og alle har telefon"], ["Hvor er det hellige?", "På bestemte steder i landskapet", "Stedene er ulike og har egne regler"], ["Hvem hører man sammen med?", "Forfedre, dyr og natur", "Forholdet kan være fullt av konflikter"], ["Er alle med?", "Mange er også kristne eller noe annet", "Noen er ikke religiøse"]], t: "Fire spørsmål til en tradisjon du ikke kjenner" },
    { feil: "«Urfolk lever i pakt med naturen.»", rett: "Setningen er ment som ros, men den er en **stereotypi**: et fast og for enkelt bilde av en gruppe. Den som alltid må være klok, stille og ett med naturen, får aldri lov til å være en vanlig person som er sur, moderne eller uenig med broren sin. Ordet «primitiv» er enda verre. Det sier at andre ikke er kommet like langt." },
    `### Begynn med navnet
    Mange urfolk er kjent under navn de ikke har valgt selv. *Lapp* ble brukt om samer, og *eskimo* om blant andre inuitter, ofte som skjellsord. Når du skal skrive om et folk, er det første du bør finne ut, hva de kaller seg selv. Det neste er hva *de* har skrevet eller fortalt om religionen sin. Først da er det tid for å lese hva andre har skrevet om dem.`
  ], oppg: [
    { grad: 1, sp: "Hvilket folk kommer drømmefangeren fra, og hva heter edderkoppkvinnen i fortellingene deres?", svar: "Ojibwefolket. Hun heter Asibikaashi." },
    { grad: 2, sp: "Hva er et *urfolk*? Omtrent hvor stor del av verdens befolkning er urfolk?", svar: "Folk som bodde i et område før statsgrensene eller nye folk kom, og som har tatt vare på egne tradisjoner. Omtrent seks av hundre, rundt 476 millioner." },
    { grad: 3, sp: "Hva er likt med komsekula og nettet på vugga, og hva er forskjellig? Skriv minst to av hver.", svar: "Likt: Begge henger på en barnevugge, begge skal verne barnet, og begge ble gitt videre av familien. Forskjellig: De kommer fra ulike folk og fortellinger, kula er av sølv og klirrer mens nettet er vevd, og kula skal verne mot de underjordiske mens nettet fanger det vonde." },
    { grad: 4, sp: "Hvorfor kan en *positiv* stereotypi være et problem? Finn et eksempel om en annen gruppe enn urfolk.", svar: "Den gjør mennesker til et bilde og gjør det vanskelig å være noe annet. For eksempel «asiatiske elever er flinke i matte»: Den som strever, får ikke hjelp, og den som er flink, får ikke æren for jobben sin." },
    { grad: 5, sp: "Aud skrev fire setninger under hverandre om drømmefangeren, «som et regnestykke uten svar». Hva ville *du* skrevet under streken? Begrunn hvert ledd du tar med.", svar: "Det finnes flere gode svar. For eksempel: «En ekte hjelp fra en uekte ting. Vi skylder noen en takk og en riktig fortelling.» Begrunnelsen kan være at det virket for Jeanette, at den er masseprodusert, og at ojibwefolket ikke var med og bestemte eller fikk noe igjen for det." }
  ] },

  { navn: "Steder med egen lov", km: "KM14614", inn: [
    `I mange religioner bygger man hus til det hellige. Hos mange urfolk er det omvendt: Stedet var der først, og folket hører til det.

    ### Fjellet man ikke klatrer på
    **Uluru** er et rødt fjell midt i Australia. For **anangu**, som har levd der i mange tusen år, er det en del av *Tjukurpa*. Ordet betyr på en gang skapelsesfortellinger, lov og måten man skal leve på. Forfedrene formet landet da de gikk gjennom det, og sporene er der ennå.

    I 1985 fikk anangu landet tilbake. Turistene fortsatte å klatre, enda det sto et skilt der folket ba dem la være. Først 26. oktober 2019, på dagen 34 år etter tilbakeleveringen, ble det forbudt. En guide kan forklare det omtrent slik: Er du gjest i et hus, klatrer du ikke på taket.

    Du kan gå rundt fjellet og få høre mange av fortellingene. Ikke alle. Noen er bare for dem som har rett alder, kjønn eller rolle. For folk som er vant til at alt kan slås opp, er det kanskje det vanskeligste å godta: at noe kunnskap ikke er hemmelig, men heller ikke er *min*.

    ### Elva som er en person
    For **maoriene** på New Zealand er elva **Whanganui** en slektning. De har et ordtak:`,
    { f: F.kilde("Ko au te awa, ko te awa ko au.\nJeg er elva, og elva er meg.", { slag: "Ordtak", hvem: "maoriene ved Whanganui-elva på New Zealand" }) },
    `Kravet om å få bestemme over elva hadde de reist siden 1870-tallet. I 2017 vedtok parlamentet en lov som gir elva rettigheter omtrent som en person. Den har to talspersoner, én fra maoriene og én fra staten. Vil noen forurense den, kan elva altså ta dem til retten.

    Det høres kanskje rart ut. Men et aksjeselskap er også en «person» i lovens øyne, og kan eie ting og gå til sak. Ingen har noen gang håndhilst på et aksjeselskap.

    ### Jorda som får sin del
    I Andesfjellene gir mange **quechua** og **aymara** gaver til **Pachamama**, Moder jord, før de sår. Det kan være mat, øl og cocablader. De fleste er også katolikker. Den samme familien kan be til jomfru Maria og takke Pachamama på samme dag, og når noen spør hvilken religion det *egentlig* er, er det gjerne den som spør, som har problemet.

    ### Gjesten med pels
    **Ainuene** bor nord i Japan, mest på øya Hokkaido. De kaller åndelige vesener **kamuy**. En bjørn kunne være en kamuy på besøk hos menneskene, kledd i pels og kjøtt som den ga dem i gave. Slike gjester skal behandles med stor respekt. I lang tid presset staten ainuene til å leve som andre japanere, og først i 2019 slo en lov fast at de er et urfolk.`,
    { tab: [["Sted eller vesen", "Folk", "Hva forholdet ligner på"], ["Uluru", "Anangu", "Et hus med regler for gjester"], ["Whanganui", "Maori", "En slektning man svarer for"], ["Pachamama", "Quechua, aymara", "En man deler med"], ["Bjørnen", "Ainuer", "En fornem gjest"]], t: "Fire forhold til naturen. Ingen av dem er helt like." },
    { eks: "Kan du støtte loven om Whanganui-elva *uten* å tro at en elv er en slektning?", los: ["**Finn begrunnelsene.** Den religiøse: Elva er en levende slektning. Miljø: En elv med rettigheter er vanskeligere å ødelegge. Rettferdighet: Folket ble fratatt noe som var deres.", "**Prøv dem hver for seg.** Du kan være helt uenig i den første og likevel godta den andre eller den tredje.", "**Svar:** Ja. Folk med ulike livssyn kan bli enige om en lov av ulike grunner. Slik er det med ganske mange lover, også hos oss."] }
  ], oppg: [
    { grad: 1, sp: "Hvilket folk hører til hvert ord? a) Tjukurpa b) kamuy c) Pachamama d) Whanganui", svar: "a) anangu b) ainuene c) quechua og aymara d) maoriene" },
    { grad: 2, sp: "Forklar *synkretisme* med eksemplet fra Andesfjellene.", svar: "Synkretisme er at religioner blandes eller låner av hverandre. I Andesfjellene kan den samme familien be til jomfru Maria og gi gaver til Pachamama, uten at de opplever det som to ulike ting." },
    { grad: 3, sp: "Hvor mange år gikk det fra anangu fikk landet tilbake, til klatringen ble forbudt? Hvorfor kan det ha tatt så lang tid?", svar: "34 år (1985–2019). Mange turister kom for å klatre, og folk som levde av turisme, var redde for å tape penger. Anangu ba først folk la være frivillig. Dessuten bestemte de ikke alene over nasjonalparken." },
    { grad: 4, sp: "Hva er forskjellen på å si «maoriene *trodde* at elva levde» og «for mange maorier *er* elva en slektning»? Skriv om denne setningen på samme måte: «Ainuene mente at bjørnen var en gud.»", svar: "Den første setter troen i fortid og gjør den til noe som er forbi. Den andre viser at den er levende, og sier «mange», ikke alle. For eksempel: «I ainuenes tradisjon er bjørnen en kamuy, et åndelig vesen på besøk hos menneskene.»" },
    { grad: 5, sp: "Bør en norsk elv eller et norsk fjell kunne få rettigheter som en person? Velg ett du kjenner. Hvem skulle vært talspersonene, hva ville blitt annerledes, og hva er den sterkeste innvendingen?", svar: "Et godt svar er konkret, for eksempel en lakseelv med én talsperson fra kommunen og én fra dem som fisker der. Det kunne blitt vanskeligere å bygge ut eller forurense. En sterk innvending er at det er folk som snakker for elva uansett, og at vanlige miljølover kan gi samme vern. Man kan mene ja eller nei." }
  ] },

  { navn: "Forbudt, solgt og gitt tilbake", ferd: ["kr9-urfolk"], antall: [2, 2, 2, 1, 0], km: "KM14614", inn: [
    `Kacper leste opp en linje han hadde funnet om USA: I 1883 ble den hellige **soldansen** forbudt. Den som danset, kunne miste maten staten hadde lovet.

    «Hvorfor?» spurte Jeanette. «Hvem ble skadet av at de danset?»

    ### Når noen skal bli som oss
    Soldansen er en seremoni hos blant andre **lakota**. Den ble regnet som «usivilisert», og forbudet sto til 1934. Først i 1978 fikk urfolk i USA en egen lov om religionsfrihet, i et land der religionsfrihet hadde stått i grunnloven i nesten to hundre år.

    I Canada ble over 150 000 barn fra urfolk sendt til internatskoler. De fleste ble drevet av kirker. Barna fikk ikke bruke språket sitt eller religionen sin. Mange ble mishandlet og utsatt for overgrep, og flere tusen døde mens de gikk der. Å presse en gruppe til å bli lik flertallet heter **assimilering**. Fornorskingen av samene var det samme. I 2022 reiste pave Frans til Canada og ba om unnskyldning for det mange kristne hadde gjort. Noen syntes det betydde mye. Andre sa at det manglet noe: arkivene, gjenstandene, og handling.`,
    { f: tidslinje([["1883", "Soldansen|forbys i USA", 0], ["1934", "Forbudet|oppheves", .36], ["1978", "Lov om|religionsfrihet", .66], ["2007", "FNs|erklæring", .86], ["2022", "Pavens|unnskyldning", 1]], { alt: "Tidslinje: 1883 soldansen forbys i USA, 1934 forbudet oppheves, 1978 lov om religionsfrihet for urfolk, 2007 FNs erklæring om urfolks rettigheter, 2022 pavens unnskyldning i Canada." }), t: "Fra forbud til rettigheter. Soldansen har aldri helt sluttet. Mange holdt den i skjul." },
    { f: F.kilde("Urfolk har rett til å vise, utøve, utvikle og lære bort sine åndelige og religiøse tradisjoner, og rett til å ha sine religiøse og kulturelle steder i fred.", { slag: "lov", tittel: "FNs erklæring om urfolks rettigheter, artikkel 12", hvem: "forkortet gjengivelse", naar: "2007" }) },
    `Norge har også godkjent **ILO-konvensjon 169**. Den gir urfolk rett til å bli *rådført* før staten bestemmer noe som angår dem. Å rådføre seg er mer enn å informere: Man skal lytte på ordentlig og prøve å bli enige. Men det gir ikke alltid rett til å si nei. Det får du se et eksempel på i kapittel 11.

    ### Fra vugga til campingplassen
    Hvordan havnet edderkoppnettet i Telemark? På 1960- og 1970-tallet kjempet urfolk i Nord-Amerika sammen for rettighetene sine, og mange folk tok i bruk drømmefangeren som et felles tegn. Så oppdaget andre at den var pen. I dag lages de fleste på fabrikker i Asia og selges over hele verden, som regel uten at noen fra ojibwefolket er spurt eller tjener på det.

    Folk i urfolkene er ikke enige om hva de synes. Noen selger drømmefangere de lager selv, og er glade for at folk liker dem. Andre mener at noe hellig er blitt til en luftfrisker i bilen. Når du skal vurdere slikt, hjelper to spørsmål langt på vei: **Hvem bestemmer? Hvem tjener på det?**

    Prøv dem på to reiser til Uluru. På den ene er guiden fra anangu, og folket bestemmer hva som blir fortalt. På den andre selger et reisebyrå en «hemmelig seremoni» med en skuespiller. Begge koster penger. Begge har fornøyde kunder. Det er svarene på de to spørsmålene som skiller dem.`,
    { les: "Kvittering nr. 7", av: "Skrevet i låneboka", tekst: `**Drømmefanger, plast.** Levert tilbake til Jeanette mandag 14. september.

    Betingelsen: når hun begynte å drømme igjen. Hun sa at hun drømte om en kano i natt, så det får holde.

    Hun vil ikke henge den opp. Hun vil heller ikke kaste den. Hun har bestilt en ny til datteren sin fra en ojibwe-kunstner i Minnesota som lager dem selv og skriver hvem hun har lært det av. Den gamle legger hun i skuffen med bilder av faren sin.

    *Hvem har vi glemt å spørre?* Damen som laget den på fabrikken. Ingen av oss hadde tenkt på henne før Ronja sa det.` }
  ], oppg: [
    { grad: 3, sp: "Hva er forskjellen på å *informere* noen og å *rådføre seg* med dem? Lag et eksempel fra skolen.", svar: "Å informere er å fortelle hva som er bestemt. Å rådføre seg er å spørre før man bestemmer, lytte og prøve å bli enige. For eksempel: Rektor sender melding om at friminuttet er flyttet (informere), eller rektor møter elevrådet før planen lages og endrer den etter forslagene deres (rådføre seg)." },
    { grad: 4, sp: "«Et forbud mot soldansen forteller mer om dem som laget det, enn om soldansen.» Forklar, og finn et eksempel fra kapittel 5 som ligner.", svar: "Forbudet sier at myndighetene mente at deres egen kultur var målet for alle. Det sier nesten ingenting om hva dansen betyr for lakota. Det ligner på misjonærbrevet, der ord som «djevelen» og «mørket» viser hva misjonæren tenkte, ikke hva samene mente." },
    { grad: 5, sp: "Jeanette har fått trøst av en drømmefanger. En venn sier at hun burde kaste den, for det er tyveri av kultur. Skriv samtalen mellom dem (8–10 replikker). Begge skal ha gode poenger, og ingen skal vinne lett.", svar: "Et godt svar lar begge lytte. Vennen kan si at ojibwefolket ikke er spurt, og at noe hellig er blitt pynt. Jeanette kan si at trøsten var ekte, at hun ikke visste det, og at det ikke hjelper noen å kaste den. De kan nærme seg hverandre ved å snakke om hva hun gjør *nå*: lære historien, kjøpe av dem som lager dem selv, eller fortelle det videre." },
    { grad: 5, sp: "Når er en unnskyldning mer enn ord? Lag tre krav til en stat eller kirke som ber et urfolk om unnskyldning. Prøv dem på pave Frans i Canada i 2022 og på Stortinget i 2024.", svar: "For eksempel: Man må si helt konkret hva som ble gjort, man må ha hørt på dem det gikk ut over, og noe må bli annerledes etterpå. Paven reiste dit selv og ba om unnskyldning, men noen savnet arkivene, gjenstandene og handling. Stortinget bygde på en rapport der mange hundre fortalte. Om språk og rettigheter blir styrket, er det for tidlig å svare helt på. Det er de som fikk unnskyldningen, som avgjør om den er god nok." }
  ] },

  { navn: "Test deg selv", inn: [
    `I låneboka lå det en sammenbrettet plakat med knappenålshull i hjørnene. Den hadde hengt i klasserommet i flere år. På baksiden hadde Aud ført regnskap.`,
    { les: "Løst ark 6: baksiden av en plakat", av: "Auds notater, 1993–1997", tekst: `På forsiden står det: **«Vi arver ikke jorda fra forfedrene våre, vi låner den av barna våre.» Gammelt indiansk ordtak.**

    *Mai 1993:* En elev spør hvilket folk det kommer fra. Godt spørsmål. Jeg svarte «mange». Det var et dårlig svar.

    *September 1993:* Boka på biblioteket sier høvding Seattle, 1854. Boka har ingen kilde.

    *Januar 1995:* En annen bok sier at talen hans ble skrevet ned av en hvit lege over tretti år etterpå. Og denne setningen er ikke med der heller.

    *Mars 1996:* Noen sier kenyansk. Noen sier amish.

    *Oktober 1997:* Brev fra en bibliotekar i USA. De eldste treffene er fra 1970-årene, fra folk i miljøbevegelsen. Ingen av dem oppgir hvor de har det fra.

    *Konklusjon:* Ikke gammelt. Kanskje ikke indiansk. Kan likevel være sant. Plakaten tas ned. Setningen beholder jeg.` },
    `Frid leste baksiden to ganger. Aud hadde rett: Forskere som har lett etter setningen, finner den ikke før på 1970-tallet, og ingen kjenner opphavet sikkert. Den er blitt tillagt høvding Seattle, ulike folk i Amerika og flere til.

    Hvorfor ble den da «gammel» og «indiansk»? Trolig fordi den *passet*. Mange ville gjerne at urfolk skulle si akkurat det. En vis, gammel stemme gjør dessuten en setning tyngre enn en brosjyre fra 1974. Men da har man brukt et folk som pynt på sine egne tanker, og det er en stereotypi, selv om setningen er klok.

    I 1971 skrev den amerikanske bonden og forfatteren Wendell Berry noe som ligner: at en god mann vet at verden ikke er gitt ham av fedrene, men lånt fra barna. Kanskje er det han som er opphavet. Kanskje hadde han hørt det et sted. Noen setninger går så lett fra munn til munn at de blir slipt runde på veien, omtrent som steiner i en elv, og til slutt husker ingen hvem som kastet dem uti.

    ### Slik sjekker du et sitat
    1. **Finn den eldste kilden**, ikke den som er delt mest. Tusen nettsider som har skrevet av hverandre, er én kilde.
    2. **Let etter navn, år og sted.** «Gammelt ordtak» og «en vis mann sa» er tegn på at ingen vet.
    3. **Spør om det kunne vært sagt da.** Bruker sitatet ord eller bekymringer fra vår egen tid?
    4. **Skill mellom to spørsmål:** Hvem sa det? Er det klokt? Et sitat kan ha feil avsender og likevel være verdt å tenke på.

    Legg merke til at Aud brukte over fire år. Hun ga ikke opp da hun fant et svar, for hun spurte også hvor svaret kom fra. Den siste setningen hennes er heller ikke «jeg hadde rett» eller «jeg tok feil», men en liten liste over hvor sikker hun er på hver del.

    Ronja ble sittende med låneboka oppslått på side 12. «*Låner*», sa hun. «Hun beholdt setningen.» Men hva det betydde, kunne ingen av dem si.`,
    { f: fig(640, 150, [["Hvem sa det?", "Et spørsmål om fakta.", "Se etter kilden.", 8, "#e6eef0", FA.sjo], ["Er det klokt?", "Et spørsmål om verdier.", "Tenk selv, og drøft.", 330, "#f7ead2", FA.oker]].map(([a, b, c, x, bg, f]) => R(x, 6, 302, 136, bg, 8, 2.4, f) + TX(x + 151, 46, a, { s: 23, v: 800, f: S }) + TL(x + 151, 84, [b, c], { s: 18.5, v: 500, f: S, lh: 27 })).join(""), { maks: 560, alt: "To spørsmål til et sitat. Hvem sa det? Et spørsmål om fakta, se etter kilden. Er det klokt? Et spørsmål om verdier, tenk selv, og drøft." }), t: "To spørsmål til samme sitat. Svaret på det ene avgjør ikke det andre." }
  ], oppg: [
    { grad: 1, sp: "Rett eller galt? a) De fleste av verdens urfolk bor i Asia. b) Det er lov å klatre på Uluru. c) Whanganui er en elv med egne rettigheter. d) Alle urfolk har den samme religionen.", svar: "a) rett b) galt (forbudt siden 26. oktober 2019) c) rett d) galt" },
    { grad: 2, sp: "Hvilket ord passer? *assimilering*, *kolonisering*, *synkretisme*, *stereotypi*: a) En skole straffer barn som snakker morsmålet sitt. b) En familie takker både Maria og Pachamama. c) En film der alle urfolk er stille og kloke. d) En stat tar kontroll over andres land.", svar: "a) assimilering b) synkretisme c) stereotypi d) kolonisering" },
    { grad: 3, sp: "Hvorfor er «tusen nettsider» ikke nødvendigvis bedre enn én kilde? Hva er likt og ulikt her og i figuren med fire kilder i kapittel 5?", svar: "Hvis de tusen har skrevet av hverandre, gjentar de bare den samme feilen. I kapittel 5 var de fire kildene uavhengige: Misjonæren, stedsnavnene, funnene og familiene hadde ikke hørt på hverandre. Det er uavhengighet som gir styrke, ikke antall." },
    { grad: 3, sp: "Et reisebyrå selger «ekte sjamanreise med hemmelig seremoni». Bruk spørsmålene *Hvem bestemmer?* og *Hvem tjener på det?*, og skriv to spørsmål til du ville stilt før du kjøpte billett.", svar: "Trolig er det byrået som både bestemmer og tjener. Andre gode spørsmål er: «Hvilket folk er dette, og er de spurt?» og «Hvis seremonien er hemmelig, hvorfor er den til salgs?» Et svar med navn på folket og på guiden er et godt tegn." },
    { grad: 4, sp: "«Konklusjon: Ikke gammelt. Kanskje ikke indiansk. Kan likevel være sant.» Forklar hvordan Aud skiller mellom fakta og verdier her.", svar: "«Ikke gammelt» og «kanskje ikke indiansk» handler om hvor setningen kommer fra, og det kan undersøkes. «Kan likevel være sant» handler om innholdet: at vi har ansvar for dem som kommer etter oss. Det blir ikke mer eller mindre riktig av hvem som sa det først." },
    { grad: 4, sp: "Var det riktig av Aud å ta ned plakaten? Gi én grunn for og én mot.", svar: "For: Den ga et urfolk æren for noe de kanskje aldri har sagt, og lærte elevene en stereotypi. Mot: Hun kunne latt den henge og brukt feilen i undervisningen, med en lapp ved siden av. Da hadde elevene lært både setningen og kildekritikken." },
    { grad: 5, sp: "Velg et sitat du har sett på nettet, og skriv et «regnskap» slik Aud gjorde: minst tre steg, hva du fant, og en konklusjon på høyst fire korte setninger.", svar: "Et godt regnskap viser hvor du lette, hva hver kilde bygger på, og hvor sikkert svaret er. En god konklusjon kan være: «Vanligvis tillagt Einstein. Finnes ikke i noe han skrev. Første treff er fra 1980-årene. Lurt sagt, men ikke av ham.» Det er også et godt svar at du ikke fant ut av det." }
  ] }
  ],
  samf: v.hylle(6),
  sam: ["**Urfolk** er folk som var der før statsgrensene eller nye folk kom. De er rundt 476 millioner, og det finnes ikke én felles «urfolksreligion».", "Drømmefangeren kommer fra **ojibwefolket**. Den er spredt, forandret og masseprodusert, og folk er uenige om det er greit.", "Hellige steder er ofte landskap: **Uluru** hos anangu og elva **Whanganui**, som har rettigheter omtrent som en person.", "**Pachamama** er Moder jord i Andesfjellene. **Kamuy** er åndelige vesener hos ainuene i Japan.", "Mange urfolk opplevde forbud og **assimilering**. Soldansen var forbudt fra 1883 til 1934.", "FN-erklæringen fra 2007 gir urfolk rett til å utøve religionen sin og ha hellige steder i fred. **ILO 169** gir rett til å bli rådført.", "Også en positiv **stereotypi** gjør folk til et bilde.", "Spør to ting om et sitat: *Hvem sa det?* og *Er det klokt?*"] }
]; }];
}
