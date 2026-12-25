/* Norsk VG2, kapittel 11: nynorsk (s12-nynorsk-boying, s12-nynorsk-stil, s12-omskrive). Se merknaden øverst i norsk-12.js. */
{
const { SV12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, nn, p12, r12, c12, t12, ark12, boks12, merk12, lag12, funn12, vers12, trakt12, merket12 } = BOKER["norsk-12"].v;

/* Verbgruppene: et valg i to steg */
const verb12 = ark12(640, 290, r12(200, 10, 240, 48, SV12, 8) + t12(320, 40, "Hva skjer i fortid?", { s: 19, f: "#fff", v: 700 }) +
  [["Endelsen -a", "kasta", "a-verb", "eg kastar", 30, BLA12], ["-te, -de eller -dde", "tenkte, bygde, budde", "e-verb og kortverb", "eg tenkjer, eg bur", 230, OKER12], ["Ingen endelse", "skreiv, fann", "sterkt verb", "eg skriv, eg finn", 430, ROD12]].map(([a, b, c, d, x, f]) => p12(`M320 58V78H${x + 90}V96`, "none", f, 3) + r12(x, 96, 180, 78, f, 8) + t12(x + 90, 126, a, { s: 17.5, f: "#fff", v: 700 }) + t12(x + 90, 154, b, { s: 17, f: "#fff" }) + p12(`M${x + 90} 174v22`, "none", f, 3) + t12(x + 90, 222, c, { s: 18.5, v: 700 }) + t12(x + 90, 250, d, { s: 17.5 })).join("") + t12(320, 282, "Nederst: presens. Sterke verb står oftest uten -r.", { s: 17 }), "Verbgrupper på nynorsk. Endelsen -a i fortid gir a-verb, eg kastar. Endelsen -te, -de eller -dde gir e-verb og kortverb. Ingen endelse gir sterkt verb, eg skriv.", 600);

/* Hylla med ord: tung setning blir lett */
const vekt12 = ark12(640, 190, [["TUNGT", "Det vart føreteke ei undersøking av brevet av læraren.", 14, 590, GRA12], ["LETTARE", "Læraren føretok ei undersøking av brevet.", 72, 450, OKER12], ["LETT", "Læraren undersøkte brevet.", 130, 300, GRO12]].map(([a, b, y, w, f]) => r12(20, y, w, 46, f, 6) + t12(34, y + 19, a, { s: 14.5, f: "#fff", a: "start", v: 700 }) + t12(34, y + 38, b, { s: 17.5, f: "#fff", a: "start" })).join(""), "Tre versjoner av samme setning. Den tunge har ni ord, den lette har tre.", 600);

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Skriven, skrive, skrivne", f: lag12(11), laer: ["å bøye verb, substantiv og partisipp på nynorsk", "å skrive nynorsk som høres ut som nynorsk", "å skrive om en tekst fra bokmål i fire runder", "å lese og tolke eldre nynorske dikt"],
  inn: [`I kapittel 10 leste du om hvordan nynorsk ble til. Nå skal du skrive det. Kapitlet er laget først og fremst for deg som har nynorsk som sidemål. Har du nynorsk som hovedmål, kan du bruke tabellene som en kontroll og skrive oppgavene i 11C den andre veien.

Du kan mer enn du tror. Du har lest nynorsk i mange år, og det meste av ordforrådet er felles. Det som skiller en god nynorsktekst fra en halvgod, er som regel to ting: *verbene* og *setningene*. Derfor begynner vi der.`,
    { f: funn12(11, "«Symra»", [["Trykt", "1863"], ["Av", "Ivar Aasen, men navnet hans sto ikke i boka"], ["Språk", "landsmål"], ["Innhold", "viser til kjente melodier"], ["Veien hit", "Visene ble sunget. Den mest kjente, «Millom Bakkar og Berg», synges ennå."]]) }],
  del: [
    { navn: "Verbene bestemmer", ferd: ["s12-nynorsk-boying"], km: "KM14220 KM14221", inn: [
      `Hver setning har minst ett verb. Er verbene riktige, er mye gjort. Nynorsk har to hovedtyper: *svake* verb, som får en endelse i fortid, og *sterke* verb, som skifter vokal i stedet.`,
      { f: verb12 },
      { tab: [["", "Presens", "Preteritum", "Etter *har*"], ["**A-verb:** kaste", "kast**ar**", "kast**a**", "kast**a**"], ["**E-verb:** tenkje", "tenkj**er**", "tenk**te**", "tenk**t**"], ["**Kortverb:** bu", "bu**r**", "bu**dde**", "bu**dd** eller bu**tt**"], ["**Sterkt:** skrive", "skriv", "skreiv", "skriv**e**"], ["**Sterkt:** bere", "ber", "bar", "bor**e**"]] },
      `### Slik finner du gruppa

Spør hva verbet heter i fortid i en dialekt du kjenner, eller på bokmål. Heter det *kastet* eller *kasta* på bokmål, er det nesten alltid et a-verb på nynorsk: *hopper, hoppet* blir *hoppar, hoppa*. Heter det *tenkte* eller *bygde*, er det et e-verb. Skifter det vokal uten endelse, som *skrive, skrev*, er det sterkt.

Noen verb lurer deg. *Lese* er svakt for mange på bokmål (*leste*), men sterkt på nynorsk: *eg les, eg las, eg har lese*. *Spørje* har egen bøying: *eg spør, eg spurde, eg har spurt*. Slå opp på ordbokene.no når du er i tvil. Det tar femten sekunder, og du slipper å gjette i en hel tekst.`,
      { tab: [["Infinitiv", "Presens", "Preteritum", "Etter *har*"], ["bite", "bit", "beit", "bite"], ["bryte", "bryt", "braut", "brote"], ["drikke", "drikk", "drakk", "drukke"], ["finne", "finn", "fann", "funne"], ["gje", "gjev", "gav", "gjeve"], ["kome", "kjem", "kom", "kome"], ["sjå", "ser", "såg", "sett"], ["ta", "tek", "tok", "teke"]], t: "Åtte sterke verb du trenger i en tolkning. Flere har valgfrie former, som gir og gitt." },
      `Se nedover kolonnene. Verbene går i mønstre: *bite, beit* ligner på *skrive, skreiv* og *gripe, greip*. Kan du ett, kan du halve gjengen. Mønstrene er gamle. Egil Skallagrimsson (kapittel 2) bøyde også verbene sine med vokalskifte, og norrønt *bíta, beit* har knapt flyttet seg på tusen år. Når noen sier at nynorsk er vanskelig fordi det har så mange sterke verb, kan du svare at det er bokmål som har kvittet seg med dem, og at engelsk fortsatt har *drink, drank, drunk*.

### I en ekte tekst

I en litterær artikkel skriver du stort sett i presens. Da er det de sterke verbene som avslører deg, for de skal stå uten *-r*. Les dette avsnittet, og legg merke til hvert verb:

*Collett **skriv** om ei kvinne som ikkje **får** velje sjølv. Ho **lèt** oss høyre tankane hennar, og vi **ser** at mora **veit** meir enn ho **seier**. Når eg **les** romanen i dag, **legg** eg merke til kor lite som **blir** sagt høgt.*

*Får*, *veit* og *seier* er med for å vise at det finnes egne tilfeller. *Få* og *sjå* er sterke, men får -r fordi stammen slutter på vokal. *Seie* har *seier*, mens *leggje* har *legg*. Slike ord er vanlige, og derfor lærer du dem fort hvis du faktisk leser nynorsk.`,
      { regel: `- Sterke verb har ingen -r i presens når stammen slutter på konsonant: *eg skriv, du les, ho kjem, vi syng*.
- A-verb har -ar i presens og -a i fortid: *eg ventar, eg venta, eg har venta*.
- Etter *har* og *hadde* er verbet likt uansett subjekt: *ho har skrive, dei har skrive*.`, navn: "Tre regler som dekker det meste" },
      `### Partisippet retter seg etter subjektet

På bokmål heter det *boka er skrevet* og *brevene er skrevet*. Formen er den samme. På nynorsk retter partisippet av sterke verb seg etter subjektet når det står etter *vere, bli* eller *verte*. Slik var det i norrønt også (kapittel 2), og nynorsk har tatt vare på det:`,
      { tab: [["Kjønn og tall", "Eksempel", "Endelse"], ["Hankjønn", "Romanen er skriv**en** i Bergen.", "-en"], ["Hunkjønn", "Boka er skriv**en** i Bergen.", "-en"], ["Intetkjønn", "Brevet er skriv**e** i Bergen.", "-e"], ["Flertall", "Breva er skriv**ne** i Bergen.", "-ne"]], t: "Etter vere, bli og verte. Etter har: ho har skrive boka." },
      `For *svake* verb er samsvaret valgfritt etter disse verbene: *Døra er stengd* og *Døra er stengt* er begge riktige. Velg én måte og hold deg til den.

### Ting har kjønn, også når du ikke nevner dem

På bokmål sier du *den* om en bok. På nynorsk er det vanlig å bruke *han* om hankjønnsord og *ho* om hunkjønnsord: *Romanen er lang, men **han** er god. Boka er tynn, men **ho** er tung å lese.* Intetkjønn er *det*: *Diktet er kort, men det blir verande i hovudet.* Dette er kanskje det tydeligste tegnet på at skribenten kan nynorsk, og det fleste glemmer det.`,
      { feil: `«Eg skriver at brevet er skrevet av Collett, og at den er lang.»`, rett: `*Eg skriv at brevet er skrive av Collett, og at det er langt.* Sterkt verb uten -r, intetkjønn på -e, og *det* om brevet.` }
    ], oppg: [
      { grad: 2, sp: `Sett verbene i presens: a) Ho (*skrive*) dikt. b) Dei (*vente*) på bussen. c) Han (*lese*) avisa. d) Vi (*tru*) på deg.`, svar: `a) skriv b) ventar c) les d) trur` },
      { grad: 3, sp: `Forklar forskjellen på *Dei har skrive breva* og *Breva er skrivne*.`, svar: `Etter «har» er formen fast: skrive. Etter «er» retter partisippet seg etter subjektet. «Breva» er flertall, og da blir det «skrivne».` },
      { grad: 5, sp: `Lag en huskelapp på nynorsk (en halv side) om verb til en medelev som starter på null. Den skal ha tre regler, ett eksempel til hver og én felle du selv har gått i.`, svar: `En god huskelapp prioriterer: ingen -r i presens av sterke verb, -ar og -a i a-verb, og samsvar etter «er». Fella kan være «les» og «las», eller at man skriver «den» om boka. Sjekk alle formene i ordboka før du deler lappen.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Skriv som et menneske snakker", ferd: ["s12-nynorsk-stil"], km: "KM14221 KM14223", inn: [
      `En tekst kan ha hver eneste form riktig og likevel virke som bokmål i nynorske klær. Se på denne setningen:

*Det vart føreteke ei undersøking av brevet av læraren.*

Ingenting er grammatisk galt. Men ingen har noen gang sagt den høyt, og det er poenget. Nynorsk er bygd på talemål, og god nynorsk ligger nær det en person kunne ha sagt.`,
      { f: vekt12, t: "Samme innhold hver gang. Verbet gjør jobben når det slipper til." },
      `### Fire grep

**Finn verbet.** Ord på *-ing* gjemmer ofte et verb. *Undersøking* blir *undersøkte*, *skildring* blir *skildrar*. Spør: Hvem gjør hva?

**Skriv aktivt.** *Boka vart lesen av mange* blir *Mange las boka*. Passiv er lov når du ikke vet hvem som gjorde det, men la den ikke bli en vane.

**Bruk «til» i stedet for genitiv-s.** *Kommunens planar* blir *planane til kommunen*, og *forfattarens stil* blir *stilen til forfattaren*. Ved personnavn går *Ibsens drama* fint, og *drama av Ibsen* går like fint.

**Velg nynorske ord.** Mange ord på *-het* og *-else* har egne slektninger på nynorsk. Noen av dem er vakrere enn dem de erstatter.`,
      { tab: [["Bokmål", "Nynorsk", "Bokmål", "Nynorsk"], ["kjærlighet", "kjærleik", "forskjell", "skilnad"], ["frihet", "fridom", "mulighet", "høve"], ["ensomhet", "einsemd", "erfaring", "røynsle"], ["følelse", "kjensle", "beskrive", "skildre"], ["bevegelse", "rørsle", "anbefale", "tilrå"], ["virkelighet", "røyndom", "spørsmål", "spørsmål"]] },
      `Den siste raden er tatt med for å berolige deg. De fleste ordene er like. Når du ikke finner et nynorsk ord, trenger du heller ikke lete lenge: Skriv om setningen med et verb. I stedet for *Hennar einsemd var stor* kan du skrive *Ho kjende seg åleine*.

### Rytme og rekkefølge

God nynorsk tåler korte setninger. Mange er vant til å tro at en fagtekst må ha lange setninger for å virke smart, og så blir hver tanke pakket inn i tre leddsetninger. Prøv heller å la én setning gjøre én ting. *Collett skriv om eit ekteskap. Ingen har spurt brura.* Punktumet sier noe som et *fordi* ville ha forklart i hjel.

Plasseringen av eieord hjelper også. *Boka mi* og *mora hennar* er den vanlige rekkefølgen i nynorsk, slik den er i de fleste dialekter. *Mi bok* og *hennar mor* er lov, men da får eieren trykk: *Det er **mi** bok, ikkje di.* Skriver du *hennar mor* hele veien uten at noen krangler om moren, høres teksten oversatt ut.

### Når blir det for mye?

Nynorsk har også en grøft på den andre siden. Skriver du *sjølvstende, røyndom, medvit* og *rørsle* i samme setning, høres teksten ut som en minnetale. Ord som *problem, analyse* og *retorisk* er like gode på nynorsk som på bokmål. Bruk de særpregede ordene der de sier noe presist, og de vanlige ordene ellers.

Her er samme innhold skrevet tre ganger. Ingen av dem har formfeil.`,
      { eks: `Hvilken versjon er best nynorsk?`, los: [
        `**Tung:** *Forfattarens skildring av einsemda til hovudpersonen er prega av ei sterk bruk av gjentakingar.*`,
        `**Overpynta:** *I røynda syner diktaren oss med medvit kor åleinekjensla veks seg stor i hugen til hovudpersonen gjennom tilbakevendande ordelag.*`,
        `**God:** *Hovudpersonen er einsam, og forfattaren lèt oss merke det ved å gjenta dei same orda.*`,
        `Den siste har to tydelige subjekter og tre verb som gjør noe: *er, lèt, merke*. Fagordet er borte, men tanken er der. I en fagartikkel kan du legge til ordet: *Denne gjentakinga gjer einsemda tydeleg.*`] },
      `### Les høyt

Det beste verktøyet koster ingenting. Les teksten høyt, og merk av hver gang du snubler. Der du snubler, er setningen som regel for lang, for full av substantiver, eller begge deler. Har du en dialekt som ligner nynorsk, spør du deg: Ville jeg ha sagt det slik? Har du ikke det, spør du: Kunne *noen* ha sagt det slik?

Vil du trene øret, er det best å lese. Ti minutter nynorsk om dagen, i en avis eller en roman, lærer deg mer om rytme enn en liste over ord. Velg noe du er interessert i. Sport går utmerket.`
    ], oppg: [
      { grad: 2, sp: `Gjør setningen lettere: *Det vart gjort ein observasjon av fuglane av elevane.*`, svar: `Elevane observerte fuglane. Eller: Elevane såg på fuglane.` },
      { grad: 3, sp: `Skriv om uten genitiv-s og uten passiv: *Teaterets framsyning vart sett av tusen menneske.*`, svar: `Tusen menneske såg framsyninga til teateret.` },
      { grad: 4, sp: `Skriv et avsnitt på 80 ord der du med vilje skriver overpyntet nynorsk om en tur på butikken. Skriv det så om til god nynorsk. Forklar hva du endret.`, svar: `Den første versjonen kan ha mange sjeldne ord, substantiv på -ing og lange setninger. Den andre bør ha korte setninger, tydelige personer og verb som *gjekk, kjøpte, gløymde*. Forklaringen bør si at de særpregede ordene ikke er feil, men at de trenger en grunn for å stå der.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Fire runder", ferd: ["s12-omskrive"], km: "KM14221 KM14220", inn: [
      `Når du skriver om fra bokmål til nynorsk, må du passe på småord, verb, substantiv, adjektiv og setningsbygning. Tenker du på alt samtidig, glemmer du noe. Del derfor jobben i runder, og se etter bare én ting om gangen.`,
      { f: kjede12("Én ting om gangen", [["1 Småord", "eg, ikkje,|kva, frå", BLA12], ["2 Verb", "sterkt|eller svakt?", OKER12], ["3 Substantiv", "kjønn og|flertall", GRO12], ["4 Adjektiv", "-leg, -are|og samsvar", LIL12]]) },
      `Rekkefølgen er ikke tilfeldig. Småordene er mange og lette, og når de er på plass, ser teksten nynorsk ut. Verbene krever mest. Substantivene kan du slå opp ett for ett. Til slutt leser du hele teksten høyt med øret fra 11B, for en setning kan være riktig i alle fire runder og fortsatt trenge et bedre verb.`,
      { eks: `Skriv om: *Hun visste ikke hvem som hadde skrevet brevene, men de var vanskelige å lese.*`, los: [
        `**Runde 1, småord:** *Ho* visste *ikkje kven* som hadde skrevet brevene, men *dei* var vanskelige å lese.`,
        `**Runde 2, verb:** Ho *visste* ikkje kven som hadde *skrive* brevene. *Visste* er likt. *Skrive* er sterkt, og etter *hadde* er formen fast.`,
        `**Runde 3, substantiv:** *Brev* er intetkjønn. Bestemt flertall er *breva*.`,
        `**Runde 4, adjektiv:** *Vanskelige* blir *vanskelege*.`,
        `**Ferdig:** *Ho visste ikkje kven som hadde skrive breva, men dei var vanskelege å lese.*`] },
      `Legg merke til at runde 1 og 2 endret mest, og at to ord ikke ble endret i det hele tatt fordi de er like. Det er vanlig. Mange ord er de samme på begge målformer, og oppgaven er å finne de andre.

### Småordene du møter hele tiden`,
      { tab: [["Bokmål", "Nynorsk", "Bokmål", "Nynorsk"], ["hva, hvem", "kva, kven", "fra", "frå"], ["hvor, hvordan", "kvar, korleis", "noe, noen", "noko, nokon"], ["hvorfor", "kvifor", "mye, mer", "mykje, meir"], ["bare", "berre", "selv", "sjølv"], ["hvis", "dersom, viss", "etter hvert", "etter kvart"], ["de, dem", "dei", "flere", "fleire"]] },
      `*Hvor* har to nynorske former, og her går mange i fella. Gjelder det sted, heter det *kvar*: *Kvar er boka?* Gjelder det grad, heter det *kor*: *Kor langt er det?* Flere dialekter bruker *kor* om begge, og det er også tillatt, men skillet gjør teksten tydeligere.

### Substantivene i ett blikk`,
      { tab: [["Kjønn", "Én", "Flere", "Alle"], ["Hankjønn", "ein gut, guten", "gutar", "gutane"], ["Hunkjønn", "ei bok, boka", "bøker", "bøkene"], ["Hunkjønn på -ing", "ei meining, meininga", "meiningar", "meiningane"], ["Intetkjønn", "eit brev, brevet", "brev", "breva"]], t: "Hovedregelen er -ar og -ane i hankjønn, og -er og -ene i hunkjønn." },
      `Det finnes unntak, for eksempel *ein ven, vener* og *ei elv, elver* eller *elvar*. Da hjelper ordboka. Bruker du ei form på *-ane* i alle hankjønnsord, treffer du likevel langt oftere enn du bommer.

### Når setningen må snus

Noen ganger holder det ikke å bytte ord. *Beslutningen om nedleggelse ble tatt av styret* blir korrekt nynorsk hvis du bytter form for form: *Avgjerda om nedlegging vart teken av styret*. Men den blir ikke god før du snur den: *Styret bestemte seg for å leggje ned skulen*. Samtidig får leseren vite hva som faktisk ble lagt ned. Omskriving avslører uklare setninger. Derfor kan du bruke nynorsk som en kontroll også når du skal levere på bokmål.

### Bruk hjelpemidlene riktig

En oversettelsestjeneste kan gi deg et utkast på sekunder. Problemet er at den ofte lager tekst som er *nesten* riktig, og at den ikke forteller hvor den er usikker. Vanlige feil er *den* om boka, blanding av former og setninger som er bokmål i rekkefølgen. Skal du bruke et slikt utkast i egen øving, må du kunne reglene godt nok til å rette det. På en prøve i sidemål er det dine egne kunnskaper som blir vurdert, så følg reglene læreren gir om hvilke hjelpemidler som er lov.

Velg også *ett* sett av valgfrie former. Du kan skrive *vi* eller *me*, *vart* eller *blei*, *å kaste* eller *å kasta*. Alt er riktig, men ikke hulter til bulter i samme tekst.`,
      { gjor: `Skriv om et avsnitt på 60–80 ord fra en tekst du selv har levert på bokmål. Bruk de fire rundene, og merk hver runde med sin farge. Bytt så med en medelev og let etter én ting hver: den ene ser bare på verb, den andre bare på substantiv.`, navn: "Fire runder på din egen tekst" }
    ], oppg: [
      { grad: 2, sp: `Skriv om til nynorsk: *Jeg har aldri lest noe av henne før.*`, svar: `Eg har aldri lese noko av henne før. (*Ho* er også tillatt som objektsform: *av ho*.)` },
      { grad: 3, sp: `Finn og rett fire feil: *Ho skriver at guttane gikk heim, og at bøkerne var tunge å bere.*`, svar: `«skriver» skal være «skriv», «guttane» skal være «gutane», «gikk» skal være «gjekk», og «bøkerne» skal være «bøkene». Ferdig: *Ho skriv at gutane gjekk heim, og at bøkene var tunge å bere.*` },
      { grad: 4, sp: `Skriv om avsnittet til nynorsk: *Aasen reiste gjennom landet for å samle ord. Han møtte mennesker som aldri hadde sett sitt eget språk på papir. Noen lo av spørsmålene hans, men de svarte.*`, svar: `For eksempel: *Aasen reiste gjennom landet for å samle ord. Han møtte menneske som aldri hadde sett språket sitt på papir. Nokre lo av spørsmåla hans, men dei svara.* Legg merke til «språket sitt» i stedet for «sitt eget språk».` },
      { grad: 5, sp: `Skriv en omtale på nynorsk (200–250 ord) av en tekst fra denne boka. Du skal bruke minst fire sterke verb, vise til teksten med riktig pronomen (*han, ho* eller *det*) og ha minst ett partisipp med samsvar.`, svar: `Et godt svar kan begynne slik: *Komedien om Jeppe er skriven i 1722, men han er framleis morosam. Holberg lèt bonden vakne i senga til baronen.* Sterke verb: vere, la, liggje, drikke, skrive. Kontroller at samme form er brukt gjennom hele teksten, for eksempel bare «vi» eller bare «me».` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "To dikt og eit heilt svar", ferd: [], km: "KM14219 KM14216", inn: [
      nn(`Dette delkapitlet er skrive på nynorsk. Du øver medan du les.

Aasmund Olavsson Vinje (1818–1870) voks opp på ein husmannsplass i Telemark og var ein av dei første som tok i bruk landsmålet. Han skreiv dikt, reisebrev og avisa *Dølen*, der han var både redaktør og nesten einaste medarbeidar. Medan Aasen bygde språket, prøvde Vinje kva det tolte. Han skreiv om politikk, filosofi og dårleg mat med det same målet.

I diktet under er det eit bær som talar.`),
      { les: "Tyteberet", av: "Aasmund Olavsson Vinje, her etter «Skrifter i Utval», 1897", dikt: true, tekst: nn(`Tyteberet uppaa Tuva
voks utav ei liti Von.
Skogen med si grøne Huva
fostrar mang ein raudleitt Son.

Eingong seint um Hausten lagde
liten Svein til Ber-Skogs ut:
»Raudt eg lyser,« Beret sagde,
»kom aat meg, du Vesle-Gut.

»Her ifraa du maa meg taka;
mogjet Ber er utan Ro.
Mal meg sundt, at du kann smaka
Svaledrykken av mit Blod!

»Mognar du, so vil du beda
just den sama Bøn som eg.
Mogjen Mann det mest maa gleda,
burt for Folk at gjeva seg.«`) },
      { tab: [["I diktet", "No", "Tyder"], ["raudleitt", "raudleitt", "med raud farge, raudkinna"], ["mogjet", "moge", "modent"], ["Mal meg sundt", "mal meg sund", "knus meg"], ["Svaledrykken", "svaledrykken", "den kalde, friske drikken"], ["burt … at gjeva seg", "å gje seg bort", "å gje seg sjølv til andre"]] },
      nn(`### Kva seier bæret?

Dei to første strofene liknar ei barnevise. Eit lite bær veks på ei tue, og ein liten gut går i skogen. Besjelinga (kapittel 9) er venleg, og bæret *lyser*. Så kjem vendinga. Bæret bed om å bli knust. *Mal meg sundt* er harde ord etter ei så mild opning, og *Blod* gjer dei hardare. I den siste strofa vender bæret seg til guten med ein spådom: Når du blir vaksen, vil du be om det same.

Slik blir diktet ei tyding av kva det vil seie å bli vaksen. Den som er mogen, held ikkje på seg sjølv. Han gjev seg bort. Lesaren kan vere usamd. Er det verkeleg det beste ein mann kan gjere, å la seg knuse for andre? Bæret har ikkje så mange val.`),
      { les: "Når det er moge", av: "Mønstersvar, skrive for boka", tekst: nn(`Kva gjer eit menneske vakse? I «Tyteberet» svarer Aasmund Olavsson Vinje gjennom eit bær. Diktet viser at det å mognast er å gje seg bort, men biletet han vel, gjer svaret meir urovekkjande enn det ser ut til.

I dei to første strofene er tonen lys. Bæret veks «utav ei liti Von», og skogen har «si grøne Huva», som om han var ei omsorgsfull bestemor. Vinje bruker besjeling, og fordi rima er enkle og takten jamn, kjem lesaren lett inn i diktet. Det liknar ei vise for barn.

I tredje strofe snur det. Bæret bed guten om å «mal[e] meg sundt», slik at han kan smake «Svaledrykken av mit Blod». Ordet *blod* er sant om eit raudt bær og skremmande om ein person. Her blir besjelinga alvorleg. Vi har venta at bæret skulle bli plukka, men ikkje at det skulle be om det.

Den siste strofa forklarer kvifor. «Mognar du, so vil du beda / just den sama Bøn som eg.» Bæret er ikkje eit offer. Det har nådd målet sitt. Etter mi tolking peikar biletet mot eit ideal i samtida til Vinje: Den vaksne skulle leve for noko større enn seg sjølv, for familien, bygda eller landet.

I dag kan ein innvende at eit menneske ikkje er eit bær. Den som alltid gjev seg bort, har til slutt ingenting att. Kanskje er det difor diktet framleis verkar: Det seier noko vakkert med eit bilete som ikkje heilt lèt oss vere rolege.

**Kjelde**

Aasmund Olavsson Vinje: «Tyteberet». I *Skrifter i Utval*, 1897.`) },
      nn(`### Sjå på språket i svaret

Skribenten bruker sterke verb rett (*veks, bed, snur, kjem*) og skriv *han* om skogen. Setningane er korte der poenget kjem: *I tredje strofe snur det.* Det finst berre éin passiv, *bli plukka*, og der er han rett, for det er bæret som er viktig. Svaret er òg ein liten fagartikkel med tese, belegg og avrunding, slik du lærte i kapittel 7.`),
      { f: merket12([["*Kva gjer eit menneske vakse?*", "spørsmål", GRA12], ["*Det å mognast er å gje seg bort, men biletet … gjer svaret meir urovekkjande.*", "tese", ROD12], ["*Ordet blod er sant om eit raudt bær og skremmande om ein person.*", "analyse", BLA12], ["*Etter mi tolking peikar biletet mot eit ideal i samtida.*", "tolking", GRO12], ["*Den som alltid gjev seg bort, har til slutt ingenting att.*", "drøfting", LIL12]]), t: "Fem setningar frå svaret og kva dei gjer." }
    ], oppg: [
      { grad: 2, sp: `Kva skjer mellom strofe 2 og strofe 3 i «Tyteberet»? Svar på nynorsk med to setningar.`, svar: `For eksempel: *Tonen skiftar frå mild til alvorleg. Bæret inviterer først guten til seg, og så bed det om å bli knust.*` },
      { grad: 3, sp: `Skriv første strofe av «Tyteberet» om til moderne nynorsk. Du treng ikkje halde på rima.`, svar: `For eksempel: *Tytebæret på tua / voks ut av ei lita von. / Skogen med si grøne huve / fostrar mang ein raudleitt son.*` },
      { grad: 4, sp: `Skribenten meiner at diktet er «meir urovekkjande enn det ser ut til». Skriv eit avsnitt på nynorsk der du forsvarer det motsette synet: at diktet er trøystande.`, svar: `Eit godt avsnitt kan vise til at bæret *vil* bli plukka, at det «lyser», og at bøna er noko guten òg skal få kjenne. Da er det å gje seg bort ikkje eit tap, men ei meining. Belegg kan vere «Von» i opninga og «gleda» i slutten.` },
      { grad: 5, sp: `Skriv ein kort fagartikkel på nynorsk (400 ord) der du samanliknar «Tyteberet» med eit anna dikt i boka. Vel eitt samanlikningspunkt, og gå fram punkt for punkt.`, svar: `Gode val er «Til min Gyldenlak» eller andre dikt av Wergeland der naturen talar, eller diktet «Til våren» i kapittel 9. Samanlikningspunktet kan vere kven som talar, korleis naturen blir brukt, eller synet på døden. Tesen bør seie kva samanlikninga viser, og ikkje berre at dikta er like og ulike.` }
    ] },
    { navn: "Test deg selv: ei vise og ei melding", ferd: [], km: "KM14219 KM14221", inn: [
      `Den første teksten er tre strofer fra visa «Livet» i *Symra*. Den andre er skrevet for boka.`,
      { les: "Tekst A: Fra «Livet»", av: "Ivar Aasen, «Symra», 1863", dikt: true, tekst: nn(`Strenge Dagar maa koma paa,
men etter koma dei milde.
Den største Hugnad me stundom faa,
der minst me vona vilde.

Lauvet fell um Hausten av,
um Vaaren atter det spretter.
Dauden herjar um Land og Hav,
men Livet kjem altid etter.

Stormen sopar i Skogom hardt,
so Tre og Kvister brotna;
men grøne Kvister vil renna snart
av Rotom til deim, som rotna.`) },
      { les: "Tekst B: Utan lyd", av: "Skrive for boka", tekst: nn(`Ho har ikkje skrive på tre veker. Så kjem det eit bilete av ein stubbe.

Eg stirer på det. Det er ein heilt vanleg stubbe, grå og flat, og bak han står det ei søppelkasse. Eg skriv «Fint?», og stryk det. Eg skriv «Kvar er du», og stryk det òg.

Så ser eg det. Nedst på stubben, på sida der det er skugge, stikk det ut noko grønt. Det er ikkje større enn ein negl.

Eg veit ikkje kva eg skal svare på slikt. Eg går ut og finn det næraste treet eg kan sjå. Det står ved busshaldeplassen og har mista alle blada. Eg tek eit bilete av det og sender det til ho.

Det går fire minutt.

«Gi det litt tid», skriv ho.`) },
      { f: kjede12("Tre strofer, samme bevegelse", [["Strofe 1", "strenge dagar|→ milde", GRA12], ["Strofe 2", "hausten|→ våren", OKER12], ["Strofe 3", "stormen|→ grøne kvister", GRO12]]), t: "Hver strofe går fra tap til håp. Bildene blir mer og mer konkrete." },
      `### Se på tekstene

Tekst A er skrevet i en fast form. Hver strofe har fire linjer med rim, og de to siste linjene svarer på de to første. *Hugnad* er glede, *spretter* betyr at lauvet springer ut, og *brotna* er å brekke. Endelsen *-om* i *Skogom* og *Rotom* er en gammel dativ, en kasusform du kjenner fra norrønt (kapittel 2). Aasen tok den med fordi den fortsatt fantes i mange dialekter. I dag er den borte fra skriftspråket.

Visa trøster ved å si at livet følger en regel. Etter vinter kommer vår. Legg merke til hvor sikker stemmen er: *altid*. Ingen i visa er syk eller navngitt, og ingen spør om noe. Trøsten gjelder alle.

Tekst B har samme bilde, men ingen regel. Vi får vite at en venn eller kjæreste har vært stille i tre uker. Vi får ikke vite hvorfor. Jeg-personen vet ikke hva hun skal svare, stryker to meldinger og går ut og leter etter et tre. Trøsten ligger i handlingen og i replikken til slutt, som både kan handle om treet og om noe helt annet.

### Hvordan sammenligne dem?

Tittelen *Livet* gjør krav på å gjelde alle. Tittelen *Utan lyd* gjør det motsatte. Det kan bli en tese: *Begge tekstene bruker et tre til å snakke om håp, men mens visa er sikker på at det kommer, må personene i novella lete etter det.* Punktene du kan sammenligne, er bildet av treet, stemmen (allvitende eller usikker) og hvem trøsten er rettet mot.

Du bør også nevne at formen har med bruken å gjøre. En vise skal synges av mange sammen, og da må den kunne sies av alle. En kort novelle leses oftest av én.

### Kontroller språket ditt til slutt

Skriver du svaret på nynorsk, går du over fem ting før du leverer:

- **Sterke verb:** ingen *-r* i presens (*visa syng*, *treet står*)
- **Pronomen:** *ho* om visa, *det* om diktet og treet, *han* om stubben
- **Samsvar:** *visa er skriven*, *diktet er skrive*, *strofene er skrivne*
- **Flertall:** *bilete, bileta* og *strofer, strofene*
- **Én stil:** samme valg av *vi/me* og *vart/blei* hele veien

Tekst B bruker *han* om stubben. Så du det da du leste? I så fall begynner det å sitte.

Bruk ikke mer enn fem minutter på denne kontrollen, og gjør den til slutt. Mens du skriver, skal du tenke på innholdet. En tekst med gode tanker og to verbfeil er bedre enn en feilfri tekst som ikke sier noe.`
    ], oppg: [
      { grad: 1, sp: `Finn tre sterke verb i presens i tekst B.`, svar: `For eksempel *kjem, skriv, stryk, ser, står, går, finn, tek, stikk* og *veit*. (*Veit* har egen bøying, men heller ikke det får -r.)` },
      { grad: 2, sp: `Hva betyr replikken *Gi det litt tid*? Gi to tolkninger og belegg for hver.`, svar: `Bokstavelig: Treet har mistet bladene, men de kommer igjen, slik det grønne skuddet på stubben viser. Overført: Hun trenger tid før alt er som før mellom dem, eller før hun har det bra. Belegg er de tre ukene uten melding. Teksten åpner for begge.` },
      { grad: 3, sp: `Rett teksten: *Visa er skrevet i 1863. Aasen skriver at livet kommer tilbake etter døden, og jeg synes det er en fin tanke. Den er lett å synge.* Skriv på nynorsk.`, svar: `*Visa er skriven i 1863. Aasen skriv at livet kjem tilbake etter døden, og eg synest det er ein fin tanke. Ho er lett å syngje.* (*Syng* og *å synge* er også mulig skrivemåte.) «Ho» viser til visa.` },
      { grad: 4, sp: `Tolk tittelen *Utan lyd*. Skriv 120–150 ord på nynorsk.`, svar: `Tittelen kan vise til stilla i tre veker, til bileta som ikkje seier noko, og til at det grøne skotet veks utan at nokon høyrer det. Han kan òg vise til mobilen. Eit godt svar viser til minst to av desse og seier kva dei har til felles: Det viktige skjer utan at nokon seier det høgt.` },
      { grad: 5, sp: `Skriv en fagartikkel på nynorsk eller bokmål (500–600 ord) der du sammenligner tekst A og tekst B. Ta med minst ett språklig trekk fra 1863 og forklar det.`, svar: `En god artikkel har en tese om trøst eller håp, bruker punktene bilde, stemme og mottaker, og siterer fra begge tekstene. Språktrekket kan være dativ på *-om*, stor forbokstav i substantiv (*Hausten, Lauvet*) eller former som *koma* og *faa*. Forklaringen bør si hva trekket viser om tida, for eksempel at stor bokstav var vanlig i dansk og norsk skrift da.` }
    ] }
  ],
  sam: ["Sterke verb har ingen endelse i presens: eg skriv, du les.", "Etter vere, bli og verte retter partisippet av sterke verb seg etter subjektet: boka er skriven, brevet er skrive, breva er skrivne.", "God nynorsk stil har verb framfor substantiv, aktiv framfor passiv og setninger noen kunne ha sagt.", "Skriv om i fire runder: småord, verb, substantiv og adjektiv. Les høyt til slutt.", "Valgfrie former er riktige, men velg ett sett og hold deg til det."],
  samf: kjede12("Fra bokmål til god nynorsk", [["Småord", "eg, ikkje,|kva", BLA12], ["Verb", "skriv,|ventar", OKER12], ["Substantiv", "gutane,|breva", GRO12], ["Adjektiv", "vanskeleg", LIL12], ["Øret", "les høyt", ROD12]])
}]]);
}
