/* Norsk VG1, kapittel 5: Nynorsk (s11-nynorsk, s11-nynorsk-tekst, l11-nynorsk-tekst). Desember.
   Bøyningene er kontrollert i Nynorskordboka. Der ordboka har to former, skal boka aldri kalle den ene feil.
   Selams leder sier at avisa setter om når folk ikke har sjanse til å forstå. Det er et frampek mot brevet i skuffen (kapittel 7). Ikke forklar det her. */
{
const { under11, kjede11, nn, BLA11, OKER11, ROD11, GRO11, LIL11, GRA11, r11, p11, c11, t11, ark11, boks11, avsn11, brev11, merk11, skilt11, logg11 } = BOKER["norsk-11"].v;

// Pauserommet i «Pause»: klokka viser ti over tre, og den ene stolen er tom
const stol5 = (x, y, f) => p11(`M${x} ${y - 92}V${y + 66}M${x + 88} ${y}V${y + 66}M${x} ${y + 34}H${x + 88}`, "none", f, 7) + r11(x - 5, y - 96, 12, 62, f, 5) + r11(x - 6, y - 6, 104, 13, f, 4);
const appelsin5 = (x, y, r) => c11(x, y, r, "#d9731a") + c11(x, y, r * .88, "#fff3dc") + Array.from({ length: 9 }, (_, i) => { const a = i * 40 * Math.PI / 180, b = a + 34 * Math.PI / 180, q = r * .78, g = r * .14, m = (a + b) / 2; return p11(`M${(x + Math.cos(m) * g).toFixed(1)} ${(y + Math.sin(m) * g).toFixed(1)}L${(x + Math.cos(a) * q).toFixed(1)} ${(y + Math.sin(a) * q).toFixed(1)}A${q} ${q} 0 0 1 ${(x + Math.cos(b) * q).toFixed(1)} ${(y + Math.sin(b) * q).toFixed(1)}Z`, "#f0902b"); }).join("");
const pauserom5 = () => ark11(640, 300, r11(0, 0, 640, 300, "#dfe5e3") + r11(0, 236, 640, 64, "#a9b0ab") + r11(0, 230, 640, 7, "#8c9691") + r11(0, 150, 640, 80, "#c6d3cf") + r11(0, 148, 640, 4, "#9fb0ab") +
  c11(320, 76, 50, "#33383b") + c11(320, 76, 44, "#fbfbf7") + Array.from({ length: 12 }, (_, i) => { const a = i * 30 * Math.PI / 180, q = i % 3 ? 36 : 32; return p11(`M${(320 + Math.cos(a) * q).toFixed(1)} ${(76 + Math.sin(a) * q).toFixed(1)}L${(320 + Math.cos(a) * 40).toFixed(1)} ${(76 + Math.sin(a) * 40).toFixed(1)}`, "none", "#33383b", i % 3 ? 2 : 3.5); }).join("") +
  p11("M320 76L342.9 78", "none", "#33383b", 5) + p11("M320 76L349.4 59", "none", "#33383b", 3.5) + c11(320, 76, 4, "#a33a22") +
  stol5(132, 206, "#6d5a47") + `<g transform="translate(640 0) scale(-1 1)">` + stol5(132, 206, "#6d5a47") + `</g>` + appelsin5(462, 178, 22), "Et pauserom med to tomme stoler. Klokka på veggen viser ti over tre. På den ene stolen ligger en halv appelsin.", 520);

const BOKS = nn(`Vi skulle ta kvar vår fryseboks, men det var berre éin.

Han stod i kjellaren og brumma, slik han hadde brumma så lenge eg har levd. Far sa at vi måtte vere ferdige til klokka fire, for då kom dei og henta han. Så gjekk han opp att og sette på kaffi som ingen skulle drikke.

Andreas las på posane. «Bringebær 2021. Torsk 2022. Suppe, sterk.»

«Kast», sa eg.

«Suppe, ikkje sterk.»

«Kast.»

Morfar skreiv på alt. Han skreiv på glas og esker og på baksida av bilete. Han brukte same slags tusj i alle år, og dei siste månadene hadde bokstavane byrja å lute, som om dei gjekk i motvind.

Sekken var halvfull då Andreas slutta å lese høgt. Han stod med ein pose i handa og snudde han fram og tilbake.

«Kva står det?»

«Ingenting.»

«Han skreiv på alt.»

«Det står eit namn», sa Andreas.

Eg tok posen. Det var bollar. Fire stykke, flate på den eine sida. På lappen stod namnet mitt, og under: *når ho kjem heim.*

Eg hadde ikkje vore heime den sommaren. Eg hadde ringt og sagt at det var mykje å gjere på jobben, og det var det jo. Han hadde sagt at det ikkje hasta.

«Skal eg kaste?» spurde Andreas. Han sa det heilt vanleg.

Eg høyrde far gå over golvet oppe. Fem steg til vindauget, fem tilbake.

«Kor lenge held bollar?» sa eg.

«Tre månader. Kanskje fire.»

Vi stod litt. Så drog Andreas ut kontakten, og det vart så stilt at vi begge såg opp.

Eg la posen i jakkelomma. Han var så kald at det brann.

«Då er vi ferdige», ropte Andreas opp trappa.

«Ja», ropte far. «Vil de ha kaffi?»`);
const HUGS = nn(`hugs ladaren
hugs nøkkelen
hugs å låse
hugs at bussen går seks over
ikkje fem på
hugs å svare henne

hugs at ho ikkje spurde`);
const PAUSE = nn(`(Eit pauserom på eit fiskebruk. To stolar. Ei klokke på veggen viser ti over tre. HANNA, 52, skrellar ein appelsin. MILOS, 23, står.)

HANNA: Set deg.

MILOS: Eg står bra.

HANNA: Du har stått i åtte timar.

MILOS: (ser på klokka) Han går ikkje i dag heller.

HANNA: Ho. Ei klokke.

MILOS: Ho går ikkje i dag heller.

HANNA: Har du høyrt noko?

MILOS: Frå kven?

HANNA: Milos.

(Pause.)

MILOS: Dei tok ein annan.

HANNA: (deler appelsinen i to) Ho kjem til å gå i morgon. Dei har bestilt batteri.

MILOS: Det seier du kvar dag.

HANNA: Ja. (Legg halve appelsinen på den tomme stolen.)`);
const LEIAR = nn(`Rolf Arnesen ber avisa setje om nynorsken på side 14 til vanleg norsk. Eg svarer på nynorsk, for det er lettare å vise enn å forklare.

Nynorsk er vanleg norsk. Språklova seier at bokmål og nynorsk er likeverdige språk. Nesten 69 000 elevar i grunnskulen har nynorsk som hovudmål. Dei fleste av dei bur lenger sør enn vi gjer, det er sant. Men Magnhild Øvrebø bur her, og her skriv ho.

Eg skjønar at det tek litt lenger tid. Eg veit korleis det er å lese ein tekst to gonger. Eg lærte tigrinja av mor mi, norsk i barnehagen, bokmål på skulen og nynorsk av ein lærar som aldri gav seg. Kvar gong trudde eg at eg hadde lært nok språk.

Avisa kjem ikkje til å setje om nynorsken. Vi set om når folk ikkje har nokon sjanse til å forstå. Når det berre går litt seinare, treng ein ikkje omsetjing. Då treng ein tid.

Dessutan har du no lese heile svaret, Rolf Arnesen.

Selam Habte`);
// Tre kolonner med bøyning av verb: a-verb, e-verb, sterke verb
const verb11 = () => { const k = [["a-verb", GRO11, ["å kaste", "kastar", "kasta", "har kasta"]], ["e-verb", BLA11, ["å høyre", "høyrer", "høyrde", "har høyrt"]], ["sterke verb", ROD11, ["å skrive", "skriv", "skreiv", "har skrive"]]];
  return ark11(640, 270, ["infinitiv", "presens", "preteritum", "perfektum"].map((n, i) => t11(12, 86 + i * 52, n, { s: 17, a: "start", v: 500 })).join("") + k.map(([n, f, r], i) => r11(130 + i * 170, 8, 160, 40, f, 6) + t11(210 + i * 170, 35, n, { s: 18, f: "#fff", v: 700 }) + r.map((o, j) => r11(130 + i * 170, 56 + j * 52, 160, 44, "none", 6, `stroke="${f}" stroke-width="${j === 1 ? 4 : 1.5}"`) + t11(210 + i * 170, 85 + j * 52, o, { s: 19, v: j === 1 ? 700 : 500 })).join("")).join(""), "Bøyningen av kaste, høyre og skrive på nynorsk. Presensformene er uthevet.", 620); };

BOKER["norsk-11"].mer = [...(BOKER["norsk-11"].mer || []), () => [{ navn: "Nynorsk på side 14", f: skilt11(5), laer: ["å bøye substantiv, verb, adjektiv og pronomen på nynorsk", "å skrive nynorsk som er nynorsk, og ikke omsatt bokmål", "å lese nyere tekster på nynorsk og finne det som ikke blir sagt"],
  inn: [`Magnhild skulle ha fri i en uke i desember, for første gang på åtte år. Søsteren hennes på Vestlandet fylte seksti.

«Det er éin ting», sa hun. «Eg har skrive på nynorsk på side 14 i tjueseks år. Den veka eg er borte, skal det òg stå noko på nynorsk der.»

«Hvem skal skrive det?»

Magnhild så på henne.

Selam hadde hatt nynorsk som sidemål på videregående og fått en firer hun mente var snill. Nå hadde hun seks dager, en ordbok og et tomt ark. Hun tenkte på det lærerne alltid hadde sagt: at det er lett for den som kan bokmål. Det hadde hun aldri syntes. Det er vanskelig nettopp *fordi* det ligner. Bokmålet ligger rett ved siden av og hvisker.

Er nynorsk hovedmålet ditt, kjenner du igjen det meste her. Les det da som en nøkkel til dem som ikke har det, og bruk oppgavene til å se hvor du selv blander.`],
  del: [
    { navn: "Byggesettet", ferd: ["s11-nynorsk"], km: "KM14233", inn: [
      `I 2025 hadde 68 842 elever i grunnskolen nynorsk som hovedmål. Det er 11 prosent. I Vestland og Møre og Romsdal var det over 45 prosent. De fleste andre møter nynorsk som **sidemål**, og for dem er det noen få mønstre som avgjør. Lær dem som et byggesett: Du trenger ikke tusen regler, men fire deler som passer sammen.

### Del 1: Substantiv

Nynorsk har tre kjønn, og de må brukes. Kjenner du kjønnet, får du endelsene på kjøpet:`,
      { tab: [["Ein, ei, eit", "Bestemt", "Flere", "Alle"], ["ein båt", "båten", "båtar", "båtane"], ["ei avis", "avisa", "aviser", "avisene"], ["ei hending", "hendinga", "hendingar", "hendingane"], ["eit kart", "kartet", "kart", "karta"]], t: "Hovedreglene: *-ar* i hankjønn, *-er* i hunkjønn og ingen endelse i intetkjønn. Ord på *-ing* er hunkjønn, men får *-ar*." },
      `Noen svært vanlige ord går sin egen vei: *ein ting, tinga · ein feil, feila · ei bok, bøker · ein fot, føter · ei natt, netter · eit auge, auga*. Dem må du lære utenat, akkurat som på bokmål. Noen har to tillatte former i flertall, som *søknader* og *søknadar*. Da kan du velge selv. Det er grunnen til at du bør slå opp før du retter andre.

Hvordan finner du kjønnet? Har du en dialekt med *ei*, er du halvveis: *ei jente, ei hytte, ei bru.* Ellers finnes det endelser som hjelper. Ord på *-ing* og *-heit* er hunkjønn. Ord for folk på *-ar* er hankjønn: *ein lærar, ein forfattar*.

### Del 2: Verb

Verbene er av tre slag, og det er presens som avslører dem.`,
      { f: verb11(), t: "A-verb beholder a-en. E-verb får *-er*. Sterke verb får ingenting." },
      `**De sterke verbene er stedet der de fleste feilene skjer.** På bokmål får nesten alle verb *-er* i presens. På nynorsk er det stammen alene: *eg skriv, ho finn, vi drikk, dei syng, han et.* Noen skifter vokal: *å kome, eg kjem · å sove, eg søv.* Skriver du *eg skriver*, hører en nynorskbruker det med det samme.

Slik finner du ut om et verb er sterkt: Sett det i fortid. Får det en ny vokal og ingen endelse (*skreiv, fann, drakk, song, åt*), er det sterkt, og da mangler det endelse i presens også. Noen få svake verb gjør det samme: *eg set, eg legg, eg spør, eg vel, eg fortel.* De er så vanlige at de sitter etter en uke.

Infinitiv kan ende på *-e* eller *-a*: *å skrive* eller *å skriva*. Velg én og hold deg til den. Boka her bruker *-e*.`,
      { feil: "Ho skriver til kommunen og finner ikkje fram.", rett: "Ho skriv til kommunen og finn ikkje fram." },
      `### Del 3: Pronomen

*Eg, du, han, ho, det, vi* (eller *me*), *de, dei.* To ting må du være på vakt for.

**De og dei.** På bokmål betyr *de* flere andre. På nynorsk betyr *de* det samme som bokmål *dere*. «Kjem de?» er altså et spørsmål til deg og vennene dine. «Kjem *dei*?» handler om noen andre.

**Ting har kjønn.** *Den* brukes ikke om ting slik som på bokmål. Bilen er en *han*, boka er en *ho*, huset er et *det*:

> Bilen er ny. **Han** er raud. – Kvar er boka? **Ho** ligg på bordet. – Eg såg huset. **Det** var tomt.

Mange synes det er rart at en bil er en *han*. Men det er ikke noe mer rart enn at den er *den*. Du skal bare være enig med substantivet.

*Den* finnes på nynorsk også, men da peker det: *den bilen* (og ikke den andre), *den gamle bilen*.

### Del 4: Adjektiv

Ord på *-leg* og *-ig* får **ikke** *-t* i intetkjønn: *eit vanleg ord, eit viktig brev*. Det gjelder på bokmål også: *et vanlig ord*. Gradbøyningen har *a*: *fin, finare, finast.* Der bokmål har *-lig*, har nynorsk *-leg*: *vanleg, farleg, ærleg, tidleg.* Men ord som *viktig* og *ferdig* har *-ig* i begge målformene. Der er det ingenting å bytte ut.`,
      { eks: "Bøy og sett inn: «Ho (å finne) dei (gammal) (bok) på loftet. (Den) var (vanskeleg) å lese.» Alt skal stå i fortid, og det er mer enn én bok.", los: ["*Finne* er sterkt: finn – **fann**.", "*Dei* viser at det er flertall og bestemt form: **gamle**.", "*Bok* er uregelrett, flere og bestemt: **bøkene**.", "Bøkene er flere, så pronomenet blir **dei**, ikke *ho*.", "*Vanskeleg* er adjektiv til *dei*, og får flertall: **vanskelege**.", "*Ho fann dei gamle bøkene på loftet. Dei var vanskelege å lese.*"] },
      { regel: "Sett verbet i fortid. Ny vokal uten endelse betyr sterkt verb, og da får det heller ingen endelse i presens: å skrive – skreiv – eg skriv.", navn: "Den viktigste nynorskregelen" },
      { gjor: "Skriv 80 ord på nynorsk om det du gjorde i går. Strek under alle verbene, og sett A, E eller S over dem. Slå opp dem du er usikker på i Nynorskordboka på ordbøkene.no. Skriv de tre du bommet på, på din egen liste fra forrige kapittel.", navn: "Verbjakt" }
    ], oppg: [
      { grad: 2, sp: "Rett de fem feilene: *Ho kommer frå Straumneset og bor i eit lite hus. Huset har ho kjøpt sjølv, og ho likar den godt. Naboane seier at ho finner alltid noko å gjere.*", svar: "*Ho **kjem** frå Straumneset og **bur** i eit lite hus. Huset har ho kjøpt sjølv, og ho likar **det** godt. Naboane seier at ho **alltid finn** noko å gjere.* Den siste setningen har to feil: *finne* er et sterkt verb, og i en leddsetning står *alltid* foran det bøyde verbet." },
      { grad: 4, sp: "En venn skriver: «*Søknadar* er feil. Det skal hete *søknader*.» Hvordan finner du ut hvem som har rett? Hva svarer du?", svar: "Slå opp *søknad* i Nynorskordboka. Der står begge flertallsformene, *søknader* og *søknadar*, så ingen av dem er feil. Du kan svare at vennen gjerne kan velge *søknader*, men ikke rette andre. Det du bør unngå, er å blande dem i samme tekst." },
      { grad: 5, sp: "Forklar for en som har lært norsk bokmål i to år, hvorfor det heter *eg skriv*, men *eg kastar*. Bruk begrepene sterkt og svakt verb, og gi en metode som virker på nye ord.", svar: "Verb kan danne fortid på to måter. Svake verb får en endelse (*kasta, høyrde*), sterke verb skifter vokal og får ingen endelse (*skreiv*). På nynorsk speiler presens denne forskjellen: Svake verb har endelse (*kastar, høyrer*), sterke har ikke (*skriv*). Metoden: Finn fortidsformen. Har den en ny vokal og ingen endelse, skal presens også stå uten. Er du usikker på fortidsformen, må du slå opp, for det finnes ingen regel som sier hvilke verb som er sterke." }
    ], antall: [2, 2, 2, 2, 2] },

    { navn: "Fra oversatt til skrevet", ferd: ["s11-nynorsk-tekst"], km: "KM14233 KM14232", inn: [
      `Selam begynte med det hun kunne. Hun skrev lederen på bokmål først, og så byttet hun ut ordene ett for ett. Klokka elleve om kvelden så avsnittet slik ut:`,
      { f: merk11(`Mange lesarar har i løpet av hausten [1]uttrykket ei [2]forventning om at [3]avisens side 14 skal skrivast på bokmål. Det [4]må tas i betraktning at nynorsk er eit skriftspråk [5]som har likeverdig status, og ein eventuell [6]forandring av praksis vil kunne [7]oppfattes som ei nedprioritering.`, ["«Uttrykket ei forventning»: Verbet har gjemt seg i et substantiv. Hvem forventer?", "*Forventning* finnes på nynorsk, så ordet er ikke feil. Men kan du si det enklere?", "Genitiv med *-s* på alt. Prøv *side 14 i avisa*.", "Passiv etter hjelpeverb får *-ast*: *må takast*. Og hvem skal ta det i betraktning?", "Fire ord for *er likeverdig*.", "*Forandring* er lov og hunkjønn. Da heter det *ei eventuell forandring*.", "*Oppfattast*."], { tittel: "Selams første utkast, med notater hun skrev selv dagen etter" }), t: "Ordene er byttet ut. Bokmålet står igjen under." },
      `Dette er nynorsk på papiret. Nesten hvert ord finnes i ordboka. Likevel hører alle som bruker nynorsk til vanlig, at det er noe galt. Teksten er **omsatt**, ikke skrevet.

### Småordene først

De ordene du bruker mest, er de minste, og det er der bokmålet lekker inn. Kan du disse, er halve jobben gjort:`,
      { tab: [["Bokmål", "Nynorsk", "Bokmål", "Nynorsk"], ["hvem, hva", "kven, kva", "noe, noen", "noko, nokon"], ["hvor, hvorfor", "kvar/kor, kvifor", "mye, mer", "mykje, meir"], ["hvordan", "korleis", "bare, også", "berre, òg/også"], ["hver, hverandre", "kvar, kvarandre", "fra, siden", "frå, sidan"], ["ikke, nå, da", "ikkje, no, då/da", "sammen, uten", "saman, utan"], ["jeg, hun, de", "eg, ho, dei", "si, gjøre, være", "seie, gjere, vere"]], t: "Der det står to former, er begge tillatt. *Nokon* blir *nokre* når du mener *noen få*." },
      `### Fire grep som gjør teksten til nynorsk

**1. La verbene gjøre jobben.** Bokmål i offentlige tekster er full av substantiv laget av verb: *en vurdering, en gjennomføring, en forventning.* Nynorsk skriftspråk har en lang tradisjon for å velge verbet: *vurdere, gjennomføre, vente.* Det er ikke en regel, men en smak, og den gir kortere tekster.

**2. Finn et annet ord for -else og -het.** Mange slike ord er ikke med i Nynorskordboka: *begynnelse, opplevelse, beslutning, kjærlighet, ensomhet.* På nynorsk heter det *byrjing, oppleving, avgjerd, kjærleik, einsemd.* Men vær forsiktig med å gjøre dette til en lov. *Følelse* står i ordboka ved siden av *kjensle*, og *moglegheit* er helt vanlig nynorsk. Slå opp.

**3. Eie uten -s.** *Avisens leser* blir *lesaren til avisa* eller *avislesaren*. *Selams bord* blir *bordet til Selam*. Genitiv med *-s* finnes på nynorsk også, særlig ved navn og i faste uttrykk, men brukt overalt høres det ut som bokmål. Eiendomsordet står helst bak: *boka mi*, ikke *mi bok*.

**4. Passiv med blir eller vert.** *Saken behandles i mai* kan bli *Saka blir behandla i mai* eller *Kommunen behandlar saka i mai*. Bare etter hjelpeverb bruker du *-ast*: *Saka må behandlast i mai.* Og husk *-ast* og *-est* i ord som *finnast, lykkast, møtast*: *det finst mange svar, dei møttest på torget.*`,
      { feil: "Beslutningen ble tatt på et møte, og Emres begeistring var stor.\n\n→ Beslutninga blei tatt på eit møte, og Emres begeistring var stor.", rett: "Dei bestemte det på eit møte, og Emre var glad." },
      `### Utkast to

Dagen etter gjorde Selam noe annet. Hun lukket bokmålsteksten og skrev ned hva hun egentlig ville si, som om hun forklarte det til læreren hun hadde hatt i nynorsk. Første setning tok tjue minutter. Resten tok en time.

> «Rolf Arnesen ber avisa setje om nynorsken på side 14 til vanleg norsk. Eg svarer på nynorsk, for det er lettare å vise enn å forklare.»

Her er ingen *forventning* og ingen *praksis*. Det er en mann som ber om noe, og ei som svarer. Du skal få lese hele svaret i det siste delkapitlet.`,
      { f: kjede11("To veier til en nynorsktekst", [["Bokmål", "ferdig|tekst", GRA11], ["Bytt ord", "ett for ett,|bokmålet blir", ROD11], ["Mening", "hva vil jeg|egentlig si?", BLA11], ["Nynorsk", "rett fra tanken|til arket", GRO11]]), t: "De to første gir et utkast som må skrives om. De to siste er kortere, selv om de føles lengre." },
      { regel: "Skriv det du mener, ikke det du skrev på bokmål. Få -else, få genitiv med -s, mange verb. Slå opp før du kaller noe feil.", navn: "Nynorsk som er nynorsk" },
      `### En arbeidsmåte

1. Skriv en stikkordsliste på nynorsk, ikke hele setninger på bokmål. *Rolf spør. Vanleg norsk? Tal. Eg lærte det òg.*
2. Skriv utkastet uten å stoppe. Sett et spørsmålstegn der du er usikker.
3. Slå opp spørsmålstegnene, alle på en gang.
4. Rett i runder: først sterke verb i presens, så *han, ho, det*, så småordene.
5. Les høyt. Kjenner du en som snakker dialekt med *ikkje* og *eg*, så hør stemmen til den personen mens du leser. Det virker bedre enn du tror.

Har du nynorsk som hovedmål, går den samme fella den andre veien. Da er det *å si* og *noen* og *hvordan* som må jaktes på når du skriver bokmål, og endelser som *-ane* som sniker seg inn. Arbeidsmåten er den samme.`,
      { gjor: "Ta et avsnitt på 80–100 ord fra en bokmålstekst i mappa di. Legg det bort, og skriv det samme på nynorsk uten å se. Sammenlign etterpå. Hvilke setninger ble kortere, og hvorfor?", navn: "Til mappa" }
    ], oppg: [
      { grad: 2, sp: "Skriv på nynorsk: a) *Hvem har tatt nøkkelen? Den lå på bordet.* b) *Det finnes ingen enkle svar.* c) *Hun sier at de ikke kommer.*", svar: "a) *Kven har teke* (eller *tatt*) *nøkkelen? Han låg på bordet.* b) *Det finst ingen enkle svar.* c) *Ho seier at dei ikkje kjem.*" },
      { grad: 3, sp: "Gjør om til god nynorsk med færre substantiv: *Skolens gjennomføring av undersøkelsen førte til en økning i elevenes interesse for medvirkning.*", svar: "For eksempel: *Då skulen spurde elevane, fekk fleire av dei lyst til å vere med og bestemme.* Et annet forslag: *Etter at skulen gjennomførte undersøkinga, vart fleire elevar interesserte i å bestemme meir.* Begge har fått verb i stedet for *gjennomføring, økning, interesse* og *medvirkning*." },
      { grad: 4, sp: "Selam skriver i notatene at *forventning* «ikke er feil». Hvorfor er det viktig å skille mellom det som er *feil*, og det som er *tungt*?", svar: "Det som er feil, bryter med rettskrivingen og kan slås opp. Det som er tungt, er et spørsmål om stil, og der kan gode skribenter være uenige. Blander du dem, kommer du til å rette på folk uten grunnlag, og du kan gjøre noen usikre på et språk de bruker riktig. Når du vurderer din egen tekst, trenger du begge deler: først det som må rettes, så det som kan bli bedre." },
      { grad: 5, sp: "Skriv en tekst på 120–150 ord på nynorsk der du forklarer noe du kan godt, for en som aldri har gjort det. Legg ved en liste over tre valg du gjorde for at det ikke skulle bli omsatt bokmål.", svar: "Vurder teksten slik: Er alle sterke verb uten endelse i presens? Har tingene fått *han, ho* eller *det*? Er det verb i stedet for tunge substantiv? Eksempler på valg: «Eg skreiv *då eg var ferdig* i staden for *ved avslutninga*.» «Eg brukte *du* så eg slapp passiv.» «Eg flytta *min* bak: *hjelmen min*.»" }
    ], antall: [1, 2, 1, 2, 1] },

    { navn: "Det som ikke blir sagt", ferd: ["l11-nynorsk-tekst"], km: "KM14229", inn: [
      `En av grunnene til å lese nynorsk er at så mye god litteratur er skrevet på det. Jon Fosse, som fikk Nobelprisen i litteratur i 2023, skriver nynorsk. Det gjør også Frode Grytten (*Bikubesong*, 1999, og *Den dagen Nils Vik døde*, 2023), Ruth Lillegraven (*Urd*, 2013), Carl Frode Tiller (*Innsirkling*, 2007), Olaug Nilssen (*Tung tids tale*, 2017) og Brynjulf Jung Tjønn (*Kvit, norsk mann*, 2022). Tekstene deres er vernet av opphavsrett, så dem må du finne på biblioteket. De tre tekstene her er skrevet for denne boka.

Les den første uten å ta notater. Spør deg etterpå: Hva var det *ikke* noen som sa?`,
      { les: "Fryseboksen", av: "novelle på nynorsk", tekst: BOKS },
      `### Under overflaten

På overflaten rydder to søsken i en kjeller. Ingen sier at morfaren er død. Ingen sier at noen er lei seg. Jeg-fortelleren får tre ord på en lapp og spør hvor lenge boller holder seg.

Det som ligger under ordene, heter **undertekst**. Du finner den når det noen *sier*, ikke passer med det som *skjer*. «Skal eg kaste?» sier Andreas, «heilt vanleg». Hvorfor må fortelleren si at han sa det helt vanlig? Fordi det ikke var et vanlig spørsmål. «Kor lenge held bollar?» er heller ikke et spørsmål om boller. Hun har fått vite at noen har ventet på henne, og hun prøver å finne ut om det er for sent.

Se på **detaljene** som får stå uten forklaring:

- Bokstavene til morfaren har begynt å «lute, som om dei gjekk i motvind». Den ene **sammenligningen** i teksten forteller at han ble svakere, uten at noen sier syk.
- Faren går fem steg fram og fem tilbake. Han lager kaffe som ingen skal drikke, og til slutt spør han om de vil ha.
- Når kontakten blir dratt ut, «vart det så stilt at vi begge såg opp». Fryseboksen har brummet så lenge de har levd. Stillheten er det nærmeste teksten kommer et dødsfall.

Og posen, som er *kald*, *brenner*. Det er et paradoks som er bokstavelig sant, for iskalde ting svir. Men det er vel også sant på en annen måte.`,
      { f: boks11(avsn11("«Skal eg kaste?» spurde Andreas. Han sa det heilt vanleg.") + `<div style="border-top:2px dashed ${BLA11};margin:12px 0 8px;padding-top:8px;color:${BLA11};font-size:.92em"><b>Under:</b> Vet du hva dette er? Vil du ha det? Jeg skal ikke si noe om at du ikke kom.</div>`, { b: 520 }), t: "Teksten over streken, og én mulig undertekst under. Flere er mulige." },
      `### Dikt med vendepunkt`,
      { les: "Hugs", av: "dikt på nynorsk", tekst: HUGS, dikt: true },
      `De første seks linjene er en **oppramsing**, og fem av dem begynner likt (*anafor*). Formen er en huskeliste, og den går i samme fart som en travel morgen. Så kommer en blank linje. Den lager en pause, og så brytes mønsteret: *hugs at ho ikkje spurde*.

Hva hender med linja foran når du har lest den siste? *Hugs å svare henne* så ut som noe som måtte gjøres. Nå viser det seg at det ikke finnes noe spørsmål å svare på. Diktets «eg» går kanskje og har et svar klart til en som aldri har spurt. Slike øyeblikk, der slutten endrer det du alt har lest, kaller vi et **vendepunkt**.

### En scene

I et skuespill finnes det ingen forteller som kan si «han sa det heilt vanleg». Alt må komme fram gjennom **replikker** og **sceneanvisninger**.`,
      { les: "Pause", av: "utdrag fra en scene på nynorsk", tekst: PAUSE },
      `Milos lærer nynorsk av en kollega, og de snakker om en klokke. Men følg ordene *ho går ikkje*. Hva er det som står stille? Først er det klokka. Så spør Hanna om han har hørt noe, og han later som han ikke forstår. Når han endelig svarer, svarer hun med klokka igjen: «Ho kjem til å gå i morgon.» Hun trøster ham med batterier.`,
      { f: pauserom5(), t: "Det publikum ser: en klokke som står, og en halv appelsin på en tom stol." },
      `Det sterkeste i scenen er ikke en replikk. Det er en halv appelsin på en stol. Hanna ba ham sette seg i den første linja. Hun ber ikke en gang til.`,
      { regel: "Se etter stedet der det som blir sagt, ikke passer med det som skjer. Der ligger underteksten. Bruk forsiktige ord når du skriver om den: kanskje, kan tyde på, det virker som.", navn: "Å lese det usagte" },
      { snakk: "Les «Pause» høyt i par, to ganger. Første gang som om Milos er sint, andre gang som om han er flau. Hvilke ord får nytt trykk? Hva gjør Hanna annerledes?" }
    ], oppg: [
      { grad: 2, sp: "Hvem er de tre personene i «Fryseboksen», og hvilket forhold har de til morfaren? Finn ett ord eller én setning som viser det.", svar: "Jeg-fortelleren (en datter, for morfaren skriver *når ho kjem heim*), broren Andreas og faren deres. Morfaren er mors far, så han var ikke farens egen far. At fryseboksen har stått der «så lenge eg har levd», tyder på at morfaren har bodd i samme hus eller like ved." },
      { grad: 3, sp: "I «Fryseboksen» heter det «Han var så kald at det brann». Hva viser *han* til? Hvorfor heter det ikke *den*?", svar: "*Han* viser til posen, som er hankjønn på nynorsk: *ein pose*. På bokmål ville det stått *den*. En liten virkning kommer på kjøpet: Leseren kan et øyeblikk tenke på morfaren." },
      { grad: 4, sp: "Hvorfor er det faren, og ikke moren, som er der? Morfaren var jo hennes far. Skriv to tolkninger og si hva i teksten som støtter dem.", svar: "1) Moren kan være død fra før. Da har faren tatt seg av svigerfaren alene, og det kan forklare at han går fram og tilbake uten å klare å være i kjelleren. 2) Moren orker det ikke og er hjemme. At ingen nevner henne, passer med resten av familien, som heller ikke nevner det som er vondt. Teksten gir ikke svaret, så du må si hva som *kan tyde på* det ene eller det andre." },
      { grad: 5, sp: "Skriv en kort tekst på nynorsk (150–200 ord) der to personer snakker om en ting, men egentlig handler samtalen om noe annet. Ingen får si hva det er. La en medelev skrive ned underteksten.", svar: "Teksten virker hvis medeleven finner omtrent det du tenkte på, men ikke er helt sikker. Er det umulig å gjette, mangler det en detalj som ikke passer. Er det for lett, har noen sagt for mye. Prøv å stryke den siste setningen. Ofte er det der forklaringen har sneket seg inn." }
    ], antall: [1, 1, 0, 1, 0] },

    { navn: "Test deg selv: vanlig norsk", km: "KM14233 KM14224 KM14229", inn: [
      `Dette brevet kom på mandag, samme dag som Magnhild reiste:`,
      { f: brev11(`Jeg har abonnert på Oterstraum Avis i trettien år og betaler det samme som alle andre. Derfor vil jeg gjerne ha avisen på et språk jeg forstår. Øvrebø er sikkert flink, men jeg må lese alt to ganger. Kan dere ikke få det oversatt til vanlig norsk? Vi bor tross alt i nord.

Rolf Arnesen, Straumneset`, { topp: "Til debattredaktøren", b: 560 }) },
      `Det var ikke et uvennlig brev. Det gjorde det vanskeligere. Selam la det i *Svarast*, for det handlet om avisa og ikke om en sak, og Magnhild pleide å si at den som skriver til oss, skal ha svar av oss.

Svaret hennes sto på side 14 fredag 12. desember:`,
      { les: "Kva er vanleg norsk?", av: "Selam Habte, leder på side 14", tekst: LEIAR },
      `### Slik kan du tenke

Når du skal vurdere en nynorsktekst, må du lese den to ganger med to forskjellige blikk.

**Første gang leser du språket.** Se på verbene: *ber, skriv, tek, kjem.* Fire sterke verb i presens, og ingen av dem har *-er*. Se på pronomenene: *ho* om Magnhild, *ein* om hvem som helst. Se etter passiv. Det er nesten ikke noe. Se til slutt etter konsekvens: Skriver hun *sette* ett sted og *setje* et annet?

**Andre gang leser du argumentet.** Hva er påstanden? Hvor er belegget? Hvordan behandler hun Rolf Arnesen? Tar hun innvendingen hans på alvor, eller gjør hun ham dum? Se særlig på hva som skjer mellom andre og tredje avsnitt.

Merk deg også hva som *ikke* står der. Hun kunne ha skrevet at brevet var frekt, eller at han burde lære seg nynorsk. Hun kunne ha nevnt at han hadde lest alt to ganger, altså dobbelt så grundig som de andre. Alt dette sto i det første utkastet, og alt ble strøket.

Mange nøyer seg med det første blikket når teksten er på nynorsk. Da blir nynorsk noe man *retter*, ikke noe man *leser*.

### Avgjørelsen

Rolf Arnesen ringte mandagen etter. Selam holdt pusten. Han sa at det siste var litt frekt. Så sa han at han hadde lest det høyt for kona, og at hun kom fra Volda, noe han hadde glemt å nevne i brevet.

«Hva sa hun?»

«At det sto *setje* der hun ville sagt *sette*.»

«Begge deler er lov», sa Selam.

«Det sa hun også.»

Magnhild kom tilbake med røde kinn og en pose julebakst. Hun leste lederen stående, med jakka på. Så satte hun seg og leste den en gang til.

«To gonger?» sa Selam.

«Berre fordi eg hadde lyst.» Magnhild la avisa fra seg. «Det er eitt ord eg ville bytt ut. Men eg seier ikkje kva for eit, for det er ikkje feil.»

Det var ros, og Selam gikk hjem gjennom snøen og var glad helt til Coop. Der stoppet hun. Det var en setning i lederen som ikke ville sette seg. *Vi set om når folk ikkje har nokon sjanse til å forstå.* Hun hadde skrevet den fordi den var god. Var den sann?

Hun prøvde å huske om de noen gang hadde gjort det. Det var noe, i august. Det var kaldt å stå stille, og hun gikk videre.`
    ], oppg: [
      { grad: 1, sp: "Finn fem ord i lederen som ville vært annerledes på bokmål, og skriv bokmålsformen.", svar: "For eksempel *vanleg* – vanlig, *skriv* – skriver, *veit* – vet, *mor mi* – min mor/moren min, *skulen* – skolen, *aldri gav seg* – aldri ga seg, *trudde* – trodde, *ikkje* – ikke, *seinare* – senere." },
      { grad: 2, sp: "«Han fryser fordi han har glemt jakken sin. Den ligger på bussen, og bussen kommer ikke tilbake.» Skriv det på nynorsk.", svar: "*Han frys fordi han har gløymt jakka si. Ho ligg på bussen, og bussen kjem ikkje tilbake.* Tre sterke verb i presens (*frys, ligg, kjem*), og jakka er en *ho*." },
      { grad: 3, sp: "Hva er hjemmelen i brevet til Rolf Arnesen? Hvordan svarer Selam på den?", svar: "Hjemmelen er at det *vanlige* er det de fleste der du bor, bruker, og at den som skriver noe annet, må tilpasse seg. Selam angriper den ved å si at nynorsk *er* vanlig norsk: Loven sier at språkene er likeverdige, og mange bruker det. Hun innrømmer at de fleste bor lenger sør, men svarer at Magnhild bor her." },
      { grad: 4, sp: "Hvorfor forteller Selam hvilke språk hun har lært? Bruk begrepene fra retorikken.", svar: "Det bygger *etos*. Hun viser at hun selv har vært den som må lese to ganger, så hun kan si «det tek litt lenger tid» uten å virke nedlatende. Samtidig er det *patos* i «kvar gong trudde eg at eg hadde lært nok språk», for den som har slitt med et språk, kjenner seg igjen. Som *logos* er det et eksempel: Hvis hun klarte det, er det mulig." },
      { grad: 5, sp: "«Vi set om når folk ikkje har nokon sjanse til å forstå.» Skriv et leserbrev på nynorsk (100–130 ord) der du spør avisa hva det betyr i praksis. Hvem gjelder det? Hvem bestemmer hva som er en sjanse?", svar: "Et godt brev tar setningen på alvor og stiller konkrete spørsmål: Kva språk set de om frå? Kven gjer det? Kor står det at ein kan sende inn slikt? Det er sterkere å spørre enn å anklage, for du vet ikke hva avisa gjør. Sjekk verbene til slutt: *eg lurer, eg spør, de skriv, de set om, det finst.*" }
    ] }
  ],
  sam: ["Finn kjønnet på substantivet, så får du endelsene og riktig pronomen på kjøpet.", "Sterke verb har ingen endelse i presens: eg skriv, ho finn, dei kjem.", "Nynorsk «de» betyr bokmål «dere». «Dei» betyr «de».", "Skriv det du mener rett på nynorsk. Omsatt bokmål høres.", "Slå opp før du kaller noe feil. Mange ord har to tillatte former.", "Undertekst er det som ligger der det sagte ikke passer med det som skjer."],
  samf: under11(logg11(5), kjede11("Nynorsk i fire runder", [["Verb", "sterke uten|endelse", ROD11], ["Ting", "han, ho|eller det", OKER11], ["Småord", "kven, noko,|korleis", BLA11], ["Stil", "verb, ikke|-else", GRO11]])) }]];
}
