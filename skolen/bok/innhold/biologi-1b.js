/* Biologi 1, kapittel 2: Livets mangfold. Sommeren og høsten 2016: hva er egentlig en rein, og hvem er den i slekt med?
   Ekte: Linné (Systema Naturae, 10. utgave 1758, Cervus tarandus) og Rangifer (H. Smith, 1827), Woese og Fox 1977 / Woese, Kandler og Wheelis 1990 (domenene),
   underartene og tallene om villrein (SNL, Miljødirektoratet 2026: ca. 20 000 villrein, 24 villreinområder, nær truet på rødlista 2021),
   DNA-tallene er regnet ut for denne boka fra mitokondriegenomene i GenBank (NC_007703 rein, NC_020729 mulhjort, NC_015247 hvithalehjort, NC_020677 elg,
   NC_020684 rådyr, NC_039923 hjort, NC_020700 dåhjort, NC_006853 storfe; 12 proteinkodende gener, 10 619 baser, og cytokrom b),
   PRNP og mottakelighet hos hjortedyr (Veterinærinstituttet/NINA statusrapport 2026, kap. 3.6 og 3.7; Rhyan m.fl. 2011 om dåhjort; Güere m.fl. 2020). Tegnesakene kommer fra biologi-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, reinsdyr } = BOKER["biologi-1"].v;
const RANG = [["domene", "eukaryoter", "celler med kjerne"], ["rike", "dyr", "spiser andre organismer"], ["rekke", "ryggstrengdyr", "ryggstreng i fosteret"], ["klasse", "pattedyr", "pels og melk"], ["orden", "partåede klovdyr", "tyngden på to tær"], ["familie", "hjortedyr", "gevir som felles"], ["slekt", "Rangifer", "rein"], ["art", "Rangifer tarandus", "rein"]];
const rangstige = () => { const n = RANG.length, h = 40, b = 236; return fig(640, n * (h + 6) + 10, RANG.map(([r, navn, om], i) => { const x = 10 + i * 20, w = b - i * 20 * .35; return R(x, 6 + i * (h + 6), w, h, blande("dbe8f5", "f6dccb", i / (n - 1)), 6, 2) + TX(x + 12, 6 + i * (h + 6) + 26, r, { s: 18, a: "start" }) + TX(x + w + 14, 6 + i * (h + 6) + 26, navn, { s: 19, a: "start", k: i > 5 ? 'font-style="italic"' : "" }) + (i > 5 ? "" : TX(636, 6 + i * (h + 6) + 26, om, { s: 16, a: "end", f: "#5a6275" })); }).join(""), "Rangene fra domene til art, med reinens plass i hver av dem: eukaryoter, dyr, ryggstrengdyr, pattedyr, partåede klovdyr, hjortedyr, Rangifer, Rangifer tarandus", 620); };
const hjortetre = (o = {}) => F.artstre([[[{ id: "rein", navn: "rein" }, ["mulhjort", "hvithalehjort"]], "elg", "rådyr"], ["hjort", "dåhjort"]], { ikoner: false, bredde: 420, rad: 46, alt: "Et slektstre over hjortedyr. Hjort og dåhjort står for seg i en grein. I den andre greina står rein sammen med mulhjort og hvithalehjort, og elg og rådyr er greiner ved siden av", ...o });
const leddtre = () => F.artstre([{ e: "fire bein", g: ["frosk", [["hare", "menneske"], [{ id: "firfisle", navn: "firfisle" }, { e: "fjær", g: "maake" }]]] }, "torsk"], { bredde: 420, rad: 46, alt: "Et slektstre med torsk, frosk, hare, menneske, firfisle og måke. Fire bein oppsto på greina som alle utenom torsken hører til. Fjær oppsto bare på greina til måka" });
const stigefeil = () => { const navn = ["bakterie", "mose", "fisk", "frosk", "mus", "menneske"], b = 640; return fig(b, 190, navn.map((n, i) => { const x = 20 + i * 104; return R(x, 120 - i * 14, 92, 40, blande("dbe8f5", "f3b9a6", i / 5), 6, 2) + TX(x + 46, 145 - i * 14, n, { s: 17 }) + (i ? pil(x - 10, 140 - i * 14, x - 2, 140 - i * 14, S, 2.4) : ""); }).join("") + TX(20, 186, "Slik leser mange et tre. Det står ikke der.", { s: 18, a: "start", f: ROD }), "Seks bokser på rad som stiger oppover: bakterie, mose, fisk, frosk, mus, menneske, med piler mellom. Under står det at dette er en vanlig feillesing", 620); };
const DNAVINDU = [["rein", "ACAGGAATTCCATCAGACTCAGATAAAATT"], ["mulhjort", "ACAGGAATTCCATCAGACGCAGACAAAATT"], ["elg", "ACAGGAATTCCATCAGACGCAGACAAAATC"], ["hjort", "ACAGGAATCCCATCAGACGCAGACAAAATC"], ["storfe", "ACAGGAATTTCCTCAGACGTAGACAAAATC"]];
const dnavindu = () => { const r = DNAVINDU[0][1]; return fig(640, DNAVINDU.length * 34 + 26, DNAVINDU.map(([n, s], i) => TX(96, 30 + i * 34, n, { s: 18, a: "end" }) + [...s].map((c, j) => { const u = c !== r[j]; return (u ? R(104 + j * 17.4, 14 + i * 34, 17, 23, "#f6c9bd", 3, 0) : "") + TX(112 + j * 17.4, 31 + i * 34, c, { s: 17, f: u ? "#8f2d1c" : MORK, v: u ? 700 : 500, k: 'font-family="ui-monospace,Menlo,monospace"' }); }).join("")).join("") + TX(104, DNAVINDU.length * 34 + 22, "30 baser fra genet for cytokrom b. Rødt er ulikt reinens.", { s: 16, a: "start", f: "#5a6275" }), "Fem rader med 30 DNA-baser hver. Mulhjorten skiller seg fra reinen på to plasser, elgen på tre, hjorten på fire og storfeet på seks", 620); };
const homoanalog = () => fig(640, 250, R(8, 8, 300, 206, "#eef3f8", 10, 2) + R(332, 8, 300, 206, "#fdf3e6", 10, 2) + TX(158, 36, "homologt: samme opphav", { s: 19 }) + TX(482, 36, "analogt: samme oppgave", { s: 19 }) + inn(F.bilde("forbein", { navn: false }), 22, 44, 272, 160) + inn(F.dyr("maake", { b: 120, tett: true, skygge: false }), 348, 56, 120, 90) + inn(F.dyr("flue", { b: 110, tett: true, skygge: false }), 348, 150, 110, 60) + TX(620, 110, "fuglevinge:\narm med fjær", { s: 17, a: "end" }) + TX(620, 190, "fluevinge:\nhudfold, ingen knokler", { s: 17, a: "end" }), "Til venstre forbeina til menneske, katt, hval og flaggermus med de samme knoklene. Til høyre en måke og en flue, som begge flyr, men med helt ulike vinger", 620);
const prnpfig = () => { const b = 640, L = 256, X = i => 60 + i / L * 540; let u = R(60, 48, 540, 34, "#dcead4", 6, 2) + TX(60, 36, "prionproteinet hos rein: 256 aminosyrer", { s: 18, a: "start" }); const rad = (y, n, pos, f) => TX(54, y + 22, n, { s: 18, a: "end" }) + R(60, y, 540, 30, "#f1f3f5", 6, 1.6) + pos.map(i => R(X(i) - 4, y - 5, 8, 40, f, 2, 1.4)).join("") + (pos.length ? "" : TX(330, y + 21, "ingen forskjell", { s: 17, f: "#5a6275" }));
  return fig(b, 230, u + TX(54, 70, "rein", { s: 18, a: "end" }) + rad(104, "elg", [], ROD) + rad(154, "rådyr", [], ROD) + rad(204, "sau", [98, 173, 177, 208].map(i => i - 1), ROD), "Prionproteinet tegnet som en lang strek med 256 plasser. Hos elg og rådyr er det ingen forskjell fra reinens. Hos sau er fire av plassene merket med rødt", 620); };
BOKER["biologi-1"].mer = [...(BOKER["biologi-1"].mer || []), () => [

/* ==================== 2 LIVETS MANGFOLD ==================== */
{ navn: "Livets mangfold", f: hjortetre({ bredde: 560, rad: 52 }),
  laer: ["bruke vitenskapelige navn og plassere en art i rangene fra domene til art", "forklare hva en art er, og hvorfor grensene ikke alltid er skarpe", "bruke en bestemmelsesnøkkel ute i felt", "lese et slektstre riktig, og unngå de vanligste feillesingene", "skille likheter som skyldes slektskap, fra likheter som har oppstått hver for seg"],
  inn: [
    `Veterinærinstituttet hadde funnet en sykdom. Mattilsynet skulle lage regler. Da kom et spørsmål som høres enkelt ut: Hvilke dyr gjelder reglene for?

«Rein» er ikke nok. I Norge finnes villrein i fjellet i Sør-Norge, tamrein i Nord-Norge og i noen områder i sør, og i tillegg elg, hjort og rådyr over hele landet. Noen av dem er i nær slekt med reinen. Andre er det ikke. Sauene som beiter i de samme fjellene, har en prionsykdom fra før. Den heter skrapesjuke, og den klassiske formen ble første gang påvist hos norske sauer i 1981.

Hvem kan smitte hvem? For å svare på det må man vite hvem som er hvem.`,
    { f: rangstige(), t: "Reinen plassert i rangene. Hvert trinn er en gruppe inni gruppen over." },
    `Dette kapitlet handler om hvordan biologer ordner livet, og hvordan de vet hvem som er i slekt med hvem. Begge deler er over 250 år gamle fag som ble snudd på hodet av DNA.`
  ],
  del: [
  { navn: "Navn, grupper og nøkler", ferd: ["bi1-taksonomi"], antall: [2, 1, 1, 1, 1], inn: [
    `Reinen heter *Rangifer tarandus*. Det navnet er likt i Oslo, Ottawa og Kautokeino, og det er hele poenget. «Rein», «reindeer», «caribou» og nordsamisk «boazu» kan bety litt ulike ting, og et dyr kan ha flere navn i samme dal.

### Linné og de to ordene

Carl von Linné ga ut *Systema Naturae* for første gang i 1735. Det var et hefte på elleve sider. I den tiende utgaven, fra 1758, brukte han for første gang konsekvent **toleddete navn** på dyr: ett ord for slekten og ett for arten. Den utgaven er fortsatt startpunktet for all navngiving av dyr. Linné kalte reinen *Cervus tarandus* og satte den i samme slekt som hjorten. I 1827 ga Smith reinen en egen slekt, *Rangifer*, og artsnavnet fulgte med: *Rangifer tarandus*.

**Slik skrives et vitenskapelig navn:** slekten først, med stor forbokstav, så artsnavnet med liten. Begge i kursiv, eller understreket når du skriver for hånd. *Rangifer tarandus*, *Alces alces* (elg), *Homo sapiens* (menneske).

Når to arter har samme første ord, er de i samme slekt: *Vulpes vulpes* (rødrev) og *Vulpes lagopus* (fjellrev). Navnet bærer altså informasjon. Norske navn gjør ikke alltid det: en flodhest er ingen hest, og en marihøne er ingen høne.

### Rangene

Slekter samles i familier, familier i ordener, og slik videre. Rekkefølgen er **domene, rike, rekke, klasse, orden, familie, slekt, art**. Hver rang er en gruppe inni gruppen over, som esker i esker. Reinen er et hjortedyr, hjortedyr er partåede klovdyr, partåede klovdyr er pattedyr, og slik oppover til domenet.

Linné delte alt levende i to riker: planter og dyr. I dag er bildet et annet, og den største endringen kom fra et molekyl.

### Tre domener

Fram til 1970-årene ble organismer gruppert etter hvordan de så ut. Problemet er at de minste ikke ser ut som noe særlig. En bakterie i mikroskopet er en prikk eller en strek.

Carl Woese og George Fox sammenlignet i stedet **ribosomalt RNA**, et molekyl alle celler har, fordi alle celler lager proteiner. Det endrer seg langsomt, og det finnes hos alt levende. I 1977 viste de at en gruppe som alle hadde regnet som bakterier, var minst like forskjellig fra bakterier som bakterier er fra oss. De fikk navnet **arkeer**. I 1990 foreslo Woese, Kandler og Wheelis at livet deles i tre **domener**: bakterier, arkeer og eukaryoter.`,
    { f: F.bilde("systematikk", { navn: true }), t: "De tre domenene. Bare eukaryotene har cellekjerne. Soppene er nærmere dyrene enn plantene." },
    `Eukaryotene er alle med cellekjerne: dyr, planter, sopp og protister. At sopp står nærmere dyr enn planter, var en overraskelse for mange. Flere trekk peker samme vei: sopp har ikke fotosyntese, de bygger celleveggen av kitin slik insekter bygger skallet sitt, og de lagrer karbohydrat som glykogen, slik vi gjør.

### Hva er en art?

Det vanligste svaret: Arter er grupper der individene kan få **fruktbart avkom** sammen i naturen. Hest og esel får muldyr, men muldyret er nesten alltid sterilt. Altså to arter.

Prøv den på reinen. Villrein i Nordfjella og tamrein i Filefjell er samme art, *Rangifer tarandus*. De kan få kalver sammen, og det skjer. Forskjellen mellom dem er først og fremst juridisk og kulturell: tamreinen eies og gjetes, villreinen gjør ikke det. Noe biologisk forskjell finnes likevel, for tamreinen er avlet på og flokkene holdes delvis atskilt, men det er forskjeller *innenfor* arten. For en sykdom betyr arten mer enn eierskapet. Et gjerde betyr enda mer.

**Underarter** er grupper innenfor en art som skiller seg fra hverandre, men som fortsatt kan få unger sammen. Villreinen på fastlandet og all tamrein i Norge hører til underarten tundrarein, *Rangifer tarandus tarandus*. På Svalbard lever svalbardrein, *R. t. platyrhynchus*, med kortere bein og kortere snute. I Finland og Russland finnes skogsrein, *R. t. fennicus*.

Artsbegrepet med fruktbart avkom er nyttig, men det har hull. Bakterier parer seg ikke. Fossiler kan ikke pares. Mange planter får fruktbart avkom på tvers av det vi kaller arter. Derfor bruker biologer flere kjennetegn: bygning, levevis, utbredelse og DNA. En art er noe vi avgrenser for å forstå naturen, ikke en linje naturen selv har trukket opp.`,
    { tenk: "Villrein og tamrein er samme art. Hvorfor kan det likevel være fornuftig å forvalte dem ulikt?", svar: "Fordi de lever ulikt. Tamrein gjetes, flyttes og samles, og eieren vet hvor de er. Villrein går fritt. Smitte sprer seg ulikt i de to systemene, og tiltak som kan gjøres med gjeting, er umulige for frie dyr. Det biologiske navnet sier hva de er, ikke hvordan de skal forvaltes." },
    `### Å bestemme en art ute

En **bestemmelsesnøkkel** er to valg om gangen. Du velger det som passer med det du har foran deg, og går videre dit nøkkelen sier. Prøv denne på bakken i et fjellområde eller i en furuskog.`,
    { tab: [["", "Kjennetegn", "Gå til"], ["1a", "Ingen blader eller røtter. Grå, hvit, gul eller brun. Sprø og knaser når den er tørr, myk når den er fuktig.", "2 (lav)"], ["1b", "Grønne blader, røtter i jorda.", "5 (plante)"], ["2a", "Rikt forgreinet busk, 5–15 cm.", "3"], ["2b", "Opprette, flate eller rennformede lapper med tagger i kanten, brune til brungrønne.", "islandslav"], ["3a", "Tett, hodeformet topp, ingen tydelig hovedstamme gjennom busken.", "kvitkrull"], ["3b", "Tydelig hovedstamme med greiner ut fra.", "4"], ["4a", "Grå eller hvitgrå.", "grå reinlav"], ["4b", "Gulhvit eller bleikgul.", "lys reinlav"], ["5a", "Smale, nåleformede blader på en krypende dvergbusk. Svarte bær om høsten.", "krekling"], ["5b", "Bredere blader.", "6"], ["6a", "Blanke, læraktige blader som sitter på hele vinteren. Røde bær.", "tyttebær"], ["6b", "Tynne blader som faller om høsten, grønne kantete greiner. Blå bær.", "blåbær"]], t: "En nøkkel til sju vanlige arter på reinbeite. Den dekker bare disse sju: finner du noe annet, fører nøkkelen deg galt. Start alltid på 1a og 1b." },
    { gjor: "**Prøv nøkkelen**\n\nFinn fem ulike ting på bakken i skogen eller på fjellet. Bruk nøkkelen på hver av dem, og skriv ned veien du gikk: 1a, 2a, 3b, 4a. Da kan en annen følge etter og se om du valgte likt.\n\nBlir du stående mellom to valg, er det ofte fordi tingen er tørr eller skadet. Fukt laven med litt vann og se på den igjen. Ta med deg bilde heller enn hele planten, og riv aldri opp lav: en matte på fem centimeter har brukt over ti år på å bli så stor.", navn: "Nøkkel i felt" },
    { feil: "Arter som ligner og lever likt, hører sammen i systemet.", rett: "Systemet følger slektskap, ikke levevis. Hvalen svømmer som en fisk, men puster med lunger, føder levende unger og gir melk. Den er et pattedyr, og den er nærmere i slekt med reinen enn med torsken." },
    `### DNA som navneskilt

Siden 2000-tallet brukes DNA også til å sette navn på prøver. Ved **DNA-strekkoding** leses et kort stykke av et bestemt gen og sammenlignes med en database. En fjær, en larve eller en bit kjøtt kan få navn uten at noen ser dyret.

**Miljø-DNA** går enda lenger. Alle organismer slipper fra seg celler, slim og avføring. Ved å filtrere en liter vann fra en dam kan man påvise at stor salamander lever der, uten å ha sett én. I Norge er metoden prøvd ut for nettopp salamander, og den fungerer godt til å *påvise* arter. Å regne om funnet til hvor mange det er, er fortsatt usikkert, og en negativ prøve er ikke bevis for at arten mangler. Det siste kjenner du igjen fra kapittel 1.`,
    { eks: "Du finner et vitenskapelig navn i en artikkel: *Cladonia rangiferina*. Hva kan du lese ut av navnet alene?", navn: "Å lese et navn", los: ["**To ord:** Det er et artsnavn etter Linnés system.", "**Første ord, *Cladonia*:** slekten. Alle arter som begynner med *Cladonia*, er nære slektninger. Kvitkrull heter *Cladonia stellaris* og er altså i samme slekt.", "**Andre ord, *rangiferina*:** artsnavnet. Det betyr «som hører til reinen», av *Rangifer*. Navnet forteller hva laven ble kjent for.", "**Det navnet ikke sier:** hva det heter på norsk (grå reinlav), hvor det vokser, eller om det er vanlig. Navnet er en adresse i systemet, ikke en beskrivelse."] }
  ], oppg: [
    { grad: 1, sp: "Skriv disse navnene riktig: homo sapiens, Rangifer Tarandus, alces alces.", svar: "*Homo sapiens*, *Rangifer tarandus*, *Alces alces*. Stor forbokstav bare på slekten, og hele navnet i kursiv (eller understreket når du skriver for hånd)." },
    { grad: 2, sp: "Bruk nøkkelen i kapitlet. Du finner en busklignende, gulhvit lav på 8 cm med en tydelig hovedstamme. Hvilken vei går du, og hva er svaret?", svar: "1a (ingen blader eller røtter), 2a (rikt forgreinet busk, 5–15 cm), 3b (tydelig hovedstamme), 4b (gulhvit). Svar: lys reinlav." },
    { grad: 3, sp: "Hvorfor var ikke arten alene nok til å avgjøre hvilke dyr reglene mot skrantesjuke skulle gjelde for? Nevn to andre ting myndighetene måtte ta hensyn til.", svar: "Fordi flere arter kan smittes, og fordi dyr av samme art lever helt ulikt.\nDe måtte ta hensyn til hvor dyrene var (hvilke områder som hang sammen, og hva som skilte dem), og om dyrene var frie eller i gjeterhold. I tillegg kommer hvor nær i slekt artene er, siden det påvirker om smitten kan gå mellom dem." },
    { grad: 4, sp: "«Villrein og tamrein er samme art, så det er likegyldig om smitten er i den ene eller den andre.» Drøft påstanden.", svar: "For påstanden: Biologisk er de like. Prionet kjenner ikke forskjell på et dyr som eies og et som ikke gjør det, og begge kan smitte hverandre der de møtes.\nMot påstanden: Konsekvensene er ulike. Tamrein gjetes, flyttes og telles, og en flokk kan sperres inne eller testes samlet. Villrein går fritt over store områder, og der er det vanskelig å gjøre noe uten å gjøre det med hele bestanden. Tamreindriften er dessuten et levebrød og en kultur, så tiltak rammer mennesker direkte.\nKonklusjon: Arten sier hvem som kan smittes. Hvordan dyrene lever, avgjør hva man kan gjøre med det." },
    { grad: 5, sp: "Lag din egen bestemmelsesnøkkel med minst fire valg til seks ting du har i sekken eller på pulten. Bytt nøkkel med en annen, og se om hen kommer fram til riktig svar. Skriv til slutt hva som gjorde nøkkelen vanskelig å bruke.", svar: "Eksempel på et godt svar: Nøkkelen bruker kjennetegn som er enten–eller («lager lyd» / «lager ikke lyd»), ikke kjennetegn som er en smakssak («fin» / «stygg»). Hvert trinn har nøyaktig to valg som dekker alt.\nVanlige problemer: valg som overlapper, valg som krever at man vet svaret på forhånd, og kjennetegn som forandrer seg (ladet eller utladet). Det er de samme problemene som i en biologisk nøkkel: et blad kan være spist på, og en lav kan være tørr." }
  ] },

  { navn: "Hvem er i slekt med hvem?", ferd: ["bi1-slektskap"], antall: [2, 1, 1, 1, 1], inn: [
    `Et **slektstre** (fylogenetisk tre) er et bilde av hvem som har felles stamfar med hvem. Det ser enkelt ut, og det leses feil hver dag.`,
    { f: leddtre(), t: "Tiden går fra venstre mot høyre. Hver knute er en siste felles stamfar." },
    `### Slik leses treet

Hver **knute** er en siste felles stamfar. Fra knuten går det to greiner, og de to greinene skilte lag der. Jo lenger til høyre to greiner møtes, jo nærmere er slektskapet.

Måka og firfisla møtes i en knute som ligger langt til høyre. Haren og mennesket møtes i en annen knute, også langt til høyre. Torsken går helt tilbake til knuten lengst til venstre, og er derfor fjernest av alle.

**Tre vanlige feillesinger:**

1. *At de som står ved siden av hverandre, er nærmest i slekt.* Greinene kan snus om hverandre som uro i taket, uten at slektskapet endres. Det er knutene som gjelder.
2. *At treet er en stige der arten øverst er «ferdig utviklet».* Alle artene på et tre lever nå. Bakterien, mosen og du har hatt nøyaktig like lang tid på dere siden den felles stamfaren deres.
3. *At vi stammer fra artene lenger nede.* Vi stammer ikke fra sjimpansen. Vi har en felles stamfar, og den var verken menneske eller sjimpanse.`,
    { f: stigefeil(), t: "Livets historie er ikke en trapp mot mennesket. Den er en busk, og vi er én kvist på den." },
    `### Hva streker på greinene betyr

En strek tvers over en grein er en **ny egenskap** som oppsto hos den stamfaren. Alle etterkommerne arver den. «Fire bein» oppsto på greina som frosk, hare, menneske, firfisle og måke hører til. Derfor har alle fem fire lemmer, også måka, der to av dem er vinger.

Slike felles, arvede egenskaper er det som forteller om slektskap. Egenskaper som er gamle og finnes hos alle, forteller lite. At både torsk og måke har ryggrad, skiller dem ikke fra noen i treet.

### Hjortedyrene

Reinen hører til hjortedyrene, *Cervidae*. Hvem i familien er den nærmest i slekt med? Spørsmålet er ikke akademisk: Jo nærmere i slekt, jo lettere går gjerne en sykdom over.

Her er en måte å finne ut av det på. Mitokondriene har sitt eget lille DNA, og i det ligger blant annet genet for proteinet **cytokrom b**. Genet finnes hos alle disse artene, og det er lett å lese. Mutasjoner samler seg opp over tid, så to arter som skilte lag for lenge siden, har rukket å bli mer ulike.`,
    { f: dnavindu(), t: "De samme 30 basene hos fem arter. Tallene i boka er regnet ut fra sekvensene i den åpne databasen GenBank." },
    `I dette lille vinduet skiller mulhjorten seg fra reinen på 2 plasser, elgen på 3, hjorten på 4 og storfeet på 6. Mønsteret er tydelig, men 30 baser er for lite til å stole på. Tar vi hele mitokondriets 12 proteingener, 10 619 baser, blir bildet dette:`,
    { tab: [["Art sammenlignet med rein", "Ulike baser", "Andel"], ["hvithalehjort", "1151", "10,8 %"], ["mulhjort", "1156", "10,9 %"], ["elg", "1306", "12,3 %"], ["hjort", "1334", "12,6 %"], ["dåhjort", "1378", "13,0 %"], ["rådyr", "1403", "13,2 %"], ["storfe (utgruppe)", "1730", "16,3 %"]], t: "Storfeet er tatt med som **utgruppe**: en art vi vet står utenfor, så vi ser hvor roten er." },
    `Storfeet skiller seg mest fra alle hjortedyrene. Det stemmer med at det tilhører en annen familie, og det gir oss en målestokk: Når forskjellene mellom hjortedyrene er 11–13 %, og til storfe 16 %, er alle hjortedyrene nær hverandre sammenlignet med en ku.

Nærmest reinen står de to amerikanske hjortene. Så kommer elgen. Dette stemmer med det forskerne mener i dag: Reinen, elgen, rådyret og de amerikanske hjortene hører til én grein av familien, og hjorten og dåhjorten til en annen.`,
    { f: hjortetre(), t: "Slektstreet for hjortedyr. Rekkefølgen inne i den øverste greina er ikke helt avklart." },
    `Men se nøye på tabellen. Rådyret skulle etter treet stå nærmere reinen enn hjorten gjør. I tallene er det motsatt: 13,2 mot 12,6 %. Er treet galt?

Nei, men ett mål er ikke nok. Mitokondrie-DNA endrer seg fort. Etter lang tid kan den samme basen ha endret seg flere ganger og til og med tilbake til utgangspunktet. Da slutter antall forskjeller å vokse jevnt med tiden, og små forskjeller mellom fjerne arter blir støy. Derfor bruker forskerne mange gener fra cellekjernen i tillegg, sammen med fossiler. Rekkefølgen helt inne i greina med rein, elg og rådyr er fortsatt diskutert.

Dette er verdt å merke seg: Et slektstre er en **hypotese** om historien, bygget på data. Kommer det nye data, kan treet endres.

### Lik fordi man er i slekt, eller lik fordi det virker?`,
    { f: homoanalog(), t: "Samme knokler i ulike former, mot to vinger som ikke har noe til felles innvendig." },
    `**Homologe** trekk er arvet fra en felles stamfar. Armen din, katteforbeinet, hvalluffen og flaggermusvingen har de samme knoklene i samme rekkefølge, selv om de brukes til å skrive, gå, svømme og fly. Formen er ulik, opphavet er likt.

**Analoge** trekk gjør den samme jobben, men har ulikt opphav. Vingen til en flue er en hudfold uten knokler. Vingen til en måke er en arm. Begge flyr. Når like miljøer gir like løsninger hos arter som ikke er i nær slekt, kalles det **konvergent evolusjon**.

For den som lager slektstrær, er analoge trekk feller. Hval og fisk har begge strømlinjeform og finner. Bruker du det som bevis, havner hvalen blant fiskene.

### Naturlige grupper

En gruppe er **monofyletisk** når den inneholder en stamfar og *alle* etterkommerne. «Hjortedyr» er en slik gruppe. «Krypdyr» uten fuglene er det ikke, for krokodillene er nærmere i slekt med fuglene enn med firfislene. Derfor skriver mange biologer i dag at fuglene er en grein av krypdyrene, og at dinosaurene ikke døde helt ut.

### Tilbake til saken

Prionsykdommer handler om ett bestemt protein, prionproteinet, som alle pattedyr har i cellene sine. Genet for det heter **PRNP**. Hos hjortedyrene er dette genet svært likt fra art til art. I mange av de utgavene som ligger i de åpne databasene, er proteinet hos rein, elg, hjort og rådyr likt eller nesten likt, mens sauens skiller seg på fire–fem av de 256 plassene.`,
    { f: prnpfig(), t: "Prionproteinet hos norske hjortedyr er i praksis det samme proteinet. Sauens er litt annerledes." },
    `At proteinet er så likt, betyr at en forandret utgave fra en rein kan passe inn mot det samme proteinet hos en elg, en hjort eller et rådyr. Slektskap betyr altså noe helt konkret her: Det setter grensene for hvor sykdommen kan gå.

Små forskjeller kan likevel bety mye. Dåhjorten har én bestemt endring i PRNP, og i forsøk der dyr ble smittet gjennom munnen, ble dåhjort lite syke. Rådyr er nesten uten variasjon i dette genet, og alle rådyr har den utgaven som gjør dyr mottakelige.`,
    { feil: "Arter som ligner på hverandre, er alltid nære slektninger.", rett: "Likhet kan skyldes felles opphav eller felles levevis. Bare egenskaper med felles opphav sier noe om slektskap. Derfor teller biologene på DNA og på detaljer som bygningen av et skjelett, ikke på helhetsinntrykket." },
    { eks: "Tabellen viser antall ulike baser i det samme genet hos fire arter. Tegn treet.", navn: "Fra tabell til tre", los: ["**Tabellen:** A–B 4, A–C 18, A–D 20, B–C 17, B–D 19, C–D 9.", "**Finn de to likeste:** A og B, med 4 forskjeller. De møtes lengst til høyre.", "**Finn de nest likeste av de som er igjen:** C og D, med 9. De får sin egen knute.", "**Bind sammen:** Avstandene mellom {A, B} og {C, D} er 17–20, altså mye større. Knuten som binder dem, ligger lengst til venstre.", "**Treet:** ((A, B), (C, D)).", "**Sjekk:** Er noen av tallene i strid med treet? Her er A–C 18 og A–D 20, mens B–C er 17 og B–D 19. Rekkefølgen er den samme hele veien, så treet holder. Spriker tallene, må du si fra om det, slik det ble gjort med rådyret."] }
  ], oppg: [
    { grad: 1, sp: "Se på slektstreet med torsk, frosk, hare, menneske, firfisle og måke.\na) Hvem er nærmest i slekt med måka?\nb) Hvem er fjernest fra alle de andre?\nc) Hvilke arter har egenskapen «fire bein»?", svar: "a) Firfisla.\nb) Torsken.\nc) Frosk, hare, menneske, firfisle og måke. Måkas forbein er vinger." },
    { grad: 2, sp: "Forklar med egne ord hvorfor to greiner som står ved siden av hverandre på et tre, ikke trenger å være nærmest i slekt.", svar: "Fordi greinene kan snus rundt knutene uten at treet endrer mening, slik en uro kan snurre. Det eneste som betyr noe, er hvor langt til høyre to greiner møtes. To naboer på tegningen kan møtes helt nede ved roten." },
    { grad: 3, sp: "Hvorfor er det tatt med et storfe i tabellen over DNA-forskjeller, når kapitlet handler om hjortedyr?", svar: "Storfeet er en utgruppe: en art vi vet med sikkerhet står utenfor familien. Den viser hvor mye to arter i ulike familier skiller seg, og den viser hvor roten på treet skal være. Uten en utgruppe vet vi bare hvem som ligner på hvem, ikke hva som er gammelt og hva som er nytt." },
    { grad: 4, sp: "Reinen og storfeet har begge klover, en mage med fire kamre, og begge tygger drøv. Flaggermusen og måka flyr begge med vinger. Hvilke av disse likhetene kan brukes som bevis for slektskap, og hvilke kan ikke? Begrunn.", svar: "Klover, drøvtygging og magen med fire kamre er arvet fra en felles stamfar for drøvtyggerne. De er homologe og kan brukes som bevis: rein og storfe er i slekt, selv om de er i ulike familier.\nVingene til flaggermus og måke er analoge som *vinger*. Flaggermusvingen er en hudfold mellom lange fingre, måkevingen er en arm med fjær. Flyging har oppstått flere ganger uavhengig. Selve knoklene i forbeinet er derimot homologe: pattedyr og fugler har arvet det samme grunnplanet for forbeinet fra en felles stamfar blant landvirveldyrene. Det er altså viktig å si *hva* som sammenlignes." },
    { grad: 5, sp: "En avis skriver: «Ny forskning snur opp ned på slektstreet. Da var jo det forrige treet feil.» Skriv et svar på seks til åtte setninger som forklarer hvordan et slektstre blir til, hvorfor det kan endres, og hvorfor det ikke betyr at biologien er upålitelig. Bruk eksempelet med rådyret.", svar: "Eksempel: Et slektstre er en hypotese om hvem som skilte lag når, bygget på data vi har. Dataene kan være DNA, bygning og fossiler, og de peker ikke alltid nøyaktig samme vei. I tabellen i kapitlet ser rådyret ut til å stå lenger fra reinen enn hjorten gjør, mens andre data plasserer rådyret i samme grein som reinen. Grunnen er at mitokondrie-DNA endrer seg fort, og etter lang tid kan den samme basen ha endret seg flere ganger. Når nye data kommer til, for eksempel mange gener fra cellekjernen, kan treet justeres. At et tre endres, er altså ikke et tegn på at faget er upålitelig, men på at det virker. Det som holder seg, er de store linjene: at hjortedyrene hører sammen, og at storfeet står utenfor." }
  ] },

  { navn: "Test deg selv", km: "KM6296", inn: [
    `Oppgavene er blandet. Et godt førstespørsmål: Handler dette om *navn og grupper*, eller om *slektskap*? Og hvis det handler om slektskap: Hvilke data bygger svaret på?`,
    { tab: [["Ser du …", "tenk på …"], ["kursiv med to ord", "slekt og art, og hvem som deler slekt"], ["en tabell med forskjeller", "færre forskjeller, nærmere slektskap"], ["«ligner», «lever likt»", "homologt eller analogt?"], ["en gruppe som mangler noen", "er gruppen monofyletisk?"], ["«mest utviklet», «høyere dyr»", "alle har hatt like lang tid"]] },
    { eks: "«Sopp hører til plantene, for de står stille og vokser i jorda.»", navn: "Slik tenker du når påstanden høres rimelig ut", los: ["**Hva slags argument er dette?** Det bygger på levevis og utseende, ikke på slektskap.", "**Hva sier dataene?** Sammenligninger av DNA og RNA plasserer soppene nærmere dyrene enn plantene i eukaryotenes tre.", "**Hva har sopp som planter ikke har?** De lager ikke sin egen mat med fotosyntese. De skiller ut enzymer og tar opp næring fra omgivelsene, som dyr fordøyer mat.", "**Hva er likheten da?** At de står stille. Det er et levevis, altså et analogt trekk, ikke et bevis på slektskap.", "**Svar:** Påstanden er feil, og feilen er den samme som når hvalen settes blant fiskene."] },
    `Når noe høres rimelig ut, er det ofte fordi det ligner på noe vi kjenner. Biologien er full av slike feller, og de fleste av dem er av samme type: Vi grupperer etter hva vi ser, og naturen er gruppert etter hvem som stammer fra hvem.

### Fire arter i samme fjell

I Nordfjella og områdene rundt lever fire hjortedyr: villrein i høyfjellet, elg og rådyr i skogen under, og hjort langs vestsiden. I tillegg beiter sau i de samme liene om sommeren, og nord i landet går tamrein av samme art som villreinen.

Da funnet ble kjent våren 2016, var dette ikke lenger bare en liste over arter. Det var et kart over hvem som kunne bli berørt. Fire hjortedyr med nesten identisk prionprotein, én art som finnes både fritt og i gjeterhold, og en sauenæring med sin egen prionsykdom fra før.

### Tavla, høsten 2016

Villreinjakta begynte 20. august. Jegerne leverte hoder, og Veterinærinstituttet undersøkte dem. I løpet av høsten ble det kjent at to bukker felt under jakta i Nordfjella hadde den samme sykdommen som simla fra mars. Ei simle felt 10. september hadde den også, men det ble først oppdaget i 2018: tidlig i jakta ble bare hjernen undersøkt, og lymfeknutene fra de dyrene ble liggende til de ble analysert to år senere.

I 2016 ble omkring 10 000 hjortedyr undersøkt i Norge. Alle de positive villreinene kom fra det samme, avgrensede området.`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Minst tre rein i Nordfjella har sykdommen. Alle er fra samme område.", "Hvor mange flere er syke?", "Hvor mange dyr skal testes, og hvilke?"], ["Prionproteinet er nesten likt hos rein, elg, hjort og rådyr.", "Smitter det til elg, hjort og rådyr i naturen?", "Skal elg og hjort i nabokommunene også testes?"], ["Villrein og tamrein er samme art.", "Kan smitten nå tamreinen i nord?", "Hvilke grenser skal gjelde: arten, flokken eller området?"]], t: "Tavla etter jakta i 2016." },
    `Det siste spørsmålet skulle vise seg å bli det viktigste. En sykdom kjenner ikke kommunegrenser, men den kjenner fjell, daler og dyr som ikke møtes.

Nordfjella er delt i to av fylkesvei 50, som går mellom Hol og Aurland. Nord for veien ligger det som kalles sone 1, sør for den sone 2. Alle de syke dyrene var funnet i sone 1. Rein krysser en vei når det er stille nok, men ikke ofte, og det er forskjell på å krysse en vei og å gå sammen i flokk hele vinteren.

Dermed sto man med et valg som egentlig er et biologisk spørsmål: Hvor går grensen for *den flokken som dyrene faktisk deler smitte innenfor*? Settes grensen for vidt, rammes dyr som aldri har vært i nærheten av smitten. Settes den for snevert, er det ingen grense i det hele tatt.

Det er dette systematikken og slektskapet gir svar på, i hver sin ende. Slektskapet sier hvilke *arter* som kan rammes. Hvor dyrene går og hvem de møter, sier hvilke *individer* som kan rammes. Resten av høsten 2016 handlet om å kartlegge akkurat det, og mens det sto på, var det ingen som visste hvor mange syke dyr som gikk der oppe.`
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse gruppene er monofyletiske, altså en stamfar og alle etterkommerne? Begrunn hver.\na) hjortedyr\nb) «dyr som lever i vann»\nc) pattedyr", svar: "a) og c) er monofyletiske grupper: hver av dem er en stamfar og alle etterkommerne.\nb) er det ikke. «Dyr som lever i vann» omfatter fisk, hval, sel, blekksprut og mange andre som ikke har en felles stamfar som bare disse stammer fra. Det er et levevis, ikke en slektsgruppe." },
    { grad: 2, sp: "Tabellen viser antall ulike baser i et gen: P–Q 6, P–R 21, P–S 22, Q–R 20, Q–S 23, R–S 5.\na) Hvilke to er nærmest i slekt?\nb) Tegn treet.", svar: "a) R og S, med 5 forskjeller. P og Q er nest nærmest, med 6.\nb) ((P, Q), (R, S)): P og Q møtes i én knute, R og S i en annen, og de to knutene møtes lenger til venstre." },
    { grad: 3, sp: "I Nordfjella lever villrein. I Norge finnes også tamrein, og i Finland skogsrein. Forklar forskjellen på art, underart og bestand med disse som eksempel.", svar: "Art: *Rangifer tarandus*, rein. Alle tre er samme art og kan få fruktbart avkom sammen.\nUnderart: tundrarein (*R. t. tarandus*) er villrein på fastlandet og tamrein i Norge, mens skogsrein (*R. t. fennicus*) er en annen underart, og svalbardrein en tredje.\nBestand: villreinen i Nordfjella er én bestand, altså dyrene i ett område som stort sett holder seg til hverandre. Bestand er et økologisk begrep, ikke en rang i systemet." },
    { grad: 4, sp: "Et mikroskopbilde viser en encellet organisme uten cellekjerne. En elev skriver: «Dette er en bakterie.» Hva mer må undersøkes før konklusjonen holder, og hvilken metode ville du brukt?", svar: "Den kan også være en arke. Arkeer har heller ikke cellekjerne, og i mikroskopet kan de ligne på bakterier.\nUtseende alene holder ikke. Jeg ville lest av ribosomalt RNA eller et annet gen og sammenlignet det med en database, slik Woese og Fox gjorde da arkeene ble oppdaget. Andre forskjeller finnes også, for eksempel i celleveggen og i fettstoffene i membranen, men DNA- eller RNA-sammenligning er det sikreste." },
    { grad: 5, sp: "Myndighetene skal bestemme hvilke dyr som skal testes for en ny sykdom hos hjortedyr. Lag en begrunnet liste: Hvilke arter bør testes først, og hvorfor? Bruk slektskap, hvor dyrene lever, og hvor mange det finnes av dem. Nevn minst én grunn til at listen kan bli feil.", svar: "Eksempel. Først: villrein i og rundt det området funnet er gjort, fordi smitten er påvist der og dyrene møtes i flokk.\nSå: elg, hjort og rådyr i de samme og nærliggende områdene, fordi prionproteinet er nesten likt hos alle hjortedyrene, og dyrene kan dele beite og salteplasser.\nSå: tamrein, fordi det er samme art som villreinen, og fordi flokkene flyttes over store avstander.\nSau og storfe lenger ned på listen, fordi de hører til en annen familie, og proteinet deres er mer ulikt.\nListen kan bli feil fordi vi finner mest der vi leter mest. Tester vi bare rundt funnet, kan vi tro at sykdommen bare er der. Derfor bør det også testes tilfeldig andre steder." }
  ] }
  ],
  samf: flytkort([["art", "#dbe8f5"], ["slekt", "#dcead4"], ["familie", "#fdf0c8"], ["orden", "#f6dccb"], ["domene", "#e3dcf0"]], { h: 70, alt: "Rangene fra art til domene" }),
  sam: [
    "Et vitenskapelig navn har to ord: slekt med stor forbokstav og artsnavn med liten, begge i kursiv. *Rangifer tarandus*.",
    "Rangene er domene, rike, rekke, klasse, orden, familie, slekt, art. Hver er en gruppe inni gruppen over.",
    "Alt liv deles i tre domener: bakterier, arkeer og eukaryoter. Inndelingen kom av sammenligninger av ribosomalt RNA (Woese og Fox 1977).",
    "En art er ofte definert som individer som får fruktbart avkom sammen i naturen. Definisjonen virker dårlig for bakterier, fossiler og mange planter, så biologer bruker også bygning og DNA.",
    "Villrein og tamrein er samme art og samme underart, tundrarein.",
    "En bestemmelsesnøkkel gir to valg om gangen. Skriv ned veien du gikk.",
    "I et slektstre er knutene siste felles stamfar. Greiner kan snus; bare knutene betyr noe. Ingen art på treet er «mer utviklet» enn de andre.",
    "Homologe trekk er arvet fra felles stamfar. Analoge trekk gjør samme jobb, men har ulikt opphav (konvergent evolusjon).",
    "En monofyletisk gruppe har med en stamfar og alle etterkommerne.",
    "Færre forskjeller i det samme genet tyder på nærmere slektskap. Ett gen er ikke nok, og trær endres når nye data kommer."
  ] }
]];
}
