/* Musikk 5, kapittel 6. Gåten og tabellen står øverst i musikk-5.js */
BOKER["musikk-5"].mer = [...(BOKER["musikk-5"].mer || []), () => { const v = BOKER["musikk-5"].v(), { S, P, C, E, R, G, tx, scene, flate, bust, ansikt, folkerad, arket, sang, tomme, TOM16, O } = v; return [
...(() => {
const { tidslinje, LAT, TEKST, AKK, papirark, horn, buss, trommespor } = v;
/* ---------- Tegninger til kapittel 6 ---------- */
// Bildet fra filmen: fem foran bussen, og en skygge på veien
const filmbilde = () => scene(620, 400, `<rect width="620" height="400" fill="#1a1620"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => R(14, 14 + i * 48, 24, 28, "#f4ecd8", 5, 0) + R(582, 14 + i * 48, 24, 28, "#f4ecd8", 5, 0)).join("") + G(52, 14, 1, v.klipp('<rect width="516" height="372" rx="16"/>', flate(516, 372, ["#e8cf9a", "#f2e0b6", "#d9b574"]) + P("M-10 150L90 70L170 140L270 50L390 150L530 90V240H-10Z", "#b99a63", 0) + `<rect y="206" width="516" height="170" fill="#c9a468"/>` + G(258, 216, 1.15, buss(0, 0, 1, { tre: 1 })) + [["torleif", 92], ["synnove", 170], ["oddarne", 252], ["marit", 334], ["iqbal", 414]].map(([n, x], i) => bust(n, x, 262, 1.15, { ung: 1, munn: i % 2 ? "o" : "" }) + P(`M${x - 25} 262V286H${x + 25}V262`, v.FOLK[n].gen, 2)).join("")
  + `<g fill="#3c2c1a" opacity=".78"><path d="M222 380L236 330Q240 318 258 318T280 330L296 380Z"/><ellipse cx="258" cy="303" rx="15" ry="17"/><path d="M270 296Q288 306 284 330T296 362Q286 366 278 356 272 332 268 312Z"/><rect x="226" y="296" width="26" height="17" rx="3"/><path d="M212 300H228V309H212Z"/></g>` + `<rect width="516" height="372" fill="#a8621c" opacity=".1"/>`)), "Et brunaktig bilde fra en gammel film. Fem unge folk står foran bussen og vinker. Nederst på veien ligger en lang skygge av noen med en flette ned langs ryggen og et filmkamera foran ansiktet.", 620);
// Hornene på taket, nå med alle tre
const trehorn = () => scene(600, 230, flate(600, 230, ["#f6c27a", "#fbe6c0"]) + P("M-10 196H610V250H-10Z", "#f6efd8", 3) + P("M-10 212H610", "none", 3, "", "#2f8f6a") + R(90, 166, 420, 30, "#9aa3b5", 5, 2.6) + [[140, 1.5], [285, 1.02], [410, 1.02]].map(([x]) => P(`M${x} 166V138`, "none", 9) + P(`M${x} 166V138`, "none", 5, "", "#c9ced8")).join("") + horn(108, 130, 3.6) + horn(258, 128, 3) + horn(388, 126, 2.4) + tx(166, 62, "C", { s: 26 }) + tx(306, 66, "E", { s: 26 }) + tx(428, 72, "G", { s: 26 }), "Tre horn på bussens tak: et langt, et middels langt og et kort. De er merket C, E og G.", 560);
const HORN = "C4+E4+G4:.5 C4+E4+G4:.25 C4+E4+G4:.25 C4+E4+G4 C4+E4+G4:.75 C4+E4+G4:.25 C4+E4+G4";
const hornark = () => `<div style="${v.PAPIR};background:#fffdf5;border:1.5px solid #bfb48f;border-radius:6px;padding:.7em .8em .6em;max-width:460px;margin:0 auto;text-align:left"><div style="display:flex;justify-content:space-between;gap:1em;font-weight:700;font-size:.95em"><span>«Hjemveien»: alle hornene</span><span>6 av 6</span></div><div style="font-size:.85em;margin:.1em 0 .4em">4/4 · 96 slag i minuttet · takt 9</div>${F.hor({ n: HORN, i: "messing", bpm: 96 }, { takt: "4/4", b: 400, maks: 440, akk: ["C", "", "", "", "", ""], alt: "Én takt med C-durakkorden i rytmen ti ti-ri ta ta-m-ri ta" })}</div>`;
// Hele låta: takt 1 til 9
const HEL = { sang: LAT.sang + " | C5:4", fele: LAT.fele + " | E4:4", gitar: LAT.gitar + " | C4+E4+G4+C5:4", bass: LAT.bass + " | C3:4" }, STILLE8 = Array(8).fill("r:4").join(" | ");
const TR9 = () => { const t = trommespor(), u = {}; for (const k in t) u[k] = t[k] + "................"; u.basstromme = t.basstromme + "x..............."; u.crash = ".".repeat(128) + "x..............."; return u; };
const helLaat = () => ({ n: HEL.sang, bpm: 96, takt: "4/4", spor: [{ n: HEL.sang, i: "kor" }, { n: HEL.fele, i: "fele", s: .8 }, { n: HEL.gitar, i: "gitar", s: .7 }, { n: HEL.bass, i: "elbass" }, { n: STILLE8 + " | " + HORN, i: "messing" }], tr: TR9() });
const akk9 = n => n.split("|").flatMap((t, i) => t.trim().split(/\s+/).map((_, j) => j ? "" : [...AKK, "C"][i]));
return [
{ navn: "Høre en gang til", f: v.plakat().replace(/<\/svg>(?![\s\S]*<\/svg>)/, G(215, 150, .95, `<g transform="rotate(-7)">` + R(-112, -34, 224, 68, "#fffdf5", 6, 3) + tx(0, -8, "UTSATT TIL", { s: 20 }) + tx(0, 20, "24. OKTOBER 2026", { s: 21, f: "#b3261e" }) + "</g>") + "</svg>"),
  laer: ["bruke fagord om styrke, tempo, klang og form", "forklare hva musikken gjør i en film", "fortelle om en opplevelse så andre skjønner den", "snakke om musikk og identitet med respekt", "løse gåten i kjøreboka"],
  inn: [
    { f: v.logg(6, 7), t: "Den siste siden i kjøreboka, lørdag 30. august." },
    "Mandag 19. oktober. Kulturskolen er fortsatt full av bøtter, og bussen står på skoleplassen. De fem arkene ligger på gulvet. Den siste siden i kjøreboka er lest.",
    "«*Tok med meg den midterste*», leser Iver. «Den midterste hva?»",
    "«Stolen?» sier Kasper. «Broren hans?»",
    "Lørdag er det femtien år og nesten to måneder siden konserten som aldri ble holdt. Børre har alt leid samfunnshuset, for han er optimist. Han har ringt til alle fem fra bandet. Alle stilte det samme spørsmålet, hver for seg: «Kommer de *andre*?»",
    "De har fem dager på seg. Ylva foreslår at de slutter å lete etter noe nytt og begynner å høre skikkelig på det de har."
  ],
  del: [
  { navn: "Ord for det du hører", ferd: ["mu5-begreper"], km: "KM13729", antall: [1, 1, 1, 1, 1], inn: [
    "De spiller opptaket fra vaskekjelleren igjen. «Det var litt … rart?» sier Kasper. «Kjedelig», sier Amina. «Fint!» sier Iver. Alle tre har rett, og ingen har sagt noe de andre kan bruke.",
    "Musikere over hele verden bruker de samme ordene, så de skjønner hverandre selv om de ikke snakker samme språk. Mange av ordene er italienske.",
    "### Styrke",
    "**Dynamikk** er forskjellene i styrke. *Piano* er svakt, og *forte* er sterkt. *Mezzo* betyr middels, og endelsen *-issimo* betyr svært.",
    { tab: [["pp", "p", "mp", "mf", "f", "ff"], ["svært svakt", "svakt", "middels svakt", "middels sterkt", "sterkt", "svært sterkt"]], t: "Fra svakest til sterkest: pianissimo, piano, mezzopiano, mezzoforte, forte, fortissimo." },
    "Styrken kan også gli. **Crescendo** er litt etter litt sterkere, og **diminuendo** er litt etter litt svakere. I notene ser de ut som lange kiler som åpner seg eller lukker seg.",
    "### Tempo",
    { tab: [["Ord", "Betyr", "Kjennes som"], ["largo", "svært langsomt", "en skilpadde som tenker"], ["andante", "rolig", "å gå en tur"], ["allegro", "raskt", "å løpe til bussen"], ["presto", "svært raskt", "bussen kjører"]], t: "Tempoord." },
    "**Accelerando** er raskere og raskere. **Ritardando** er saktere og saktere, og det brukes ofte helt på slutten, slik en bil bremser før den stopper.",
    "### Klang og form",
    "**Klangfargen** er grunnen til at du hører forskjell på en fele og en fløyte selv om de spiller nøyaktig samme tone. Her er vanlige ord best: lys, mørk, myk, hes, sprø, rund, skarp. **Staccato** er korte toner med luft imellom, og **legato** er toner som glir over i hverandre.",
    { rad: [{ f: F.hor({ n: "C4' E4' G4' E4' | D4' r C4' r", i: "klarinett", bpm: 108 }, { takt: "4/4", b: 280 }), t: "Staccato: prikk over eller under." }, { f: F.hor({ n: "C4 E4 G4 E4 | D4:2 C4:2", i: "klarinett", bpm: 80 }, { takt: "4/4", b: 280 }), t: "Den samme melodien, spilt legato: Bind tonene sammen i ett pust." }] },
    "Er det få som spiller, sier vi at lydbildet er **tynt**. Er det mange på én gang, er det **tett**. Spiller alle det samme, er det **unisont**. **Harmoni** er hvordan tonene klinger sammen i akkorder.",
    "### Hva og hvorfor",
    { regel: "Si først **hva** du hører, og så hvilken **virkning** det har.\n\n«*Trommene stopper i to takter.* Da blir jeg spent på hva som kommer.»\n\nMed bare den første delen vet vi ikke hva du mener. Med bare den andre vet vi ikke hva du snakker om.", navn: "To deler" },
    { eks: "Gjør om «det var litt rart» til noe de andre kan bruke.", los: ["**Hør etter én ting om gangen.** Først bare styrken, så bare tempoet, så bare hvem som spiller.", "**Skriv det du kan være sikker på:** «Hvert ark er tynt. Det er bare ett instrument om gangen.»", "**Legg til virkningen:** «Derfor høres det ut som om noen venter på svar.»", "Nå kan de andre være enige eller uenige. Det går ikke an å være uenig i «litt rart»."], navn: "Fra rart til noe" },
    { feil: "«Den er trist fordi den er i moll.»", rett: "Moll kan være trist, men mange glade danselåter går i moll. Se etter flere ting: Er den også langsom? Svak? Mørk i klangen? Da har du en forklaring som holder." },
    "Linh skriver en liste i kjøreboka, under den siste siden.",
    { tab: [["Ark", "Tempo", "Lengde", "Passer med", "Slutter på"], ["1 bass", "96", "8 takter", "C G Am Em …", "G"], ["2 trommer", "96", "8 takter", "–", "brekk"], ["3 sang", "96", "8 takter", "C G Am Em …", "G"], ["4 fele", "96", "8 takter", "C G Am Em …", "G"], ["5 gitar", "96", "8 takter", "C G Am Em …", "G"]], t: "Linhs liste." },
    "«Det er ikke så mye som er *ulikt*», sier hun langsomt. «Er det?»"
  ], oppg: [
    O(1, "Hva betyr ordet?\na) forte\nb) staccato\nc) ritardando\nd) largo", "a) sterkt  b) korte toner  c) saktere og saktere  d) svært langsomt"),
    O(2, "Sett inn riktig fagord.\na) «Kan vi begynne svakt og bli *sterkere og sterkere*?»\nb) «Alle synger *det samme* i verset.»\nc) «Spill tonene *bundet sammen*.»", "a) crescendo  b) unisont  c) legato"),
    O(3, "Se på Linhs liste. Hva er likt på alle arkene, og hva er ulikt? Bruk minst tre fagord.", "Likt: tempoet, antall takter og akkordene på dem som har toner. Ulikt: klangfargen, rytmen og om det er melodi, akkorder, bass eller slagverk. Alle stopper også før de er kommet hjem.", { linjer: 3 }),
    O(4, "Hør på en låt du liker, i ett minutt. Skriv tre setninger: én om tempo, én om dynamikk og én om klangfarge. Alle skal ha en virkning.", "For eksempel: «Tempoet er rolig, så jeg puster saktere. Verset er svakt og refrenget sterkt, så refrenget kjennes som en dør som går opp. Stemmen er hes, og det gjør at jeg tror på det hun synger.»", { linjer: 4 }),
    O(5, "To venner er uenige om en låt. Den ene sier at den er spennende, og den andre at den er masete. Begge har hørt at trommene går i sekstendeler hele tiden. Hvordan kan begge ha rett?", "De er enige om *hva* de hører, men ikke om virkningen. Det første kan sjekkes. Det andre er en opplevelse, og den er ulik fra person til person.", { linjer: 3 })
  ] },
  { navn: "Filmen uten lyd", ferd: ["mu5-film"], km: "KM13726 KM13729", antall: [1, 1, 1, 1, 1], inn: [
    "I kassen de lånte av Odd-Arne, ligger det også en filmrull. På lokket står det *August 75. Uten lyd.* Tirsdag henger de et laken på tavla og ruller den på.",
    { f: filmbilde(), t: "Et bilde fra filmen. Den varer i 40 sekunder." },
    "Fem unge folk vinker foran bussen. De roper noe til den som filmer, og ler. Så hopper bildet, og det er slutt. Det er helt stille i klasserommet. Det kjennes ikke som en glad film. Det kjennes som et minne.",
    { tenk: "Se nøye på bildet. Hvor mange mennesker kan du finne spor etter?", svar: "Seks. Fem står foran bussen, og den sjette er bak kameraet. Se en gang til på skyggen. Den forteller mer enn at det var en person der." },
    "«Vi lager musikk til den», sier Amina.",
    "### Samme bilde, ny historie",
    "Tenk deg at en dør går sakte opp. Med den ene musikken under venter du et monster. Med den andre venter du en valp. *Bildet er det samme.* I et forsøk så 118 personer den samme filmscenen med enten vemodig eller urolig musikk. De som fikk den vemodige, følte med hovedpersonen og syntes at stedet var koselig. De andre opplevde nesten det motsatte.",
    { rad: [{ f: F.hor({ n: "E3:3 F3 | E3:3 D#3 | E3:4", i: "cello", bpm: 54 }, { takt: "4/4", b: 290, nokkel: "f" }), t: "Dør 1: langsomt, svakt og mørkt. Bare halvtoner." }, { f: F.hor({ n: "G4:.5 B4:.5 D5 B4:.5 D5:.5 G5 | E5:.5 D5:.5 B4 G4:2", i: "floyte", bpm: 132 }, { takt: "4/4", b: 290 }), t: "Dør 2: raskt, lett og lyst. Hopp i G-dur." }] },
    "Virkemidlene har du alt: **tempo**, **styrke**, **dur og moll**, **lyst og mørkt**, og **stillhet**. Et **virkemiddel** er noe du bruker med vilje for å få noen til å føle eller forstå noe.",
    { tab: [["Du vil at vi skal …", "Prøv"], ["være redde", "mørke, lange toner, små skritt, plutselig stille"], ["være spente", "et ostinat som blir raskere og sterkere"], ["le", "korte toner, store hopp, en trombone som glir"], ["savne noen", "ett instrument alene, legato, god tid"]], t: "Forslag, ikke regler." },
    "### En melodi som er en person",
    "Et **ledemotiv** er en liten melodi som hører til en figur, et sted eller en idé. Når du har hørt den noen ganger, trenger filmen bare å spille den, så *vet* du hvem som er i nærheten. Den samme sommeren som Bremselyset var på turné, gikk det en film om en hai på kino i USA. Komponisten **John Williams** ga haien *to toner*, en halvtone fra hverandre. Du ser nesten ikke haien i første halvdel av filmen. Du hører den.",
    { rad: [{ f: F.hor({ n: "C4:.5 G4:.5 G4 E5:2", i: "trompet", bpm: 116 }, { takt: "4/4", b: 230 }), t: "En modig en: store hopp opp i C-dur." }, { f: F.hor({ n: "E4 D#4 E4:.5 C4:1.5", i: "fagott", bpm: 76 }, { takt: "4/4", b: 230 }), t: "En lur en: små skritt og et fall." }] },
    "### Hvem hører musikken?",
    "Noen ganger hører **figurene** musikken også: en radio på kjøkkenet, et korps i gata, en som plystrer. Andre ganger er det **bare vi** som hører den. Det sitter ikke noe orkester i ørkenen. Musikken kan også si noe *annet* enn bildet. Glad musikk til noe trist kan være sterkere enn trist musikk. Det kaller vi **kontrast**.",
    { visste: "For hundre år siden var filmene uten lyd, men kinoen var ikke stille. En pianist, en organist eller et helt orkester satt i salen og spilte mens filmen gikk. Musikerne fulgte med på bildet og måtte være klare hvis filmrullen røk." },
    { eks: "Lag musikk til 40 sekunder film.", los: ["**Se filmen uten lyd** to ganger, og skriv når noe forandrer seg: *0 s: bussen. 12 s: de vinker. 31 s: noen ler. 38 s: hopp. 40 s: slutt.*", "**Bestem hva publikum skal føle** på hvert sted. Bare ett ord: *vei, glede, latter, savn*.", "**Velg virkemidler:** ostinat på gitaren for veien, dur og korte toner for gleden.", "**Regn ut takter:** I 96 BPM varer en takt i 4/4 i $4 · 60 : 96 = 2{,}5$ sekunder. Førti sekunder er 16 takter.", "**Spill mens filmen går.** Én ser på bildet og gir tegn. Etter hoppet: la det være stille."], navn: "Musikk til filmrullen" },
    "De spiller sammen, alle fem, mens filmen går på lakenet. Da den er slutt, sitter de og ser på det hvite. «Skal vi ta den en gang til?» sier Børre. Stemmen hans er litt rar."
  ], oppg: [
    O(1, "Hvilke virkemidler kjenner du igjen? Skriv tempo, styrke, stillhet eller lyst og mørkt.\na) Alt stopper rett før døra går opp.\nb) Tonene går lenger og lenger ned.\nc) Slagene kommer tettere og tettere.", "a) stillhet  b) lyst og mørkt  c) tempo"),
    O(2, "Hører figurene musikken, eller er det bare publikum?\na) Et korps marsjerer forbi vinduet.\nb) Fioliner spiller mens to stykker går seg vill i skogen.\nc) En taxisjåfør skrur opp radioen.", "a) figurene også  b) bare publikum  c) figurene også"),
    O(3, "Lag et ledemotiv på fire til seks toner for deg selv eller en figur du finner på. Skriv det ned, og forklar valgene dine.", "Et godt svar kobler tonene til figuren: «Store hopp fordi hen er modig», eller «samme tone tre ganger fordi hen aldri gir seg».", { f: tomme(1, { takter: 2, b: 380 }), linjer: 2 }),
    O(4, "Tegn en tidslinje for 40 sekunder film. Sett inn fire hendelser, ett ord for følelsen og ett virkemiddel for hver.", "Sjekk: Forandrer musikken seg når bildet gjør det? Har du brukt minst tre ulike virkemidler? Er det et sted med stillhet?", { f: tidslinje([{ biter: [["", 40, ""]] }, { biter: [["", 40, ""]] }], { sum: 40, steg: 5, alt: "En tom tidslinje på 40 sekunder med to linjer" }), bred: true }),
    O(5, "En reklame bruker en kjent og kjær sang for å selge brus. Hvorfor tror du de betalte for akkurat den sangen? Er det greit å bruke følelser slik? Begrunn.", "Folk har alt minner og gode følelser til sangen, og de flytter seg over på brusen. Hva som er greit, kan man være uenig om, men et godt svar sier hvem som tjener på det, og om vi merker det.", { linjer: 4 })
  ] },
  { navn: "Jeg skvatt da", ferd: ["mu5-opplevelse"], km: "KM13726", antall: [1, 1, 1, 1, 1], inn: [
    "Onsdag er det regn. Børre setter på et stykke uten å si hva det er. «Lukk øynene», sier han. «Ingen riktige svar.» De hører en melodi så enkel at de kunne ha spilt den selv. Svakt. Og en gang til, enda svakere. Kasper sklir ned i setet.",
    "Så kommer det et slag som får ham til å slå hodet i bagasjehylla.",
    ...sang("overraskelsen", { deler: [[1, 8], [9, 16]], akk: false, t: "Alt er svakt til den aller siste akkorden. Hva tror du komponisten ville?", gjor: "1. Spill takt 1–8 svakt, *p*.\n2. Spill takt 9–16 enda svakere, *pp*. Ikke se opp, og ikke smil.\n3. Alle treffer den siste tonen på likt, *ff*. Bruk grytelokk hvis dere har.\n4. Spill den for noen som ikke har hørt den, og se på dem." }),
    "**Joseph Haydn** laget symfonien i 1791, og den ble spilt i London året etter. Det fortelles ofte at han ville vekke folk som sov i salen. Det er ikke sikkert, men det er en god historie. Smellet virker i alle fall fortsatt.",
    "### Tre spørsmål",
    "En opplevelse er *din*, og den kan ikke være feil. En annen kan høre det samme og kjenne noe helt annet, for vi har ulike minner og ulik smak. Men vil du at andre skal forstå din, trenger de tre ting:",
    { tab: [["Spørsmål", "Eksempel", "Kan sjekkes?"], ["Hvor og når var det?", "«I bussen på onsdag, i regnet.»", "ja"], ["Hva hørte du?", "«Et kraftig slag etter mye svakt.»", "ja"], ["Hva følte du?", "«Jeg skvatt, og så måtte jeg le.»", "nei, bare du vet det"]], t: "Tre spørsmål til en opplevelse." },
    "Så knytter du dem sammen med **da** eller **fordi**: *Jeg skvatt da det kom et kraftig slag, fordi alt var så svakt rett før.* Nå vet alle hvor i musikken det var, og hvorfor det virket på deg.",
    { eks: "Skriv om en konsert så en som ikke var der, skjønner det.", los: ["**Hvor og når:** *På lørdag spilte skolekorpset i Øvre Granås.*", "**Hva som ble spilt:** *De spilte en vals og to marsjer.*", "**Øyeblikket du husker best:** *Midt i valsen sluttet alle å spille, og bare én fløyte holdt fram.*", "**Hva du følte, og hvorfor:** *Jeg holdt pusten, for det hørtes ut som om den hadde gått seg bort.*"], navn: "Fire setninger er nok" },
    "### Uten ord",
    "Du kan også danse en opplevelse, tegne den, spille den eller lage et bilde til omslaget. Tegn en strek mens du hører: Går melodien opp, går streken opp. Er det sterkt, trykker du hardere.",
    { f: F.kurve("G4:.5 G4:.5 B4:.5 B4:.5 D5:.5 D5:.5 B4 C5:.5 C5:.5 A4:.5 A4:.5 F#4:.5 F#4:.5 D4", { b: 560 }), t: "De fire første taktene av stykket over, tegnet som en strek." },
    { feil: "Å dømme etter fem sekunder.", rett: "Hør to ganger. Den første gangen lytter du bare. Den andre leter du etter hva musikerne gjør. Musikk som er ny for deg, blir ofte bedre tredje gang." },
    { gjor: "1. Velg et stykke ingen i gruppa har hørt før, gjerne fra en annen kant av verden enn dere pleier.\n2. Hør det i stillhet. Ingen miner.\n3. Alle skriver to setninger: «Jeg hørte …» og «Jeg følte … da …».\n4. Les opp. Den som leser, får ingen kommentarer, bare spørsmål.\n5. Hør det en gang til. Hvem hørte noe nytt?", navn: "Lytterunde" },
    "I bussen har alle skrevet om opptaket fra vaskekjelleren. Ylva leser sin: «*Jeg hørte fem stemmer, én om gangen. Jeg følte at de satt i hvert sitt rom.*» Hun ser opp. «Og det gjorde de jo. I femti år.»",
    "Regnet trommer på taket. Ingen sier noe på en stund."
  ], oppg: [
    O(1, "Hva forteller setningene om? Skriv *sted og tid*, *hørte* eller *følte*.\na) Bassen spilte alene i begynnelsen.\nb) Jeg fikk lyst til å reise bort.\nc) Det var siste dag før ferien.\nd) Den siste tonen varte lenge.", "a) hørte  b) følte  c) sted og tid  d) hørte"),
    O(2, "Sett setningene sammen med *da* eller *fordi*.\na) Jeg ble rolig. Fela spilte lange toner.\nb) Alle lo. Trombonen skled ned.", "For eksempel: a) Jeg ble rolig fordi fela spilte lange toner.  b) Alle lo da trombonen skled ned."),
    O(3, "Tegn musikken som en strek mens du hører på et stykke i ett minutt. Merk av ett sted der noe forandrer seg, og skriv hva som skjedde.", "Et godt svar viser stedet og sier hva musikerne gjorde, for eksempel «her kom trommene inn».", { linjer: 2, f: F.svg(560, 130, `<rect x="1" y="1" width="558" height="128" rx="8" fill="none" stroke="currentColor" stroke-width="1.5"/>`, { alt: "Et tomt felt til å tegne i", maks: 600 }), bred: true }),
    O(4, "Skriv fire setninger om en gang musikk gjorde noe med deg. Bruk oppskriften i teksten.", "Sjekk: Er det med hvor og når, hva du hørte, øyeblikket du husker, og hvorfor det virket?", { linjer: 5 }),
    O(5, "Er det mulig å si at noen har opplevd et stykke *feil*? Når går det an å være uenig med noen om musikk, og når gjør det ikke det?", "Følelsen kan ikke være feil. Men det vi hører, kan sjekkes: Sier noen at trommene sluttet, og de ikke gjorde det, så er det feil. Vi kan også være uenige om hvorfor noe virker.", { linjer: 4 })
  ] },
  { navn: "Musikken og meg", ferd: ["mu5-identitet"], km: "KM13724", antall: [1, 1, 1, 1, 1], inn: [
    "Torsdag bærer de stoler i samfunnshuset. I gangen henger gamle bilder: korps, danselag, et kor på 80 personer og et band med svart sminke som visst nok heter Myrdød. «Det der er mamma», sier Iver.",
    "**Identitet** er det som gjør at du er deg: språket ditt, folkene rundt deg, det du liker, og det du drømmer om. Musikk er en del av det for mange. For noen betyr den alt, og for andre litt. Begge deler er greit.",
    "### Et minne på tre toner",
    "Hjernen husker en sang sammen med stedet, folkene og følelsen. Derfor kan tre toner sende bestefar rett tilbake til en sommer for femti år siden. Folk som har glemt mye på grunn av sykdom, kan ofte synge hele sanger fra de var unge.",
    "### Et lag",
    "Når mange synger likt, kjennes det som om de er ett. Det heter **allsang**, og du finner det på fotballkamper, i kirker, på konserter og 17. mai. Et lag kan også stenge noen ute. Et godt lag har plass til en til.",
    ...sang("nordmannen", { vers: [1, 4, 5], noter: { b: 500, maks: 540 }, t: "E-moll, med ett fast kryss. Se etter Diss i takt 6. Her er tre av de fem versene.", gjor: "1. Teksten er på nynorsk av Ivar Aasen. «Heve» betyr *har*, «fenge» er *fått*, «liene» er *skråningene*, og «venare» er *vakrere*.\n2. Klapp den punkterte begynnelsen: *lang-kort, lang*.\n3. Syng første vers rolig. La andre vers vokse fra *p* til *f*.\n4. Hva er det «nordmannen» i sangen drømmer om, og hvorfor blir han likevel?" }),
    "Aasen skrev om bønder ved havet i 1863. Synger vi den sangen i dag, synger folk med foreldre fra Lofoten, Lahore, Hanoi og Mogadishu med. Den samme sangen kan bety hjem for alle sammen, og ulike hjem.",
    "### Musikk som ble forbudt",
    "**Samene** er urfolk i Norge, Sverige, Finland og Russland, og **joiken** er en av de eldste sangtradisjonene i Europa. En joik handler ikke *om* noen. Du joiker *personen*, eller fjellet eller reinen. Den er et bilde i toner. Mange samer har sin egen personlige joik, ofte fått som gave, og den tilhører den som blir joiket. På nordsamisk heter den *luohti*, på lulesamisk *vuolle* og på sørsamisk *vuelie*.",
    "I mange år ville myndighetene i Norge at samene skulle slutte å snakke og leve som samer. Det kalles **fornorsking**. Mange steder var det ikke lov å joike på skolen, og noen kalte joiken syndig. Folk sluttet å joike når andre hørte på. Men den ble ikke borte.",
    "I dag høres joik på store scener, i film og på festivaler. **Nils-Aslak Valkeapää**, som også het *Áillohaš*, ga ut joikeplate i 1968 og joiket da OL ble åpnet på Lillehammer i 1994. **Mari Boine** blander joik med rock og jazz, og sangen *Gula Gula* fra 1989 er kjent over hele verden. **Marja Mortensson** synger på sørsamisk, et språk bare noen hundre mennesker snakker. For dem er musikken også en måte å si på: *Vi er her.*",
    { f: F.bilde("samisk_konsert", { navn: true, anim: false }), t: "En samisk konsert i dag." },
    { regel: "Vi har ikke trykt noter til noen joik i denne boka. Joiker blir best lært av folk som kan dem, og en personlig joik skal du ikke bruke uten å ha spurt. Hør på samiske artister i stedet, og fortell hvem du hører på.", navn: "Hvorfor det ikke er noter her" },
    "### Klær, alder og land",
    "Å tro at du vet hva noen liker fordi du ser hvor gamle de er, hva de har på seg, eller hvor foreldrene kommer fra, er en **fordom**: å dømme før du kjenner. Et band med svart sminke kan bestå av en barnehagelærer, en baker og moren til Iver.",
    { feil: "«Den musikken er teit.»", rett: "«Hva hører du i den?» Da får du vite noe om musikken *og* om personen. Du trenger ikke like den selv etterpå." },
    "Smaken din forandrer seg hele livet. Det du syntes var teit da du var åtte, kan bli det du elsker som femtenåring. Et **forbilde** er en du ser opp til og lærer av, men det betyr ikke at du skal bli en kopi. Og hva du vil fortelle om deg selv, bestemmer du. Du kan ha en favorittlåt som bare er din.",
    { gjor: "1. Velg en låt som gir deg et *minne*.\n2. Velg en du liker å høre *sammen med andre*.\n3. Velg en som er *bare din*.\n4. Skriv én setning om hver. Bestem selv om noen skal få se lista.", navn: "Lydsporet ditt" },
    "### Nå kan du løse den",
    "Torsdag kveld sitter de igjen alene i salen. De har fem ark, ei kjørebok, en film og to dager. Du har akkurat det samme som dem. Stopp her, bla tilbake, og prøv selv før du leser det neste.",
    { tab: [["Spørsmål", "Hvor du kan lete"], ["1. Hvordan skal arkene spilles?", "Linhs liste, klippene i vaskekjelleren og regelen for to melodier som passer sammen"], ["2. Hva mangler helt til slutt, både i akkordene og i teksten?", "ark 1, brekket på ark 2 og rimene på ark 3"], ["3. Hvem er nummer seks om bord?", "kjøreboka, og hvem Gerd teller med"], ["4. Hva er «den midterste», og hvilken tone har den?", "taket på bussen og alt du vet om treklanger"], ["5. Hvem var det?", "sjutallene, filmen, og hvem som visste et navn for tidlig"]], t: "Fem spørsmål. Svarene kommer i neste del." }
  ], oppg: [
    O(1, "Hva passer til ordet? Skriv allsang, fordom, forbilde eller joik.\na) å dømme noen før du kjenner dem\nb) en samisk sangtradisjon\nc) når alle synger sammen\nd) en du lærer av og ser opp til", "a) fordom  b) joik  c) allsang  d) forbilde"),
    O(2, "Hva er forskjellen på å joike *om* noen og å joike *noen*? Forklar med egne ord.", "Joiken er selve bildet av personen i toner. Den forteller ikke en historie om personen, slik en vise kan gjøre."),
    O(3, "Spør en voksen om en låt som minner dem om da de var på din alder. Skriv hvem, hvilken låt, hvor de var, og hva de husker.", "Sjekk: Har du spurt om det er greit å dele svaret med klassen?", { linjer: 4 }),
    O(4, "Hvorfor kan det gjøre vondt å få høre at musikken din er teit? Skriv hva du kunne ha sagt i stedet til en som liker noe du ikke liker.", "Musikken kan være knyttet til minner, familie og hvem du er. Da kan det kjennes som om *du* er teit. Spør heller: «Hva er det beste stedet i låta?»", { linjer: 3 }),
    O(5, "Skriv svarene dine på de fem spørsmålene i tabellen. Ta med ett bevis for hvert svar.", "Svarene står i neste del av kapitlet. Sammenlign bevisene dine med dem elevene brukte.", { linjer: 8, bred: true })
  ] },
  { navn: "Klokka sju", km: "KM13723 KM13728 KM13724", inn: [
    "Fredag, rett etter skolen, sitter Linh foran datamaskinen med opptaket fra vaskekjelleren. Hun tar tak i klippet med ark 2 og drar det mot venstre. Så ark 3. Så 4. Så 5.",
    { f: tidslinje([{ navn: "Bass", biter: [["ark 1", 20, "#6fb1e0"]] }, { navn: "Trommer", biter: [["ark 2", 20, "#f0b429"]] }, { navn: "Sang", biter: [["ark 3", 20, "#e89a8c"]] }, { navn: "Fele", biter: [["ark 4", 20, "#8fce9b"]] }, { navn: "Gitar", biter: [["ark 5", 20, "#c3a5ee"]] }], { sum: 25, steg: 5, navn: 1, alt: "En tidslinje med fem spor under hverandre: bass, trommer, sang, fele og gitar. Alle klippene begynner på 0 og slutter på 20 sekunder." }), t: "De samme klippene, men nå begynner alle på null." },
    "«Alle sier *takt 1 til 8*», sier hun. «Ikke 9 til 16. Ikke 17 til 24. Det er ikke fem deler. Det er *én* låt.» Hun trykker på start.",
    "Bassen. Trommene. Kasper, som ikke er alene lenger. Fela legger seg inntil stemmen, for det meste en ters under, som om den har stått der hele tiden. Gitaren fyller alle hullene. Amina reiser seg. Etter tjue sekunder kommer brekket, og så …",
    "Ingenting. Alle fem holder pusten.",
    { f: `<b>«Hjemveien», takt 1 til 8</b>` + F.hor({ n: LAT.sang, bpm: 96, takt: "4/4", spor: [{ n: LAT.sang, i: "kor" }, { n: LAT.fele, i: "fele", s: .8 }, { n: LAT.gitar, i: "gitar", s: .7 }, { n: LAT.bass, i: "elbass" }], tr: trommespor() }, { takt: "4/4", b: 620, maks: 640, tekst: TEKST, akk: LAT.sang.split("|").flatMap((t, i) => t.trim().split(/\s+/).map((_, j) => j ? "" : AKK[i])), t: "Hør alle arkene samtidig" }), t: "Melodien står her. De andre stemmene spiller under." },
    { eks: "Er det tilfeldig at arkene passer sammen? Sjekk den første tonen i hver takt.", los: ["Skriv opp tonen på det første slaget på hvert ark, takt for takt.", "Takt 1: sangen har G, fela E, gitaren C og bassen C. Til sammen: **C, E, G**. Det er C-akkorden.", "Takt 2: H, G, H og G. Alle er med i G-akkorden (G, H, D).", "Takt 3: A, C, C og A. Alle er med i Am (A, C, E).", "Takt 4: E, H, H og E. Alle er med i Em (E, G, H). Slik fortsetter det."], navn: "Beviset" },
    { tab: [["Takt", "1", "2", "3", "4", "5", "6", "7", "8", "9"], ["Sang", "G", "H", "A", "E", "G", "D", "C", "G", "?"], ["Fele", "E", "G", "C", "H", "E", "H", "A", "D", "?"], ["Gitar", "C", "H", "C", "H", "C", "H", "C", "H", "?"], ["Bass", "C", "G", "A", "E", "C", "G", "A", "G", "?"], ["Akkord", "C", "G", "Am", "Em", "C", "G", "Am", "G", "**?**"]], t: "Første tone i hver takt." },
    "### Det som mangler",
    "«Den vil hjem», sier Ylva. «G vil alltid til C.»",
    "«Brekket også», sier Amina. «Et brekk skal lande. Det er hele poenget med et brekk.»",
    "Kasper synger den siste linja for seg selv. «*Ingen kjører helt alein når vi synger bussen* … *Frem*, og så noe som rimer på *frem*. Vi hadde fem ord på lista.» Han blir stille. Så synger han det, på tonen C, rett over H-en han sto på. *Hjem.*",
    "Det er takt 9. **C-dur, og ordet «hjem».** Den står ikke på noen av arkene. Den må stå på det sjette.",
    "### Den midterste",
    "«*6 om bord*», leser Iver. «*5 om bord. 4.* Og den siste dagen, når alle fem har gått av: *1 om bord*.» Han ser opp. «Bussen kan jo ikke kjøre seg selv. Nummer seks er *sjåføren*!»",
    "«Men sjåføren spilte ingenting», sier Kasper.",
    "«Jo», sier Ylva. Hun har alt åpnet døra og er på vei opp stigen til taket. To horn. To skruehull mellom dem, og en lys flekk der det en gang har sittet et til. «*Sjåføren tutet med alle hornene.* Iqbal sa det den første dagen. *Tok med meg den midterste!* Det er et *horn* som er borte.»",
    "«Se på filmen», roper Linh nedenfra. «Der er det *tre*!»",
    { eks: "Hvilken tone hadde hornet i midten?", los: ["Hornene som er igjen, har tonene C og G. Hornet stod imellom, så tonen ligger mellom C og G.", "En treklang på C har C, *en tone til* og G. Den er enten E (dur) eller Ess (moll).", "Akkorden først på gitararket heter **C**, ikke Cm. Ingen av arkene har en eneste b.", "I takt 1 spiller fela **E** mens bassen har C.", "**Svaret er E.** Med den blir den tomme lyden til en C-durakkord."], navn: "Tonen som er borte" },
    "«Så sjåføren skrudde den av og tok den med seg», sier Amina. «Hvem *gjør* sånt?»",
    "### Sjuerne",
    "Linh har kjøreboka i fanget. Hun ser på datoene: 27.8. Sjutallet har en strek tvers over. Så ser hun på nøkkelen som henger i rattet, og på papplappen med *1967-modell*. Den har også en strek tvers over sjutallet.",
    { rad: [{ f: v.logg(3, 4), t: "Kjøreboka, 1975." }, { f: v.merkelapp(), t: "Nøkkelen, 2026." }] },
    "«Hvem banket denne rytmen på bussen?» sier hun og klapper den som står bakerst i boka. *Ti ti-ri ta ta-m-ri ta.*",
    "«Gerd», sier Iver.",
    "«Hvem visste at Synnøve het Synnøve, før vi hadde sagt det til noen?»",
    "«Gerd», sier Ylva.",
    "«Hvem har startet bussen hver vår i femtien år? Hvem teller alltid sjåføren med? Og hva var det som hang på kjøkkenet hennes, med lavendel i?»",
    "Ingen svarer. De løper.",
    "### Gerd",
    { f: ansikt("gerd"), side: true, t: "Gerd Myhre, sjåfør." },
    "Hun sitter ved kjøkkenbordet da de kommer. Trakta av messing er tatt ned fra kroken. Lavendelen ligger i en skål.",
    "«Dere brukte sju uker», sier hun. «Jeg trodde det skulle ta to.»",
    "«Hvorfor sa du ikke noe?» sier Kasper.",
    "«Dere spurte aldri. Dere sa *han*. ‘Vet du hva han het, han som kjørte?’ Jeg var tjuefire år og den eneste i bygda med busslapp. Jeg kjørte dem hver meter.» Hun ser ikke sint ut. Bare litt som en som har ventet på en buss.",
    "Kasper blir rød. Han tenker på Marit og trommene. «Unnskyld», sier han. «Vi gjorde det *en gang til*.»",
    "«Det går fort», sier Gerd. «Derfor må man sjekke.»",
    "Så forteller hun resten. Bandet hadde skrevet en låt med plass til alle, også til den som satt foran. Hun skulle ha den siste takten, med hornene, og ingen andre. Så gikk de av, én etter én, og alle hadde en god grunn. Alle trodde at de andre klarte seg.",
    "«Jeg sto utenfor samfunnshuset klokka sju den lørdagen. Hundre mennesker og ikke noe band. Da skrudde jeg av hornet. Jeg tenkte at hvis takt 9 ikke går an å spille uten meg, så må de komme tilbake og hente meg.» Hun rekker Ylva et ark. «Det gjorde de ikke. De trodde alle sammen at det var *dem* det var noe galt med.»",
    { f: hornark(), t: "Ark 6. Rytmen har du sett før." },
    "### Lørdag 24. oktober",
    "Klokka sju er det 140 mennesker i Tverrbygda samfunnshus. Bussen står inntil veggen med nesa mot det åpne vinduet. På taket sitter det tre horn.",
    { f: trehorn(), t: "C, E og G." },
    "Iqbal kommer først. Så Marit, med trommestikker i jakkelomma. Synnøve og Torleif kommer i samme bil og har visst ikke sluttet å snakke siden Furumo. Odd-Arne har skrudd en ny streng på gitaren. De blir stående i en ring på gulvet. Først er det ingen som vet hvor de skal se.",
    "«Jeg trodde dere var sinte på meg», sier Iqbal.",
    "«På *deg*?» sier alle de andre samtidig.",
    "Så setter de seg, to og to: Iqbal med bassen og Ylva ved tangentene. Marit og Amina ved hver sin tromme. Synnøve og Kasper. Torleif og Iver. Odd-Arne og Linh. Børre har fått rødt lys på opptakeren. Og ute, bak rattet, med vinduet åpent og hånda på snora, sitter Gerd.",
    "Marit teller inn. *En – to – en to tre fire.*",
    { les: "Hjemveien", av: "Bremselyset, 1975. Laget til denne boka.", tekst: "Sving på sving og stein på stein,\nén vil sove, én vil frem.\nIngen kjører helt alein\nnår vi synger bussen hjem.", dikt: true, f: F.hor(helLaat(), { takt: "4/4", b: 620, maks: 640, tekst: TEKST + " hjem.", akk: akk9(HEL.sang), t: "Hør alle seks" }), t: "Melodien med takt 9. I den siste takten kommer hornene, basstromma og crashen sammen." },
    { f: `<b>Andrestemmen</b>` + F.noter(HEL.fele, { takt: "4/4", b: 560, maks: 640 }), t: "Fele, eller en som synger." },
    { f: `<b>Bassen</b>` + F.noter(HEL.bass, { takt: "4/4", b: 560, maks: 640, nokkel: "f" }), t: "Bassen lander på C." },
    { gjor: "1. Del dere i seks. Hver gruppe øver bare på sitt ark: bass, trommer, sang, andrestemme, gitar og horn. Finn arkene i kapitlene foran.\n2. Slå arkene sammen to og to: bass med trommer, sang med andrestemme.\n3. Alle spiller takt 1–8 og stopper. Kjenn hvor mye det trekker mot takt 9.\n4. Hornet kan være tre stemmer som synger «tut» på C, E og G, i rytmen på ark 6.\n5. Ta to runder. Hopp over takt 9 første gang, og gå rett tilbake til takt 1.\n6. Ta det opp. Spør alle først.", navn: "Slik gjør dere" },
    "Den siste tonen henger lenge under taket. Så begynner noen bakerst å klappe på 2 og 4.",
    "Etterpå, når folk har gått, finner Linh kjøreboka på rattet. Under den siste linja fra 1975 står det en ny, med blyant. Sjutallet har en strek tvers over.",
    { f: scene(620, 118, `<rect width="620" height="118" fill="#fbf3dc"/>` + R(0, 0, 620, 38, "#2f8f6a", 0, 0) + tx(16, 26, "KJØREBOK", { s: 18, a: "start", f: "#fff" }) + tx(604, 26, "oktober 2026", { s: 16, a: "end", f: "#fff", v: 500 }) + P("M128 38V118", "none", 1.4, "", "#d8a39a") + v.pennen(16, 68, "Lørdag", 17) + v.hskrift("24.10.", 18, 98, 21, { w: 1.7 }) + tx(144, 68, "Tverrbygda", { s: 17, a: "start", f: "#23407a" }) + v.pennen(262, 68, "kl.", 18) + v.hskrift("19.07", 290, 68, 16, { strek: true, w: 1.6 }) + v.pennen(144, 97, "Alle på plass. 12 om bord.", 20), "En ny linje i kjøreboka: Lørdag 24.10. Tverrbygda klokka 19.07. Alle på plass. 12 om bord. Sjutallet har en strek tvers over.", 560), t: "De begynte sju minutter for sent. Det gjør de fleste konserter." },
    "Så synger alle den gamle sangen man synger når noe er over og ingen har lyst til å gå.",
    { tenk: "Du kan den fra kapittel 2. Hva heter den, og hvilke fem toner er den laget av?", svar: "«Auld Lang Syne». I G-dur, slik den står i boka, bruker den bare G, A, H, D og E." }
  ], oppg: [
    O(1, "Gerd skrev «12 om bord». Hvem er de tolv?", "Iqbal, Marit, Synnøve, Torleif og Odd-Arne, Ylva, Amina, Kasper, Linh og Iver, og Børre og Gerd."),
    O(2, "Hvilken akkord blir det hvis hornet i midten hadde hatt tonen Ess i stedet for E? Hvordan ville slutten ha kjentes?", "C-moll. Da ville låta ha landet på riktig grunntone, men mørkere enn vi venter etter så mange toner uten fortegn."),
    O(3, "Sjekk takt 5 til 8 i tabellen på samme måte som i eksemplet. Hvilke toner er det til sammen, og passer de i akkorden?", "Takt 5: G, E, C, C (C-dur). Takt 6: D, H, H, G (G-dur). Takt 7: C, A, C, A (A og C i Am). Takt 8: G, D, H, G (G-dur). Alle passer.", { linjer: 3 }),
    O(4, "Finn tre spor i boka som pekte mot Gerd, og som du *kunne* ha lagt merke til. Hvorfor er det lett å overse dem?", "For eksempel sjutallet med strek, trakta på kjøkkenet, rytmen hun banket, at hun nevnte Synnøve, eller fletta i skyggen på filmen. Vi overser dem fordi elevene sier «han», og fordi mange ser for seg en mann når de hører «sjåfør».", { linjer: 4 }),
    O(5, "Skriv et andre vers til «Hjemveien». Det skal ha fire linjer med like mange stavelser som det første: 7, 7, 7 og 7. Linje 1 og 3 skal rime, og linje 2 og 4.", "Tell på fingrene: *Sving på sving og stein på stein* er 7 stavelser. Syng verset ditt til melodien. Den siste stavelsen skal lande på C i takt 9.", { linjer: 5 }),
    O(5, "Alle i bandet trodde at de andre klarte seg uten dem. Skriv et brev fra ett av bandmedlemmene til de andre, datert søndag 31. august 1975. Hva kunne ha skjedd hvis det ble sendt?", "Det finnes mange gode svar. Et godt brev sier hva som skjedde, og hva hen er redd for, og stiller et spørsmål de andre må svare på.", { linjer: 6, bred: true })
  ] }
  ],
  sam: ["Fra svakest til sterkest: pp, p, mp, mf, f, ff.", "Largo, andante, allegro og presto er tempoord fra langsomt til raskt.", "Si hva du hører, og så hvilken virkning det har.", "Et ledemotiv er en liten melodi som hører til en figur, et sted eller en idé.", "Musikken i en film kan få det samme bildet til å bety noe helt annet.", "En opplevelse kan ikke være feil. Det du hører, kan sjekkes.", "Musikk gir minner, samler folk og kan vise hvem du er.", "Joiken er samenes sangtradisjon. Du joiker personen, ikke om personen.", "Spør, før du tror at du vet."] }
];
})()
]; }];
