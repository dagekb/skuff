/* Kunst og håndverk 8, kapittel 2: design og arbeidstegning. Rammen og målene på stolene står øverst i kunst-8.js. */
{
const { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, BJORK, STAL, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, klipp, stol, stolfig, rekke, spor, arbeid, sjekk, kv, steg, mm } = BOKER["kunst-8"].v;

// Nederste del av to bein: til venstre blått under grønt på siden og bare grønt på endeflaten, til høyre bare grønt
const beinende = () => {
  const bein = (x, bla) => P(`M${x} 14H${x + 92}V190H${x}Z`, "#7f9b79") + P(`M${x + 92} 14l34 -14V170l-34 20Z`, "#5d7859") + P(`M${x} 190h92l34 -20h-92Z`, "#94ae8c") + P(`M${x + 16} 60q30 -16 60 0q8 40 -4 72q-26 12 -54 0q-10 -36 -2 -72Z`, bla ? "#6d95b8" : TRE, 1.8) + (bla ? P(`M${x + 32} 80q14 -8 28 0q4 18 -2 34q-12 6 -24 0q-6 -18 -2 -34Z`, BJORK, 1.6) : "");
  return fig(620, 280, bein(60, 1) + bein(390, 0) + TX(110, 226, "nr. 14", { s: 21 }) + TX(440, 226, "nr. 1–13", { s: 21 }) + TX(240, 78, "blått under", { s: 18, a: "start", f: BLA }) + strek("M236 74L152 90", BLA, 2) + TX(240, 186, "på enden:", { s: 18, a: "start" }) + TX(240, 208, "bare grønt", { s: 18, a: "start" }) + strek("M236 184L172 180", S, 2) + TX(110, 262, "tre – blått – grønt", { s: 18, v: 500 }) + TX(440, 262, "tre – grønt", { s: 18, v: 500 }), "Nederst på to stolbein er malingen skrapt av. På nummer 14 ligger det blått under det grønne på siden, men endeflaten under foten er bare grønn. På de andre er det bare grønt.");
};
// Hullet i sargen: slitt eller skarpt
const hullfig = () => fig(620, 230, seri(2, i => G(10 + i * 320, 10, 1, R(0, 0, 280, 160, "#7f9b79", 4) + (i ? C(140, 80, 30, "#5d7859", 2.6) + C(140, 80, 24, "#3c4f3a", 0) : P("M104 62q32 -30 72 -4q22 34 -8 62q-36 18 -62 -8q-14 -24 -2 -50Z", BJORK, 2) + E(144, 84, 27, 31, "#2b2118", 2.2) + strek("M118 118q22 16 50 0M112 124q30 20 62 -2", "#b98a4e", 2)) + TX(140, 194, i ? "nr. 1–13: skarp kant, maling i hullet" : "nr. 14: slitt, rundt og blankt", { s: 18 }))), "To hull gjennom en grønnmalt list. Det venstre er slitt i kanten, så lyst tre synes rundt det. Det høyre har skarp kant og maling helt inn.");
// Arbeidstegningen av stolen i tre riss. Alle tall er målene fra rammen, tegnet i 1:4,2 av figuren
const stoltegn = (o = {}) => {
  const k = .5, L = (x, y, b, h, d) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${d ? "none" : "#fff"}" stroke="${S}" stroke-width="${d ? 1.8 : 2.4}" ${d ? 'stroke-dasharray="7 5"' : ""}/>`;
  const f = (x, z, b, h, d) => L(70 + x * k, 440 - (z + h) * k, b * k, h * k, d), s = (y, z, b, h, d) => L(380 + y * k, 440 - (z + h) * k, b * k, h * k, d), t = (x, y, b, h, d) => L(70 + x * k, 720 - (y + h) * k, b * k, h * k, d);
  const forfra = f(20, 430, 30, 370) + f(350, 430, 30, 370) + f(50, 560, 300, 80) + f(50, 700, 300, 80) + f(20, 0, 30, 410) + f(350, 0, 30, 410) + f(50, 350, 300, 60) + f(0, 410, 400, 20);
  const side = s(350, 0, 30, 800) + s(20, 0, 30, 410) + s(50, 350, 300, 60) + s(50, 130, 300, 30) + s(0, 410, 380, 20) + s(350, 410, 30, 20) + `<circle cx="${380 + 110 * k}" cy="${440 - 380 * k}" r="5" fill="#fff" stroke="${S}" stroke-width="2.2"/>` + s(355, 560, 20, 80, 1) + s(355, 700, 20, 80, 1);
  const over = t(0, 0, 400, 380) + seri(3, i => strek(`M70 ${720 - 95 * (i + 1) * k}h200`, S, 1.4)) + t(20, 350, 30, 30) + t(350, 350, 30, 30) + t(20, 20, 30, 30, 1) + t(350, 20, 30, 30, 1) + L(70 + 25, 720 - 185 , 150, 10) ;
  const topp = [TX(170, 24, "Forfra", { s: 19 }) + TX(480, 24, "Fra siden", { s: 19 }) + forfra + side + mm(46, 440, 46, 40, "800") + mm(306, 440, 306, 225, "430") + mm(70, 466, 270, 466, "400", { under: 1 }) + mm(380, 466, 570, 466, "380", { under: 1 }) + mm(606, 375, 606, 440, "130") + mm(606, 235, 606, 265, "60", { s: 17 }), 500, "forfra og fra siden. Den er 800 millimeter høy, 400 bred og 380 dyp, og setet er 430 over gulvet"];
  const ned = [G(0, -506, 1, TX(170, 524, "Ovenfra", { s: 19 }) + over + mm(306, 720, 306, 530, "380") + R(350, 548, 274, 180, "#fff", 0, 2) + strek("M350 594H624M350 638H624M350 682H624", S, 1.6) + TX(487, 579, "Stol fra huset Fram", { s: 21, v: 700 }) + TX(487, 623, "Alle mål i mm", { s: 19, v: 500 }) + TX(487, 667, "Furu, bein også i bjørk", { s: 19, v: 500 }) + TX(487, 712, "Tegnet av 8A", { s: 19, v: 500 })), 240, "ovenfra, med de fire setebordene og hakkene til bakbeina. Ved siden av står tittelfeltet"];
  const [inni, h, alt] = o.del === 2 ? ned : topp; return fig(640, h, R(0, 0, 632, h - 6, "#fff", 0, 2) + inni, `Arbeidstegning av stolen ${alt}.`);
};
// Nøkkelbrikken med mål
const brikke = () => fig(600, 250, G(60, 40, 1, `<rect x="0" y="0" width="400" height="160" rx="24" fill="#e9853d" stroke="${S}" stroke-width="2.6"/>` + C(48, 80, 20, PAPIR, 2.6) + TX(230, 98, "SAL", { s: 58, v: 800, f: "#fff" }) + mm(0, 184, 400, 184, "50", { under: 1 }) + mm(426, 0, 426, 160, "20") + strek("M48 80V-14M0 0V-14", BLA, 1.6) + mm(0, -12, 48, -12, "6") + TX(108, 48, "ø 5", { s: 20, f: "#2b1405", v: 700 }) + strek("M90 54L64 68", "#2b1405", 1.8)), "En avrundet brikke, 50 ganger 20 millimeter, med et hull på 5 millimeter. Midten av hullet er 6 millimeter fra kanten. På brikken står det SAL.");
const papplan = () => fig(640, 250, G(30, 20, 1, R(0, 0, 200, 150, "#d9b98a", 2) + strek("M100 0V75", ROD, 5) + TX(100, 118, "plate A", { s: 19 }) + mm(0, 172, 200, 172, "200", { under: 1 }) + mm(232, 0, 232, 150, "150") + TX(118, 46, "75", { s: 18, f: ROD, a: "start" })) + G(300, 20, 1, R(0, 0, 200, 150, "#cfae7c", 2) + strek("M100 75V150", ROD, 5) + TX(100, 44, "plate B", { s: 19 }) + TX(118, 122, "75", { s: 18, f: ROD, a: "start" }) + mm(0, 172, 200, 172, "200", { under: 1 })) + G(536, 30, 1, strek("M4 14L84 94", "#a9824e", 9) + strek("M84 14L4 94", "#7d5c31", 9) + TX(44, 126, "ovenfra", { s: 18 })), "To papplater med hvert sitt spor på 75 millimeter settes i hverandre til et kryss.");
Object.assign(BOKER["kunst-8"].v, { beinende, hullfig, stoltegn, brikke, papplan });

BOKER["kunst-8"].mer = [...(BOKER["kunst-8"].mer || []), () => [
{ navn: "Design og arbeidstegning", laer: ["å finne det egentlige problemet før du begynner å tegne", "å skrive krav som kan prøves, og bruke en prototype til å få svar", "å måle kroppen og bruke målene i det du lager", "å lese og lage arbeidstegninger i målestokk", "å bygge en enkel modell i et 3D-program"],
  inn: [
    `I oktober vet hele bygda om stolene. Bestefaren til Matheo har svaret klart før han har fått satt seg. «Nummer fjorten? Det var Arne Vik, det. Lærlingen til Aasen. Han fikk lage den siste selv, og derfor er den annerledes. Det vet alle.»

    Arne Vik begynte som lærling hos Aasen i 1957. Han døde for noen år siden, så ingen kan spørre ham. Men forklaringen virker rimelig. En lærling hadde kanskje ikke lov til å bruke sirkelsaga. Han hadde ikke stempel. Og han kunne ha brukt det treet som lå igjen.`,
    `«Alle vet det», skriver Hedvig i arbeidsboka. Så stryker hun ut setningen og skriver: «Mange *sier* det.»`,
    `Dette kapitlet handler om hvordan ting blir til: hvordan noen oppdager et problem, tenker ut en løsning, tilpasser den til kroppen og tegner den slik at en annen kan lage den. Kan du det, kan du også gå motsatt vei. Du kan se på en ferdig ting og finne ut hva den som laget den, tenkte på.`,
    kv("thonet", 330),
    `Stolen til Michael Thonet kom på 1850-tallet. Han dampet stenger av bøk så de kunne bøyes, og da trengte stolen svært få deler. Følg den lange buen fra det ene beinet, opp gjennom ryggen og ned igjen. Formen er ikke pynt som er lagt på. Den kommer av måten stolen er laget på, og den gjorde at mange like stoler kunne settes sammen fort.`
  ],
  del: [
    { navn: "Finn problemet først", ferd: ["kh8-designprosess"], antall: [2, 2, 2, 1, 1], inn: [
      `En klasse skal lage en bedre avfallsdunk. Alle begynner å tegne dunker. Så teller noen søppelet på gulvet, og nesten alt ligger ved døra. Det er ikke dunken det er noe galt med, men stedet den står.

      Design begynner med å **forstå**. Se på folk som bruker tingen. Tell. Spør hva de gjør i dag når det ikke virker. Først da vet du hva du skal løse.`,
      { f: F.designsteg({}), t: "Seks steg. Pilene går rundt, men i virkeligheten går du ofte tilbake også.", stor: true },
      `Går du tilbake fordi prøven viste en feil, har metoden virket. En feil i papp koster ti minutter. Den samme feilen i bjørk koster en uke.`,
      `### Krav som kan prøves
      «Den må være sterk» kan ingen sjekke. «Den skal bære 5 kg i ti minutter» kan alle sjekke. Skriv kravene før du velger løsning, ellers skriver du bare krav som passer til det du alt har bestemt deg for.`,
      { tab: [["Ønske", "Krav som kan prøves"], ["lett å få øye på", "ses fra døra, 6 m unna"], ["for små og store", "nås av en på 110 cm"], ["sterk nok", "bærer 5 kg i ti minutter"], ["ryddig", "ingen ledninger på gulvet"]], t: "Fire krav til noe som skal henge i gangen på Fram" },
      { eks: "Torill Hagen sier at gangen på Fram trenger flere knagger. 8A går dit og teller i en time under en basar.", los: ["De ser 31 jakker. 22 henger, og 9 ligger på gulvet.", "Alle de ni er i barnestørrelse, og 12 knagger er ledige. Det mangler ikke knagger.", "De måler: Knaggene sitter 170 cm over gulvet. De minste når opp til omtrent 120 cm.", "Problemet er høyden, ikke antallet. Løsningen er en rekke til, lavt nede, ikke flere knagger oppe."] },
      `### Mange ideer først, gode ideer etterpå
      1. Sett klokka på seks minutter. Tegn minst åtte små forslag. Ingen forklarer, og ingen dømmer.
      2. Send arket videre, og bygg på forslagene til en annen.
      3. Fortsett litt etter at du tror du er tom. De første ideene er ofte de alle har.

      Kjører du deg fast, spør du: Hva kan jeg **bytte ut**, **kombinere**, **tilpasse**, **endre**, **bruke til noe annet**, **ta bort** eller **snu**? Metoden heter SCAMPER og ble laget av Bob Eberle i 1971.`,
      { rad: [{ f: F.skisse("krakk", 1, { b: 200, navn: false }), t: "1: rask idé, 30 sekunder" }, { f: F.skisse("krakk", 2, { b: 200, navn: false }), t: "2: med stikkord" }, { f: F.skisse("krakk", 3, { b: 200, navn: false }), t: "3: ren strek og mål" }], t: "Tre runder med skisser av den samme krakken. Først i runde tre er det bryet verdt å tegne rett." },
      kv("dresser", 360),
      `Christopher Dresser tegnet tekanner for fabrikk. Han er blitt kalt en av de første industridesignerne. Tekanna er fra rundt 1879 og ser likevel moderne ut. Se på halvkulen, de rette rørene og hvor hånda skal være. Prøv å ta bort én del i tankene. Blir kanna bedre, dårligere eller umulig å bruke?`,
      `### Prototypen skal gi svar
      En **prototype** er en enkel utgave som er laget for å prøves. Den trenger ikke være ferdig, og den trenger ikke være hel. Bestem på forhånd hva du vil finne ut: Er høyden riktig? Velter den? Skjønner folk hvor de skal ta?

      Når andre prøver, skal du **se og tie**. Begynner du å forklare, får du aldri vite om formen forklarer seg selv.`,
      `Mandag 19. oktober finner klassen noe som ser ut som en prototype til dem. Bashir skraper forsiktig i malingen nederst på beina, så stolene kan få nye filtknotter.`,
      { f: BOKER["kunst-8"].v.beinende(), stor: true },
      `På siden av beina til nummer 14 ligger det blå maling under den grønne. Men under foten, på selve enden, er det bare grønt rett på treet. «Da er beina saget av etter at stolen ble blå», sier Bashir. På innsiden av sargen står det med blyant et tall: 46. Det er strøket over, og ved siden av står det 43.`,
      { tenk: "Setet er i dag 43 cm over gulvet. Hva kan de to tallene og den blå malingen fortelle, når du legger dem sammen?", svar: "Stolen har trolig hatt sete i 46 cm og er malt blå. Så er beina kappet 3 cm, og etterpå er alt malt grønt. Noen har altså brukt stolen, funnet ut at den var for høy, og endret den. Hvorfor det var viktig med akkurat 43, vet vi ikke. De tretten andre har den samme høyden, og det kan bety at nr. 14 ble gjort lik dem, eller at de ble gjort like den." },
      spor([["Blått under grønt på nr. 14, men ikke på endene.", "Beina ble kappet etter at stolen var blå.", "Når var den blå?"], ["46 er strøket over, 43 står ved siden av.", "Noen prøvde og endret.", "Hvem satt og prøvde?"], ["De tretten har bare grønt.", "De ble grønne med en gang.", "Hvorfor var ikke nr. 14 grønn da?"]], "Arbeidsboka, 19. oktober"),
      arbeid(6, "fra irritasjon til prototype i papp", { tid: "tre til fire timer", trenger: "tykk papp fra esker, papirkniv, stållinjal, skjærematte, maskeringsteip, blyant, prosessbok.", bytt: "Tynn papp i flere lag virker som tykk. Har du ikke skjærematte, legger du to lag papp under.", trygt: "Skjær langs stållinjal med fingrene bak kanten, i flere lette tak. Bladet inn når du legger kniven fra deg." }),
      `1. **Forstå.** Finn noe hjemme eller på skolen som irriterer noen hver dag. Se på det fire ganger, og noter. Spør to personer hva de gjør nå.
      2. **Krav.** Skriv tre krav som kan prøves. Et av dem skal ha et tall og en enhet.
      3. **Ideer.** Åtte små forslag på seks minutter. Velg to, og sett dem sammen til ett.
      4. **Lag.** Bygg i papp, i full størrelse. Skal noe stå av seg selv, kan du bruke kryss: to plater med spor til midten.
      5. **Prøv.** Gi modellen til en som ikke vet hva den er. Se og ti. Skriv ned hvor hendene går først.
      6. **Forbedre.** Gjør én endring, og prøv igjen.`,
      { f: BOKER["kunst-8"].v.papplan(), t: "Et kryss som står. Hvert spor er halve høyden: 150 : 2 = 75 mm, og like bredt som pappen er tykk.", stor: true },
      sjekk("Prototypen", "en person som ikke har hørt om prosjektet, klarer å bruke den uten hjelp, og du kan vise hvilke krav den oppfyller.", "Faller den sammen, er det ofte retningen på pappen: Bølgene inni skal stå loddrett. Skjønner ingen hvordan den brukes, er det formen du skal endre, ikke bruksanvisningen.", "Lag den i et varig materiale fra kapittel 1. Skriv først ned tre ting du har lært av pappen.")
    ], oppg: [
      { grad: 2, sp: "Gjør ønsket om til et krav som kan prøves: a) «Den må være lett å bære.» b) «Den må tåle regn.»", svar: "For eksempel: a) Den veier under 800 gram og kan løftes med én hånd. b) Den står ute under rennende vann i fem minutter, og innsiden er tørr etterpå. Et krav er godt når to personer som prøver det, kommer fram til det samme." },
      { grad: 3, sp: "I gangen på Fram falt ni jakker av 31. Omtrent hvor mange prosent er det? Og hvorfor var det viktigere å se *hvilke* jakker det var, enn å regne ut prosenten?", svar: "9 : 31 = 0,29, altså omtrent 29 %. Prosenten sier hvor stort problemet er. At alle ni var barnejakker, sier hva årsaken er, og det er den du trenger for å finne løsningen." },
      { grad: 4, sp: "En designer viser prototypen sin og sier: «Du skal trykke her, og så må du huske å holde den sånn.» Hva går designeren glipp av?", svar: "Å få vite om formen forklarer seg selv. De som kjøper tingen, får ikke designeren med på kjøpet. Når noen må huske noe for å bruke den, er det et tegn på at formen bør endres." },
      { grad: 5, sp: "Arne Vik, lærlingen, er den bygda tror laget nummer 14. Skriv ned hvilke spor hittil som passer med det, og hvilke du synes er rare hvis det stemmer.", svar: "Passer: ujevne sagspor, håndlagde skjøter, at stolen skiller seg ut. Rart: En lærling i 1958 ville hatt tilgang til hvitt lim og plugger som de andre stolene. Stolen har vært blå først, og de andre har aldri vært det. Merkene med hakk og blått støv er ikke slik snekkere merker. Ingen av delene beviser at det ikke var ham, men forklaringen må ta med alt dette." }
    ] },

    { navn: "Målt etter kroppen", ferd: ["kh8-funksjon"], antall: [2, 2, 1, 1, 1], inn: [
      `Sitt på en stol som er litt for høy. Etter en stund prikker det i beina, for kanten klemmer på undersiden av låret. Ingenting er i stykker. Målet er bare feil.

      **Ergonomi** er å tilpasse ting og arbeid til mennesket, ikke omvendt. For en stol er den viktigste lengden på kroppen avstanden fra gulvet til knehasen, med sko på.`,
      { rad: [{ f: F.ergonomi("sitte", { valg: "stor", navn: false }), t: "**For høyt.** Kanten klemmer, og føttene henger." }, { f: F.ergonomi("sitte", { valg: "passe", navn: false }), t: "**Passe.** Føttene står, og lårene hviler." }] },
      { tab: [["Mål på kroppen", "Bestemmer"], ["knehase, med sko", "høyden på setet"], ["albue når du står", "høyden på arbeidsbordet"], ["bredden på hånda", "lengden på håndtaket"], ["rekkevidde", "den høyeste hylla"]] },
      `8A måler knehasen på alle i klassen og på fem voksne. De fleste ligger mellom 40 og 46 cm. Et sete på 43 passer mange, men ikke alle. Et sete på 46 er for høyt for de fleste. Den som sagde tre centimeter av beina på nummer 14, hadde altså en grunn.`,
      `### Hvem skal det passe for?
      Å lage noe for «gjennomsnittet» høres rettferdig ut, men få er gjennomsnittlige.
      1. **Døråpningen** må passe for de høyeste.
      2. **Hylla** må nås av de laveste.
      3. **Stolen** må kunne stilles hvis alle skal sitte godt på den samme.`,
      `### To måter å gripe på
      I et **kraftgrep** lukker hele hånda seg rundt håndtaket. Det er ofte 30–50 mm tykt, som på en hammer. I et **presisjonsgrep** styrer fingertuppene, og da passer 8–16 mm, som på en blyant.`,
      { rad: [{ f: F.ergonomi("hand", { valg: "liten", navn: false }), t: "for tynt" }, { f: F.ergonomi("hand", { valg: "passe", navn: false }), t: "passe" }, { f: F.ergonomi("hand", { valg: "stor", navn: false }), t: "for tykt" }], t: "Når tommelen og langfingeren så vidt møtes, har hånda best tak." },
      `### Form som forklarer seg selv
      En flat plate på ei dør sier «trykk». Et håndtak sier «dra». Må du henge opp en lapp, er det døra som har feil form.

      Noen ganger er formen der, men forklaringen er borte. I høyre sidesarg på alle fjorten stolene er det boret et hull på 12 mm. Det er ikke til noen skrue, og det går rett gjennom. På de tretten er kantene skarpe, og hullet er malt helt inn. På nummer 14 er kanten slitt rund og blank.`,
      { f: BOKER["kunst-8"].v.hullfig(), stor: true },
      `«Noe har hengt der», sier Hedvig og tegner en strek rundt slitasjen. Det er slitt mest nederst. «Noe som dro nedover, og som ble tatt av og på mange, mange ganger. Men bare på denne.»

      «Hvorfor har de andre hull, da?» spør Silje.

      Det er det ingen som svarer på. Viggo skriver spørsmålet på tavla og lar det stå.`,
      { tenk: "Tretten stoler har et hull som aldri er brukt. Nevn to måter det kan ha skjedd på.", svar: "For eksempel: Hullene ble laget til noe som aldri kom på plass, eller noen kopierte en form uten å vite hva den var til. Begge deler er mulig. Slitasje viser bruk, og mangel på slitasje viser at noe ikke ble brukt, men ingen av delene forteller hvorfor." },
      kv("mackintosh", 300),
      `Charles Rennie Mackintosh tegnet denne stolen til en tesalong i Glasgow i 1897. Den er bygd av rette, tunge planker av eik. Se på hullene i sidene. De bærer ingenting og holder ingenting fast, men de gjør at en tung stol ser lettere ut. Et hull kan altså ha en oppgave for øyet også.`,
      `### Når ønskene drar hver sin vei
      En stol i et forsamlingshus skal være god å sitte på i to timer, lett nok til at hvem som helst kan bære den, og sterk nok til at noen står på den når flagget skal opp. Alt på én gang går ikke. Da må du velge hva som er viktigst *for denne bruken*, og si det høyt.`,
      { gjor: `Surr papp og teip rundt et kosteskaft på tre steder, så du får tre tykkelser: 25, 40 og 60 mm. La fire personer gripe hardt rundt dem etter tur, som om de skulle løfte noe tungt. Skriv ned hvilken de velger, og mål bredden på hånda.

      **Slik vet du at det virker:** Du kan si hvilken tykkelse som passet flest, og *hvem den ikke passet for*.`, navn: "Test av tre håndtak (20 minutter)" },
      arbeid(7, "en smørkniv som passer hånda di", { tid: "to til tre timer", trenger: "et emne av rett bjørk, 200 × 30 × 12 mm, tollekniv med slire, blyant, papp til mal, sandpapir P80, P120 og P180, matolje.", bytt: "Osp og lind er mykere og lettere å skjære i. Uten kniv kan du bruke rasp og sandpapir, og da tar det lengre tid.", trygt: "Sitt med albuene på knærne og en armlengdes avstand til andre. Skjær bort fra deg og fra hånda som holder. Kniven i slira når du ikke bruker den. Har du ikke spikket før, skal en voksen være ved siden av." }),
      { f: fig(640, 230, G(20, 20, 1, `<rect x="0" y="0" width="560" height="84" fill="none" stroke="${GRA}" stroke-width="2" stroke-dasharray="8 6"/>` + P("M0 50Q0 14 40 14L240 8Q262 10 284 26Q300 34 330 34L520 22Q556 24 556 42Q556 62 520 64L330 56Q300 56 284 62Q262 76 240 78L40 78Q0 78 0 50Z", BJORK) + strek("M308 -4V96", ROD, 2.2, 'stroke-dasharray="7 5"') + mm(0, 112, 308, 112, "blad 110", { under: 1 }) + mm(308, 112, 560, 112, "skaft 90", { under: 1 }) + mm(598, 0, 598, 84, "30")) + TX(320, 206, "Sett ovenfra. Bladet blir 3–4 mm tykt i kanten, skaftet 10–12 mm.", { s: 18, v: 500 }), "En smørkniv tegnet på et emne som er 200 millimeter langt og 30 bredt. Bladet er 110 millimeter og skaftet 90."), t: "110 + 90 = 200 mm. Lag malen etter din egen hånd: Blir skaftet lengre, blir bladet like mye kortere.", stor: true },
      steg("spikke", { til: 2, tekst: true, min: 230 }), steg("spikke", { fra: 3, tekst: true, min: 230 }),
      `1. Hold rundt tre ulike ting du liker å holde i. Mål dem. Tegn en mal i papp med de målene, og klipp den ut.
      2. Legg malen langs fibrene, og tegn rundt. Unngå kvister, for der er treet hardt og sprekker lett.
      3. Spikk grovformen først, og stopp to millimeter fra streken. Snu emnet når kniven begynner å grave seg ned.
      4. Prøv den i hånda mens du arbeider, med øynene igjen. Merk med blyant der den trykker.
      5. Puss langs fibrene med P80, P120 og P180. Fukt den, la den tørke, og puss lett én gang til.
      6. Gni inn matolje, og tørk av det som ikke har trukket inn, etter et kvarter.`,
      sjekk("Smørkniven", "den ligger godt i hånda uten at noen kant trykker, og den drar smør ut på en skive uten å rive hull.", "Har du tatt for mye, tegner du en ny og smalere form inne i den du har. Blir overflaten loddet, pusser du mot fibrene ett sted: Snu retningen. Sprekker enden, kapper du 2 cm og lager et kortere skaft.", "Skjær initialene dine og årstallet på undersiden av skaftet. Det tar to minutter, og om seksti år er noen glade for det.")
    ], oppg: [
      { grad: 2, sp: "Du skal henge opp et speil som skal brukes av både små barn og høye voksne. Hvorfor holder det ikke å henge det i «gjennomsnittlig» høyde? Gi en bedre løsning.", svar: "I midten ser de minste bare håret sitt, og de høyeste må bøye seg. Et høyt speil som rekker fra lavt til høyt, passer for alle. To speil i ulik høyde er en annen løsning." },
      { grad: 3, sp: "Mål høyden på en stol hjemme og høyden til din egen knehase med sko. Hvor stor er forskjellen, og hva kan du gjøre med den uten å kjøpe noe?", svar: "Er setet høyere enn knehasen, kan du legge noe under føttene, for eksempel en bok eller en krakk. Er det lavere, hjelper en pute på setet. Svaret ditt skal ha to mål med enhet og en forskjell." },
      { grad: 4, sp: "En hammer med skaft på 12 mm og en blyant på 35 mm: Forklar hva som går galt i hvert tilfelle, og bruk ordene kraftgrep og presisjonsgrep.", svar: "Hammeren trenger kraftgrep, der hele hånda lukker seg. Et skaft på 12 mm er så tynt at det snurrer og gjør vondt. Blyanten trenger presisjonsgrep, der fingertuppene styrer. På 35 mm må hele hånda holde, og da blir bevegelsene grove." },
      { grad: 5, sp: "«Slitasjen på nr. 14 kommer av at stolen er brukt mer enn de andre.» Finn ut hvilken undersøkelse av stolen som kunne støttet eller svekket denne påstanden.", svar: "Se på andre steder som slites ved vanlig bruk, som forkanten av setet og undersiden av beina. Er de like slitt på nr. 14 som på de andre, er ikke stolen brukt mer. Da er det hullet spesielt som er brukt. Er hele stolen mer slitt, blir påstanden styrket. God slutning krever at du sammenlikner med noe." }
    ] },

    { navn: "Tegn slik at andre kan bygge", ferd: ["kh8-arbeidstegning"], antall: [2, 2, 1, 1, 1], inn: [
      `Torill har spurt om klassen kan lage en tegning av stolene, så huset kan få laget nye deler en gang. Matheo tegner en stol på skrå. Den ligner. Så spør Viggo: «Hvor dypt er setet?» Matheo måler på tegningen, regner om og får 17 cm. På stolen er det 38.

      Et skråbilde viser hvordan noe **ser ut**. Men sidene som går innover, er ofte tegnet kortere enn de er. Derfor tegner håndverkere tingen rett forfra, rett fra siden og rett ovenfra. Da stemmer alle målene.`,
      { f: F.projeksjon("stol", { vis: ["k", "f", "s", "o"] }), t: "Skråbildet og de tre rissene", stor: true },
      `Hvert riss viser to av tre mål. Forfra ser du bredde og høyde. Fra siden ser du dybde og høyde. Ovenfra ser du bredde og dybde. Bredden må være den samme i risset forfra og i risset ovenfra. Slik kontrollerer du tegningen din.`,
      { tab: [["Strek", "Betyr"], ["tykk, heltrukken", "en kant du ser"], ["stiplet", "en kant som er skjult bak noe"], ["strek-prikk", "midtlinja i noe rundt"], ["tynn med piler", "et mål"]], t: "Strekene er et språk. Tallene er i millimeter når ikke noe annet står." },
      { f: BOKER["kunst-8"].v.stoltegn(), stor: true },
      { f: BOKER["kunst-8"].v.stoltegn({ del: 2 }), t: "Tegningen 8A laget til huset. De stiplede linjene viser ryggbrettene bak stolpen og forbeina under setet.", stor: true },
      `### Målestokk
      **Målestokk** er forholdet mellom tegningen og virkeligheten. I 1:5 er 1 mm på tegningen 5 mm i virkeligheten. Fra virkelighet til tegning **deler** du. Fra tegning til virkelighet **ganger** du. Tallet du *skriver* på tegningen, er alltid det virkelige målet.`,
      { tab: [["Målestokk", "300 mm blir", "Brukes til"], ["1:2", "150 mm", "små ting"], ["1:5", "60 mm", "kasser, krakker"], ["1:10", "30 mm", "møbler"], ["1:50", "6 mm", "rom"], ["2:1", "600 mm", "smådeler, forstørret"]] },
      { eks: "Tegn stolen i 1:10. Hvor høy blir tegningen, hvor tykke blir beina, og er det nyttig å tegne hullet på 12 mm?", los: ["Høyden er 800 mm. 800 : 10 = 80 mm.", "Beina er 30 mm tykke. 30 : 10 = 3 mm.", "Hullet blir 12 : 10 = 1,2 mm. Det er en prikk, så målet må skrives ved siden av.", "Vil du vise hullet tydelig, tegner du den ene lista for seg i 1:2. Da blir det 6 mm."] },
      `### Tykkelsen er lett å glemme
      Står en del *mellom* to andre, må du trekke fra tykkelsen på begge. Sargen på stolen ligger mellom to bein på 30 mm, i en ramme på 360 mm. 360 − 30 − 30 = **300 mm**.

      Setehøyden er beinet pluss setet: 410 + 20 = **430 mm**. Skriver du 430 på kuttlista for beina, blir stolen to centimeter for høy.`,
      { tab: [["Del", "Antall", "Mål i mm"], ["forbein", "2", "410 × 30 × 30"], ["bakbein", "2", "800 × 30 × 30"], ["sarg", "4", "300 × 60 × 20"], ["stag", "2", "300 × 30 × 20"], ["ryggbrett", "2", "300 × 80 × 20"], ["setebord", "4", "400 × 95 × 20"]], t: "Kuttlista til stolen. 4 · 95 = 380, altså dybden på setet. Det bakerste bordet har to hakk på 30 × 30 mm til bakbeina." },
      `Da klassen målte alle fjorten, var de tretten så like at forskjellen var under én millimeter. På nummer 14 var det ene beinet to millimeter tynnere enn de andre, og hakkene i setet satt ikke helt likt. Men *summene* stemte. Setet på 400 × 380, sargen på 300, setehøyden på 430, ryggen på 800 og hullet på 12 var de samme.`,
      { tenk: "Tretten stoler er helt like, og den fjortende har de samme målene, men er litt ujevn. Kan du ut fra det si hvem som har målt etter hvem?", svar: "Nei. Enten har den som laget nr. 14, målt på en av de tretten, eller så har den som laget de tretten, målt på nr. 14. De like målene viser at de henger sammen. Andre spor må fortelle hvilken vei det gikk." },
      { f: F.sammenstilling("krakk", { ut: 1, nr: true }), t: "En **eksplosjonstegning** viser delene fra hverandre. Numrene hører sammen med kuttlista: 1 sete, 2 bein, 3 sarg.", stor: true },
      arbeid(8, "en krakk til å stå og sitte på", { tid: "fire til seks timer", trenger: "limtre eller planker av furu, 22 mm tykke, åtte treskruer 4,5 × 50 mm, trelim, fuksvans, vinkelhake, drill med bor på 3 mm, forsenker, tvinger, sandpapir.", bytt: "En utrangert bokhylle eller pall kan bli materiale. Er platene 18 eller 20 mm, må du regne ut målene på nytt: En av oppgavene til 2C viser hvordan.", trygt: "Emnet spennes fast. Drill og sag bruker du der du har fått opplæring og læreren sier ja. Krakken skal prøves av en voksen, med noe å holde i, før noen står på den." }),
      { f: F.arbeidstegning("krakk", { mal: true }), t: "Arbeidstegningen. Beina står 22 mm innenfor kanten på hver side: 360 − 22 − 22 = 316 utvendig, og 316 − 22 − 22 = 272 mellom beina.", stor: true },
      { tab: [["Del", "Antall", "Mål i mm"], ["1 sete", "1", "360 × 220 × 22"], ["2 bein", "2", "238 × 200 × 22"], ["3 sarg", "1", "272 × 70 × 22"]], t: "238 + 22 = 260 mm høy. Fibrene i beina skal stå loddrett, og i setet skal de gå på langs." },
      { eks: "Hvor lang planke på 220 × 22 mm trengs til krakken, når alle fibrene skal gå på langs i delene?", los: ["Setet 360, to bein på 238 og sargen 272: 360 + 238 + 238 + 272 = 1108 mm.", "Fire kutt med en sag som lager 3 mm spor: 4 · 3 = 12 mm.", "1108 + 12 = 1120 mm. Kjøp 1,2 meter, så er det litt å gå på ved enden.", "Koster planka 90 kroner meteren, blir det 1,2 · 90 = 108 kroner.", "Beina og sargen er smalere enn planka. Det som blir igjen av sargstykket, er 272 × 150 mm, litt mindre på grunn av sagsporet. Det er stort nok til ei skjærefjøl eller to smørkniver."] },
      `1. Sag delene etter kuttlista. Legg like deler oppå hverandre, og puss dem til samme lengde.
      2. Merk midtlinja på beina. Sargen skal stå midt på, helt oppe.
      3. Lim og skru sargen fast mellom beina: to skruer i hver ende, gjennom beinet og inn i sargen, 20 mm fra oversiden og 20 mm fra undersiden av den. Kontroller med vinkelhaken.
      4. Legg setet på. Det skal stikke 22 mm ut på hver kortside og 10 mm på hver langside: 220 − 200 = 20, og 20 : 2 = 10.
      5. Skru fire skruer gjennom setet, to ned i hvert bein, 50 mm til hver side for midten. Da treffer de ikke skruene i sargen. Forbor, og lag senkning, så hodene ligger under overflaten.
      6. Rund alle hjørner og kanter. Puss med P80, P120 og P180.`,
      steg("skru_tre", { til: 2, tekst: true, min: 230 }), steg("skru_tre", { fra: 3, tekst: true, min: 230 }),
      sjekk("Krakken", "alle hjørnene står i gulvet samtidig, vinkelhaken stemmer, og en voksen har prøvd den på jevnt gulv.", "Vipper den, setter du den på et plant bord, legger en blyant flatt på bordet og tegner rundt alle beina. Sag eller puss ned til streken. Vrir den seg, mangler lim i sargen, eller skruene er for korte.", "Sag ut en bue nederst på hvert bein, 100 mm bred og 30 mm høy, før du setter sammen. Da står krakken på fire føtter og blir stødigere på ujevnt gulv. Skriv navnet ditt og årstallet under setet."),
      arbeid(9, "stolen fra Fram i 1:5", { tid: "to til tre timer", trenger: "papp på 4 mm eller to lag på 2 mm, trepinner på 6 × 6 mm, trelim, papirkniv, stållinjal, arbeidstegningen.", bytt: "Rull stramme rør av papir, eller lim sammen strimler av papp til beina. Målet er 6 × 6 mm.", trygt: "Lange deler skjæres med stållinjal. Korte pinner kappes med liten sag, ikke med papirkniv." }),
      { tab: [["Del", "Antall", "1:5, mm"], ["forbein", "2", "82 × 6 × 6"], ["bakbein", "2", "160 × 6 × 6"], ["sarg", "4", "60 × 12 × 4"], ["stag", "2", "60 × 6 × 4"], ["ryggbrett", "2", "60 × 16 × 4"], ["sete", "1", "80 × 76 × 4"]], t: "Hvert mål er delt på fem. Hakkene i setet blir 6 × 6 mm." },
      `Lim først de to sidene hver for seg: ett forbein, ett bakbein, én sarg og ett stag. Legg dem flatt på tegningen mens de tørker. Undersiden av staget skal være 26 mm fra gulvet (130 : 5). Sett så sidene sammen med de to siste sargene og ryggbrettene. Setet kommer til slutt.`,
      sjekk("Modellen", "den står støtt, er 86 mm til toppen av setet og 160 mm høy, og ligner når du holder den opp foran øyet.", "Står den skjevt, var ikke sidene like. Lag den andre siden *oppå* den første neste gang.", "Endre én ting i modellen: et annet ryggbrett, et lavere sete, et håndtak. Skriv hvem endringen er for. Slik kan en modell brukes til å tenke.")
    ], oppg: [
      { grad: 2, sp: "Hvilke to mål kan du lese av risset fra siden, og hvilket mål mangler?", svar: "Dybden og høyden. Bredden mangler og må leses forfra eller ovenfra." },
      { grad: 3, sp: "På en tegning i 1:5 er en hylle 64 mm lang. Hvor lang er den i virkeligheten? Hvor lang blir den på en tegning i 1:20?", svar: "64 · 5 = 320 mm. I 1:20 blir den 320 : 20 = 16 mm." },
      { grad: 4, sp: "En elev lager krakken av plater på 18 mm i stedet for 22 mm, men bruker den samme kuttlista. Setet er fortsatt 360 mm langt, og beina skal stå 22 mm innenfor kanten. Hva blir høyden, og hvor lang må sargen være?", svar: "Høyden blir 238 + 18 = 256 mm, altså 4 mm lavere. Utvendig mellom beina: 360 − 44 = 316. Sargen: 316 − 18 − 18 = 280 mm, ikke 272. Skal krakken være 260 høy, må beina være 242 mm." },
      { grad: 5, sp: "I en gammel kuttliste står det: «Bein 2 stk. à 430, sete 400 × 380 × 20, setehøyde 430.» Finn feilen, og forklar hvordan den kunne vært oppdaget før noen sagde.", svar: "Beinet og setet til sammen blir 430 + 20 = 450 mm, ikke 430. Beina skal være 410. Feilen oppdages hvis du legger sammen delene og sjekker mot totalmålet på tegningen. En skisse fra siden med tykkelsen på setet tegnet inn ville også vist det." }
    ] },

    { navn: "Bygg former på skjermen", ferd: ["kh8-cad"], antall: [2, 1, 1, 1, 1], inn: [
      `Fram skal ha nye låser når huset åpner. Torill trenger brikker til nøklene, for i dag henger alle på en spiker uten navn. Bashir tilbyr seg å tegne dem i 3D.

      Et 3D-program ligner mer på bygging enn på tegning. En kopp er en sylinder, en litt mindre sylinder som er **trukket fra**, og en hank som er **lagt til**. Tre grep, og du har en modell som kan snus, måles og skrives ut.`,
      { tab: [["Grep", "Hva som skjer", "Eksempel"], ["ekstrudere", "en flat skisse dras ut", "sirkel blir sylinder"], ["rotere", "en skisse snurres rundt en akse", "halvsirkel blir kule"], ["legge sammen", "to former blir én", "kopp og hank"], ["trekke fra", "en form lager hull", "hullet i en perle"]], t: "Fire grep som finnes i nesten alle 3D-programmer. Knappene heter litt forskjellig." },
      { f: fig(640, 230, G(20, 20, 1, C(70, 90, 40, "#cfe0ee") + TX(70, 176, "skisse", { s: 18 })) + pil(150, 110, 196, 110) + G(214, 20, 1, P("M30 50V120A42 16 0 0 0 114 120V50", "#9fc0da") + E(72, 50, 42, 16, "#cfe0ee") + TX(72, 176, "ekstruder", { s: 18 })) + pil(344, 110, 390, 110) + G(400, 20, 1, P("M30 50V120A42 16 0 0 0 114 120V50", "#9fc0da") + E(72, 50, 42, 16, "#cfe0ee") + E(72, 52, 33, 11, "#5d86a6") + P("M112 62q44 -4 40 26q-4 30 -42 26l2 -12q26 4 28 -14q2 -18 -28 -14Z", "#9fc0da") + TX(84, 176, "trekk fra, legg til", { s: 18 })), "En sirkel dras ut til en sylinder. Så trekkes en smalere sylinder fra, og en hank legges til. Det blir en kopp."), t: "En kopp bygd av grunnformer", stor: true },
      `### Mål, ikke øyemål
      En strek som ser rett ut, kan være 0,4 mm feil, og da passer ikke delene. Skriv inn tallet. Kontroller at modellen står helt nede på byggeplata og ikke svever.

      En digital modell har én stor fordel framfor papir: Du kan endre ett mål og se hva som skjer med resten. Den har også en fare. Alt ser ferdig ut på skjermen, også det som er umulig å holde i hånda.`,
      { f: F.bilde("skriver3d", { navn: true }), t: "Skriveren smelter en plasttråd og legger den lag på lag. Dysen er omtrent 200 °C.", stor: true },
      `### Skriveren bygger opp
      En sag tar bort. En 3D-skriver legger til, nedenfra og opp. Derfor kan den ikke bygge i løse lufta. Opp til omtrent **45 grader** ut fra loddrett går det bra, for da hviler hvert lag på det forrige. Over det trenger den støtte, som du brekker av etterpå.`,
      { rad: [{ sim: "lagvis", o: { overheng: 40, stotte: "uten" }, t: "40 grader: hvert lag har noe å ligge på" }, { sim: "lagvis", o: { overheng: 70, stotte: "uten" }, t: "70 grader uten støtte: plasten siger" }].map(x => ({ f: F.sim(x.sim, x.o), t: x.t })) },
      { regel: `1. Er undersiden flat?
      2. Er veggene tykke nok? 1,5 mm er et trygt sted å begynne.
      3. Er det klaring, omtrent 0,2–0,3 mm, der noe skal gli i noe annet?
      4. Kan du snu modellen så den trenger mindre støtte?
      5. Hvem har laget modellen hvis du lastet den ned, og hva sier lisensen?`, navn: "Fem spørsmål før du skriver ut" },
      `PLA er en vanlig plast på skoler. Rommet skal luftes, og utskriften skal ikke brukes til mat, for det blir små riller mellom lagene der bakterier trives. Vent til dysen og plata er kalde før du tar på dem.`,
      { eks: "Et lokk skal gli ned i en boks som er 40,0 mm innvendig. Hvor bredt lager du lokket når klaringen skal være 0,3 mm på hver side?", los: ["Klaring på to sider: 0,3 + 0,3 = 0,6 mm.", "40,0 − 0,6 = 39,4 mm.", "Skriv ut en prøve på 5 mm høyde først. Det tar noen minutter, og du slipper å vente i timer på et lokk som ikke passer."] },
      arbeid(10, "en brikke til nøkkelen", { tid: "en time på skjermen, pluss utskrift", trenger: "et 3D-program på skolen, 3D-skriver, sandpapir P180 eller finere.", bytt: "Uten skriver lager du brikken i bjørk eller lær etter den samme tegningen. Uten program tegner du de tre rissene i 5:1.", trygt: "La den som har opplæring, starte skriveren. Dysen og plata er varme lenge etter at den har stoppet." }),
      { f: BOKER["kunst-8"].v.brikke(), t: "Alle mål i mm. Brikken er 3 mm tykk, og bokstavene er 1 mm høye.", stor: true },
      `1. Tegn et rektangel på 50 × 20 mm. Rund hjørnene med radius 3 mm.
      2. Ekstruder til 3 mm.
      3. Lag en sylinder på 5 mm i diameter. Sett midten 6 mm fra den korte kanten og 10 mm fra hver langside. Trekk den fra.
      4. Kontroller kanten: 6 − 2,5 = 3,5 mm fra hullet til enden. Det skal være minst 3 mm.
      5. Legg på bokstaver som er 1 mm høye, med strek på minst 1,5 mm.
      6. Skriv ut én, og prøv den på nøkkelringen før du skriver ut resten.`,
      sjekk("Brikken", "den ligger flatt, ingenting svever, teksten kan leses på en armlengdes avstand, og ringen går gjennom hullet.", "Løsner hjørnene fra plata, er undersiden for liten eller plata for kald. Er hullet for trangt, er det plasten som har krympet: Øk det til 5,4 mm, og skriv ned tallet til neste gang.", "Bytt ut teksten med et tegn som viser hva rommet brukes til. Prøv det på en som ikke kan lese norsk."),
      `I arbeidsboka tegner Silje av modellen klassen laget av stolen. Under skriver hun: «Tretten er kopier av hverandre. Men hva er de en kopi av? Regningen sier *etter modell*.» Hun setter to streker under ordet.`
    ], oppg: [
      { grad: 2, sp: "Hvilke grep bruker du for å lage en ring? Gi to ulike måter.", svar: "Måte 1: Ekstruder en sirkel til en flat sylinder, og trekk fra en mindre sylinder. Måte 2: Tegn en liten sirkel ved siden av en akse, og roter den rundt aksen." },
      { grad: 3, sp: "En brikke er 60 mm lang. Du vil ha hull på 6 mm med minst 3 mm kant. Hvor langt fra enden må midten av hullet være?", svar: "Radius er 3 mm. 3 + 3 = 6 mm. Midten må være minst 6 mm fra enden." },
      { grad: 4, sp: "Du skal skrive ut bokstaven T. Hvordan bør den ligge på plata, og hvorfor?", svar: "Flatt på ryggen. Står den, stikker armene rett ut, 90 grader fra loddrett, og må ha støtte. Ligger den, har alle delene kontakt med plata. Opp ned går også, for da står den på den brede streken." },
      { grad: 5, sp: "Nummer 6 mangler en plugg. Bashir foreslår å skrive den ut i plast. Hedvig vil lage den av tre. Vurder forslagene ut fra styrke, lim og reparasjon senere.", svar: "Tre er best her: Trelim trekker inn i fibrene og fester plugg og list sammen, mens det fester dårlig på glatt plast. En utskrevet plugg er svakest mellom lagene og kan knekke av når den står i strekk på tvers. Tre beveger seg dessuten likt med resten. Plast kan være bra til en mal som viser hvor hullene skal bores, eller til en midlertidig prøve." }
    ] }
  ],
  sam: ["Forstå først. Se, tell og spør før du tegner.", "Et krav er godt når to personer som prøver det, får samme svar.", "Mål kroppen. Tenk på hvem målet *ikke* passer for.", "Tre riss viser alle målene. Fra virkelighet til tegning deler du, fra tegning til virkelighet ganger du.", "Trekk fra tykkelsen når en del står mellom to andre.", "I 3D bygger du med fire grep. Skriv ut en prøve før du skriver ut resten."] }
]];
}
