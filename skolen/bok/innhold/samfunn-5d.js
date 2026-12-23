/* Samfunnsfag 5, kapittel 5: lover, konflikt, mangfold, nett og drøfting. Brevene fra eske 124 blir åpnet her, med lov fra dem som eier dem.
   Sporet 124: Lars tegnet det på kartet i juni 2004, etter at han hadde lagt de to brevene i esken. */
{
const V = BOKER["samfunn-5"].v, G = "var(--ink)";
// Konflikttrappa, fra liten uenighet nederst til venstre til to leirer øverst til høyre
V.trapp = l => F.svg(600, 262, l.map(([a, b, f], i) => { const y = 200 - i * 40, x = 6 + i * 118; return `<rect x="${x}" y="${y}" width="118" height="${242 - y}" fill="${FARGE[f]}" opacity=".5"/><path d="M${x} ${y + 42}V${y}H${x + 118}" fill="none" stroke="${G}" stroke-width="2.500"/>` + F.tx(x + 59, y - 26, a, { s: 14 }) + F.tx(x + 59, y - 9, b, { s: 14 }); }).join("") + `<path d="M6 242H596V40" fill="none" stroke="${G}" stroke-width="2.500"/>` + F.tx(300, 259, "lettest å løse nederst", { s: 14, f: "gronn" }), { maks: 580, alt: "En trapp med fem trinn. " + l.map(x => x[0] + " " + x[1]).join(". ") });
// Klassebildet med fire spor som forteller mer enn Oskar tenkte på
V.foto = () => {
  const barn = (x, y, f, haar, hud) => `<path d="M${x - 26} 236v-${236 - y - 34}q26 -20 52 0v${236 - y - 34}z" fill="${FARGE[f]}"/><circle cx="${x}" cy="${y + 6}" r="19" fill="${hud}"/><path d="M${x - 20} ${y + 6}q0 -24 20 -24t20 24q-10 -13 -40 0z" fill="${haar}"/><circle cx="${x - 7}" cy="${y + 8}" r="2.200" fill="#1d1a2f"/><circle cx="${x + 7}" cy="${y + 8}" r="2.200" fill="#1d1a2f"/><path d="M${x - 7} ${y + 15}q7 6 14 0" fill="none" stroke="#1d1a2f" stroke-width="1.800"/>`, nr = (x, y, n) => `<circle cx="${x}" cy="${y}" r="13" fill="${FARGE.rod}" stroke="#fff" stroke-width="2"/><text x="${x}" y="${y + 6}" font-size="17" font-weight="800" text-anchor="middle" fill="#fff">${n}</text>`;
  return F.svg(560, 250, `<rect width="560" height="250" rx="8" fill="#e9e2cf"/><rect x="150" y="16" width="190" height="112" fill="#efdfb8" stroke="#5a3a16" stroke-width="3"/><path d="M164 96q20 -40 60 -30t50 -30t54 20v52h-164z" fill="#cbd9a2"/><circle cx="186" cy="44" r="7" fill="${FARGE.gronn}" stroke="${G}" stroke-width="1.500"/><rect x="18" y="20" width="108" height="66" fill="#fff" stroke="${G}" stroke-width="1.500"/><text x="72" y="42" font-size="14" font-weight="700" text-anchor="middle" fill="#1d1a2f">Tirsdag:</text><text x="72" y="60" font-size="14" text-anchor="middle" fill="#1d1a2f">svømming</text><text x="72" y="77" font-size="14" text-anchor="middle" fill="#1d1a2f">kl. 10.15</text><rect x="376" y="16" width="166" height="40" fill="${FARGE.bla}"/><text x="459" y="42" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">Kvernhaug skole</text>`
    + barn(96, 128, "oransje", "#3b2414", "#c98f62") + barn(196, 146, "rod", "#c9973e", "#efc7a2") + barn(300, 134, "turkis", "#1f1a17", "#8a5a3a") + barn(404, 142, "lilla", "#6b4420", "#e8b98f")
    + `<path d="M476 236v-76q26 -20 52 0v76z" fill="${FARGE.gronn}"/><circle cx="502" cy="140" r="19" fill="#a8704a"/><path d="M482 146q-2 -30 20 -30t20 30l-4 12q-18 -18 -34 -2z" fill="#1f1a17"/><path d="M488 150q14 -16 28 0l-4 14h-20z" fill="#a8704a" stroke="#7a4c30" stroke-width="1"/><text x="300" y="206" font-size="13" font-weight="800" text-anchor="middle" fill="#fff">IDRETT</text>` + nr(24, 24, 1) + nr(384, 62, 2) + nr(258, 178, 3) + nr(540, 118, 4), { maks: 540, alt: "Et bilde av fem elever foran veggkartet. 1: en plakat med når klassen har svømming. 2: navnet på skolen. 3: genseren til idrettslaget. 4: en elev som holder hendene foran ansiktet." });
};
// Vekta: argumenter for og mot
V.vekt = (a, b, ta, tb) => F.svg(560, 200, `<path d="M280 40V176M230 178h100" stroke="${G}" stroke-width="6" stroke-linecap="round"/><path d="M110 50L450 50" stroke="${G}" stroke-width="5" stroke-linecap="round"/><circle cx="280" cy="46" r="9" fill="${FARGE.gul}" stroke="${G}" stroke-width="2.500"/>` + [[110, a, "gronn", ta], [450, b, "rod", tb]].map(([x, l, f, t]) => `<path d="M${x} 50L${x - 84} 158M${x} 50L${x + 84} 158" stroke="${G}" stroke-width="2"/><path d="M${x - 96} 158h192q-20 28 -96 28t-96 -28z" fill="${FARGE[f]}" stroke="${G}" stroke-width="2.500"/>` + l.map((w, i) => `<rect x="${x - 60}" y="${134 - i * 25}" width="120" height="23" rx="5" fill="var(--kort)" stroke="${FARGE[f]}" stroke-width="2"/>` + F.tx(x, 150 - i * 25, w, { s: 13.5 })).join("") + F.tx(x, 30, t, { s: 17, f })).join(""), { maks: 520, alt: `En vekt. ${ta}: ${a.join(", ")}. ${tb}: ${b.join(", ")}.` });

BOKER["samfunn-5"].mer = [...(BOKER["samfunn-5"].mer || []), () => [
/* ==================== 5 SAMMEN MED ANDRE ==================== */
{
  navn: "Sammen med andre",
  laer: ["Forklare forskjellen på lover, regler og normer", "Finne årsaken til en konflikt og hjelpe til med å løse den", "Fortelle om mangfold og foreslå hvordan alle kan bli med", "Ta kloke valg når du deler noe på nettet", "Drøfte en sak med argumenter for og mot"],
  inn: [
    `I november ligger innholdet fra eske 124 utover to pulter. Den lille boka med *Grunnlov for Sennif* går fra hånd til hånd.

    «Jeg hadde ikke villet bo der,» sier Jakub etter å ha lest den.

    «Den er skrevet av tre tiåringer på en regnværsdag,» sier Simon.

    Et land er mer enn fjell og elver. Det er folk som skal leve sammen. De trenger regler. De blir uenige. De er forskjellige. Og de må klare å bestemme noe likevel.`
  ],
  del: [
  /* ---------- 5A ---------- */
  { navn: "Grunnlov for Sennif", ferd: ["sf5-regler"], km: "KM14696", inn: [
    { f: F.kilde("§ 1 Alle på Sennif skal være enige om alt.\n§ 2 På mandager bestemmer barna.\n§ 3 Den som rekker tunge til kongen, mister huset sitt.\n§ 4 Lovene er hemmelige.\n§ 5 Loven gjelder ikke for dem som bestemmer.", { slag: "lov", tittel: "Grunnlov for Sennif", hvem: "Funnet i eske 124", tenkt: true }), t: "Tegnet § leses «paragraf»." },
    { snakk: "Hvilken paragraf er den farligste? Hvordan ville det vært å bo på Sennif hvis du var uenig med kongen? Finnes det noe som er bra i denne loven?", navn: "Før du leser videre" },
    `Fire av paragrafene bryter med noe som er viktig i Norge. (Den femte, om mandagene, kommer du tilbake til i oppgavene.) Norge har også en **grunnlov**, fra 1814. Den står over alle andre lover.`,
    { tab: [["Sennif", "Hva er galt?", "Slik er det i Norge"], ["§ 1", "Ingen får mene noe annet.", "**Ytringsfrihet:** Du har lov til å være uenig, også med dem som styrer."], ["§ 3", "Straffen er mye større enn det man gjorde.", "Straffen skal passe til det som er gjort."], ["§ 4", "Ingen kan følge en lov de ikke kjenner.", "Alle lover er åpne. De ligger gratis på nettet."], ["§ 5", "De mektige kan gjøre hva de vil.", "**Alle er like for loven.** Det står i Grunnloven."]], t: "Hvorfor vi har grunnloven vi har." },
    { visste: "Det finnes ett unntak i Norge: Kongen kan ikke stilles for retten. Men så får han heller ikke bestemme alene. Det er regjeringen som har ansvaret for det kongen skriver under på.", navn: "Hva med kong Haakon?" },
    `### Lov, regel eller norm?
    Ikke alt vi følger, er lover. Se hvem som har bestemt, og hvor det gjelder.`,
    { tab: [["", "Hvem har bestemt?", "Hvor gjelder det?", "Hvis du bryter det?"], ["**Lov**", "Stortinget", "i hele landet", "bot, straff eller erstatning"], ["**Regel**", "skolen, klubben, familien …", "bare der", "en beskjed, eller du må gå ut"], ["**Norm**", "ingen har vedtatt den", "der folk forventer det", "rare blikk, eller noen blir skuffet"]], t: "Det som skjer når du bryter en lov, en regel eller en norm, kalles en **sanksjon**." },
    { eks: "Lov, regel eller norm? «Oskar tar av seg lua når han spiser hos bestefar.»", los: ["**Kan politiet gjøre noe med det?** Nei. Da er det ikke en lov.", "**Har noen bestemt det og sagt det tydelig?** Har bestefar en plakat eller en fast avtale om det, er det en regel hjemme hos ham.", "**Er det bare noe folk forventer?** Ja, hos bestefar synes de at det er høflig. Da er det en **norm**.", "Normer er ulike fra sted til sted. Hos en annen familie er det helt greit å ha lue på. I en synagoge er det høflig at gutter og menn *har* noe på hodet."] },
    `### Slik blir en lov til
    Sommeren da Sennif ble tegnet, fikk Norge en ny lov som folk kranglet høyt om. Fra 1. juni **2004** ble det forbudt å røyke på alle kafeer og restauranter. Mange mente at det var trist for gjestene. Andre mente at de som jobbet der, hadde rett til ren luft. Slik ble den til:`,
    { f: F.flyt(["Regjeringen lager et forslag", "Folk og grupper får si hva de mener", "En komité på Stortinget går gjennom forslaget", "Stortinget diskuterer og stemmer to ganger", "Kongen skriver under i statsråd", "Loven begynner å gjelde"], { d: -1 }), t: "Fra forslag til lov." },
    `I dag er det nesten ingen som savner røyken. Lover kan altså forandre det vi synes er vanlig. Men det går også andre veien: Når folk endrer mening, kan loven bli endret etterpå.

    Loven passer på deg også. Du har rett til å gå på skole. Ingen har lov til å slå deg, heller ikke hjemme. Og ingen kan straffe deg med fengsel fordi du mener noe.

    ### Når noen bryter loven
    **Politiet** undersøker hva som har skjedd. **Domstolen** avgjør om noen er skyldig, og hva straffen skal bli. Politiet kan ikke dømme noen selv. Den som ikke er dømt, skal regnes som uskyldig.

    Du kan ikke få straff i en domstol før du er 15 år. Det heter den **kriminelle lavalderen**. Det betyr ikke at det er fritt fram før det. Foreldrene får vite det, politiet og barnevernet kan ta en prat, og du kan måtte hjelpe til med å ordne opp i det du har ødelagt.`,
    { les: "Kvinnen som ble sittende", av: "Montgomery i USA, 1955", tekst: `1. desember 1955 var **Rosa Parks** på vei hjem fra jobb. I byen Montgomery sa loven at svarte og hvite ikke skulle sitte sammen på bussen. Ble det fullt, måtte de svarte reise seg.

    Sjåføren ba Rosa Parks om å gi plassen sin til en hvit mann. Hun sa nei. Politiet kom og arresterte henne.

    Hun hadde brutt loven. Men var loven rettferdig? Svarte i hele byen sluttet å ta bussen. De gikk til jobb, syklet eller kjørte sammen. Det varte i over et år. Så bestemte landets høyeste domstol at bussloven var ulovlig.` },
    { tenk: "Rosa Parks brøt loven. Hva kunne hun ellers ha gjort for å få den endret? Hvorfor tror du at det var vanskelig for henne akkurat der og da?", svar: "Hun kunne ha skrevet til politikere, demonstrert, samlet underskrifter eller gått til retten. Hun hadde faktisk arbeidet mot slike lover i mange år før dette. Det var vanskelig fordi svarte ofte ble hindret i å stemme, og de som bestemte, ønsket å beholde loven." }
  ], oppg: [
    { grad: 1, sp: "Lov, regel eller norm?\n\na) Å si unnskyld når du dytter borti noen.\n\nb) Å ikke løpe på kanten av bassenget.\n\nc) Å bruke bilbelte.\n\nd) Å gi seg når bordspillet er slutt kl. 20, fordi mamma har bestemt det.", svar: "a) norm. b) regel (svømmehallen har bestemt det). c) lov. d) regel hjemme." },
    { grad: 3, sp: "Paragraf 2 sier at barna bestemmer på mandager. Skriv én god og én dårlig ting som kan skje. Lag så en bedre paragraf som gjør at barn blir hørt.", svar: "Bra: Voksne må lytte til barna. Dårlig: Barna kan bestemme noe de ikke ser følgene av, og på tirsdag kan alt bli endret igjen. Bedre: «Barn har rett til å si hva de mener i saker som gjelder dem, og det skal de voksne ta hensyn til.» Det ligner på det som står i Grunnloven og i barnekonvensjonen." },
    { grad: 4, sp: "Sammenlign Hammurabis lover (kapittel 3) med Grunnloven for Sennif og med norsk lov i dag. Er lovene åpne? Er de like for alle? Lag en tabell.", linjer: 4, svar: "Hammurabi: åpne (hogd i stein), men ikke like for alle. Sennif: hemmelige, og ikke like for alle. Norge i dag: åpne, og alle er like for loven (kongen er et unntak)." },
    { grad: 5, sp: "Finnes det en regel på skolen din som du mener bør endres? Skriv et forslag: Hva er regelen i dag? Hvorfor har dere den? Hva foreslår du, og hvem må si ja?", linjer: 5, svar: "Et godt forslag forklarer først hvorfor regelen finnes, for eksempel at den skal hindre skader. Så viser det en løsning som tar vare på den samme grunnen. Elevrådet, læreren eller rektor er ofte de som må si ja." }
  ] },
  /* ---------- 5B ---------- */
  { navn: "To lukkede brev", ferd: ["sf5-konflikt"], km: "KM14682", inn: [
    `Simon ringer Lars. Lars ler så høyt at hele klassen hører det i telefonen. Så blir han stille.

    «Er brevene der ennå?» spør han. «Da er det noe jeg må fortelle.»

    Alle er av og til uenige. Det blir en **konflikt** når uenigheten går ut over noen. Her er det som skjedde i juni 2004, slik Simon og Lars husker det.`,
    { les: "Siste uka i juni", av: "Diktet", tekst: `Frida ville avsløre øya på den siste skoledagen. «Det blir den beste spøken noensinne!» Simon ville ikke. «En hemmelighet er bare gøy så lenge den er hemmelig.»

    De kranglet litt om det i to dager. Så kom Simon ut i friminuttet, og tre gutter fra 5A ropte: «Hvordan er været i Ekki?»

    «Du har sladret!» sa Simon til Frida. Hun sa at hun ikke hadde det. Han trodde henne ikke. Frida ble så sint at hun kalte ham den verste vennen i verden. Resten av uka satt han med guttene i 5A og hun med jentene bakerst.

    Begge skrev et brev. Begge ga det til Lars, fordi han fortsatt snakket med dem begge.

    Den sommeren flyttet Frida til en annen by.` },
    { f: V.trapp([["uenige om", "én ting", "gronn"], ["«Du har", "sladret!»", "gul"], ["stygge ord", "", "oransje"], ["samler venner", "på sin side", "rod"], ["snakker ikke", "sammen", "lilla"]]), t: "Slik gikk Simon og Frida opp **konflikttrappa** på fire dager. Jo høyere opp, jo vanskeligere er det å gå ned igjen." },
    `### Hva handler det egentlig om?
    Når du vil løse en konflikt, må du først finne ut hva som ligger under. Ofte er det en av disse tre:`,
    { tab: [["Årsak", "Hos Simon og Frida", "Mellom land"], ["**Ulike meninger**", "Skal hemmeligheten avsløres?", "Skal elva brukes til kraft eller fiske?"], ["**En misforståelse**", "Simon trodde at Frida hadde sladret.", "En øvelse med soldater ser ut som et angrep."], ["**For lite av noe**", "(ikke her)", "To land trenger vann fra den samme elva."]], t: "Det kan være flere årsaker på en gang." },
    `### Jeg og du
    «Du har sladret!» er et **du-budskap**. Det er en anklage, og den som blir anklaget, begynner å forsvare seg. Et **jeg-budskap** sier hva *du* har opplevd, hva du føler, og hva du ønsker.`,
    { tab: [["Du-budskap", "Jeg-budskap"], ["Du har sladret!", "Jeg ble lei meg da de i 5A visste det. Vet du hvordan de fikk vite det?"], ["Du skal alltid bestemme!", "Jeg vil gjerne at vi finner ut av det sammen."], ["Du bryr deg ikke om meg!", "Jeg savner å være sammen med deg."]], t: "Samme sak, sagt på to måter." },
    { regel: "**Jeg ble** … (følelsen) **da** … (det som skjedde). **Jeg ønsker** … (det du trenger).", navn: "Lag et jeg-budskap" },
    `### Lars forteller
    «Det var jeg,» sier Lars. «Jeg fortalte om øya til broren min, og han gikk i 5A. Da jeg så hvor uvenner de ble, turte jeg ikke å si det. Så fikk jeg to brev som jeg skulle levere. Jeg ble redd for at det bare skulle bli mer bråk. Jeg la dem i esken med landet vårt, den som skolen skulle sette i kjelleren.»

    «Og tallet på kartet?» spør Risten.

    «Jeg fikk så dårlig samvittighet. Så jeg tegnet nummeret på esken nederst på kartet, med egyptiske tall. Jeg tenkte at noen fikk finne dem en dag.»

    Der er svaret på den første hemmeligheten i kartet. Den ble laget av en tiåring som ikke turte å si unnskyld.`,
    `### Med lov
    Simon spør Frida om klassen kan få høre brevene. Hun bor langt unna, men svaret kommer samme dag: «Ja. Les mitt høyt. Jeg har lurt på det i tjueto år.»`,
    { rad: [{ f: F.kilde("Hei Φ!\nJeg var så sint fordi jeg trodde at du hadde fortalt det. Kanskje det ikke var deg. Jeg skulle ha spurt.\nJeg har ingen å tegne kart med.\nKan vi bli venner igjen?\nHilsen Σ", { slag: "brev", tittel: "Til Φ fra Σ", naar: "juni 2004", tenkt: true }), t: "Fra Simon" }, { f: F.kilde("Hei Σ!\nJeg har IKKE sagt det til noen. Det gjorde vondt at du ikke trodde meg.\nMen jeg sa noe stygt, og det var dumt.\nVi flytter til Bodø på lørdag. Kan vi bli venner igjen før det?\nHilsen Φ", { slag: "brev", tittel: "Til Σ fra Φ", naar: "juni 2004", tenkt: true }), t: "Fra Frida" }], t: "To brev som aldri kom fram." },
    { tenk: "Hva er likt i de to brevene? Hvem av de tre gjorde noe galt?", svar: "Begge spør om de kan bli venner igjen, og begge innrømmer at de selv gjorde noe dumt. Alle tre gjorde noe galt: Simon anklaget uten å vite. Frida sa noe stygt. Lars fortalte hemmeligheten, tidde om det og leverte ikke brevene. Men ingen av dem ville noe vondt." },
    `### Når dere trenger en megler
    En **megler** hjelper to som er uenige. Megleren holder ikke med noen og bestemmer ikke hvem som har rett. Idil og Jakub prøver seg som meglere mellom Simon og Frida på telefonen, tjueto år for sent.`,
    { f: F.flyt(["Hver av dem forteller uten å bli avbrutt", "Megleren gjentar det de sa", "Hva trenger hver av dem?", "De foreslår løsninger selv", "De blir enige om en avtale"], { d: -1 }), t: "Slik arbeider en megler." },
    `De ender med en avtale: Alle tre skal møtes på skolen før jul. Frida får bestemme når den siste hemmeligheten på kartet skal avsløres. Simon får være den som viser den fram. Når begge gir litt og begge får litt, heter det et **kompromiss**.`,
    { visste: "I 1905 ville Norge ut av unionen med Sverige. Begge landene hadde soldater ved grensen, og mange var redde for krig. I stedet møttes de i byen Karlstad og forhandlet i flere uker. Sverige gikk med på å oppløse unionen, og Norge gikk med på å rive festninger ved grensen. Det ble ikke krig. I dag prøver blant andre FN å hjelpe land som er i konflikt, til å snakke sammen.", navn: "Krigen som ikke kom" },
    `### Mobbing er noe annet
    I en konflikt er det to sider som er uenige. Ved **mobbing** blir én person plaget eller holdt utenfor gang på gang, og klarer ikke å stoppe det selv. Det skal ikke megles. De voksne på skolen har plikt til å stoppe det, og det er aldri den som blir plaget, som har skylden. Du kan også ringe Alarmtelefonen for barn og unge på **116 111**. Det er gratis, og de svarer hele døgnet.`,
    { gjor: "Gå sammen tre og tre. To spiller at de er uenige om noe: hvem som skal ha målvaktplassen, hvilken film dere skal se, eller hvem som skal sitte ved vinduet. Den tredje er megler og bruker de fem stegene. Bytt roller. Hva var vanskeligst med å være megler?", navn: "Prøv som megler" }
  ], oppg: [
    { grad: 1, sp: "Gjør om til et jeg-budskap: «Du kommer alltid for sent!»", svar: "For eksempel: «Jeg blir urolig når jeg må vente alene. Jeg ønsker at du sender en melding hvis du blir forsinket.»" },
    { grad: 2, sp: "Ulike meninger, misforståelse eller for lite av noe?\n\na) Tre venner og to billetter.\n\nb) Hedda trodde at prøven var på fredag, men gruppa mente torsdag.\n\nc) Noen vil ha vindmøller på fjellet, andre vil at fjellet skal være som det er.", svar: "a) for lite av noe. b) misforståelse. c) ulike meninger." },
    { grad: 3, sp: "Finn stedet i historien der konflikten lettest kunne ha stoppet. Hva kunne Simon, Frida eller Lars ha gjort?", svar: "For eksempel da guttene i 5A ropte. Simon kunne ha spurt Frida i stedet for å anklage henne. Lars kunne ha sagt at det var han. Frida kunne ha sagt: «Det gjør vondt at du ikke tror meg.»" },
    { grad: 4, sp: "Lars tenkte at det ble minst bråk hvis han ikke leverte brevene. Hva var godt ment, og hva ble følgen? Skriv det han burde ha sagt til de to, med tre setninger.", linjer: 3, svar: "Han ville unngå mer krangel. Følgen ble at begge trodde at den andre ikke brydde seg. For eksempel: «Det var jeg som fortalte det til broren min. Jeg er lei for det. Dere har begge skrevet til hverandre, så les brevene.»" },
    { grad: 5, sp: "Finn en konflikt mellom to land eller to grupper i nyhetene. Hva vil hver side? Hvilken av de tre årsakene passer? Er det noen som megler?", linjer: 5, svar: "Et godt svar gjengir begge sider slik at begge ville ha kjent seg igjen, og sier hvor opplysningene er fra. Mange store konflikter har flere årsaker samtidig." }
  ] },
  /* ---------- 5C ---------- */
  { navn: "Ingen er like", ferd: ["sf5-mangfold"], km: "KM14683 KM14684 KM14690", inn: [
    `På arket i leksikonet står det: *Alle på Sennif er like. De har samme tro, spiser det samme og er enige om alt.*

    «Vi syntes at det hørtes fredelig ut,» sier Simon.

    Klassen lager en liste over hva 5B måtte ha gitt opp for å flytte dit:`,
    { tab: [["Elev", "Dette hadde forsvunnet"], ["Risten", "nordsamisk, kofta og kortene på mobilen med *buorre beaivi*"], ["Jakub", "polsk, og julaften med tolv retter hos babcia"], ["Idil", "somali, id-feiringen og tantene som ler så det høres i hele blokka"], ["Hedda", "norsk tegnspråk, som hun bruker med faren sin"], ["Oskar", "det ene av de to rommene sine, for han bor annenhver uke hos moren og faren"]], t: "Buorre beaivi betyr «god dag» på nordsamisk. Babcia er polsk for bestemor." },
    `**Mangfold** betyr at mennesker er ulike på mange måter: språk, tro, familie, kropp, hvem de blir glad i, og hva de liker. Midt i alt som er ulikt, er én ting likt: Alle er **like mye verdt**. Det heter **likeverd**.

    ### Norge har alltid hatt flere folk
    **Samene** er **urfolk** i Norge. De bodde i store deler av landet lenge før staten satte grensene sine, og de har eget språk, egen kultur og et eget folkevalgt **Sameting**. I tillegg har Norge fem **nasjonale minoriteter**. Det er grupper som har levd her lenge, og som staten har lovet å verne.`,
    { tab: [["Nasjonal minoritet", "Litt om dem"], ["**Kvener (norskfinner)**", "Kom fra områdene ved Bottenvika og slo seg ned i nord. Kvensk er et eget språk."], ["**Skogfinner**", "Kom på 1600-tallet til skogene på Østlandet. De brente skog og sådde rug i asken."], ["**Romanifolket (tatere)**", "Har reist og handlet i Norge i flere hundre år. Språket heter romani."], ["**Rom**", "Kom på 1800-tallet. Mange snakker romanes."], ["**Jøder**", "Har lov til å bo i Norge siden 1851. De har synagoger i Oslo og Trondheim."]], t: "De fem nasjonale minoritetene." },
    { f: F.sektor([["Har innvandret selv", 17.5, "oransje"], ["Født i Norge, begge foreldre har innvandret", 4.2, "gul"], ["Alle andre", 78.3, "bla"]], { d: -1, vis: v => tall(v) + " %" }), t: "Folk i Norge 1. januar 2026. Den største gruppen av innvandrere kommer fra Polen. Kilde: Statistisk sentralbyrå." },
    `### Når staten ville gjøre alle like
    Tanken om at alle burde være like, fantes ikke bare på Sennif. I over hundre år ville den norske staten at samer, kvener og andre skulle bli som de norske. Barn fikk ikke bruke språket sitt på skolen. Dette kalles **fornorsking**.

    «Oldemor sluttet å snakke samisk til barna sine,» forteller Risten. «Hun ville spare dem for det hun selv hadde opplevd. Derfor kunne ikke bestemor språket. Jeg lærer det nå, så bestemor lærer det av meg.»

    I 1997 beklaget kong Harald fornorskingen på vegne av staten da han åpnet Sametinget. I 2024 ba Stortinget samer, kvener og skogfinner om unnskyldning. Romanifolket, jødene og rom har også fått unnskyldninger for urett de ble utsatt for. En unnskyldning gjør ikke det som skjedde, ugjort. Men den sier hvem som gjorde galt.

    ### Rettigheter i dag
    I dag sier loven at samisk og norsk er **likeverdige språk**. En samisk elev har rett til å lære samisk på skolen, uansett hvor i Norge hun eller han bor. Noen får timene på skjerm med en lærer langt unna, slik Risten gjør. Sametinget velges hvert fjerde år av samer som har meldt seg inn i valgmanntallet, og det skal bli spurt når staten bestemmer noe som er viktig for samene.

    De nasjonale minoritetene har rett til å ta vare på og utvikle språket og kulturen sin, og staten skal hjelpe til. I Troms og Finnmark har elever med kvensk bakgrunn rett til å lære kvensk eller finsk på skolen.`,
    `### Høre til og være seg selv
    Alle mennesker har to behov på en gang. Vi vil **høre til**, og vi vil **være oss selv**. I et dårlig fellesskap må du velge. I et godt fellesskap får du begge deler.`,
    { feil: "Å behandle alle rettferdig er å behandle alle helt likt.", rett: "Alle skal ha **like muligheter**, og da trenger folk av og til ulike ting. Sier læreren alt med stemmen, er det likt for alle, men ikke for en som er døv." },
    { eks: "Klassen skal invitere til fest for Simon, Frida og Lars, med alle familiene. Hvordan kan alle bli med?", los: ["**Spør hva som stenger noen ute.** Ikke hvem som er «annerledes», men hva som er i veien.", "**Trappa:** Klasserommet ligger i andre etasje, og Lars bruker rullestol. De flytter festen til biblioteket i første etasje.", "**Språket:** Heddas far er døv. De bestiller tolk i god tid.", "**Maten:** Noen spiser ikke svin, noen er vegetarianere, og én tåler ikke nøtter. De setter lapp på alle fatene.", "**Prisen:** Ingen skal ta med gave eller betale.", "Rommet uten trapp og lappene på fatene er til hjelp for mange flere enn dem de var ment for: besteforeldre, småsøsken i vogn og den som glemte å si fra."] },
    `Når noe er laget slik at flest mulig kan bruke det fra starten, heter det **universell utforming**. Heisen på togstasjonen er også god å ha for den som har barnevogn, koffert eller et brukket bein.

    ### Fordommer
    En **fordom** er en mening om et menneske som bygger på hvilken gruppe det hører til, og ikke på hvem det er. «Gutter liker ikke å lese.» «Gamle folk skjønner ikke data.» Når noen blir behandlet dårligere på grunn av hudfarge, tro, kjønn, funksjonsnedsettelse eller hvem de er glad i, heter det **diskriminering**. Det er forbudt ved lov. Når det handler om hudfarge eller hvor noen kommer fra, kalles det også **rasisme**.

    Et demokrati virker dårlig hvis noen ikke tør å si hva de mener, eller aldri blir spurt. Derfor er likeverd ikke bare snilt. Det er nødvendig.`,
    { tab: [["Hvis du …", "Kan du …"], ["merker at du tror noe om en gruppe", "spørre: Hvor har jeg det fra? Kjenner jeg noen? Er alle slik?"], ["hører noen si noe nedsettende", "si: «Det synes jeg ikke er greit», eller stille deg ved siden av den det gjelder"], ["opplever det selv", "si det til en voksen du stoler på. Du har ikke gjort noe galt."]], t: "Noe vi kan gjøre." },
    { gjor: "Lag en kalender for klassen med dager som betyr noe for noen dere kjenner. Her er en start: 6. februar (samefolkets dag), 8. mars (kvinnedagen), 16. mars (kvenfolkets dag), 17. mai, 3. desember (dagen for funksjonshemmede). Id, påske, hanukka, vesak og divali flytter seg fra år til år. Finn datoene for i år, og spør noen som feirer dem, om hva de gjør.", navn: "Året vårt" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene? Skriv med én setning hver: a) mangfold b) likeverd c) fordom", svar: "For eksempel: a) Mennesker er ulike på mange måter. b) Alle er like mye verdt. c) En mening om noen som bygger på gruppen og ikke på personen." },
    { grad: 2, sp: "Hva kan stenge noen ute fra en skoletur i fjellet? Finn tre ting, og foreslå hva dere kan gjøre med hver av dem.", svar: "For eksempel: Noen mangler gode sko (låne utstyr). Noen kan ikke gå så langt (velge en vei der alle kan komme fram, eller møtes på hytta). Turen koster penger (gjøre den gratis). Noen tåler ikke maten (spørre på forhånd)." },
    { grad: 3, sp: "Bruk sektordiagrammet. Er det flest eller færrest i Norge som har innvandret selv? Omtrent hvor mange av 100 er det?", svar: "Færrest. Omtrent 17–18 av 100 har innvandret selv." },
    { grad: 4, sp: "Hva er forskjellen på *å være like* og *å være like mye verdt*? Forklar det for en i 2. klasse, og bruk et eksempel.", linjer: 3, svar: "For eksempel: Du og søsteren din er ikke like. Du liker fotball, og hun liker å tegne. Men foreldrene deres er like glade i dere begge, og dere skal begge få hjelp når dere trenger det. Dere er like mye verdt." },
    { grad: 5, sp: "«Hvis alle på Sennif virkelig var enige om alt, måtte noen ha tvunget dem.» Er du enig? Begrunn svaret, og bruk noe du har lært om fornorskingen.", linjer: 4, svar: "Mange vil si ja: Mennesker tenker ulikt, så når alle sier det samme, tør kanskje ikke noen å si noe annet. Under fornorskingen ble folk presset til å slutte med språket sitt, og utenfra kunne det se ut som om de ville det selv. Noen kan svare at små grupper kan være enige av fri vilje om mange ting." }
  ] },
  /* ---------- 5D ---------- */
  { navn: "Bildet som forsvant ut", ferd: ["sf5-nett"], km: "KM14693 KM14687", inn: [
    `Oskar er så stolt av saken at han ikke klarer å holde den for seg selv. Han tar et bilde av klassen foran kartet og legger det i klassechatten på skolens nettbrett. *Vi fant en hemmelig øy!* skriver han.

    Der kunne det ha stoppet. Men Oskar viser det også til fetteren sin, som er 17.`,
    { f: F.flyt(["Oskar deler bildet i klassechatten", "Fetteren får det og legger det ut", "«Skole finner HEMMELIG ØY!»", "4000 ukjente har sett det", "Noen lager falske bilder fra øya", "En falsk side selger billetter dit"], { d: -1 }), t: "Fem dager i november. Ingen av leddene kan tas tilbake." },
    `Mandag morgen er Idil helt stille. Hun er med på bildet. Hun hadde holdt hendene foran ansiktet, og Oskar tok det likevel.

    «Jeg ville ikke,» sier hun. Mer sier hun ikke, og det trenger hun heller ikke.

    ### Spør først
    Bildet av deg er ditt. I **åndsverkloven** står det at man må ha lov av den som er på bildet, før man deler det med andre. For barn må også foreldrene si ja. Et ja skal være frivillig. Det kalles **samtykke**. Det gjelder bare det dere har avtalt, og man kan ombestemme seg.`,
    { regel: "Spør *før* du deler. Bare et tydelig ja er et ja. Stillhet, «vet ikke» og hender foran ansiktet er nei.", navn: "Bilder av andre" },
    `### Bildet forteller mer enn du tror
    Alt vi legger igjen på nettet, kalles **digitale spor**. Se på bildet en gang til, med detektivens øyne.`,
    { f: V.foto(), t: "Fire ting Oskar ikke tenkte på." },
    { tenk: "Hva kan en fremmed finne ut om elevene i 5B av dette bildet? Bruk tallene 1 til 4.", svar: "1: når klassen har svømming, altså når og hvor de er. 2: hvilken skole de går på. 3: hvilket idrettslag en av dem er med i. 4: at minst én av dem ikke ville være med på bildet." },
    `Retten til å bestemme over opplysninger om seg selv heter **personvern**.

    ### Er det ekte?
    Onsdag dukker det opp et bilde av havna i Ekki, med røde hus og en fiskebåt. Det ser helt ekte ut. Det er laget med **kunstig intelligens (KI)**.

    «Men øya finnes jo ikke!» sier Hedda. «Det har vi ti bevis på.»

    Det er nettopp poenget. Et bilde alene er ikke noe bevis lenger. Du kan se etter rare fingre og skilt med tullebokstaver, men programmene blir bedre. Det sikreste er detektivens spørsmål fra kapittel 2: Hvem har laget det? Når? Hvorfor? Hva sier andre kilder?`,
    { eks: "Fakta, mening eller noe som skal tjene penger? Her er tre setninger fra uka da Sennif ble kjent.", los: ["«På 61° nord, 15° vest er havet omtrent 2000 meter dypt.» Det kan måles og sjekkes. Det er **fakta**.", "«Det er flaut at læreren holdt det hemmelig.» Det kan ikke måles. Det er en **mening**, og andre kan mene noe annet.", "«Opplev Sennif i dag, bare 299 kroner!» Den vil at du skal betale. Det er **reklame**, og her er det svindel.", "I en avis skal nyheter, meninger og reklame være merket, så du ser forskjell. På nettet er alt ofte blandet."] },
    `### Billetter til en øy som ikke finnes
    Fredag får Jakubs onkel denne:`,
    { f: F.chat([["Sennif-ferga", "Bare 4 plasser igjen til Sennif!"], ["Sennif-ferga", "Betal 299 kr innen 10 minutter, så er plassen din"], ["Sennif-ferga", "Skriv kortnummer og koden fra banken her"]]), t: "Laget for øving." },
    { tab: [["Tegn på svindel", "Hvorfor lurere gjør det"], ["Det haster!", "Den som har det travelt, rekker ikke å tenke."], ["Det er for godt til å være sant.", "Du blir ivrig og glemmer å sjekke."], ["De ber om passord, kode eller kortnummer.", "Det er det de egentlig vil ha. Banken spør aldri om slikt i en melding."], ["De sier: «Ikke si det til noen.»", "En voksen ville ha gjennomskuet dem."]], t: "Ser du ett av disse tegnene: Stopp, og spør en voksen." },
    { visste: "Et godt passord er langt. En hel setning med ord som ikke hører sammen, er både sterk og lett å huske, for eksempel *fire grønne sokker spiser fjell*. (Finn på din egen, ikke bruk den som står i ei bok.) Bruk ulike passord på ulike steder, og gi dem bare til foreldrene dine.", navn: "Setningen som låser" },
    `### Oskar rydder opp
    Oskar kan ikke hente bildet tilbake fra 4000 mennesker. Men han kan gjøre noe. Han sier unnskyld til Idil uten å forklare hvorfor det egentlig ikke var så farlig. Han ber fetteren slette det. Sammen med Simon skriver han til siden som viste det, og der blir det fjernet.

    «Jeg syntes at det var *vår* historie,» sier han.

    «Det er det,» sier Idil. «Men ansiktet er mitt.»

    ### En god venn på skjerm
    Det er mennesker bak alle navnene i en chat. Skriv bare det du kunne ha sagt til noen rett i ansiktet. Blir noen ledd av eller holdt utenfor en gruppe, betyr det mye at én sier fra. Skriv «det der var ikke greit», eller send en vennlig melding til den det gjelder.

    Mange apper har aldersgrense. I desember 2026 foreslo regjeringen en lov om at ingen skal bruke sosiale medier før det året de fyller 16. Stortinget skal bestemme om det blir slik.

    ### Når noe er ekkelt
    Noen ganger opplever barn at noen skriver ekle ting, ber om bilder eller truer med å dele noe. **Det er aldri din feil**, heller ikke om du har svart, sendt noe eller gjort noe du ikke hadde lov til. Den som plager eller lurer deg, har skylden. Gjør dette:

    - Ikke svar mer. Ta et skjermbilde av det som er skrevet, så du har et bevis.
    - Fortell det til en voksen du stoler på.
    - Er det ingen du vil si det til, kan du ringe **116 111**. De er vant til å høre slikt.
    - **slettmeg.no** gir råd om hvordan man får fjernet bilder og kontoer.`
  ], oppg: [
    { grad: 1, sp: "Hva bør du gjøre først? «Du har tatt et kjempefint bilde av lagkameratene dine i garderobegangen og vil dele det.»", svar: "Spørre alle som er på bildet, om det er greit. Sier én nei, deler du det ikke. (I selve garderoben skal det aldri tas bilder.)" },
    { grad: 2, sp: "Fakta, mening eller reklame?\n\na) Island har varme kilder.\n\nb) Island er det fineste landet i Europa.\n\nc) Bestill turen til Island i dag, og få frokost på kjøpet!", svar: "a) fakta. b) mening. c) reklame." },
    { grad: 3, sp: "Finn tre tegn på svindel i meldingen fra Sennif-ferga.", svar: "Det haster (10 minutter). Det er få plasser igjen. De ber om kortnummer og kode fra banken. I tillegg finnes ikke øya!" },
    { grad: 4, sp: "Oskar ga Idil en unnskyldning «uten å forklare hvorfor det egentlig ikke var så farlig». Hvorfor er det viktig? Skriv en god og en dårlig unnskyldning.", linjer: 3, svar: "Når du forklarer bort det du gjorde, føler ikke den andre at du har forstått. God: «Jeg delte bildet uten å spørre. Det var galt, og jeg er lei for det. Jeg skal få det fjernet.» Dårlig: «Unnskyld hvis du ble sur, men alle andre syntes det var greit.»" },
    { grad: 5, sp: "Lag fem regler for klassechatten deres. Hver regel skal være kort, mulig å følge og ha en grunn. Hva skal skje hvis noen bryter dem?", linjer: 5, svar: "For eksempel: «Spør før du deler bilde av noen, for ansiktet er deres eget.» «Ingen meldinger etter kl. 20, for folk skal få fred.» Følgen bør passe til det som er gjort, for eksempel å slette, si unnskyld og ta en prat." }
  ] },
  /* ---------- 5E ---------- */
  { navn: "Skal kartet bli hengende?", ferd: ["sf5-drofte"], antall: [1, 1, 0, 0, 1], km: "KM14682 KM14693 KM14696", inn: [
    `Rektor har fått med seg hele saken. Hun kommer inn i 5B med et tilbud fra en butikk. «Vi har råd til et nytt europakart,» sier hun. «Det gamle er gammelt, det har feil grenser, og noen har tegnet på det. Skal vi kaste det? Skriv til meg hva dere mener.»

    Klassen er delt på midten.

    ### Drøfte er å se fra flere sider
    Å **drøfte** er ikke å krangle, og det er ikke å vinne. Du ser på saken fra flere sider før du bestemmer deg. Det du trenger, er **argumenter**. Et argument er en grunn.`,
    { tab: [["Bare en mening", "En mening med argument"], ["Kartet må bort!", "Kartet må bort, fordi yngre elever kan tro at Jugoslavia fortsatt finnes."], ["Det må få henge!", "Det må få henge, for vi har lært mer av feilene enn av noe riktig kart."]], t: "Se etter ordene *fordi*, *for* og *derfor*." },
    { f: V.vekt(["vi lærer kritikk", "skolens historie", "sparer penger"], ["feil grenser", "øya kan lure", "det er slitt"], "Bli hengende", "Tas ned"), t: "Argumentene som 5B fant. Er alle like tunge?" },
    `Noen argumenter veier mer enn andre. «Det er slitt» er sant, men det er ikke så viktig. «Yngre elever kan lære noe feil» er tyngre. Når du drøfter, velger du de tyngste, også fra den siden du er uenig med.`,
    { regel: "1. Hva er saken?\n2. Et argument **for**, med grunn.\n3. Et argument **mot**, med grunn.\n4. Hva mener *du*, og hvorfor veier det tyngst?", navn: "Slik bygger du teksten" },
    { les: "Til rektor", av: "Fra Hedda i 5B (diktet)", tekst: `Saken er om det gamle europakartet i 5B skal kastes.

    Et argument for å ta det ned er at grensene er gamle. En som går i 1. klasse, kan tro at Jugoslavia er et land i dag. Jeg skjønner at det er dumt når noe på en skole er feil.

    På den andre siden har vi lært veldig mye av nettopp feilene. Vi fant ut når kartet ble trykt, og vi lærte å spørre hvem som har laget det vi ser på. Det hadde vi ikke gjort med et nytt kart.

    Jeg mener at kartet bør få henge, men med et skilt der det står hvor gammelt det er. Ved siden av bør det henge et nytt. Da kan ingen bli lurt, og alle kan lete etter det som er forskjellig.` },
    { tenk: "Finn de fire delene (saken, for, mot, mening) i brevet til Hedda. Hvor viser hun at hun forstår dem som er uenige?", svar: "Saken er i første avsnitt. Argumentet for å ta det ned er i andre avsnitt, og argumentet mot er i tredje. Meningen står i siste avsnitt. Hun viser forståelse med «Jeg skjønner at det er dumt når noe på en skole er feil»." },
    `Hedda bruker noen små ord som gjør at tankene henger sammen. Finn dem i brevet, og bruk dem når du skriver selv.`,
    { tab: [["Når du vil …", "kan du skrive"], ["gi en grunn", "fordi, for, derfor"], ["vise den andre siden", "på den andre siden, derimot, noen vil si at"], ["vise at du forstår", "jeg skjønner at, det er sant at"], ["si hva du mener", "jeg mener at, etter min mening"]], t: "Ord som binder tanker sammen." },
    { feil: "Skriver jeg et argument for den andre siden, ødelegger jeg for min egen mening.", rett: "Det er omvendt. Når du viser at du har forstått de andre, stoler de mer på deg. Og du har et svar klart når de sier det." },
    `Legg merke til at Hedda ikke valgte ja eller nei. Hun fant en **tredje løsning** som tok vare på det viktigste fra begge sider. Det går ikke alltid, men det er alltid verdt å lete.

    Rektor leser alle brevene. Hun sier ja til skiltet og det nye kartet. «Men teksten på skiltet må dere finne på selv,» sier hun. «Og den må være sann.»`,
    { snakk: "Velg en sak som gjelder klassen deres: Skal alle ha leksefri i desember? Skal man få velge plass selv? Del klassen i to, uansett hva dere mener. Den ene halvdelen finner argumenter for, den andre mot. Bytt side etter fem minutter. Har noen ombestemt seg?", navn: "Bytt side" }
  ], oppg: [
    { grad: 1, sp: "Er det et argument eller bare en mening?\n\na) Lekser er teit.\n\nb) Vi bør ha lengre friminutt, for da rekker vi å spise ferdig.\n\nc) Hund er best.\n\nd) Vi bør gå til skolen, fordi det blir mindre biltrafikk.", svar: "a) bare mening. b) argument. c) bare mening. d) argument." },
    { grad: 3, sp: "Skriv et argument **for** og et argument **mot**: Skolen skal samle inn alle telefoner om morgenen.", linjer: 3, bred: true, svar: "For: Da får alle fred til å jobbe, og ingen blir tatt bilde av i smug. Mot: Noen trenger telefonen, for eksempel til å måle blodsukkeret, og man lærer ikke å la den ligge når man aldri får prøve." },
    { grad: 4, sp: "En i klassen sier: «Alle vet at gamle kart er verdiløse.» Hvorfor er ikke dette et godt argument? Gjør det bedre.", bred: true, svar: "«Alle vet» er ikke en grunn, og det stemmer ikke. Bedre: «Gamle kart passer dårlig til å lære dagens grenser, fordi flere land har blitt delt siden de ble trykt.»" },
    { grad: 5, sp: "Skriv til rektor på skolen din om en sak du bryr deg om. Bruk de fire delene, vis at du forstår dem som er uenige, og prøv å finne en tredje løsning slik Hedda gjorde.", linjer: 8, bred: true, svar: "Sjekk teksten din: Står saken i den første setningen? Har du minst ett argument for og ett mot, med *fordi* eller *for*? Har du brukt *på den andre siden* eller *jeg skjønner at*? Står det til slutt hva du mener, og hvorfor det veier tyngst?" }
  ] }
  ],
  sam: [
    "**Lover** vedtas av Stortinget og gjelder for alle. **Regler** gjelder på ett sted. **Normer** er det folk forventer.",
    "Straff skal passe til det som er gjort, lovene skal være åpne, og alle er like for loven.",
    "Konflikter kommer ofte av **ulike meninger**, **misforståelser** eller **for lite av noe**.",
    "Bruk **jeg-budskap**. En **megler** hjelper, men bestemmer ikke. **Mobbing** er ikke en konflikt: Da skal voksne stoppe det.",
    "**Mangfold** er at vi er ulike. **Likeverd** er at alle er like mye verdt. Spør hva som stenger noen ute.",
    "Spør før du deler bilde av andre. **Hastverk** er et tegn på svindel. Skjer det noe ekkelt, er det **aldri din feil**. Ring **116 111**.",
    "Å **drøfte** er å se en sak fra flere sider. Et **argument** er en grunn.",
    "Saken så langt: Lars tegnet 124 på kartet. Brevene er lest. En konvolutt er lukket, og én hemmelighet er igjen."
  ],
  samf: V.tavle({ bevis: 10, naar: "2004", sub: "MMIV, og Simon var ti år", hvem: ["Simon", "Frida", "Lars"], svar: ["Lars tegnet dette", "Simon, Frida, Lars", "2004"], lapp: "Igjen: én konvolutt og én hemmelighet" })
}
]];
}
