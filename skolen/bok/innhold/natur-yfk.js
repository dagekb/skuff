/* Naturfag VG1 yrkesfag, kapittel 11: vurdering, og slutten på tråden.
   Kilder: læreplanen NAT01-05 (én standpunktkarakter; eleven kan trekkes ut til muntlig-praktisk eksamen med forberedelsesdel, laget og sensurert lokalt), FHI april 2026 (hansker), Tidsskriftet (70–175 millioner hansker for mye i året). Forsøket til Mathias er laget for boka.
   Slutten: 10 elever + 4 i bandet + lærer + Gudrun = 16. 266 + 4 + 4 vakter = 274, fem for mange mot lufta (269). Seks avbud: 260 + 4 + 4 = 268, og Gudrun er nummer 269. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, KULL, TRE, TREM, LAAVE, STAAL, LYS, P, C, E, R, G, TX, strek, pil, fig, seri, terning, flytkort, soylediagram, boks, staurer, laavefront, folk } = BOKER["natur-yf"].v;
/* ---------- Ti krokar med ti ting: ett yrke på hver ---------- */
const knagger = () => { const ting = [
  () => R(-5, -4, 10, 62, TRE, 3, 2) + P("M-26 -22H18L28 -12V-2H-26Z", STAAL, 2.4),
  () => R(-24, -20, 48, 72, "#eef1f4", 5, 2.4) + R(-13, -8, 26, 34, "#39424e", 3, 2) + R(-5, -2, 10, 14, ROD, 2, 1.6) + strek("M-13 40H13", S, 2),
  () => P("M-20 52V6Q-20 -4 -14 -4T-9 4V-16Q-9 -22 -4 -22T1 -16V2V-20Q1 -26 6 -26T11 -20V4V-12Q11 -18 16 -18T21 -12V52Z", "#8fc3e8", 2.4),
  () => P("M-18 22H18L13 52H-13Z", "#c4754a", 2.4) + strek("M0 22V-14", "#4d7a4a", 4) + P("M0 -2Q-24 -4 -24 -24Q-2 -24 0 -2ZM0 -10Q22 -12 24 -32Q2 -30 0 -10Z", "#7fae5f", 2),
  () => P("M-30 6H30V38Q30 50 18 50H-18Q-30 50 -30 38Z", STAAL, 2.4) + strek("M-36 6H36M-6 -2H6", S, 4) + seri(3, i => strek(`M${-14 + i * 14} -10q-6-7 0-14`, "#9aa5b1", 2.6)),
  () => P("M-6 56V6A20 20 0 0 1 -14 -26L-8 -10H8L14 -26A20 20 0 0 1 6 6V56Z", STAAL, 2.4),
  () => C(0, 16, 28, "#c98bb0", 2.4) + strek("M-24 2Q4 10 20 36M-27 16Q-6 22 6 43M-12 -9Q14 2 27 22M22 34Q34 48 24 58", "#8d4f76", 2.4),
  () => strek("M-26 22V12Q-26 -20 0 -20T26 12V22", S, 5) + R(-34, 14, 16, 32, KULL, 6, 2.2) + R(18, 14, 16, 32, KULL, 6, 2.2),
  () => R(-32, 0, 64, 46, "#d9a860", 6, 2.4) + strek("M-12 0V-12H12V0M-32 20H32", S, 3) + R(-6, 15, 12, 11, LYS, 2, 2),
  () => P("M-30 -14Q-30 -26 -16 -26H22L30 -18V2L22 8H-16Q-30 8 -30 -4Z", "#e3a7b4", 2.4) + P("M-14 8H2L6 48H-8Z", "#c98797", 2.4) + strek("M30 -16h8M30 -8h10M30 0h8", "#9aa5b1", 2.4)],
  n = ["bygg", "elektro", "helse", "naturbruk", "mat", "teknologi", "håndverk", "medier", "salg", "frisør"]; return fig(640, 296, R(0, 0, 640, 296, "#e9dcc3", 6, 0) + [30, 168].map(y => R(0, y - 9, 640, 14, TREM, 0, 1.8)).join("") + ting.map((f, i) => { const x = 64 + (i % 5) * 128, y = i < 5 ? 30 : 168; return strek(`M${x} ${y - 4}v18`, S, 4) + G(x, y + 42, .84, f()) + TX(x, y + 112, n[i], { s: 18.5 }); }).join(""), "Ti knagger med hver sin ting: hammer, sikring, hansker, potteplante, kasserolle, fastnøkkel, garn, hodetelefoner, koffert og hårføner. Under står programmene", 610); };
const oppsett = () => { const l = [["1  fra jobben", "Hva skjer hos oss?", "#fdf0c8"], ["2  spørsmålet", "Hva vil jeg finne ut?", "#fbe3d6"], ["3  naturfaget", "Hvorfor skjer det?", "#dbe8f5"], ["4  tallet", "Hva målte eller regnet jeg?", "#e2ecd5"], ["5  forbeholdet", "Når gjelder det ikke?", "#e6def2"]]; return fig(600, 262, l.map(([a, b, f], i) => R(8, 6 + i * 51, 584, 44, f, 6, 2) + TX(26, 35 + i * 51, a, { s: 20, a: "start" }) + TX(224, 35 + i * 51, b, { s: 19, v: 500, a: "start" })).join(""), "Et kort med fem linjer. 1 fra jobben: Hva skjer hos oss? 2 spørsmålet: Hva vil jeg finne ut? 3 naturfaget: Hvorfor skjer det? 4 tallet: Hva målte eller regnet jeg? 5 forbeholdet: Når gjelder det ikke?", 560); };
const krem = () => soylediagram([["samme hansker\nhele veien", 7, "#d98a7a"], ["hansker av,\nsprit, så videre", 1, "#9cc4a0"]].map(([n, v, f]) => [n.replace("\n", " "), v, f]), { b: 520, h: 230, xn: "", yn: "ting med krem på, av 8 (snitt av tre forsøk)", alt: "To søyler: Med samme hansker hele veien ble 7 av 8 ting merket med krem. Med hansker av og sprit ble 1 av 8 merket", maks: 500 });
const skjerm = (n, t) => fig(300, 128, R(6, 6, 288, 116, "#22262e", 9, 3) + R(20, 20, 260, 88, "#0e1116", 5, 0) + TX(150, 84, n, { s: 58, f: "#ffd76a" }), t, 240);
/* ---------- Låven den kvelden ---------- */
const kvelden = () => { const r = terning(269); return fig(640, 372, `<defs><linearGradient id="yfkv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1730"/><stop offset="1" stop-color="#4a4f72"/></linearGradient></defs>` + R(0, 0, 640, 372, "url(#yfkv)", 6, 0) + seri(46, () => C(r() * 640, r() * 170, .7 + r() * 1.1, "#fff", 0)) + P("M0 312Q180 296 340 306T640 300V372H0Z", "#3b4436", 0) + G(320, 312, .6, laavefront(0, 0, 1, { lys: true, port: () => P("M-70 -196H70V0H-70Z", "#ffe7a8", 4, "#efe6d2") })) + seri(8, i => folk(290 + i * 8.6, 312 - (i % 2) * 3, .34 + (i % 3) * .03, "#5b3a1e")) + [[34, 352, .62], [84, 334, .56], [122, 356, .62], [486, 350, .6], [528, 334, .56], [566, 356, .62], [606, 338, .56], [452, 332, .52], [168, 336, .52], [214, 352, .56]].map(([x, y, s], i) => folk(x, y, s, "#161a26", i % 4 === 0 ? 1 : 0)).join(""), "Låven om kvelden med lys ut av porten og mange mennesker inne. Ti mørke skikkelser står ute, spredt på begge sider", 600); };
const kortvis = () => { const l = [["jobben", "begynn der\ndu kan", "#fdf0c8"], ["fordi", "si hvorfor,\nikke bare hva", "#dbe8f5"], ["tallet", "med enhet\nog kilde", "#e2ecd5"], ["men", "når gjelder\ndet ikke?", "#fbe3d6"]]; return fig(640, 112, l.map(([a, b, f], i) => R(i * 162, 0, 154, 110, f, 8, 2) + TX(i * 162 + 77, 32, a, { s: 21 }) + TX(i * 162 + 77, 66, b, { s: 18, v: 500 })).join(""), "Fire kort. Jobben: begynn der du kan. Fordi: si hvorfor, ikke bare hva. Tallet: med enhet og kilde. Men: når gjelder det ikke?", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 11 VIS HVA DU KAN ==================== */
{ navn: "Vis hva du kan", f: knagger(),
  laer: ["finne et tema fra ditt eget yrke som viser naturfag", "bygge en presentasjon med spørsmål, forklaring, tall og forbehold", "gjøre noe praktisk og forklare det samtidig", "se forskjell på et middels og et godt svar"],
  inn: [
    `En kunde på et verksted spør hvorfor bremsene hyler. Lærlingen kan svare: «Det er normalt.» Hen kan også svare: «Klossen svinger mot skiva, omtrent som en fele. Er det bare når det er fuktig, går det over. Hyler det hele tida, er klossen slitt, og da vil jeg se på den nå.»

Begge kan bytte bremser. Bare den ene får kunden tilbake.`,
    `Dette kapitlet handler om å være den andre lærlingen, også når den som spør, er en lærer eller en sensor. Til slutt i kapitlet åpner låven.`
  ],
  del: [
  { navn: "Fra jobben til karakteren", inn: [
    `På yrkesfag har du naturfag i ett år, og du får **én standpunktkarakter**. Den sier hva du kan *når kurset er ferdig*, vist på flere måter: skriftlig, muntlig og praktisk. En dårlig prøve i oktober er ikke en dom. Kan du det i mai, kan du det.

Noen elever trekkes i tillegg ut til eksamen. Den er **muntlig-praktisk med forberedelsesdel**. Skolen eller fylket lager og vurderer den lokalt, så detaljene er ulike. Hvor lang tid du får, og hvilke hjelpemidler som er lov, også kunstig intelligens, er det læreren din som vet. Spør tidlig, og skriv ned svaret. Går du opp som privatist, er det samme eksamensform.

### Velg noe du har luktet på

Mange velger tema etter hva de tror høres fint ut. Da ender de med å snakke om svarte hull når de kan alt om sveisegass. Et godt tema er noe du har *gjort*. Da har du bilder i hodet, ord som sitter, og svar på spørsmålet etter spørsmålet.`,
    { tab: [["Du går på", "Du har kanskje lurt på"], ["bygg- og anleggsteknikk", "Hvorfor sprekker betong når det er kaldt?"], ["elektro og datateknologi", "Hvorfor blir skjøteledningen varm?"], ["helse- og oppvekstfag", "Hvorfor vasker vi oss etter hanskene?"], ["naturbruk", "Hvorfor blir det gule flekker i åkeren?"], ["restaurant- og matfag", "Hvorfor hever ikke deigen i dag?"]] },
    { tab: [["Du går på", "Du har kanskje lurt på"], ["teknologi- og industrifag", "Hvorfor ruster det mest ved skruen?"], ["håndverk, design og produktutvikling", "Hvorfor krymper ull og ikke bomull likt?"], ["informasjonsteknologi og medieproduksjon", "Hvorfor hyler mikrofonen?"], ["salg, service og reiseliv", "Hvilken pakke har minst fotavtrykk?"], ["frisør, blomster, interiør og eksponering", "Hvorfor svir blekingen?"]], t: "Ti spørsmål fra ti programmer. Dine egne er bedre." },
    `### Fem linjer

Alle sakene i denne boka er bygd likt. Bruk samme oppskrift på din.`,
    { f: oppsett(), t: "Kortet. Har du svar på alle fem, har du en presentasjon." },
    { eks: "Yusuf vil snakke om skjøteledninger. Fyll ut kortet.", navn: "Eksempel: fra varm ledning til naturfag", los: ["**Fra jobben:** På et verksted lå en lang skjøteledning kveilet på trommelen med en varmevifte i enden. Plasten var myk.", "**Spørsmålet:** Hvor mye varmere blir en ledning som er kveilet, enn en som ligger rett ut?", "**Naturfaget:** Strøm gjennom motstand gir varme, $P=R\\cdot I^2$. I kveilen kommer varmen ikke bort.", "**Tallet:** Dobles strømmen, blir varmen *fire* ganger så stor. Et termometer ved ledningen med en liten last viser forskjellen, og læreren styrer oppsettet.", "**Forbeholdet:** «Jeg målte med liten last. Med full last ville jeg ikke gjort det i et klasserom, for det kan begynne å brenne.»"] },
    `Legg merke til at forbeholdet her også er HMS. Det gir poeng to ganger.

### Praktisk del: si det mens du gjør det

Når hendene arbeider, blir munnen ofte stille. Da vet ikke læreren om du *forstår* eller bare husker rekkefølgen. Si tre ting for hvert steg: **hva** du gjør, **hvorfor**, og **hva du venter å se**.

- «Jeg tar på briller først, for syra kan sprute.»
- «Jeg måler tre ganger, for én måling kan være flaks.»
- «Jeg venter at den blir varmere. Blir den ikke det, sjekker jeg om termometeret berører bunnen.»

Går noe galt, er det en gave. En ulykke er det ikke, for risikoen vurderte du på forhånd. Men en måling som ikke stemmer, gir deg sjansen til å vise feilsøking. Det er det folk får betalt for.

### Når du ikke vet`,
    { regel: "1. **Si det:** «Det vet jeg ikke.»\n2. **Si hva du vet i nærheten:** «Men jeg vet at varme får de fleste stoffer til å utvide seg.»\n3. **Si hvordan du ville funnet det ut:** «Jeg ville sett i databladet, eller målt lengden før og etter.»", navn: "Tre trinn som slår gjetting" },
    { feil: "«Jeg må bruke vanskelige ord, ellers høres det ikke ut som naturfag.»", rett: "Et fagord er et verktøy. Bruk det når det gjør setningen kortere eller mer nøyaktig, og vis at du vet hva det betyr. «Proteinene denaturerer, altså krøller seg ut, og da stivner egget» er bedre enn både «det skjer en denaturering» og «det blir hardt»." }
  ], oppg: [
    { grad: 1, sp: "Hvor mange standpunktkarakterer får du i naturfag på yrkesfag?", svar: "Én." },
    { grad: 2, sp: "Gjør disse om til spørsmål som kan undersøkes:\na) Lim er spennende.\nb) Sprit er viktig.\nc) Kaffe smaker forskjellig.", svar: "Eksempler:\na) Holder trelim bedre når flatene er pusset?\nb) Hvor lang tid tar det før hendene er tørre med 1, 2 og 3 ml sprit?\nc) Blir kaffen surere når vannet er 80 °C enn når det er 95 °C?" },
    { grad: 3, sp: "Fyll ut de fem linjene på kortet for noe fra ditt eget program. Skriv høyst to setninger på hver linje.", svar: "Sjekk svaret ditt:\n1. Er det et sted, en ting og en hendelse, og ikke et helt tema?\n2. Kan spørsmålet få et svar du ikke vet på forhånd?\n3. Er det et «fordi» i naturfaget?\n4. Har tallet enhet, og sier du hvor det kommer fra?\n5. Er forbeholdet ekte, altså noe som kunne endret svaret?" },
    { grad: 4, sp: "Læreren spør: «Hvorfor måler dere pH i bassenget to ganger om dagen?» En elev svarer: «Fordi det står i reglene.» Skriv et bedre svar i tre setninger, og forklar hva som er bedre.", svar: "Eksempel: «pH avgjør hvor godt kloret virker. Blir vannet for basisk, er det mye mindre av den formen av klor som dreper bakterier. Folk drar med seg svette og såpe hele dagen, så det endrer seg, og derfor holder det ikke å måle bare om morgenen.»\nBedre: Det forklarer mekanismen, sier hva som skjer hvis det er feil, og hvorfor det er akkurat to ganger. Reglene er riktige, men de har en grunn." },
    { grad: 5, sp: "Finn en regel på en arbeidsplass du kjenner, som folk følger uten å vite hvorfor. Finn grunnen, og vurder om regelen fortsatt er god. Hva må til for å endre den på en trygg måte?", svar: "Eksempel: «Alltid hansker ved all kontakt.» Grunnen var å hindre smitte. Nye råd fra 2026 sier at unødvendig bruk kan gi mer smitte.\nTrygg endring: Finn ut hva regelen skulle hindre. Se hva fagfolk sier nå. Spør dem som bruker den. Prøv i liten skala, mål, og bestem på forhånd hva som får dere til å stoppe. Skriv ned den nye regelen *med* grunnen, så neste person slipper å gjette.\nGode svar river ikke regelen før de vet hvorfor den står der." }
  ] },

  { navn: "Samme tema, to svar", inn: [
    `Her er to presentasjoner av samme tema. Begge elevene går på helse- og oppvekstfag, begge har vært i praksis på sykehjem, og begge har forberedt seg like lenge. Les den første, og skriv ned hva du ville svart hvis du var lærer og skulle hjelpe hen videre.`,
    { eks: "Tema: hansker i helsetjenesten.", navn: "Presentasjon A", los: ["«Jeg skal snakke om hansker. Hansker er viktige i helsevesenet. De beskytter mot bakterier og virus. Bakterier er små organismer som har celler, og virus er enda mindre.", "Det finnes mange typer hansker, som vinyl, latex og nitril. Noen er allergiske mot latex.", "Man skal alltid vaske hendene. Man skal bruke hansker når man steller. Det er viktig med hygiene, for ellers kan folk bli syke, og noen kan dø.", "Her viser jeg hvordan man tar på hansker.» (Tar på hansker.) «Og så tar man dem av.» (Tar dem av riktig, men sier ingenting.)", "«Konklusjonen er at hansker er veldig viktig.»"] },
    `Ingenting her er galt. Eleven tar til og med av hanskene på riktig måte, uten å berøre utsiden. Men hen sa ikke at det var det hen gjorde, og da må læreren gjette om det var kunnskap eller flaks.`,
    { eks: "Tema: hansker i helsetjenesten.", navn: "Presentasjon B", f: krem(), los: ["«Første uka i praksis brukte jeg hansker hele tida. I april 2026 kom Folkehelseinstituttet med nye råd: *færre* hansker. Det skjønte jeg ikke. Så jeg lurte på: Hvor mye flytter vi rundt med hanskene på?", "Jeg trodde det ville bli mye, fordi hansken tar på de samme tingene som hånda, men ingen vasker en hanske.", "Jeg hadde krem som lyser i UV-lys, på en øvingsdukke. Så stelte jeg dukken og tok på åtte ting etterpå: dørhåndtak, glass, lysbryter og fem til. Tre ganger med samme hansker, tre ganger der jeg tok dem av og spritet hendene imellom.", "Med samme hansker ble 7, 6 og 8 ting merket. Snittet er 7 av 8. Når jeg byttet, ble det 1, 0 og 2, altså 1 av 8.", "Se her.» (Tar av hanskene, med vrangen ut.) «Jeg holder i mansjetten på utsiden, og så går jeg *under* den andre. Da rører ikke huden den skitne siden. Jeg spriter likevel, for hansker kan ha små hull.", "Forsøket har en svakhet. Krem er ikke bakterier. Den dør ikke, og den kleber mer. Så tallet 7 av 8 sier hvor *hendene* har vært, ikke hvor mange som blir syke.", "Skal vi da slutte med hansker? Nei. Ved blod, avføring og sår må vi ha dem. Det regnes med at det brukes mellom 70 og 175 millioner hansker for mye i Norge i året, så det er både smitte, avfall og penger.", "På avdelingen min henger eskene ved senga. Jeg foreslår at de henger ved vasken i stedet. Da må du forbi spriten først.»"] },
    { tab: [["", "Presentasjon A", "Presentasjon B"], ["start", "et tema", "noe eleven lurte på"], ["naturfag", "fakta på rekke", "forklarer *hvorfor* det flyttes"], ["tall", "ingen", "egne, tre ganger, med snitt"], ["praktisk", "gjør det", "gjør det og forklarer"], ["forbehold", "ingen", "hva kremen ikke kan vise"], ["slutt", "«viktig»", "et forslag til avdelingen"]], t: "Hva som skiller dem." },
    `Presentasjon B er ikke bedre fordi eleven kan flere fakta. Den er bedre fordi hvert faktum *gjør* noe. Tallene svarer på spørsmålet. Forbeholdet viser at hen vet hva hen har målt. Forslaget viser at det kan brukes.

Se også på setningen «Det skjønte jeg ikke». Den er modig, og den virker. Fra da av vil den som hører på, også vite svaret.

### Fra A til B på en ettermiddag

Du trenger ikke begynne på nytt. Gå gjennom det du har, med fire spørsmål:

1. **Hva lurte jeg på?** Sett det først.
2. **Hvor kan jeg skrive «fordi»?** Minst tre steder.
3. **Hva kan telles?** Ett lite forsøk slår ti fakta fra nettet.
4. **Hva kan dette ikke si noe om?** Én setning holder.

### Samtalen etterpå

Spørsmålene kommer ikke for å felle deg. De kommer for å finne ut hvor langt du rekker. Begynner du å få vanskelige spørsmål, går det som regel bra.`,
    { eks: "Læreren spør eleven fra B: «Hva om du hadde brukt såpe i stedet for sprit?»", navn: "Bygg svaret i tre trinn", los: ["**Svar kort:** «Da tror jeg det hadde blitt omtrent like lite krem, kanskje mindre.»", "**Si hvorfor:** «Kremen er fet, og såpe løser fett. Sprit løser den dårligere.»", "**Løft det:** «Men mot norovirus er forskjellen ekte. Det tåler sprit godt, så der er såpe og vann best. Kremen lurer oss altså litt, for den er lik begge steder av en annen grunn.»"] },
    { gjor: "Finn en medelev fra et *annet* program. Hold presentasjonen din på fire minutter. Den andre har bare lov til å si to ting: «Hvorfor?» og «Hvordan vet du det?» Skriv ned hvor du stoppet opp. Bytt. En som ikke kan faget ditt, finner hullene fortere enn en som kan det.", navn: "To spørsmål" }
  ], oppg: [
    { grad: 1, sp: "Hva manglet i konklusjonen til presentasjon A?\na) et fagord\nb) et svar på et spørsmål\nc) en kilde på latex\nd) en takk til læreren", svar: "b) et svar på et spørsmål. Hen hadde ikke stilt noe, og derfor var det ikke noe å konkludere med." },
    { grad: 2, sp: "Regn ut snittene i presentasjon B selv, og skriv begge som prosent av åtte ting.", svar: "(7 + 6 + 8) : 3 = 7. 7 : 8 = 87,5 prosent.\n(1 + 0 + 2) : 3 = 1. 1 : 8 = 12,5 prosent." },
    { grad: 3, sp: "Skriv om disse tre setningene fra A så hver av dem har et «fordi»:\na) «Man skal alltid vaske hendene.»\nb) «Noen er allergiske mot latex.»\nc) «Virus er enda mindre.»", svar: "Eksempler:\na) Vi vasker hendene også etter hansker, fordi hansker kan ha små hull og hendene kan bli skitne når de tas av.\nb) Noen er allergiske mot latex fordi forsvaret deres reagerer på proteiner fra gummitreet. Derfor bruker de fleste steder nitril.\nc) Det at virus er små og ikke har egne celler, betyr noe fordi antibiotika ikke har noe å angripe." },
    { grad: 4, sp: "Finn to svakheter til i forsøket i presentasjon B, og foreslå hvordan hver kunne vært rettet.", svar: "Eksempler:\n1. Eleven visste selv hvilken runde det var, og kan ha tatt lettere på tingene i den ene. Rett: La en annen gjøre stellet uten å vite hva som skal telles.\n2. «Merket» eller «ikke merket» sier ikke hvor mye. Rett: Ta bilde i UV-lys og mål arealet, eller gi 0–3 poeng.\n3. Bare tre ganger og én person. Rett: Fem personer, tre ganger hver.\n4. Rester av krem fra forrige runde. Rett: Vask alt og kontroller med lampa før hver runde." },
    { grad: 5, sp: "Lag en middels og en god åpning (høyst 80 ord hver) om et tema fra ditt eget program. Skriv etterpå hva du gjorde annerledes i den gode, slik at en som går på Vg1 neste år, kan bruke det.", svar: "Eksempel fra restaurant- og matfag:\nMiddels: «Jeg skal snakke om steking av kjøtt. Når man steker kjøtt, blir det brunt og får smak. Det heter Maillard-reaksjonen. Det er viktig å steke kjøtt riktig.»\nGod: «Forrige uke stekte jeg to like biffer. Den ene ble brun på to minutter, den andre ble grå og lå og kokte. Pannen var den samme. Forskjellen var at den ene var tørket med papir. Vann på overflaten holder temperaturen på 100 grader, og bruningen trenger over 140. Jeg skal vise hvor mye en våt overflate koster i tid.»\nHva jeg gjorde: begynte med en hendelse, sammenlignet to ting, forklarte med et tall, og lovet noe konkret." }
  ] },

  { navn: "Siste lass", km: "KM13898 KM13904 KM13905 KM13909 KM13910 KM13918 KM13919 KM13926 KM13933 KM13946 KM13947", inn: [
    `### Fredag: generalprøven

De ti har solgt 266 billetter, én for hver plass på den laveste stauren. Brannvesenet har vært på befaring og godkjent planen for **269 personer** i låven samtidig, med fri vei ut, fire vakter og en teller som virker.

Fredag 13. november klokka 18 slår Ivar på telleren. Alle er inne. Bandet på fire stemmer. Gudrun sitter på en krakk med kaffe. Ikke én gjest har kommet.`,
    { f: skjerm("16", "En skjerm med tallet 16"), t: "Telleren før første gjest." },
    { tenk: "Hvorfor viser telleren 16, og hvorfor blir Sanna hvit i ansiktet? Hva har de ti regnet feil på siden august? Stopp her, og finn det ut før du leser svaret.", svar: "Telleren virker som den skal. Inne står ti elever, fire i bandet, læreren og Gudrun: 10 + 4 + 1 + 1 = 16.\nReglene de slo opp, gjelder *personer*. En person er en som puster. På alle staurene har de skrevet *gjester*. De har talt alle unntatt seg selv." },
    `«Forskriften sier per person», sier Sanna stille. «Den sier ikke noe om billett.»

Det blir ikke sagt noe på en stund. Så tar Tiril fram blyanten.`,
    { eks: "Hvor mange blir de i låven?", navn: "Den siste utregningen", los: ["Gjester, band og vakter: $266+4+4=274$ personer.", "I tillegg de ti, læreren og Gudrun: $274+12=286$.", "Lufta holder til 269. De er 17 for mange.", "«Vi trenger ikke være inne», sier Yusuf. Alle ser på ham. «Jobbene våre er jo egentlig ute.» Han har rett. Da er de 275, med Gudrun. Seks for mange."] },
    `Emil sier det ingen vil høre: De må ringe seks som har kjøpt billett, og be dem la være å komme. Han skriver seks navn på en lapp og sover dårlig.

### Lørdag: seks meldinger

Klokka 9 plinger det i telefonen hans. En familie på fire har hatt omgangssyke i natt. En til har det samme. Så en til. Alle seks spør om de kan få komme likevel hvis de er bedre til kvelden.

«Nei», sier Mathias. «Førtiåtte timer.» Regelen er for dem som jobber med mat, men i et tett rom med 269 mennesker låner han den gjerne.

«Skal vi selge de seks plassene igjen?» spør Emil. Han har alt tatt opp telefonen. Så legger han den ned og regner selv.`,
    { eks: "Hvor mange blir det nå?", navn: "Tallet på døra", los: ["Gjester: $266-6=260$.", "Band og vakter: $260+4+4=268$.", "Lufta: 269. Det er én plass igjen."] },
    `De ti ser på hverandre. Så går Ellen over tunet og banker på hos Gudrun.

### Klokka 20

De står ute, alle ti, og læreren med en termos. Tiril måker ved sidedøra, for det har begynt å snø. Yusuf har hånda på sikringsskapet og kjenner at det er lunkent og ikke varmt. Hodan rekker skåler inn gjennom den gamle høyluka. Wiktoria ligger på kne med lykt og ser på bjelkene under gulvet, som ikke rører seg. Sanna holder et ark foran luftinntaket og ser at det suges fast. Linnea fyller mugger ved tanken. Mathias har førstehjelpsteltet og ingen i det. Ellen vinker bil nummer 36 inn på grusen. Emil teller hoder på bussen. Ivar har skjermen på fanget.`,
    { f: skjerm("269", "En skjerm med tallet 269"), t: "Klokka 20.14. Gudrun gikk inn sist." },
    { f: kvelden(), t: "Siste lass." },
    `De hører bassen gjennom veggen. Den lyse lyden slipper ikke ut, akkurat som det står i kapittel 10.

«Det høres bra ut», sier Ivar. «Tror jeg.»

I pausen går folk ut for å se på snøen. Tallet på skjermen synker, fort og så saktere, til det nesten ikke er noen igjen. «Nå er det plass», sier Ivar.

De går inn. Det er varmt der ennå. Gulvet er fullt av fotspor. Tiril stiller seg der hun sto i oktober, og klapper én gang.

Lyden henger i to og et halvt sekund. Det er det samme tomme rommet, med ti mennesker i.

Ingen sier noe. De har brukt hele høsten på å finne ut hvor mange låven tåler. Den hadde stått der og ventet på dem i 39 år, og det eneste den manglet, var folk.

### Søndag

Klokka 15 er alt båret ut. Gulvet er kostet. Telleren viser 1, og så går Ivar ut, og den viser 0. Han strekker seg opp for å ta den ned.

«La den henge», sier Gudrun.

Staurene står fortsatt mot veggen. Hun har satt opp en til, kortere enn de andre, uten tall. Der står det ti navn.

Låven sto igjen da de gikk.

### Øvingseksamen

Velg én av oppgavene under. Bruk en time på å forberede deg, og fem minutter på å legge fram. Oppgavene tar fra hele boka, og det står ikke hvilket kapittel de hører til.`,
    { regel: "- **En hendelse** fra låven eller din egen jobb.\n- **Ett spørsmål** som kan få et svar.\n- **To kapitler** som møtes. De fleste problemer på jobb har minst to.\n- **Ett tall** du har regnet ut eller målt selv.\n- **En setning som begynner med «men».**", navn: "Dette skal være med" }
  ], oppg: [
    { grad: 1, sp: "Reglene for luft og rømning gjelder antall personer. Nevn tre grupper som er lette å glemme når man bare teller gjester.", svar: "For eksempel ansatte, vakter, artister, renholdere, foreldre som bare skal hente, og den som teller." },
    { grad: 2, sp: "Et kurslokale har en vifte på 780 m³ i timen. Kravet er 26 m³ per person. To kursholdere og én tolk skal være der hele tida. Hvor mange deltakere kan melde seg på?", svar: "780 : 26 = 30 personer. 30 − 3 = 27 deltakere." },
    { grad: 3, sp: "En matbil har 3 kW til rådighet. En suppekjele bruker 2 kW, kjøleboksen 150 W og lyset 60 W. Kan de koble til en vannkoker på 2000 W? Hva ville du foreslått?", svar: "2000 + 150 + 60 = 2210 W. Med vannkokeren: 4210 W. Nei, det er 1210 W for mye.\nForslag: Kok vannet mens kjelen er av, eller ta med varmt vann på termos. Suppa må holde seg over 60 °C, så kjelen kan ikke være av lenge. Mål." },
    { grad: 3, sp: "Et rom på 300 m³ har A = 20 m². Hvor lang er etterklangen? Hva blir den når det kommer 40 personer som hver tar opp som 0,5 m²?", svar: "0,16 · 300 : 20 = 2,4 s. Med folk: A = 20 + 20 = 40 m². 0,16 · 300 : 40 = 1,2 s." },
    { grad: 4, sp: "Lag et kort med fem linjer til øvingseksamenen «Hvorfor er det tryggere å lage suppe i små bokser?». Bruk to kapitler.", svar: "Eksempel:\nFra jobben: En stor kjele med gryterett var fortsatt lunken neste morgen.\nSpørsmålet: Hvor mye fortere kjøles fem små bokser enn én stor kjele?\nNaturfaget: Varmen går ut gjennom overflaten (kapittel 5). Små bokser har mer overflate for hver liter. Mellom 8 og 60 °C dobler bakterier seg fort (kapittel 8).\nTallet: Mål temperaturen i midten hvert kvarter i en bøtte vann og i små bokser med samme vann. Grensen er fra 60 til 10 °C på to timer.\nForbeholdet: Vann er ikke suppe. Tykk suppe leder varmen dårligere fordi den ikke rører på seg, så den virkelige tida er lengre." },
    { grad: 5, sp: "Øvingseksamen: «Et gammelt bygg der jeg bor, kan få et nytt liv.» Velg et bygg, foreslå hva det kan brukes til, og finn det tallet som bestemmer hvor mange det kan ta. Bruk minst tre kapitler. Avslutt med hva du ikke vet, og hvem du må spørre.", svar: "Et godt svar kan være bygd slik:\nBygget: en nedlagt butikk på 150 m² med takhøyde 3 meter.\nBruk: verksted for sykler og en liten kafé.\nTallene: utganger (én dør på 90 cm gir 90 personer, men det bør være to utganger), luft (en vifte på 1300 m³ i timen gir 50 personer), strøm (kurser til kompressor og kaffemaskin). Det laveste bestemmer: luft, 50.\nHusk de som jobber der.\nVelg hva som skal løftes: Viften kan byttes, men da kommer strømmen som neste stav.\nMiljø: Å bruke et bygg som står der, sparer utslippene fra et nytt.\nVet ikke: om det er asbest i taket, hva grunnen er forurenset med, og hva kommunen tillater. Spør: kommunen (bruksendring), brannvesenet, en fagperson på asbest og naboene.\nDet som løfter svaret, er at tallene henger sammen, og at du vet hvor din egen kunnskap slutter." }
  ] }
  ],
  sam: [
    "Begynn med noe du har gjort. Still et spørsmål som kan få et svar.",
    "Fem linjer: fra jobben, spørsmålet, naturfaget, tallet og forbeholdet.",
    "Si hva du gjør, hvorfor, og hva du venter å se, mens du gjør det.",
    "Vet du det ikke, så si det. Si så hva du vet, og hvordan du ville funnet det ut.",
    "Et godt svar har ikke flere fakta. Hvert faktum gjør noe.",
    "Les regelen en gang til. Står det gjest eller person?"
  ],
  samf: kortvis()
}
]];
}
