/* Mat og helse 6, kapittel 3 «Vinduet mot gata» (torsdag 10. september 2026). Rammen, folkene, datoene og sporene står øverst i mathelse-6.js.
   Vitnene er funnet på: Magnor (71) handlet i bakeriet hver lørdag, og Solvår (46, altså 16 i 1996) var ekstrahjelp i butikken. Begge har lovet å ikke røpe svaret. Spor: han sluttet å plystre, og han står ute på alle bildene fra 1996. */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, klipp, tavle, rad, O, HAND } = BOKER["mathelse-6"].v;
// Tre bilder fra 1996: samme hus, samme mann på fortauet, men vinduet forandrer seg
const bilde96 = (x, tekst, varer, v) => G(x, 8, 1, R(3, 4, 196, 232, "#00000022", 3, 0) + R(0, 0, 196, 232, "#fffdf6", 3, 2, "#b9ad92") + klipp(`<rect x="12" y="12" width="172" height="172"/>`, flate(12, 12, 172, 172, ["#e9dcc0", "#cdbb95"]) + R(22, 26, 112, 18, "#5b4a3a", 2, 1.6) + TX(78, 40, "HJØRNEBAKERIET", { s: 11, f: "#f3e6c8" }) + R(24, 56, 104, 78, "#5b4a3a", 2, 2) + R(30, 62, 92, 66, "#f3e6c8", 1, 1.6) + strek("M30 96H122", "#8a765a", 3) + varer.map((f, i) => `<g style="filter:sepia(.55) saturate(.8)">${inn(f, 32 + (i % 3) * 30, i < 3 ? 65 : 98, 29, 29)}</g>`).join("") + P("M12 158H184V184H12Z", "#a99a7c", 0)
  + G(156, 98, .92, P("M-19 88C-22 34 -14 22 0 22C14 22 22 34 19 88Z", "#fbf8ee", 2) + P("M-10 34H10V84H-10Z", "#ece4cf", 1.4) + E(0, 5, 11, 13, "#e2c39c", 2) + P("M-12 -4C-20 -16 -10 -26 0 -24C10 -26 20 -16 12 -4Z", "#fbf8ee", 2) + strek("M-4 11q4 3 8 0", S, 1.4) + `<circle cx="-4" cy="3" r="1.300" fill="${S}"/><circle cx="4" cy="3" r="1.300" fill="${S}"/>`) + R(12, 12, 172, 172, "none", 0, 1.6)) + TX(98, 214, tekst, { ...HAND, s: 21 }), v);
const bilder96 = () => { const m = (...l) => l.map(n => F.mat(n)), r = (...l) => l.map(n => F.rett(n)); return fig(640, 256, bilde96(4, "Mars 1996", [F.mat("grovbrod"), F.mat("loff"), F.mat("rundstykke"), F.rett("boller"), F.mat("grovbrod"), F.mat("loff")], -1.5) + bilde96(222, "Juni 1996", [F.mat("grovbrod"), F.mat("rundstykke"), F.mat("egg"), F.mat("mandel"), F.rett("boller"), F.mat("mandel")], 1) + bilde96(440, "September 1996", [F.mat("mandel"), F.mat("egg"), F.mat("potet"), F.mat("mandel"), F.mat("potet"), F.mat("egg")], -1), "Tre gamle fotografier av bakeriet. Bakeren står på fortauet på alle tre. I mars er vinduet fullt av brød, i september av mandelkaker, egg og poteter.", 640); };
// Vinduet klassen planlegger: sett forfra, med høyder, farger og luft
const vinduet = () => fig(640, 330, flate(0, 0, 640, 330, ["#fff3d6", "#fbe0ab"], 12) + R(30, 236, 580, 16, "#8a5a34", 3, 2.6) + R(60, 176, 150, 60, "#b67a48", 3, 2.4) + R(250, 116, 140, 120, "#b67a48", 3, 2.4) + R(430, 176, 150, 60, "#b67a48", 3, 2.4) + inn(F.mat("grovbrod"), 262, 10, 116, 116) + inn(F.rett("hveteboller"), 66, 76, 138, 110) + inn(F.rett("muffins"), 438, 76, 134, 110)
  + inn(F.mat("tyttebaer"), 212, 186, 50, 50) + inn(F.mat("eple"), 392, 186, 48, 48) + strek("M320 300V262", "#d8432a", 3) + TX(320, 321, "det høyeste i midten", { s: 16 }) + strek("M228 290V244", "#d8432a", 3) + TX(132, 304, "noe rødt som lyser opp", { s: 16 }) + strek("M412 290L404 244", "#d8432a", 3) + TX(508, 304, "luft mellom fatene", { s: 16 }) + R(2, 2, 636, 326, "none", 12, 3), "Et butikkvindu med tre fat i ulik høyde. Det høyeste står i midten, og det er luft mellom fatene.", 600);

(BOKER["mathelse-6"].mer = BOKER["mathelse-6"].mer || []).push(() => [
/* ================= 3 VINDUET MOT GATA ================= */
{ navn: "Vinduet mot gata", laer: ["forklare hvorfor vi liker ulik mat", "gjøre en rettferdig smaksprøve", "beskrive smak med presise ord uten å si at maten er ekkel", "legge opp mat med farger, høyde og ulik tekstur"],
  inn: [
    `Torsdag 10. september er det folk på fortauet. Det har spredd seg at det er lys i bakeriet igjen. En mann med stokk banker på ruta.

– Lager dere kokosmakroner? roper han. – De var verdt å gå over fjellet for!

Han heter Magnor, er 71 og handlet her hver lørdag. Bak ham står Solvår. Hun var 16 år i 1996 og hadde helgejobb i butikken.

– Jeg vet hvorfor det ble stengt, sier hun. – Men det får dere ikke av meg.

– Får vi spørre om andre ting? sier Rima.

Det får de. Og Solvår har med seg tre bilder.`,
    { f: bilder96(), stor: true, t: "Tre bilder fra det siste året. Se på vinduet, og se på bakeren." },
    `– Jobben var det beste han visste, forteller Solvår. – Han sto opp halv fire og plystret mens han bakte. Du hørte det helt ut i bakgården. Men det siste året plystret han ikke.

– Var han lei? spør Vanja. Hun peker på bokstaven D på tavla.

– Lei? Han sa det var verdens fineste jobb. Det sa han den siste uka også.`,
    { tenk: "Skriv ned to ting du legger merke til på bildene, og én ting Solvår fortalte som ikke passer med teori D.", linjer: 3, svar: "Bakeren står ute på alle bildene. Det blir mindre brød og flere kaker uten mel i vinduet utover året. Solvår sier at han elsket jobben også den siste uka, så han var neppe lei." }
  ],
  del: [
  { navn: "Ti tusen smaksløker", ferd: ["mh6-liker"], km: "KM13627", antall: [1, 2, 1, 1, 1], inn: [
    `Hva skal de selge? Frøydis lar klassen smake på åtte ting og stemme. Etterpå ligger det 24 stemmer på bordet, og ingen er enige. Oliven får fem femmere og ti enere. Hvordan kan den samme oliven være både best og verst?

### Tunga er bare begynnelsen

Du har rundt **10 000 smaksløker**. De fleste sitter på tunga, noen i ganen og svelget. I hver av dem er det celler som kjenner **søtt, surt, salt, bittert** og **umami**. Alle deler av tunga kan kjenne alle fem. Det gamle kartet, med søtt på tuppen og bittert bakerst, bygger på en misforståelse.`,
    { f: F.bilde("smaksloker", { navn: true }), stor: true, t: "En smaksløk har celler for alle de fem grunnsmakene." },
    `Så hvorfor smaker jordbær av jordbær, når tunga bare kan si «søtt og litt surt»? Fordi resten er **lukt**. Når du tygger, stiger duften opp i nesa bakfra. Tunga gir fem beskjeder. Nesa kan skille mellom tusenvis av lukter.`,
    { gjor: "**Du trenger:** små biter av eple, pære og rå potet, og én å jobbe sammen med. Sjekk allergi først.\n\n1. Den som smaker, lukker øynene og holder for nesa.\n2. Gi en bit om gangen, i tilfeldig rekkefølge. Gjett hva det er.\n3. Slipp nesa mens biten fortsatt er i munnen. Hva skjer?\n\n**Se etter:** Med nesa igjen er bitene forbausende like, for de er sprø og litt søte alle sammen. Når du slipper, kommer smaken på et øyeblikk.\n\n**Prøv også:** Hvorfor smaker maten så lite når du er forkjølet?", navn: "Forsøk: nesa først" },
    `### Det hjernen legger til

**Forventning.** Farger du eplesaft rød, sier mange at den smaker av bær. Hjernen har bestemt seg før glasset når munnen.

**Følelse.** Sterkt er ikke en smak. Chili virker på nervene som kjenner *varme*, og mynte på dem som kjenner *kulde*. Derfor hjelper melk mot chili: Stoffet som brenner, løser seg i fett og ikke i vann. Fettet og proteinene i melken tar det med seg. Vann skyller det bare rundt.

**Minner.** Lukt og minner henger tett sammen. For Magnor smaker kokos av lørdag. For Yosef er det nybrent kaffe, slik bestemoren gjør det når familien samles.

**Kroppen du er født med.** Noen kjenner bitre stoffer mye sterkere enn andre. For dem *er* brokkoli bitrere. De overdriver ikke.

### Du kan lære å like

De fleste må smake på noe nytt mange ganger før de liker det, ofte **åtte til ti ganger** eller mer. Små biter teller. Du trenger ikke å bli glad i alt, men det du ikke liker som elleveåring, kan være favoritten din når du er femten.

En allergi er noe helt annet. Den som er allergisk mot melk, kan ikke øve seg til å tåle den.`,
    { regel: "Si hva **du** kjenner, ikke hva maten *er*. «Den er bitter for meg» er sant. «Den er ekkel» sier ingenting om maten, og det sårer den som har laget den, eller som er glad i den.", navn: "Smak med respekt" },
    { tab: [["I stedet for", "Kan du si"], ["Æsj", "Den er surere enn jeg er vant til"], ["Kjedelig", "Mild. Jeg savner litt salt"], ["Rar", "Seig utenpå og myk inni"], ["Digg", "Sprø skorpe, og en smak av brunt smør"]], t: "Ord som hjelper kokken." },
    `### En rettferdig smaksprøve

Skal klassen finne ut hvilken hummus som er best, må de teste hummusen, ikke pakka. Da gjør de en **blindtest**:

1. Spør om noen har allergi.
2. Gjør i stand like store og like varme prøver. Merk dem med A, B og C.
3. La ingen se hva som er hva.
4. Alle skriver svaret sitt *før* noen sier noe høyt.
5. Drikk vann mellom hver prøve.
6. Tell opp, og snakk om det dere ser.`,
    { tab: [["", "Hummus A", "Hummus B", "Hummus C"], ["Salt, 1–5", "", "", ""], ["Surt, 1–5", "", "", ""], ["Glatt eller grov?", "", "", ""], ["Ett ord", "", "", ""], ["Plass, 1–3", "", "", ""]], t: "Skjemaet til smakspanelet. Tegn det av, og fyll det ut hver for dere." },
    O({ tittel: "Hummus til smakspanelet", porsjoner: 8, tid: "15 min", bilde: F.rett("hummus"), ting: [[2, "", "bokser kikerter (400 g i hver)"], [1, "ss", "tahini (sesampasta)"], [0.5, "", "sitron, saften"], [2, "", "fedd hvitløk"], [1, "dl", "rapsolje eller olivenolje"], [0.5, "ts", "malt spisskummen"], [0.5, "ts", "salt"], "Til å dyppe", ["", "", "staver av gulrot, paprika, agurk og kålrot"]], utstyr: ["dørslag", "bolle", "stavmikser", "sitronpresse", "liten skål til smaksprøver"], steg: ["Hell kikertene i dørslaget over en bolle, og ta vare på 1 dl av vannet. Skyll kikertene.", "Ha alt unntatt vannet i bollen, og kjør det glatt med stavmikser.", "Er det for tykt? Ha i litt av vannet, en spiseskje om gangen.", "Del hummusen i tre skåler: A er som den er. B får 1 ts sitronsaft til. C får 1 krm salt til.", "Skjær grønnsaksstaver, og la alle smake med ny stav i hver skål."], tips: "Sesam er et allergen. Uten tahini blir det en kikertkrem, og med litt mer olje er den nesten like god. Holder 3–4 dager i kjøleskap." }),
    `Forskjellen mellom A og B er *én teskje* sitronsaft. Likevel kjenner de fleste den. Det er slik kokker finner fram til en oppskrift: De forandrer én ting om gangen.

### Surt mot søtt

Smaker virker på hverandre. Sukker demper det sure, salt demper det bitre, og syre gjør fet mat friskere. Den gamle, norske agurksalaten er en hel øvelse i balanse.`,
    O({ tittel: "Agurksalat", porsjoner: 6, tid: "15 min + 1 time", voksen: "med kniven", bilde: F.mat("agurk", { b: 130 }), ting: [[1, "", "slangeagurk"], [1, "dl", "eddik (7 %)"], [2, "dl", "vann"], [3, "ss", "sukker"], [0.5, "ts", "salt"], [1, "krm", "pepper"], [1, "ss", "hakket persille"]], utstyr: ["skjærefjøl", "ostehøvel eller skarp kniv", "bolle med lokk", "to teskjeer"], steg: ["Høvle eller skjær agurken i så tynne skiver at du nesten ser gjennom dem.", "Rør eddik, vann, sukker, salt og pepper til sukkeret er løst.", "**Smak.** Er det for surt, har du i litt mer sukker. Er det bare søtt, mangler det syre.", "Hell laken over agurken. Den skal stå i kjøleskapet i minst en time.", "Rør inn persillen rett før servering."], tips: "Passer til fisk, kylling og smørbrød. Bruk aldri eddikessens: Den er så sterk at den etser." }),
    { snakk: "Fortell om en rett du ikke likte før, men liker nå. Hva var det som forandret seg: maten, måten den ble laget på, eller du?" }
  ], oppg: [
    { grad: 1, sp: "Hva er de fem grunnsmakene? Skriv én matvare til hver.", linjer: 3, svar: "For eksempel: søtt (honning), surt (sitron), salt (spekeskinke), bittert (grapefrukt) og umami (parmesan)." },
    { grad: 3, sp: "Hvorfor blir forsøket med eple, pære og potet mindre rettferdig hvis den som smaker, ser bitene?", svar: "Da vet hjernen svaret på forhånd, og forventningen påvirker det de kjenner. Vi tester øynene i stedet for munnen." },
    { grad: 4, sp: "Åtte elever ga hummusene poeng for hvor gode de var. A: 3, 4, 3, 5, 3, 4, 2, 4. B: 5, 5, 4, 1, 5, 4, 5, 1. a) Regn ut gjennomsnittet for hver. b) Hva forteller tallene som gjennomsnittet ikke viser?", linjer: 3, svar: "a) A: 28 : 8 = 3,5. B: 30 : 8 = 3,75. b) Nesten alle synes A er midt på treet. B er en favoritt for seks av dem, men to liker den ikke i det hele tatt." },
    { grad: 5, sp: "Velg en matvare du ikke liker så godt. Skriv en beskrivelse av den på fire setninger, der du bruker smak, lukt og tekstur. En som elsker den, skal kunne lese teksten uten å bli lei seg.", linjer: 6, svar: "Et godt svar bruker presise ord (salt, bitter, seig, kremet, røykt), sier «jeg kjenner» eller «for meg», og dømmer verken maten eller dem som liker den." }
  ] },
  { navn: "Maten i vinduet", ferd: ["mh6-anretning"], km: "KM13634", antall: [1, 1, 2, 1, 2], inn: [
    `– Folk går forbi på sju sekunder, sier Solvår. – På den tida skal vinduet få dem til å snu.

Hun lærte det av bakeren. Han kunne bruke en hel time på å flytte tre fat.

Å legge opp mat pent kalles **anretning**. Det handler ikke om å pynte seg. Vi begynner å smake med øynene, og en tallerken som ser frisk ut, smaker faktisk friskere for den som spiser.`,
    { f: F.bilde("anretning", { navn: true }), stor: true, t: "Samme mat, samme mengde." },
    `### Fem grep som alltid virker

**Farge.** Prøv å få til minst **tre farger**. Mange farger betyr ofte også flere ulike næringsstoffer. Grønnsaker som kokes for lenge, blir grå, så kok dem kort.

**Tekstur.** Tekstur er hvordan maten kjennes i munnen. Ha minst to **motsetninger** på tallerkenen: noe sprøtt til det kremete, noe saftig til det tørre. En helt glatt suppe våkner når du drysser ristede frø eller krutonger på.`,
    { f: F.bilde("tekstur", { navn: true, maks: 370 }), t: "Seks slags teksturer." },
    `**Høyde.** Len fisken mot potetene, eller stable salaten i en liten topp. En flat tallerken ser tom ut, selv om det er like mye på den.

**Luft.** Fyll ikke tallerkenen helt ut. La kanten være ren, og tørk av søl med litt fuktig kjøkkenpapir.

**Saus på riktig sted.** Legg sausen *under* eller *ved siden av* det som er sprøtt. Oppå blir det mykt på to minutter.

### Pynt som kan spises

Garnityr er det som legges på til slutt: persille, sitron, ristede frø, en skive reddik. To regler: Det skal kunne **spises**, og det skal **smake av noe som passer**. Dryss fra omtrent 20 centimeters høyde, så sprer det seg jevnt i stedet for å lande i en haug.`,
    { tab: [["Retten", "Farge til", "Motsetning"], ["Linsesuppe", "grønn persille", "sprø krutonger"], ["Fiskekaker og potetmos", "revet gulrot, agurksalat", "rått og sprøtt"], ["Havregrøt", "røde bær", "ristede nøtter eller frø"], ["Pasta med tomatsaus", "basilikum", "ristede brødsmuler"], ["Kikertgryte", "koriander, sitronbåt", "sprø løk"]], t: "Små ting som gjør mye." },
    { eks: "Middagen er kjøttkaker, brun saus og poteter. Alt er brunt og mykt. Hvordan kan du gjøre tallerkenen bedre uten å bytte retten?", los: ["**Farge:** Grønne erter, oransje gulrøtter og røde tyttebær gir tre nye farger.", "**Tekstur:** Kok gulrøttene kort, så de fortsatt har litt motstand.", "**Høyde:** Len to kjøttkaker mot potetene i stedet for å legge alt på rekke.", "**Saus:** Hell den mellom potetene og kjøttkakene, ikke over alt. Sett resten i ei mugge.", "Tørk kanten. Det tar ett minutt til sammen."], navn: "Eksempel: den brune tallerkenen" },
    `### Kaldt kjøkken

Smørbrød er den beste øvelsen som finnes. Alt er kaldt, ingenting haster, og du ser med en gang hva som virker. I kafeer kalles dette *kaldt kjøkken*.`,
    O({ tittel: "Smørbrød i tre høyder", porsjoner: 4, tid: "30 min", voksen: "med kniven og ved eggekokingen", bilde: F.rett("brodskiver"), ting: [[4, "", "skiver Hjørnebrød eller rugbrød"], [4, "", "egg"], [4, "", "salatblader"], [0.25, "", "agurk"], [4, "", "reddiker"], [4, "ss", "yoghurt naturell eller rømme"], [1, "ts", "sennep"], [1, "klype", "salt"], ["", "", "karse eller gressløk på toppen"]], utstyr: ["liten kjele", "skjærefjøl", "grønnsakskniv", "teskje", "bolle"], steg: ["Kok eggene i 9 minutter fra vannet koker. Kjøl dem i kaldt vann, og skrell dem.", "Skjær agurk og reddik i tynne skiver, og eggene i båter.", "Rør yoghurt, sennep og salt. Smak.", "**Lag 1:** Legg salatbladet på brødet, litt utenfor kanten. Det holder også brødet tørt.", "**Lag 2:** Legg agurkskivene på skrå, og eggebåtene oppå med plommen opp.", "**Lag 3:** Ei skje saus ved siden av egget, reddik i en vifte og karse øverst."], tips: "Uten egg: Bruk hummus og ovnsbakt gulrot. Uten melk: Bytt yoghurten med majones uten melk. Uten gluten: glutenfritt brød på egen fjøl." }),
    `**Raser alt sammen?** Da er det for mye på. Tre lag er nok. **Blir brødet bløtt?** Vent med sausen til rett før servering, og tørk salatbladene godt.

### Et vindu er en stor tallerken

De samme grepene gjelder for bakerivinduet. Klassen tegner tre forslag og stemmer.`,
    { f: vinduet(), stor: true, t: "Forslaget som vant, tegnet av Márjá." },
    { gjor: "**Du trenger:** den samme maten på to tallerkener, for eksempel gulrot, brød, eple og hummus. Mengden skal være helt lik.\n\n1. Legg den ene opp uten å tenke deg om.\n2. Legg den andre opp med minst tre av de fem grepene.\n3. La fem personer se på begge i sju sekunder. Hvilken ville de valgt? Hvor mye ville de betalt?\n4. Skriv ned svarene hver for seg.\n\n**Se etter:** Tror noen at den ene porsjonen er større?", navn: "Undersøkelse: sju sekunder" },
    `### Én strek til

Solvår er på vei ut da hun snur seg i døra.

– Den siste sommeren brukte han lang tid på å gå opp bakken der, sier hun, og nikker mot kirka. – Han som var trettiseks år.

Vanja streker over D. Under tavla skriver Rima en ny linje.`,
    { f: tavle("ABCD", [["E", "Det var noe med bakeren selv."]]), t: "Alle de første teoriene er strøket." }
  ], oppg: [
    { grad: 1, sp: "Nevn tre matvarer som gir sprø tekstur, og tre som er kremete.", svar: "For eksempel sprø: knekkebrød, reddik, krutonger. Kremet: avokado, hummus, yoghurt." },
    { grad: 2, sp: "Hvorfor bør sausen ligge ved siden av den sprø fisken og ikke oppå?", svar: "Sausen er våt og gjør skorpa myk på kort tid." },
    { grad: 4, sp: "Tegn en tallerken sett ovenfra med laks, poteter, brokkoli og en saus. Skriv på hvilke grep du har brukt. Bruk minst fire.", linjer: 2, svar: "Tegningen bør vise minst tre farger, luft og ren kant, noe høyde (laksen mot potetene), saus under eller ved siden av, og spiselig pynt som sitron eller dill." },
    { grad: 5, sp: "En kafé pynter alle retter med et blad salat og en appelsinskive, også fiskesuppa. Hva ville du sagt til kokken? Foreslå noe bedre til fiskesuppe, pannekaker og kikertgryte.", linjer: 5, svar: "Pynt skal passe til retten og kunne spises sammen med den. Fiskesuppe: dill, gressløk eller sprø krutonger. Pannekaker: bær. Kikertgryte: koriander, sitronbåt eller yoghurt. Lik pynt på alt blir ofte liggende igjen og ender som matsvinn." }
  ] }
  ],
  sam: ["Du har rundt **10 000 smaksløker**, og alle områdene på tunga kjenner alle fem grunnsmakene.", "Det meste vi kaller smak, er **lukt**. Forventning, minner og tekstur spiller også inn.", "Chili og mynte er ikke smaker. De virker på nervene for varme og kulde.", "Mange må smake **åtte til ti ganger** før de liker noe nytt. Allergi kan ikke øves bort.", "I en **blindtest** er prøvene like, og alle svarer hver for seg før de snakker sammen.", "Anretning: tre farger, motsetninger i tekstur, høyde, luft og saus på riktig sted.", "Pynt skal kunne spises og passe til retten."] }
]);
}
