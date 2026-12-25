/* Naturfag påbygging, kapittel 8: bioteknologi og etikk (KM13968).
   Kilder: hestekjøttsaken vinteren 2013 (NorgesGruppen: over 60 % hest i First Price-lasagnen; den irske burgeren med 29 % hestekjøtt-DNA);
   insulin godkjent 1982; Dolly 1996; Casgevy godkjent i Storbritannia 2023 og i EU 2024, rundt 2,2 millioner dollar;
   grisenyre med 69 endringer, 59 av dem mot virus i grisens eget arvestoff (Mass General, inngrepet 22. november 2025, ett år uten dialyse i november 2026, forrige rekord 271 dager);
   Kyrou m.fl. 2018 (bur, utdødd etter 7–11 generasjoner) og Hammond m.fl. 2021 (store bur, 245–311 døgn); ingen gendrevmygg er sluppet ut noe sted (SciDev.Net, november 2026);
   Burkina Faso august 2025 (16 000 genmodifiserte hanner uten gendrev, så stans); WHOs malariarapport 2026 (287 mill. tilfeller og 634 000 døde i 2025, 464 000 under fem år);
   Miljødirektoratet 3. mars 2026 (Nibio, inntil 200 potetplanter i Ås, 2027–2029, første feltforsøk siden 1992); endringene i genteknologiloven i kraft 1. oktober 2025;
   EUs regler for nye genomiske teknikker vedtatt 17. juni 2026; bioteknologiloven slik den er i desember 2026; He Jiankui november 2018.
   Tallene i gendrev-programmet er kjørt (py/drev.py). */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, LILLA, HVIT, MORK, NATT, BRUN, SAND, HAV, FARGER, P, C, E, R, G, TX, strek, pil, fig, seri, terning, flytkort, diagram, soylediagram, likning } = BOKER["natur-pb"].v;

const arv = () => {
  const rad = [[1, "pasienten"], [2, "barna"], [4, "barnebarna"]], Y = [62, 134, 206];
  const panel = (cx, tittel, alle) => TX(cx, 26, tittel, { s: 18, v: 600 }) + rad.map(([n], r) => {
    const br = n === 1 ? 0 : n === 2 ? 44 : 34, start = cx - (n - 1) * br / 2;
    return (r ? seri(n, i => strek(`M${cx} ${Y[r - 1] + 17}L${start + i * br} ${Y[r] - 17}`, "#b9c0c8", 1.8)) : "")
      + seri(n, i => C(start + i * br, Y[r], 15, r === 0 || alle ? ROD : HVIT, 2.2));
  }).join("");
  return fig(640, 236, rad.map(([, t], r) => TX(96, Y[r] + 6, t, { s: 16, a: "end", v: 500 })).join("")
    + strek("M368 14V228", "#c9ced4", 1.8) + panel(236, "endret i kroppsceller", false) + panel(506, "endret i et befruktet egg", true),
    "To søyler med tre rekker sirkler. Til venstre er bare den øverste sirkelen rød, og alle sirklene i de to rekkene under er hvite. Til høyre er alle sirklene i alle tre rekkene røde", 620);
};
const steg = () => { const t = ["Avgrens: hva er det egentlig spørsmål om?", "Fakta, med kilde, og det vi ikke vet", "Hvem blir berørt? Også de som ikke kan si noe", "Det beste argumentet på hver side", "Vei dem, og si hva slags argument som teller for deg", "Konkluder, og si hva som kunne fått deg til å snu"];
  return fig(600, t.length * 52 + 8, t.map((v, i) => R(2, i * 52 + 2, 596, 46, FARGER.b, 9, 2) + C(32, i * 52 + 25, 15, HVIT, 2.2) + TX(32, i * 52 + 31, String(i + 1), { s: 18, v: 700 }) + TX(60, i * 52 + 31, v, { s: 17.5, a: "start" })).join(""),
    "Seks steg under hverandre: " + t.join(". "), 580); };
const drev = () => diagram({ x: [0, 12, 2], y: [0, 100, 25], xn: "generasjoner etter utslipp", yn: "andel av genet (%)", b: 560, h: 290, L: 50,
  serier: [{ p: [[0, 1], [1, 1.9], [2, 3.7], [3, 7.2], [4, 13.5], [5, 24.6], [6, 42.2], [7, 65.4], [8, 86.9], [9, 97.7], [10, 99.8], [11, 100], [12, 100]], f: ROD, glatt: false, navn: "med gendrev", sted: [7.4, 46], a: "start" },
    { p: [[0, 1], [12, 1]], f: BLA, punkt: false, glatt: false, navn: "vanlig arv", sted: [6, 8] }],
  maks: 560, alt: "Med vanlig arv ligger kurven flatt på 1 prosent i tolv generasjoner. Med gendrev stiger den sakte de første generasjonene og bratt fra den fjerde, og er nær 100 prosent etter den niende" });

BOKER["natur-pb"].mer = [...(BOKER["natur-pb"].mer || []), () => [
{ navn: "Bioteknologi", f: F.gel({ spor: [[1000, 750, 500, 300, 150], [500], [300], [500, 300]], navn: ["stige", "storfe", "hest", "prøven"], stige: 0, merk: [3] }),
  laer: ["forklare hva PCR, gelelektroforese, genspleising og CRISPR gjør", "gi eksempler på bioteknologi i arbeidslivet", "si hva som skiller endringer i kroppsceller fra endringer som går i arv", "skille fakta, verdier og regler i en diskusjon", "drøfte et etisk spørsmål med flere syn og en begrunnet konklusjon"],
  inn: [
    `Vinteren 2013 fant noen hestekjøtt i en frossen lasagne. Det begynte i Irland, der en test viste 29 prosent hest i DNA-prøven fra en burger merket med storfe. Noen uker senere kom turen til Norge: I en lasagne som sto i butikkene her, var over 60 prosent av kjøttet hest.

Ingen hadde smakt forskjell. Ingen hadde blitt syke. Det var heller ikke farlig å spise. Men ingen hadde fått vite det, og ingen av dem som solgte lasagnen, visste det selv. Det var en test av arvestoffet som avgjorde saken, og den kunne gjøres på et par timer.

Dette kapitlet handler om den verktøykassa: hva vi kan lese, kopiere, flytte og endre i arvestoffet, hva det brukes til i arbeidslivet, og hvor grensene går. Det siste er vanskeligere enn det første. Naturfaget kan fortelle deg hva som skjer hvis du kutter i et gen. Det kan ikke fortelle deg om du bør.`
  ],
  del: [
  { navn: "Verktøykassa", ferd: ["nfp-bioteknologi"], antall: [1, 1, 1, 1, 1], inn: [
    `**Bioteknologi** er å bruke levende organismer, eller deler av dem, til å lage eller finne ut noe. Det er eldgammelt. Gjær har hevet brød i tusenvis av år, og den som yster ost eller brygger øl, driver med bioteknologi enten ordet brukes eller ikke.

Det nye er **genteknologi**: at vi kan lese, kopiere, flytte og endre selve arvestoffet.`,
    { tab: [["Bransje", "Hva bioteknologi brukes til"], ["helse", "insulin og andre legemidler, vaksiner, prøver som finner virus"], ["mat og drikke", "gjær, syrekultur i yoghurt, enzymet som får melka til å stivne til ost"], ["industri", "enzymer i vaskemiddel, så klærne blir rene på 30 grader"], ["miljø", "bakterier i renseanlegg og i biogassanlegg"], ["landbruk og oppdrett", "avl, og prøver som finner smitte før dyra er syke"], ["rettsvesen", "DNA fra et åsted, og farskapssaker"]], t: "Mye av dette sto i rommet ved siden av der du har jobbet." },
    `### Kopiere: PCR

I en bit lasagne er det noen få celler fra dyret. Det er altfor lite arvestoff til å undersøke. Da kopierer man det. **PCR** er tre temperaturer, om og om igjen:`,
    { f: F.bilde("pcr", { navn: true }), t: "Rundt 95 grader skiller trådene lag. Ved 50 til 65 grader fester primerne seg. Ved 72 grader bygger enzymet ny tråd." },
    `**Primerne** er korte biter som bare fester seg ett bestemt sted. De bestemmer *hva* som blir kopiert. Vil du vite om det er hest i kjøttdeigen, bruker du primere som passer på hestens arvestoff og ikke på storfeets.

For hver runde blir det dobbelt så mye.`,
    { eks: "Hvor mange runder må til for å komme fra én DNA-bit til over en milliard? Hver runde tar omtrent to minutter.", navn: "Eksempel: fra én til en milliard", los: ["Etter $n$ runder er det $2^n$ biter.", "$2^{10}=1024$, altså tusen. $2^{20}$ er tusen ganger mer, altså en million. $2^{30}$ er en milliard til, nærmere bestemt $1\\,073\\,741\\,824$.", "**Svar:** 30 runder, og det tar omtrent en time.", "Maskinene kjører gjerne 40 runder. Det er over tusen milliarder kopier, hvis det var noe å kopiere."] },
    `Det er også baksiden. Én celle fra den som gjør forsøket, blir også til en milliard. Derfor hansker, og derfor alltid et rør *uten* prøve ved siden av. Kommer det noe i det røret, har noe sølt seg borti. Det er kontrollen fra kapittel 1, i praksis.

### Sortere: gelelektroforese

Nå er det mye arvestoff i røret, men det ser fortsatt ut som vann. Fosfatet i DNA er negativt ladd. Legger vi prøven i en geleplate og setter på spenning, vandrer bitene mot plusspolen. De korte smetter lettest gjennom og kommer lengst.`,
    { f: F.bilde("gel", { navn: true }), t: "Sporet med **stigen** har biter med kjent lengde, så de andre kan måles." },
    `Åpningsfiguren i kapitlet er en slik gel. Primerne for storfe gir en bit på 500 basepar, primerne for hest en bit på 300. I prøven fra lasagnen kom begge fram. Da er saken avgjort, og ingen trenger å smake.

Den samme sorteringen brukes i farskapssaker og i kriminalsaker. Noen steder i arvestoffet har ulike personer ulikt antall gjentakelser av den samme korte biten, og da blir lengden ulik. Alle har to lengder, én fra hver forelder.

### Lese: sekvensering

**Sekvensering** leser rekkefølgen av basene. Det første menneskelige arvestoffet tok over ti år og kostet milliarder. I dag kan et sykehus lese et helt arvestoff i løpet av et døgn, og prisen er som en vanlig undersøkelse. Det er grunnen til at spørsmålene i dette kapitlet er blitt praktiske, og ikke bare teoretiske.

### Flytte: genspleising

Alt liv leser omtrent den samme kodontabellen. Setter du et menneskegen inn i en bakterie, forstår bakterien det.`,
    { f: F.bilde("plasmid", { navn: true }), t: "Et **plasmid** er en liten DNA-ring som bakterier bytter med hverandre. Her er det brukt som transport." },
    `Slik lages insulin. Det første godkjente kom i 1982. Før det måtte insulinet hentes fra bukspyttkjertelen til griser og kyr, og det trengtes mange dyr per pasient per år. Verktøyene er **restriksjonsenzymer** som klipper DNA på bestemte steder, og **ligase** som limer.

En organisme som har fått arvestoffet endret med genteknologi, kalles en **GMO**.

### Dyrke: stamceller og kloning

**Stamceller** er celler som ennå ikke har fått en fast oppgave. Stamceller fra beinmarg har reddet folk med blodkreft siden 1970-årene. I dag kan forskere også gjøre vanlige hudceller om til stamceller igjen.

**Kloning** er å lage en genetisk kopi. En stikling fra en pelargonia er en klon. Sauen Dolly, født i 1996, var det første pattedyret som ble klonet fra en voksen celle: Kjernen fra en kroppscelle ble satt inn i en eggcelle som hadde fått sin egen kjerne fjernet. Kloning av mennesker er forbudt i Norge.`,
    { feil: "Et DNA-funn beviser at personen var på stedet.", rett: "Et treff viser hvem arvestoffet kommer fra. Det sier ikke *hvordan* eller *når* det kom dit. DNA kan følge med en jakke, et verktøy eller en hånd som har tatt i noe annet. Derfor er et DNA-funn ett bevis blant flere, og PCR gjør det mulig å finne så lite at nettopp dette må tas på alvor." }
  ], oppg: [
    { grad: 1, sp: "Hva gjør primerne i en PCR?", svar: "De er korte DNA-biter som fester seg på hver side av stedet som skal kopieres. De bestemmer hvilken del av arvestoffet som blir kopiert, og dermed hva prøven svarer på." },
    { grad: 2, sp: "I en gel kom det én bit fram til 500 basepar og én til 300. Hvilken av dem har vandret lengst, og hvorfor?", svar: "Biten på 300 basepar. Den er kortest og kommer lettest gjennom porene i gelen. Alle bitene trekkes mot plusspolen, fordi DNA er negativt ladd." },
    { grad: 3, sp: "En maskin kjører 25 runder PCR.\na) Hvor mange kopier blir det av én bit?\nb) Hvor mange runder må til for å få minst tusen ganger så mange?\nc) Hvorfor kan man ikke bare kjøre hundre runder og være helt sikker?", svar: "a) $2^{25}=33\\,554\\,432$, altså rundt 34 millioner.\nb) Ti runder til, siden $2^{10}=1024$.\nc) Etter en stund tar byggesteinene og enzymet slutt, og kurven flater ut. Flere runder gir dessuten mer tid til å kopiere feil og til å kopiere søl." },
    { grad: 4, sp: "En bedrift skal kontrollere at kjøttdeigen de kjøper, er storfe. Beskriv hvordan du ville gjort det, og hvilke to kontrollrør du ville hatt med.", svar: "Ta en liten prøve av kjøttdeigen, hent ut DNA og kjør PCR med primere for storfe og primere for hest eller gris. Sorter resultatet i en gel sammen med en stige.\nKontroller: ett rør med vann i stedet for prøve (ingen bånd skal komme fram, ellers er det søl), og ett rør med kjøtt man vet hva er (her skal båndet komme fram, ellers virket ikke reaksjonen).\nResultatet sier hvilke arter som er i prøven, ikke hvor mye av hver, med mindre man bruker en metode som måler mengde." },
    { grad: 5, sp: "Hestekjøttsaken ble ikke oppdaget av dem som solgte maten, men av myndighetene. Hvorfor er det slik, og hva sier det om hvem som bør bestille slike prøver?", svar: "Den som selger, har ingen grunn til å lete etter noe som koster penger å finne. Testen er heller ikke en del av vanlig kvalitetskontroll: Smak, utseende og holdbarhet var i orden, og det var bare arten som var feil. Jo lengre kjeden av mellomledd er, desto lettere er det at ingen føler ansvar for hele veien.\nDet taler for at noen utenfra tar stikkprøver, og at prøvene er uanmeldte. Det taler også for at kjeden skal kunne spores bakover, så en prøve som slår ut, kan følges til kilden. Et moteksempel: En bedrift som blir tatt, taper mer enn testene koster, så de har en egeninteresse i å teste selv. Begge deler brukes i dag." }
  ] },

  { navn: "Saksa", ferd: ["nfp-genredigering"], antall: [1, 1, 1, 1, 1], inn: [
    `Arvestoff kan endres på tre måter. **Avl** bruker variasjonen som finnes fra før, og flytter den sakte med valg av foreldre. **Genmodifisering** setter inn et helt gen, ofte fra en annen art. **Genredigering** endrer noen få bokstaver på et bestemt sted, omtrent som å rette en skrivefeil.`,
    { tab: [["Måte", "Hva som gjøres", "Hvor presist", "Hvor lang tid"], ["avl", "velger hvem som får avkom sammen", "lite presist", "mange år"], ["genmodifisering", "setter inn et gen, ofte fra en annen art", "middels", "måneder"], ["genredigering", "endrer et bestemt sted i arvestoffet", "høyt", "uker"]], t: "Avl endrer også genene. Forskjellen er hvor nøyaktig og hvor fort." },
    `### Hvor saksa kommer fra

Bakterier blir syke av virus, akkurat som vi blir. Noen av dem tar vare på korte biter av arvestoffet til virus de har overlevd, i en slags arkivmappe over kjente bråkmakere. Dukker viruset opp igjen, lager bakterien en RNA-kopi av arkivbiten og gir den til et protein som kutter.

I 2012 viste to forskere at man kan bytte ut arkivbiten med hva som helst. Da har man en saks man kan styre. De fikk nobelprisen i 2020.`,
    { f: F.bilde("crispr", { navn: true }), t: "**Guide-RNA** er omtrent 20 baser langt og finner stedet fordi basene passer. **Cas9** kutter. **PAM** er et kort merke som må stå like ved, ellers kutter den ikke." },
    `Etter kuttet prøver cellen å lappe seg sammen. Gjør den det slurvete, blir genet ødelagt og slått **av**. Får den med en mal å se på, kan den skrive inn noe **nytt**.

Metoden er rask, billig og ganske presis. Men 20 baser finnes flere steder i et stort arvestoff når man tillater at én eller to ikke passer. Derfor leter man etter kutt på feil sted, og derfor er det forskjell på å gjøre dette i en skål og i et menneske.

### Det som skjer med pasienten

**Sigdcellesykdom** var den første sykdommen i verden med en godkjent CRISPR-behandling, i Storbritannia i 2023 og i EU og Norge i 2024. Behandlingen koster rundt 2,2 millioner dollar per pasient, og de fleste som har sykdommen, bor i land som ikke kan betale det. Det er ikke et spørsmål om teknikk.

Et annet eksempel: I november 2025 fikk en kvinne på 58 år i USA en nyre fra en gris. Grisen hadde 69 endringer i arvestoffet. 59 av dem slo av virus som ligger i grisens eget arvestoff, og resten skulle få menneskekroppen til å tåle organet. I november 2026 hadde hun levd et år uten dialyse, lenger enn noen annen. Forrige rekord var 271 dager. En større utprøving med 33 pasienter er planlagt.

Ett år er ett år, og én pasient er én pasient. Det er for tidlig å si om dette blir vanlig behandling. Men hold tallene fra hverandre: 69 endringer i en gris er noe annet enn én endring i et menneske, og begge deler er noe annet enn en endring som går videre til barn.

### Skillet som alt henger på`,
    { f: arv(), t: "Rødt er endret. Til venstre en vanlig genterapi. Til høyre en endring gjort i et befruktet egg." },
    { regel: "Endringer i **kroppsceller** gjelder bare den som blir behandlet.\n\nEndringer i **kjønnsceller eller befruktede egg** går videre til alle etterkommere.\n\nDet første er lov i Norge som behandling. Det andre er forbudt.", navn: "To ulike ting" },
    `En voksen pasient kan si ja til en risiko på egne vegne. Et barn som ikke er født, kan ikke, og barnebarna kan slett ikke.

I november 2018 fortalte en kinesisk forsker at to jenter var født med arvestoff han hadde redigert mens de var befruktede egg. Målet var å beskytte dem mot hiv. Det fantes trygge måter å gjøre det på fra før, foreldrene var dårlig informert, og endringene ble ikke slik han hadde planlagt. Nesten alle fagfolk tok avstand, og han ble dømt til fengsel. Han driver fortsatt med saken, og mener at dette kommer uansett.

### Det som sprer seg selv

Malaria tok 634 000 liv i 2025, etter Verdens helseorganisasjon. 464 000 av dem var barn under fem år. Det er ett barn hvert 68. sekund, året rundt. Myggen som sprer sykdommen, tåler stadig mer av giften vi bruker mot den.

Et **gendrev** er en genetisk endring som sørger for å bli arvet av nesten alle avkom, ikke halvparten. Saksa sitter i genet, og i kjønnscellene klipper den opp den andre utgaven av genet og lar cellen kopiere seg selv inn i stedet. Da kan et gen spre seg gjennom en hel bestand selv om det er til skade for den som bærer det.`,
    { f: F.kode(["p = 0.01                       # 1 % av genene er gendrev ved start", "for gen in range(1, 13):", "    p = p * (1.95 - 0.95 * p)  # 95 % av bærerne gir det videre til alle", "    print(gen, round(100 * p, 1))"], { ut: ["1 1.9", "2 3.7", "3 7.2", "4 13.5", "5 24.6", "6 42.2", "7 65.4", "8 86.9", "9 97.7", "10 99.8", "11 100.0", "12 100.0"] }), t: "Tallet 1,95 kommer av at en bærer gir genet videre til 97,5 prosent av avkommet i stedet for 50. Modellen ser bort fra at bærerne kan få færre unger, og fra at det kan oppstå motstand mot saksa." },
    { f: drev(), t: "De tre første generasjonene ser det nesten ut til å stå stille. En mygg rekker mange generasjoner på ett år." },
    `I forsøk i bur døde hele bestander av malariamygg ut etter sju til elleve generasjoner, og i større bur med mer naturlige forhold tok det mellom 245 og 311 døgn. Det er gjort i lukkede rom.

**Ingen gendrevmygg er sluppet ut noe sted i verden.** Det er verdt å merke seg, fordi det ofte står noe annet. I august 2025 slapp et prosjekt i Burkina Faso ut 16 000 genmodifiserte hannmygg som *ikke* hadde gendrev, i et forsøk på veien. En uke etter ba myndighetene prosjektet stanse all virksomhet, og noen dager senere ble den avsluttet og alle prøver krevd destruert. Myndighetene har ikke gitt noen utfyllende begrunnelse offentlig. Kritikerne hadde pekt på risiko og på at landet selv må bestemme over slik forskning. Det er ikke satt noen dato for et forsøk med gendrev i naturen noe sted.

### Planter og dyr

I mars 2026 fikk et norsk forskningsinstitutt lov til å sette ut inntil 200 genmodifiserte potetplanter i året på et forsøksfelt i Ås, fra 2027 til 2029. Potetene har fått resistensgener fra ville slektninger og skal tåle tørråte bedre, så bonden kan sprøyte mindre. De skal ikke brukes til mat eller fôr, og de skal destrueres etterpå. Det var det første feltforsøket med en GMO i Norge siden 1992.

Søknaden ble behandlet etter nye regler i genteknologiloven, som gjelder fra 1. oktober 2025: Forsøk til **forskning** godkjennes som hovedregel uten at bærekraft, samfunnsnytte og etikk vurderes. For **salg** gjelder kravet fortsatt. EU vedtok 17. juni 2026 enklere regler for planter laget med de nyeste metodene, fra omtrent midten av 2028. Hva Norge skal gjøre, var ikke avgjort da dette ble skrevet. Slå det opp.`,
    { feil: "Genredigering endrer alle cellene i kroppen.", rett: "Det kommer helt an på hvor saksa settes inn. I en behandling for sigdcelle endres stamceller som er tatt ut av beinmargen, og så settes de tilbake. Resten av kroppen er som før, og barna arver ingenting av det." }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på genmodifisering og genredigering?", svar: "Genmodifisering setter inn et helt gen, ofte fra en annen art. Genredigering endrer noen få baser på et bestemt sted i artens eget arvestoff. Grensen er ikke alltid skarp, og lovene bruker den likevel." },
    { grad: 2, sp: "Hvorfor er det et skarpt skille mellom å endre kroppsceller og å endre et befruktet egg?", svar: "En endring i kroppsceller gjelder bare pasienten, som kan si ja selv. En endring i et befruktet egg finnes i hver eneste celle hos mennesket som blir født, og går videre til alle etterkommere. Ingen av dem kan spørres. Derfor er det første lov og det andre forbudt i Norge." },
    { grad: 3, sp: "Bruk programmet i kapitlet.\na) Hvor mange generasjoner går det før genet er i over halvparten?\nb) Sett utgangspunktet til 0,1 prosent. Hvor mye lenger tar det?\nc) Hva skjer hvis du setter 0,95 ned til 0,5?", svar: "a) Sju generasjoner, da er det 65,4 prosent.\nb) Da passeres halvparten i generasjon 12, altså fem generasjoner senere. Hundre ganger færre ved start utsetter det bare noen få generasjoner.\nc) Med 0,5 blir faktoren $1{,}5-0{,}5p$, og genet sprer seg fortsatt, men mye saktere. Med 0 blir uttrykket $p\\cdot(1-0\\cdot p)=p$, altså vanlig arv: ingen spredning." },
    { grad: 4, sp: "En kollega sier at vi bør slippe ut gendrevmygg med en gang, siden malaria tar så mange liv. Nevn tre opplysninger du ville bedt om før du mente noe, og si hvorfor hver av dem betyr noe.", svar: "Eksempler:\n1. Er det prøvd i store bur over tid, og oppsto det motstand mot saksa? Uten det vet vi ikke om det virker i det hele tatt.\n2. Hva spiser denne myggarten, og hva spiser den? Hvis noe annet lever av den, eller en annen art som også sprer malaria overtar plassen, kan nytten bli borte.\n3. Hvem har sagt ja, og kan utslippet stoppes? Mygg flyr over landegrenser, og et gendrev kan ikke kalles tilbake.\nDessuten: Hvilke andre tiltak finnes, og hva koster de? Vaksine, myggnett og behandling virker alt i dag." },
    { grad: 5, sp: "Potetforsøket i Ås ble godkjent uten at bærekraft, samfunnsnytte og etikk ble vurdert, fordi det er forskning. Er det en god regel? Gi det beste argumentet på hver side.", svar: "For regelen: Et forsøk med 200 planter bak kontroll er noe helt annet enn salg. Skal man vurdere samfunnsnytten av noe, må man først vite om det virker, og det er nettopp det forsøket skal finne ut. Strenge krav til små forsøk fører til at kunnskapen blir hentet i andre land, og da får vi den uten å ha vært med på å bestemme.\nMot regelen: Nytte og etikk handler også om retningen vi går i. Når forsøkene er gjort og pengene brukt, er det vanskelig å si nei senere, og vurderingen kommer da for sent. Og «forskning» er et vidt ord.\nEn mellomvei: Krev full vurdering når forsøket ikke kan holdes inne, og lett vurdering når alt kan samles inn igjen. Si i begge tilfeller hvem som har bestemt, og hvorfor." }
  ] },

  { navn: "Kan er ikke bør", ferd: ["nfp-etikk"], antall: [1, 1, 1, 1, 1], inn: [
    `En diskusjon om bioteknologi går nesten alltid i stå på samme måte: Noen svarer på en verdi med en måling, eller på en måling med en verdi. Begynn derfor med å sortere.`,
    { tab: [["Slag", "Eksempel", "Hvordan det avgjøres"], ["fakta", "«Saksa kutter av og til på feil sted.»", "undersøke og måle"], ["verdi", "«Ingen bør bestemme over et menneske som ikke er født.»", "begrunne og veie"], ["regel", "«Det er forbudt i Norge.»", "slå opp i loven"]], t: "Alle tre trengs. Men de avgjøres ikke på samme måte, og de kan ikke slå hverandre." },
    `Legg merke til at en regel ikke er det samme som et svar. Lover er laget av mennesker og endres jevnlig. Det som er lov, kan være galt, og det som er forbudt i dag, kan bli riktig i morgen. Likevel skal du vite hva som gjelder: Du kan ikke drøfte en sak uten å kjenne rammene for den.

### Fire måter å begrunne på

**Konsekvenser.** Hva blir følgene for alle som berøres? Styrken er at du må tenke gjennom hva som faktisk skjer. Svakheten er at noen få kan bli ofret for de mange, og at følgene må gjettes.

**Plikter og rettigheter.** Finnes det noe vi ikke skal gjøre, uansett hvor nyttig det er? Dette beskytter den enkelte mot å bli et middel. Svakheten er at det gir lite hjelp når to plikter står mot hverandre.

**Føre var.** Kan skaden bli stor og umulig å angre, bør vi holde igjen selv om vi er usikre. Svakheten er at det også kan skade noen å la være, og at ingenting er helt uten risiko.

**Rettferdighet.** Hvem får nytten, og hvem bærer risikoen? Det er sjelden de samme.

De fleste av oss bruker litt av alle fire. Poenget er ikke å velge én, men å si hvilken du bruker når.

### Hva loven sier

I Norge gjelder **bioteknologiloven** for bruk på mennesker, og **genteknologiloven** for planter, dyr og mikroorganismer. Formålet er sagt slik i den første paragrafen:`,
    { les: "Formålet med loven", av: "Bioteknologiloven § 1-1", tekst: "Formålet med denne loven er å sikre at medisinsk bruk av bioteknologi utnyttes til beste for mennesker i et samfunn der det er plass til alle." },
    { tab: [["Sak", "Regel i desember 2026"], ["genterapi i kroppsceller", "lov, for å behandle eller hindre sykdom"], ["endringer som går i arv", "forbudt"], ["kloning av mennesker", "forbudt"], ["forskning på befruktede egg", "bare egg som er til overs etter prøverørsbehandling, og bare i 14 døgn etter befruktningen"], ["eggdonasjon", "lov siden 2021"], ["surrogati", "ikke lov i Norge"], ["gentest av barn under 16 år", "bare når en lege har bestilt den"], ["arbeidsgiver eller forsikring som vil se en gentest", "forbudt å be om, og forbudt å bruke"]], t: "Loven endres ofte. Slå den opp på lovdata.no før du bruker den i en diskusjon." },
    `Den siste raden er verdt et øyeblikk. En gentest sier ikke bare noe om deg. Den sier noe om foreldre, søsken og barn, som ikke har sagt ja til noe. Og for de fleste sykdommer gir den ikke et ja eller nei, men en endret sannsynlighet. «Femten prosent høyere risiko» er et tall uten mening før du vet hva det er femten prosent av.

### En drøfting fra start til slutt

Her er malen, og så et eksempel på at den brukes.`,
    { f: steg(), t: "Steg 6 er det som skiller en drøfting fra et standpunkt." },
    { eks: "Bør gendrevmygg slippes ut i et land med mye malaria?", navn: "Eksempel: en drøfting", los: ["**Avgrens.** Spørsmålet er om et *første* utslipp i et avgrenset område, ikke om teknikken skal finnes. Det er heller ikke spørsmål om de myggene som alt er sluppet ut, for de hadde ikke gendrev.", "**Fakta.** Malaria tok 634 000 liv i 2025, de fleste barn under fem år. Myggen tåler stadig mer insektmiddel. I bur har gendrev utryddet bestander på under ett år. Ingen gendrevmygg er sluppet ut noe sted. Vi vet ikke hva som skjer i naturen over mange år, om motstand oppstår, eller om en annen myggart tar plassen og sprer malaria videre.", "**Hvem berøres?** De som kan bli syke, og særlig barn. Folk i nabolandene, for mygg flyr. Framtidige generasjoner. De som lever av eller med myggen i økosystemet. Og de som har sagt ja og nei på vegne av et land.", "**Beste argument for:** Tiltakene vi har, virker dårligere for hvert år, og de som dør i mellomtiden, dør i virkeligheten og ikke i en modell. Å vente har også en pris, og den betales av noen bestemte.", "**Beste argument mot:** Dette kan ikke kalles tilbake. Et utslipp i ett land er i praksis en beslutning for hele regionen, og den som bærer risikoen, er ikke den som har bestemt. Når noe ikke kan angres, bør kravet til kunnskap være høyere enn ellers.", "**Veiing.** Argumentet for bygger på konsekvenser. Argumentet mot bygger på føre var og på hvem som har myndighet. Her veier jeg det siste tyngst, fordi det ikke finnes noen vei tilbake, og fordi myggen ikke stopper ved en grense.", "**Konklusjon.** Nei til utslipp nå. Ja til forsøk i store, lukkede bur, og ja til at landene i regionen bygger opp et felles organ som kan avgjøre saken sammen. Jeg ville skiftet mening hvis det fantes en måte å stoppe spredningen på underveis, og hvis nabolandene hadde sagt ja.", "**Legg merke til:** Begge sider vil redde liv. Uenigheten er ikke om målet."] },
    `Det som gjør denne drøftingen brukbar, er ikke konklusjonen. Det er at motstanderens argument er gjort så sterkt som mulig, og at det står hva som ville endret svaret. Mangler det siste, er det ikke en drøfting, men et standpunkt med pynt.`,
    { snakk: "En arbeidsgiver vil tilby alle ansatte en gratis gentest «som et velferdsgode». Det er frivillig. Hva kan gå galt, selv om ingen blir tvunget? Og hva ville du selv svart hvis sjefen spurte?" }
  ], oppg: [
    { grad: 1, sp: "Er dette fakta, verdi eller regel?\na) «CRISPR-behandling mot sigdcelle ble godkjent i EU i 2024.»\nb) «Ingen bør endre arvestoffet til et barn som ikke er født.»\nc) «Surrogati er ikke tillatt i Norge.»", svar: "a) Fakta.\nb) Verdi.\nc) Regel." },
    { grad: 2, sp: "Forklar hva føre-var-prinsippet er, og nevn en svakhet ved det.", svar: "At vi bør holde igjen når skaden kan bli stor og umulig å angre, selv om vi ikke vet sikkert at den kommer. Svakheten er at det også koster noe å la være: Den som ikke får en behandling, bærer også en risiko. Prinsippet sier heller ikke hvor stor usikkerheten må være før det slår inn." },
    { grad: 3, sp: "En test sier at risikoen din for en sykdom er «40 prosent høyere enn normalt». I befolkningen får 2 av 100 sykdommen.\na) Hvor mange av 100 som deg får den da?\nb) Hvor mange får den ikke?\nc) Hvorfor er overskriften «40 prosent høyere risiko» misvisende?", svar: "a) $2\\cdot 1{,}4=2{,}8$ av 100.\nb) Drøyt 97 av 100.\nc) Fordi den ikke sier hva det er 40 prosent av. Økningen er under ett tilfelle per hundre personer. Et relativt tall uten et absolutt tall ved siden av kan få en liten endring til å høres dramatisk ut." },
    { grad: 4, sp: "Bruk de seks stegene på dette: Bør det være lov å teste et foster for en sykdom som først bryter ut i 50-årsalderen? Skriv kort på hvert steg.", svar: "1. Avgrens: om *testen* skal være tillatt, ikke hva foreldrene skal velge etterpå.\n2. Fakta: Sykdommen bryter ut sent, det finnes ingen behandling i dag, og testen er sikker. Svaret gjelder også en av foreldrene, som dermed får vite sin egen status.\n3. Berørte: fosteret, foreldrene, slektninger som ikke vil vite, og mennesker som lever med sykdommen i dag.\n4. For: Foreldrene får velge med åpne øyne, og de slipper å leve med uvissheten. Mot: Barnet får en opplysning om seg selv som det ikke kan velge bort, om et liv som kan bli femti gode år. Det kan også si noe om hvem samfunnet mener det er plass til.\n5. Veiing: Her står selvbestemmelse mot en annens rett til ikke å vite. Si hvilken du lar veie tyngst, og hvorfor.\n6. Konklusjon og hva som ville snudd deg, for eksempel at det kom en behandling som virker." },
    { grad: 5, sp: "«Dette kommer uansett, så vi kan like gjerne være først.» Hvorfor er det et dårlig argument i en etisk drøfting, og finnes det noe riktig i det likevel?", svar: "Det er dårlig fordi det bytter ut spørsmålet. Om noe kommer til å skje, er en spådom om verden. Om det bør skje, er et annet spørsmål, og spådommen kan dessuten bli sann nettopp fordi mange tenker slik. Argumentet fritar også den enkelte for ansvar: Hvis alle sier det, har ingen bestemt noe.\nDet riktige i det: Når en teknikk først finnes, er valget sjelden mellom «teknikken» og «ingenting». Det står mellom at den brukes med regler og innsyn, og at den brukes uten. Da kan det være bedre å være med og sette reglene enn å overlate det til andre. Forskjellen på de to er at den siste versjonen fortsatt stiller krav." }
  ] },

  { navn: "Test deg selv", km: "KM13968", inn: [
    `Kompetansemålet sier «gi eksempler på bruk av bioteknologi og drøfte etiske spørsmål knyttet til bioteknologi». Det er to oppgaver i én setning, og den andre er den som avgjør karakteren.`,
    { tab: [["Ser du …", "tenk på …"], ["«lite DNA», «en prøve»", "PCR, og $2^n$"], ["bånd i en gel", "korte biter kommer lengst, stigen måler"], ["«går det i arv?»", "kroppscelle eller kjønnscelle"], ["«økt risiko»", "høyere enn hva, og hvor mange av hundre?"], ["«bør», «rett», «galt»", "sorter: fakta, verdi, regel"], ["«drøft»", "de seks stegene, og steg 6 særlig"]], t: "Det er stort sett de samme seks tingene om igjen." },
    { feil: "«Genmodifisert mat inneholder gener, vanlig mat gjør ikke det.»", rett: "Alt som har levd, har gener. Du spiser milliarder av dem hver dag, og de brytes ned i tarmen som annen mat. Spørsmålet er hva genet gjør i planten, ikke at det finnes." },
    { feil: "«Forskerne er uenige, så ingen vet noe.»", rett: "Uenighet er ikke én ting. Fagfolk er enige om hvordan saksa virker, og uenige om hvor grensene bør gå. Det første er et faktaspørsmål som er avklart. Det andre er et verdispørsmål, og der skal det være uenighet." },
    { eks: "«Gjør rede for en bruk av bioteknologi, og drøft et etisk spørsmål knyttet til den.» Dette er en typisk oppgave til muntlig. Her er to svar om samme sak.", navn: "Mønstersvar: middels og godt", los: ["**Middels:** «CRISPR er en gensaks som kan rette feil i arvestoffet. Den brukes mot sigdcellesykdom. Det er bra fordi folk blir friske, men det er dyrt, og noen mener det er å leke Gud. Jeg synes det bør være lov.» Alt dette er riktig. Likevel: Teknikken er bare nevnt, «leke Gud» er ikke forklart, og konklusjonen henger løst.", "**Godt:** «Behandlingen mot sigdcelle retter ikke selve feilen. Legene tar ut stamceller fra beinmargen, bruker CRISPR til å slå av bryteren som stanser fosterets eget hemoglobin, og setter cellene tilbake. Endringen er i kroppsceller og går ikke i arv.", "Det etiske spørsmålet jeg vil drøfte, er ikke om det bør være lov, for det er det. Det er hvem som får den. Prisen er rundt 2,2 millioner dollar per pasient, og de fleste med sykdommen bor i land som ikke kan betale. Her står et konsekvensargument, at prisen gjør det mulig å utvikle flere behandlinger, mot et rettferdighetsargument, at de som trenger den mest, står lengst bak i køen.", "Jeg veier rettferdighet tyngst, fordi sykdommen er like alvorlig uansett hvor man bor. Samtidig ville jeg ikke fjernet muligheten til å tjene på utvikling, for da blir det ingen behandling å fordele. En mellomvei er ulik pris i ulike land. Jeg ville skiftet mening hvis det viste seg at dette fjerner all utvikling av nye behandlinger.»", "**Forskjellen:** Det gode svaret forklarer teknikken presist, velger et spørsmål som faktisk er åpent, og sier hva som ville snudd det."] },
    `### Loggen: spørsmålet likningen ikke stiller

Nå har du sett to måter å gjøre noe som ikke kan tas tilbake.

Den ene er et gendrev. Slippes det ut, sprer det seg av seg selv, over grenser, i generasjoner ingen kan kalle inn igjen.

Den andre har du alt lest om, i kapittel 4. I oktober 2017 ble det sendt en melding fra en antenne utenfor Tromsø mot en planet tolv lysår unna. Den er underveis nå. Ingen kan hente den tilbake.

Legg de to ved siden av hverandre.`,
    { tab: [["Spørsmål", "Gendrevmygg", "Melding til en annen stjerne"], ["Hvem bestemmer?", "landets myndigheter", "den som har en antenne"], ["Finnes det regler?", "ja, lov og internasjonal avtale", "nei, bare anbefalinger"], ["Kan det angres?", "nei", "nei"], ["Hvem bærer risikoen?", "nabolandene og de som kommer etter", "alle, hvis noen svarer"]], t: "Den venstre kolonnen er den samme i begge tilfeller. Det er bare den ene saken som har et apparat rundt seg." },
    `Fagfolk har forsøkt. I 2015 undertegnet en gruppe forskere en erklæring om at ingen bør sende kraftige meldinger ut i rommet før det har vært en bred, internasjonal samtale om det. Andre var uenige og mente at vi har lekket radiosignaler i hundre år alt, og at taushet er sin egen risiko. I juni 2026 vedtok et internasjonalt akademi for romfart nye retningslinjer for hva som skal skje hvis noen faktisk oppdager et signal: ikke kunngjøre noe før uavhengige har bekreftet funnet, og ikke svare før det har vært en konsultasjon gjennom FN.

Ingen av delene er en lov. Ingen kan straffes. Antenna i Tromsø sendte uansett.

Dette er grunnen til at kapitlet om bioteknologi hører hjemme i denne boka. Drakes likning teller hvor mange som kan sende. Den har ingen plass til spørsmålet om hvem som skal bestemme at vi gjør det, og den har ingen plass til hva slags avgjørelser en sivilisasjon klarer å ta i fellesskap. Likevel kan det være akkurat det som avgjør det siste leddet. Seks ledd er fylt ut. Det siste er hvor lenge noen holder på, og det kommer i neste kapittel.`,
    { gjor: "Ta en avgjørelse du kjenner fra arbeidsplassen eller lokalsamfunnet, og som er vanskelig å gjøre om: et utslipp, en utbygging, et innkjøp, en ny rutine.\n\nSkriv opp hvem som bestemte, hvem som bar risikoen, og hvem som aldri ble spurt. Er det de samme? Hva skulle til for at de ble det?", navn: "Hvem ble spurt?" }
  ], oppg: [
    { grad: 1, sp: "Hva er en GMO?", svar: "En organisme som har fått arvestoffet endret med genteknologi. Det kan være en plante, et dyr eller en bakterie." },
    { grad: 1, sp: "Hvilket av disse går i arv til barna: en endring i blodcellene til en voksen pasient, eller en endring i et befruktet egg?", svar: "Endringen i det befruktede egget. Den finnes i alle cellene hos mennesket som blir født, også i kjønnscellene. En endring i blodcellene gjelder bare pasienten." },
    { grad: 2, sp: "Forklar kort: PCR, gelelektroforese, vektor, gendrev.", svar: "PCR: kopierer en bestemt del av arvestoffet mange ganger, med tre temperaturer per runde.\nGelelektroforese: sorterer DNA-biter etter lengde i en gel med strøm. Korte biter kommer lengst.\nVektor: det som frakter et gen inn i en celle, for eksempel et plasmid eller et ufarlig virus.\nGendrev: en genetisk endring som sørger for å bli arvet av nesten alle avkom, så den sprer seg i en hel bestand." },
    { grad: 3, sp: "Et laboratorium får et svar der kontrollrøret uten prøve viser et bånd i gelen. Hva betyr det, og hva bør gjøres?", svar: "At det har kommet DNA i et rør som bare skulle inneholde vann og reagenser. Noe har sølt seg borti, enten fra en prøve, fra en tidligere PCR eller fra den som jobber. Da kan ingen av svarene i den serien stoles på, heller ikke de som ser rimelige ut.\nAlt må kjøres om igjen med nye reagenser og nytt utstyr, og helst et annet sted i rommet. Dette er grunnen til at kontrollen er med hver gang og ikke bare av og til." },
    { grad: 4, sp: "Et firma tilbyr en gentest på nett: du spytter i et rør og får vite risikoen din for tjue sykdommer, samt slektninger du ikke visste om. Finn tre problemer, og si hvilke av dem som er fakta, verdier eller regler.", svar: "Eksempler:\n1. De fleste av tallene er små endringer i sannsynlighet og kan misforstås. Det er et faktaspørsmål om hvor sikre tallene er, og et verdispørsmål om hvordan de bør presenteres.\n2. Testen avslører også slektskap, og den sier noe om familiemedlemmer som ikke har sagt ja. Verdi, med en regel i bunnen om personopplysninger.\n3. Prøven og dataene kan lagres og selges videre. Fakta om hva avtalen sier, og verdi om hva som bør være lov.\n4. I Norge kan ikke barn under 16 år testes utenom helsetjenesten, og svar fra ulovlige tester kan ikke brukes. Regel.\nEn fjerde ting: Hvem skal du gå til med et svar du ikke forstår? Firmaet er ikke helsetjenesten din." },
    { grad: 5, sp: "Velg en av disse og skriv en kort drøfting med alle seks stegene: (1) Bør Norge tillate salg av genredigerte matplanter? (2) Bør foreldre få bruke genredigering for å hindre en alvorlig arvelig sykdom hos et barn som ennå ikke er unnfanget?", svar: "Vurder svaret etter stegene, ikke etter konklusjonen. Et svar på (2) kan for eksempel: avgrense til alvorlig sykdom der det ikke finnes andre muligheter, og ikke til egenskaper; vise at endringen går i arv og at verken barnet eller etterkommerne kan spørres; nevne at det for de fleste par finnes et alternativ i dag, nemlig å undersøke befruktede egg og velge et uten sykdommen, og at dette er lov på vilkår i Norge; gi det beste argumentet på hver side, altså å spare et menneske for alvorlig sykdom mot å gjøre noe uopprettelig på vegne av noen som ikke finnes ennå; si hvilken type argument som veier tyngst og hvorfor; og konkludere med hva som ville endret standpunktet, for eksempel at risikoen for kutt på feil sted ble målt til null gjennom flere generasjoner.\nEt svar på (1) bør skille mellom metoden og produktet, nevne merking og valgfrihet, og si hva EUs regler fra 2026 gjør med saken." }
  ] }
  ],
  sam: ["**Bioteknologi** er å bruke levende organismer til å lage eller finne ut noe. **Genteknologi** er å lese, flytte eller endre arvestoffet.", "**PCR** kopierer en bestemt bit: $2^n$ kopier etter $n$ runder. Primerne bestemmer hva som kopieres, og kontrollrøret avslører søl.", "**Gelelektroforese** sorterer etter lengde. Korte biter kommer lengst.", "**Genspleising** flytter gener, ofte med et plasmid som **vektor**. Slik lages insulin.", "**CRISPR** finner et sted med guide-RNA og kutter med Cas9. Cellen lapper seg sammen, og genet blir slått av eller endret.", "Endringer i **kroppsceller** gjelder bare pasienten. Endringer i **befruktede egg** går i arv, og er forbudt i Norge.", "Et **gendrev** arves av nesten alle avkom og kan spre seg gjennom en hel bestand. Ingen er sluppet ut.", "Skill **fakta**, **verdi** og **regel**, og si hvilken type argument du bruker.", "En drøfting: avgrens, fakta, berørte, beste argument på hver side, veiing, konklusjon med hva som kunne snudd deg."],
  samf: likning(8, { stille: true }) }
]];
}
