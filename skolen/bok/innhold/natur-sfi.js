/* Naturfag SF, kapittel 9: Vis hva du kan. Standpunkt, muntlig-praktisk eksamen og slutten på loggen.
   Kilder: Udir, NAT01-05, vurderingsordning og vurdering på VG1 studieforberedende (lest 25.12.2026). Opplæringsforskriften § 9-28 (opp til 45 minutter per kandidat) og § 9-32 (forberedelsesdel 24 til 48 timer, bare det som vises på eksamensdagen, vurderes), § 9-33 (minst én ekstern sensor), lest 25.12.2026.
   Eleven, forsøket med tikronen og samtalene er laget for boka. Tallene er laget etter overflatespenningen til vann (72 mN/m) og etanol (22 mN/m). */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, HAV, JORD, NATT, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, gaas } = BOKER["natur-sf"].v;
const mynt = () => { const id = "sfi0"; let u = `<defs><clipPath id="${id}"><rect width="640" height="330" rx="6"/></clipPath></defs><g clip-path="url(#${id})">` + R(0, 0, 640, 330, "#dfe9ee", 0, 0) + R(0, 226, 640, 110, "#b98f5e", 0, 0) + strek("M0 262C160 256 380 270 640 258M0 296C200 304 420 288 640 298", "#a67d4e", 2);
  u += P("M396 214L604 200L622 268L408 284Z", "#fffdf6", 2) + strek("M416 226L588 214M418 240L560 230M420 254L596 241M422 268L520 261", "#9aa3ab", 2.4) + strek("M416 226L470 222", ROD, 2.8);
  u += E(236, 262, 132, 30, "#8f7437", 0) + P("M104 244V260C104 298 368 298 368 260V244Z", "#c79f45", 2.6) + seri(20, i => strek(`M${114 + i * 13} ${264 + 18 * Math.sin((i + .5) / 20 * Math.PI)}v7`, "#94762f", 1.6)) + E(236, 244, 132, 32, "#e6c36a", 2.6) + E(236, 244, 116, 26, "#dcb557", 1.6);
  u += `<path d="M122 244C120 178 180 150 236 150C292 150 352 178 350 244C350 276 122 276 122 244Z" fill="#8cc4e2" fill-opacity=".72" stroke="#2d5f7d" stroke-width="2.6"/>` + strek("M160 206C176 178 204 168 226 166", "#fff", 7) + C(148, 224, 5, "#fff", 0);
  u += P("M236 116C226 130 224 136 224 140C224 148 248 148 248 140C248 136 246 130 236 116Z", "#8cc4e2", 2.2, "#2d5f7d") + P("M228 -10V72L233 104H239L244 72V-10Z", "#f4f8fa", 2.4) + P("M230 34V72L234 98H238L242 72V34Z", "#8cc4e2", 0);
  u += R(452, 60, 96, 122, "#f4f8fa", 6, 2.4) + P("M455 104H545V174C545 178 541 180 538 180H462C458 180 455 178 455 174Z", "#8cc4e2", 0) + R(472, 40, 56, 22, "#5b7a94", 4, 2.2) + R(464, 118, 72, 34, "#fff", 2, 1.6) + TX(500, 142, "vann", { s: 18 }) + R(562, 76, 58, 106, "#f4f8fa", 6, 2.4) + P("M565 112H617V174C617 178 613 180 610 180H572C568 180 565 178 565 174Z", "#d8c8ea", 0) + R(574, 56, 34, 20, "#b4532a", 4, 2.2) + R(440, 182, 190, 10, "#9a7446", 2, 1.8);
  return fig(640, 330, u + "</g>", "En stor kuppel av vann står oppå en tikrone uten å renne over. En pipette er i ferd med å slippe én dråpe til. Bak står to flasker, og ved siden av ligger et ark med notater", 640); };
const klokke = () => { const l = [["1", "Les temaet", "hele, to\nganger", "#dbe8f5"], ["2", "Velg", "spørsmål og\nforsøk", "#fdf0c8"], ["3", "Prøv", "gjør det,\nmål det", "#f6dccb"], ["4", "Forstå", "hvorfor ble\ndet slik?", "#e3dcf0"], ["5", "Øv høyt", "med klokke\nog noen som\nspør", "#dcead4"]]; let u = strek("M20 40H628", GRA, 5) + pil(600, 40, 636, 40, GRA, 5); return fig(640, 210, u + l.map(([n, a, b, f], i) => { const x = 64 + i * 126; return C(x, 40, 22, f, 2.6) + TX(x, 47, n, { s: 20 }) + R(x - 58, 78, 116, 124, f, 8, 2) + TX(x, 108, a, { s: 19 }) + TX(x, 138, b, { s: 17, v: 500 }); }).join(""), "Fem steg i forberedelsen: les temaet, velg spørsmål og forsøk, prøv det, forstå hvorfor det ble slik, og øv høyt med klokke og noen som spør", 640); };
const trapp = () => { const l = [["beskrive", "Hva skjer?", "Vannet blir en kuppel på mynten.", "#dbe8f5"], ["forklare", "Hvorfor?", "Molekylene holder på hverandre\nmed hydrogenbindinger.", "#fdf0c8"], ["vurdere", "Hvor godt vet du det?", "Dråpene var ulikt store,\nså jeg måtte veie dem.", "#f6dccb"], ["drøfte", "Hva taler for og mot?", "Er mynten en god modell for\nvann i en plante? På én måte.", "#dcead4"]]; return fig(640, 372, l.map(([v, q, e, f], i) => { const y = 280 - i * 90, x = 6 + i * 44; return R(x, y, 628 - i * 44 - 6, 84, f, 8, 2.2) + TX(x + 16, y + 34, v, { s: 22, a: "start" }) + TX(x + 16, y + 62, q, { s: 17, a: "start", v: 500 }) + TX(x + 218, y + (e.includes("\n") ? 36 : 48), e, { s: 18, a: "start", v: 500, k: 'font-style="italic"' }); }).join(""), "En trapp med fire trinn. Nederst beskrive: hva skjer? Så forklare: hvorfor? Så vurdere: hvor godt vet du det? Øverst drøfte: hva taler for og mot?", 640); };
const tosoyler = () => { const N = ["vann", "rødsprit", "såpe-\nvann"], F = ["#7fb6da", "#c3aede", "#f0c987"], del = (x, t, v, m, e, f) => { let u = TX(x + 148, 22, t, { s: 19 }) + strek(`M${x + 8} 226H${x + 288}`, S, 2.4); v.forEach((a, i) => { const h = a / m * 158, X = x + 26 + i * 92; u += R(X, 226 - h, 66, h, F[i], 3, 2.2) + TX(X + 33, 226 - h - 10 - (e ? 158 * e[i] / m : 0), f(a), { s: 19 }) + TX(X + 33, 250, N[i], { s: 18, v: 500 }) + (e ? strek(`M${X + 33} ${226 - (a + e[i]) / m * 158}V${226 - (a - e[i]) / m * 158}M${X + 25} ${226 - (a + e[i]) / m * 158}h16M${X + 25} ${226 - (a - e[i]) / m * 158}h16`, S, 2.4) : ""); }); return u; };
  return fig(640, 282, del(2, "dråper på mynten", [30, 24, 20], 33, [3, 2, 2], a => String(a)) + del(338, "gram på mynten", [1.5, .41, .4], 1.65, null, a => tall(a).replace(/^(\d+,\d)$/, "$10")) + strek("M320 10V270", GRA, 2, 'stroke-dasharray="6 6"'), "To stolpediagrammer. Til venstre antall dråper: vann 30, rødsprit 24, såpevann 20. Til høyre masse: vann 1,50 gram, rødsprit 0,41 gram, såpevann 0,40 gram. Forskjellen er mye større i det høyre", 640); };
const flate = () => { let u = R(6, 74, 628, 210, "#dcedf7", 0, 0) + strek("M6 74H634", "#2d5f7d", 3) + TX(10, 30, "luft", { s: 18, a: "start", v: 500 }); const v = (x, y, r = 0, f = "#e0604c") => G(x, y, 1, C(-15, 12, 10, "#fff", 2) + C(15, 12, 10, "#fff", 2) + C(0, 0, 16, f, 2.2), r), H = (a, b, c, d) => strek(`M${a} ${b}L${c} ${d}`, "#7a6bb0", 3.6, 'stroke-dasharray="3 6"'), X = [70, 170, 270, 370, 470, 570];
  X.forEach((x, i) => { if (i < 5) u += H(x + 24, 100, x + 76, 100) + H(x + 24, 176, x + 76, 176) + H(x + 24, 250, x + 76, 250); u += H(x, 122, x, 158) + H(x, 198, x, 232); }); X.forEach((x, i) => { u += v(x, 96, 0, i === 1 ? "#f2a33a" : undefined) + v(x, 172, 0, i === 4 ? "#f2a33a" : undefined) + v(x, 246); });
  u += pil(170, 128, 170, 154, ROD, 5) + pil(194, 96, 220, 96, ROD, 5) + pil(146, 96, 120, 96, ROD, 5) + pil(470, 198, 470, 224, ROD, 5) + pil(470, 146, 470, 122, ROD, 5) + pil(494, 172, 520, 172, ROD, 5) + pil(446, 172, 420, 172, ROD, 5) + TX(170, 58, "ingen drar oppover", { s: 18, halo: "#fff" }) + TX(470, 312, "like mye fra alle kanter", { s: 18 }); return fig(640, 322, u, "Vannmolekyler med hydrogenbindinger mellom seg. Et molekyl i overflaten har naboer til sidene og under, men ingen over, så det trekkes innover. Et molekyl nede i vannet trekkes like mye fra alle kanter", 640); };
const vev = () => { const k = ["1", "2", "3", "4", "5", "6", "7", "8"], l = [["halvering og dobling", "10100101", "#e98f7c"], ["likt løser likt", "00001110", "#e6c36a"], ["energi i pakker", "00110010", "#8fbbe0"], ["kode og beskjed", "01000011", "#b7a5da"], ["alt må bli til noe", "00011100", "#9cc79a"], ["variasjon", "10000111", "#f0b07a"]]; const X = i => 270 + i * 48, Y = j => 66 + j * 42; let u = TX(X(3.5), 18, "kapittel", { s: 18, v: 500 }) + k.map((n, i) => TX(X(i), 42, n, { s: 19 })).join(""); l.forEach(([n, m, f], j) => { const on = [...m].map((c, i) => c === "1" ? i : -1).filter(i => i >= 0); u += R(4, Y(j) - 16, 612, 34, j % 2 ? "#f4f2ea" : "#faf9f4", 4, 0) + TX(12, Y(j) + 7, n, { s: 18, a: "start" }) + strek(`M${X(on[0])} ${Y(j)}H${X(on[on.length - 1])}`, f, 7) + on.map(i => C(X(i), Y(j), 12, f, 2.2)).join(""); }); return fig(620, 306, u, "En tabell med seks ideer og hvilke av de åtte kapitlene de går gjennom. Halvering og dobling: 1, 3, 6 og 8. Likt løser likt: 5, 6 og 7. Energi i pakker: 3, 4 og 7. Kode og beskjed: 2, 7 og 8. Alt må bli til noe: 4, 5 og 6. Variasjon: 1, 6, 7 og 8", 620); };
const stille = () => { const r = terning(91), X0 = 74, B = 550, T0 = 30, H = 210, Y = f => T0 + (2.5 - f) / .1 * H, T = m => X0 + m / 120 * B; let u = R(X0, T0, B, H, "#10243f", 0, 0); u += seri(620, () => { const a = r(); return R(X0 + r() * (B - 7), T0 + r() * (H - 3), 3 + r() * 4, 2, a > .8 ? "#5e8fb5" : a > .5 ? "#38658c" : "#23486c", 0, 0); });
  u += seri(6, i => R(T(7 + i * 10) - 2, Y(2.4515), 5, Y(2.4485) - Y(2.4515), "#ffd257", 1, 0)) + R(T(67) - 6, Y(2.453), 13, Y(2.447) - Y(2.453), "#fff3c4", 1, 0) + C(T(67), Y(2.45), 21, "none", 2.4, "#ffd257") + TX(T(67), Y(2.45) - 32, "svaret", { s: 18, f: "#ffe9a8" }) + TX(T(97), Y(2.45) - 32, "ingenting", { s: 18, f: "#9fc0d8", v: 500 });
  u += [2.4, 2.42, 2.44, 2.46, 2.48, 2.5].map(f => TX(X0 - 8, Y(f) + 6, tall(f).padEnd(4, "0"), { s: 17, a: "end", v: 500 })).join("") + ["12.00", "12.30", "13.00", "13.30", "14.00"].map((t, i) => strek(`M${X0 + i * B / 4} ${T0 + H}v7`, S, 1.8) + TX(X0 + i * B / 4, T0 + H + 26, t, { s: 17, v: 500, a: i > 3 ? "end" : i ? "middle" : "start" })).join("");
  return fig(640, 296, u + TX(4, 18, "frekvens (GHz)", { s: 17, a: "start" }) + TX(624, 292, "klokka", { s: 17, a: "end" }), "Det samme mørke feltet som i kapittel 1. Fra klokka 12 står det et lyst merke hvert tiende minutt på 2,45 gigahertz. Klokka 13.07 kommer et litt større merke, svaret. Etter det er feltet tomt", 600); };
BOKER["natur-sf"].mer = [...(BOKER["natur-sf"].mer || []), () => [

/* ==================== 9 VIS HVA DU KAN ==================== */
{ navn: "Vis hva du kan", f: mynt(),
  laer: ["si hva læreren og sensorene ser etter", "gjøre et bredt tema om til ett spørsmål og ett forsøk", "legge fram et forsøk og tåle å bli spurt om det", "kjenne igjen den samme ideen i ulike kapitler"],
  inn: [
    `En tikrone tar rundt 30 dråper vann før det renner over. De fleste gjetter mye lavere.

En elev som sier dette, har beskrevet noe. En elev som sier *hvorfor*, har forklart det. Og en elev som sier «men dråpene var ikke like store, så tallet mitt betyr ikke det jeg trodde», har gjort det sensorene håper på når de drikker den tredje koppen kaffe.`
  ],
  del: [
  { navn: "Når noen spør", km: "KM13876 KM13877 KM13878", antall: [1, 2, 2, 2, 1], inn: [
    `### Standpunkt: hele året

Etter VG1 får du én standpunktkarakter i naturfag. Den skal vise hva du kan *når året er over*. En dårlig prøve i oktober om noe du kan godt i mai, skal ikke trekke deg ned.

Læreplanen sier hva læreren skal se etter. Kort sagt er det to ting: Du skal kunne snakke om faget og se sammenhenger, og du skal ha arbeidet praktisk og utforskende. Det siste får du ikke vist på en skriftlig prøve. Vær derfor til stede når dere gjør forsøk, og skriv ned hva *du* tenkte underveis, og ikke bare hva gruppa gjorde.

### Eksamen: kanskje

Du *kan* bli trukket ut til **muntlig-praktisk eksamen med forberedelsesdel**. Ikke alle blir det. Den lages lokalt, og derfor er den ikke lik på alle skoler. Dette står i opplæringsforskriften, slik den var i desember 2026:`,
    { tab: [["Spørsmål", "Svar"], ["Hvor lang er forberedelsen?", "24 til 48 timer. De som lager eksamen, bestemmer"], ["Får jeg karakter for den?", "Nei. Bare det du viser på selve dagen, teller"], ["Hvor lang er eksamen?", "høyst 45 minutter"], ["Hvem er der?", "minst én sensor som ikke er fra skolen din. Læreren din kan være den andre"], ["Hvilke hjelpemidler?", "det bestemmer de som lager eksamen. Spør i god tid"]], t: "Regler kan endres. Sjekk udir.no og det skolen din sier." },
    `At forberedelsen ikke teller, høres urettferdig ut til man snur på det. Det betyr at du kan bomme, bytte forsøk og spørre om hjelp uten at det koster noe. Det eneste som teller, er hva som sitter i hodet ditt når du går inn døra.

Hva med **KI**? Reglene kan variere fra oppgave til oppgave, og det er læreren din som sier hva som er lov. Men et råd holder uansett regel: Du blir spurt. Den som har fått en forklaring skrevet for seg, har ingen setning nummer to.`,
    { f: klokke(), t: "Steg 5 er det folk hopper over. Det er også det som hjelper mest." },
    `### Les verbet

Et kompetansemål består av et tema og et verb. Temaet sier *hva*, og verbet sier *hvor langt*. «Beskrive» og «drøfte» er like forskjellige som å se på en trapp og å gå opp den.`,
    { f: trapp(), t: "Fire verb, ett og samme forsøk." },
    `Verbet **utforske** står nesten overalt i læreplanen. Det betyr at du selv skal ha spurt, prøvd og sett etter. *Gjøre rede for* ligger på trinnet «forklare»: Du skal få med det viktigste, i en rekkefølge noen kan følge.

De fleste svar stopper et trinn for tidlig. Får du et spørsmål og er ferdig etter én setning, kan du nesten alltid legge til en som begynner med «det kommer av at …». Og når du har gjort det, en som begynner med «det vet vi fordi …».

### Den praktiske delen

På en muntlig-praktisk eksamen skal du gjøre noe med hendene. Det kan være et forsøk du har planlagt, eller en oppgave du får der og da. Sensorene ser ikke mest etter om det blir riktig. De ser etter hvordan du arbeider:`,
    { regel: "- **Før:** Hva venter du å se, og hvorfor? Hva kan gå galt, og hva gjør du med det?\n- **Under:** Endre én ting om gangen. Mål flere ganger. Skriv ned med en gang, også det som ser feil ut.\n- **Etter:** Hva så du? Hva betyr det? Hvor sikker er du? Hvor skal avfallet?", navn: "Tre ganger du bør si noe høyt" },
    `Si det du tenker. En elev som står stille og tenker klokt i to minutter, ser helt lik ut som en som ikke aner hva hen skal gjøre.

### Når du ikke kan svaret

Det kommer til å skje, for sensorene leter etter grensen din. Det er jobben deres, og det er et godt tegn at de er kommet dit. Da finnes det tre svar:`,
    { tab: [["Svar", "Hvordan det virker"], ["«Det vet jeg ikke.»", "ærlig, og helt slutt"], ["Noe som høres riktig ut", "verst. Neste spørsmål handler om det du nettopp sa"], ["«Det vet jeg ikke, men jeg vet at … Da tror jeg at …»", "best. Du viser hvordan du tenker, og det var det de lurte på"]] },
    { feil: "«Jeg må huske mest mulig til eksamen.»", rett: "Du må kunne *bruke* det du husker. Fire ting du kan forklare, måle og kritisere, er verdt mer enn fjorten du kan ramse opp." }
  ], oppg: [
    { grad: 1, sp: "Hvilket verb passer: beskrive, forklare eller drøfte?\na) Isen flyter.\nb) Isen flyter fordi molekylene står lenger fra hverandre i gitteret.\nc) Å salte veiene redder liv og skader trærne. Jeg mener at …", svar: "a) beskrive  b) forklare  c) drøfte" },
    { grad: 2, sp: "Legg til to setninger etter denne, en som begynner med «det kommer av at», og en som begynner med «det vet vi fordi»: *Universet utvider seg.*", svar: "Eksempel: Det kommer av at rommet mellom galaksene blir større, ikke av at de farer gjennom rommet. Det vet vi fordi lyset fra fjerne galakser er strukket mot rødt, og mer jo lenger unna de er." },
    { grad: 2, sp: "To elever har gjort det samme forsøket. Den ene har rene, pene tall og sier ingenting mens hen arbeider. Den andre får et rart resultat, stopper, sier hva som kan være galt og måler på nytt. Hvem viser mest kompetanse? Begrunn.", svar: "Den andre. Hen viser at hen vet hva hen ventet å se, kan kjenne igjen en feil og vet hva man gjør med den. Den første kan ha tenkt like godt, men sensorene har ingenting å vurdere." },
    { grad: 3, sp: "Velg et av kompetansemålene fra kapittel 3: *utforske og beskrive elektromagnetisk og ioniserende stråling, og vurdere informasjon om stråling og helseeffekter*. Skriv ett spørsmål sensoren kunne stilt på hvert av trinnene beskrive, forklare og vurdere.", svar: "Eksempel: Beskrive: Hva er forskjellen på alfa- og gammastråling? Forklare: Hvorfor kan gammastråling skade DNA, mens signalet fra en telefon ikke kan det? Vurdere: Her er en overskrift om 5G og hodepine. Stoler du på den?" },
    { grad: 3, sp: "Du får spørsmålet: «Hvorfor er himmelen blå?» Du husker ikke svaret. Skriv et svar som begynner med «Det vet jeg ikke, men jeg vet at …», og bruk minst to ting du faktisk vet om lys.", svar: "Eksempel: «Det vet jeg ikke, men jeg vet at hvitt lys er en blanding av bølgelengder, og at blått lys har kortere bølgelengde enn rødt. Lufta må altså gjøre noe med det blå som den ikke gjør med det røde. Himmelen er rød ved solnedgang, når lyset går gjennom mer luft. Da tror jeg at det blå blir spredt til alle kanter på veien, og at det røde går rett fram.» (Det er riktig.)" },
    { grad: 4, sp: "«Det er dumt at forberedelsen ikke teller. Da belønner man dem som er flinke til å snakke.» Finn det beste argumentet for denne påstanden og det beste mot. Konkluder.", svar: "For: Noen fryser når de blir sett på, og viser mindre enn de kan. Arbeidet i forberedelsen kan være godt uten at noen får se det.\nMot: Telte forberedelsen, ville den som får mest hjelp hjemme, få best karakter. En samtale kan også hjelpe en som er stille, for sensoren kan spørre på en annen måte.\nKonklusjonen er din. Et godt svar foreslår kanskje noe: at eleven får begynne med det praktiske, så hendene er i gang før praten." },
    { grad: 4, sp: "En sensor spør: «Hva er en teori?» Eleven svarer: «Noe man tror, men ikke har bevist.» Hva bør sensoren spørre om videre for å finne ut hva eleven egentlig forstår? Lag to spørsmål, og skriv hva et godt svar ville vært.", svar: "Eksempel: «Er teorien om big bang noe man tror? Hva bygger den på?» Et godt svar nevner rødforskyvning, bakgrunnsstråling og mengden hydrogen og helium.\n«Hva er forskjellen på en teori og en hypotese?» Et godt svar: En hypotese er et mulig svar som ikke er prøvd ennå. En teori er en forklaring som binder sammen mange observasjoner og er prøvd mange ganger. Slik får eleven sjansen til å rette seg selv." },
    { grad: 5, sp: "Velg et tema på ett ord: *Salt*, *Farge*, *Gjær* eller *Støy*. Lag tre problemstillinger av det, der hver av dem er knyttet til hvert sitt kapittel i boka. Velg den beste og begrunn med tre ting: Kan den få nei til svar? Rekker du den? Kan den brukes til å snakke om mer enn ett mål?", svar: "Eksempel med *Gjær*:\n1. Hvor mye $\\text{CO}_2$ lager gjær ved 20, 30 og 40 grader? (kapittel 5, karbon)\n2. Vokser gjær som en dobling, eller stopper det? (kapittel 1, modell)\n3. Hvorfor kan gjær lage insulin? (kapittel 8, kan ikke prøves på skolen)\nBest er 2: Hypotesen «det dobles hele tiden» kan få nei. Det tar et par timer med en ballong på en flaske. Og den åpner for modeller, karbonkretsløpet *og* bioteknologi." }
  ] },
  { navn: "En tikrone, fra start til slutt", km: "KM13876 KM13877 KM13880", antall: [1, 2, 2, 2, 2], inn: [
    `Dette er et helt eksempel. Tuva går på VG1 og er trukket ut i naturfag. Hun er funnet på, og målingene er laget for boka, men de ligner det du får hvis du prøver selv. Temaet hennes er ett ord: **Vann**.

### Fra ett ord til ett spørsmål

Tuva skriver ned alt hun kommer på i ti minutter. *Drikkevann, is flyter, hydrogenbindinger, regn, syre, celler, svette, planter drar vann opp, insekter som går på vann.* Så stryker hun det hun ikke kan måle på et bord. Igjen står insektet. Hva er det som bærer det?

> Hvor mye bedre holder vann sammen enn andre væsker?

Det kan ikke måles slik det står. Hun gjør det mindre:

> Hvor mange dråper får plass på en tikrone før det renner over, for vann, rødsprit og såpevann?

**Hypotese:** Vann får plass til flest. Vannmolekylene holder på hverandre med mange hydrogenbindinger. Etanol har bare én OH-gruppe og en lang ende uten. Såpemolekylene legger seg i overflaten og skiller vannmolekylene.

**Det som ville felt den:** at rødsprit fikk plass til like mange eller flere.`,
    { gjor: `Du trenger en tikrone (kronestykket og femkronen har hull i midten), en dråpeteller, tørkepapir og en vekt som viser hundredels gram.

1. Vask mynten med såpe, skyll godt og tørk. Fett fra fingrene endrer alt.
2. Legg mynten flatt. Drypp fra to centimeters høyde, en dråpe om gangen, midt på.
3. Tell til det renner over. Den siste dråpen teller ikke.
4. Tørk, og gjør det fem ganger med hver væske.
5. Vei ti dråper av hver væske i et lite beger.

**Hjemme:** vann, og vann med en dråpe oppvaskmiddel per desiliter. **Rødsprit bare på skolen med lærer.**

**Risiko:** Rødsprit er brannfarlig, irriterer øynene og er giftig å drikke. Ingen flammer eller varmeplater i rommet, god lufting, vernebriller, lukket flaske og bare noen milliliter i bruk. Sprut i øynene: skyll med lunkent vann, og ring Giftinformasjonen på 22 59 13 00.

**Avfall:** Vann og såpevann i vasken. Rester av rødsprit i dunken for løsemidler. Papir med rødsprit får tørke i avtrekk før det kastes.`, navn: "Gjør selv: dråper på en mynt" },
    { tab: [["Væske", "Dråper, fem forsøk", "Snitt", "Ti dråper"], ["vann", "31, 28, 33, 30, 28", "30 ± 3", "0,50 g"], ["rødsprit", "25, 22, 26, 23, 24", "24 ± 2", "0,17 g"], ["såpevann", "21, 18, 22, 20, 19", "20 ± 2", "0,20 g"]] },
    `### Tallet som ikke stemte med øynene

Vann 30, rødsprit 24. Hypotesen holder, men Tuva er ikke fornøyd. Forskjellen er liten, og på mynten *så* den stor ut: Vannet stod som en kuppel. Rødspriten lå nesten flat.

Hun ser på dråpetelleren. Dråpene med rødsprit er bitte små. Selvsagt er de det. En dråpe slipper når den blir for tung til at væsken klarer å holde på den. Det er den *samme* kraften hun prøver å måle. En væske som holder dårlig sammen, får små dråper, og da går det flere av dem på mynten.

Å telle dråper er altså å måle med et målebånd som krymper. Derfor veier hun.`,
    { f: tosoyler(), t: "Samme forsøk. Venstre: slik hun talte først. Høyre: antall dråper ganger massen av én dråpe." },
    { eks: "Hvor mange ganger så mye vann som rødsprit var det plass til, regnet i dråper og regnet i gram?", los: ["**Dråper:** $30 : 24 = 1{,}25$. Vann holder 25 % mer.", "**Vann i gram:** $30 \\cdot 0{,}050 = 1{,}50$ g.", "**Rødsprit i gram:** $24 \\cdot 0{,}017 \\approx 0{,}41$ g.", "**Gram:** $1{,}50 : 0{,}41 \\approx 3{,}7$. Vann holder nesten fire ganger så mye.", "**Hva hun lærte:** Usikkerheten på ± 3 dråper var ærlig regnet ut, og den dekket ikke feilen. Den fortalte hvor like forsøkene var, ikke om hun målte det riktige. Dette var en *systematisk* feil."] },
    { f: flate(), t: "Overflaten har færre naboer å holde i. Derfor trekker den seg sammen så langt den kan." },
    `### Presentasjonen

Tuva får bruke ti minutter. Hun har *ett* ark med seks stikkord og ingen setninger. Slik er den bygd:

1. **Kroken:** Hun ber sensorene gjette hvor mange dråper det er plass til. Så drypper hun mens hun snakker.
2. **Spørsmålet** og hypotesen, i to setninger.
3. **Metoden,** og hvorfor hun gjorde den slik: fem ganger, ren mynt, samme høyde.
4. **Tallene,** først de gale. Så hva hun oppdaget.
5. **Forklaringen:** hydrogenbindinger, vist med tegning.
6. **Hvor det bærer:** Vann i planter, lunger som må ha et såpelignende stoff for å klare å utvide seg, og DNA, som holdes sammen av de samme bindingene.

### Samtalen, to ganger

De samme spørsmålene, stilt til to elever med samme forsøk.`,
    { les: "Første elev", dikt: true, tekst: "SENSOR: Hvorfor fikk vann plass til flest dråper?\nELEV: Fordi vann har høy overflatespenning.\nSENSOR: Og hva er det?\nELEV: At det er sterkt i overflaten. Det er på grunn av hydrogenbindinger.\nSENSOR: Har ikke etanol det også?\nELEV: Jo. Men vann har mer.\nSENSOR: Hvilke feilkilder hadde du?\nELEV: At jeg kan ha talt feil. Og at mynten kan ha vært skitten.\nSENSOR: Hva skjer med hydrogenbindingene når vann fryser?\nELEV: Da blir de hardere." },
    { les: "Andre elev", dikt: true, tekst: "SENSOR: Hvorfor fikk vann plass til flest dråper?\nELEV: Hvert vannmolekyl kan lage fire hydrogenbindinger. De i overflaten har ingen over seg, så de blir trukket innover. Da blir det en kuppel i stedet for en dam.\nSENSOR: Har ikke etanol det også?\nELEV: Det har én OH-gruppe, så det lager noen. Men resten av molekylet er bare C og H, og det holder dårlig fast i noe. Jeg trodde først at forskjellen var liten, for jeg fikk 30 mot 24. Så så jeg at dråpene også var mindre, av samme grunn. Da jeg veide, var det nesten fire ganger så mye vann.\nSENSOR: Hva ville du gjort annerledes?\nELEV: Veid hele mynten med væsken på. Da slipper jeg å telle.\nSENSOR: Hva skjer med hydrogenbindingene når vann fryser?\nELEV: Da får alle fire på en gang, i et gitter med mye luft i. Derfor flyter is. Hva som skjer *akkurat* idet det fryser, vet jeg ikke. Men det må starte et sted, så jeg tror støv i vannet kan ha noe å si." },
    `Den første er på riktig vei og stopper tidlig, hver gang. Den andre svarer, begrunner og sier selv hvor kunnskapen slutter.`,
    { tab: [["Det sensorene ser etter", "Første elev", "Andre elev"], ["**Fagspråk**", "ordene er der, men forklarer ikke", "ordene gjør en jobb i setningen"], ["**Metode**", "nevner feilkilder som passer til alle forsøk", "fant én som gjelder *dette* forsøket, og rettet den"], ["**Sammenheng**", "holder seg til mynten", "går til etanol og is uten å bli dyttet"], ["**Grensen**", "gjetter («hardere»)", "sier hva hen ikke vet, og tenker videre"], ["**Samlet**", "middels", "høyt"]], t: "Dette er en forenkling. Skolen eller fylket ditt kan ha egne kjennetegn." },
    `Legg merke til at begge elevene har gjort det samme forsøket og fått de samme tallene. Forskjellen er ikke flaks, og den er ikke at den ene har lest mer. Den ene stoppet da hypotesen stemte. Den andre stusset *selv om* den stemte.

### Så: tre flasker

I den siste delen setter sensoren fram tre flasker uten etikett. Alle er fulle av noe klart. Det er vann, rødsprit og parafinolje. «Finn ut hvilken som er hvilken. Du får ikke lukte eller smake.»

Tuva tar på vernebriller før hun sier noe. Så sier hun hva hun venter: Olje er upolar og legger seg i et eget lag i vann. Rødsprit og vann blander seg. Hun drypper litt fra flaske 1 og 2 i det samme reagensrøret, og de blir ett. Da er det nummer 3 som er oljen, eller så er hun uheldig. Hun prøver 1 og 3 også: to lag. Oljen er funnet. Vann eller sprit avgjør hun med en mynt.`
  ], oppg: [
    { grad: 1, sp: "Hvorfor kan ikke Tuva bruke et kronestykke?", svar: "Det har hull i midten, så væsken renner ut. (Det er en liten ting, og slike oppdager man bare ved å prøve før det gjelder.)" },
    { grad: 2, sp: "Regn ut gjennomsnittet og usikkerheten for disse fem forsøkene med saltvann: 32, 29, 31, 34, 29.", svar: "Snitt: Summen er 155, og $155 : 5 = 31$. Usikkerhet: $(34 - 29) : 2 = 2{,}5$, altså $31 \\pm 3$ dråper." },
    { grad: 2, sp: "Bruk svaret i forrige oppgave. Vann fikk $30 \\pm 3$. Kan du si at det er plass til mer saltvann enn vann?", svar: "Nei. 28 til 34 og 27 til 33 overlapper nesten helt. Forskjellen er mindre enn usikkerheten. Skal du finne ut av det, må du måle mange flere ganger eller veie." },
    { grad: 3, sp: "Hvilke av disse er *tilfeldige* feil, og hvilke er *systematiske*?\na) Hånda skjelver litt når du drypper.\nb) Alle dråpene av rødsprit er mindre enn vanndråpene.\nc) Mynten er litt fet i alle fem forsøkene med vann.", svar: "a) Tilfeldig. Den går begge veier og blir mindre med mange målinger.\nb) Systematisk. Den trekker alltid samme vei, og hjelper ikke av flere målinger.\nc) Systematisk. Alle forsøkene med vann blir påvirket likt." },
    { grad: 3, sp: "Fyll inn det sensoren kan spørre om etter presentasjonen til Tuva. Lag ett spørsmål som tar temaet til kapittel 7 og ett som tar det til kapittel 6. Svar på begge.", svar: "Kapittel 7: «Du nevnte DNA. Hvorfor er det lurt at trådene holdes sammen av *svake* bindinger?» De må kunne åpnes når DNA skal kopieres eller leses, uten at trådene selv ryker.\nKapittel 6: «Hvorfor hoper PCB seg opp i isbjørn, men ikke koffein?» PCB er upolart og løses i fett. Koffein er polart nok til å løses i vann og blir brutt ned og skilt ut." },
    { grad: 4, sp: "Skriv om svarene til den første eleven på de to første spørsmålene, slik at de blir gode. Du får bare bruke det eleven alt vet, og én setning til hver gang.", svar: "Eksempel: «Fordi vann har høy overflatespenning. *Det kommer av at molekylene i overflaten bare har naboer under og ved siden av seg, og blir trukket innover.*»\n«At det er sterkt i overflaten, på grunn av hydrogenbindinger. *De finnes mellom molekylene, så jo flere av dem hvert molekyl kan lage, jo hardere holder væsken sammen.*»\nPoenget er at eleven var én setning unna begge gangene." },
    { grad: 4, sp: "Tuva kan ta feil med de tre flaskene. Hun fant at 1 og 2 blandet seg, og at 1 og 3 ikke gjorde det. Vis at det er nok til å si at 3 er oljen. Hva måtte hun gjort hvis 1 og 2 *ikke* hadde blandet seg?", svar: "Vann og rødsprit blander seg. Olje blander seg ikke med vann. Blandet 1 og 2 seg, er de vann og rødsprit (så lenge oljen ikke løser seg i rødsprit heller), og da er 3 olje. Forsøket med 1 og 3 er en kontroll av det.\nHadde 1 og 2 ikke blandet seg, var en av dem oljen. Da måtte hun prøvd 1 mot 3: Blander de seg, er 2 oljen. Gjør de ikke det, er 1 oljen." },
    { grad: 5, sp: "Gjør forsøket med vann og såpevann hjemme, eller velg et annet forsøk fra boka. Lag en presentasjon på fem minutter etter de seks punktene. Legg den fram for noen som får lov til å avbryte. Skriv etterpå ned det ene spørsmålet du ikke kunne svare på, og finn svaret.", svar: "**Slik kan du vurdere den:** *Middels:* Alt er med, men du leste fra arket, og feilkildene kunne passet til hvilket som helst forsøk. *Godt:* Du så på dem du snakket til, viste et tall du ikke stolte på og sa hvorfor, og kom tilbake til spørsmålet på slutten. Spørsmålet du ikke kunne svare på, er det mest verdifulle du fikk ut av det." },
    { grad: 5, sp: "Et insekt som går på vann, veier omtrent 10 milligram. Når det blir ti ganger så langt, blir beina ti ganger så lange, men massen blir tusen ganger så stor. Overflaten bærer i forhold til hvor lang kant beina har mot vannet. Forklar hvorfor ingen har sett en katt gå på vann. Hvor mye lengre måtte kanten på det store insektet vært for å bære det like godt som det lille?", svar: "Bæreevnen øker med lengden (10 ganger), men tyngden med volumet ($10^3 = 1000$ ganger). Det store insektet bæres altså hundre ganger dårligere, og måtte hatt hundre ganger så lang kant mot vannet som det fikk.\nEn katt på 4 kg er 400 000 ganger tyngre enn insektet. Kanten rundt potene er kanskje ti ganger så lang, og det er langt fra nok. Små dyr lever i en verden der hydrogenbindinger betyr mer enn tyngdekraften." }
  ] },

  { navn: "Hele faget på ett bord", km: "KM13878 KM13879 KM13887 KM13884", antall: [1, 1, 2, 2, 1], inn: [
    `Naturfag ser ut som åtte kapitler fordi en bok må ha en rekkefølge. I virkeligheten er det noen få ideer som dukker opp om igjen med nye klær på. Kjenner du dem, trenger du ikke huske så mye.`,
    { f: vev(), t: "Seks ideer og kapitlene de går gjennom." },
    { tab: [["Ide", "Her møtte du den"], ["**Halvering og dobling**", "reinsdyr som blir flere, karbon-14, koffein om kvelden, PCR"], ["**Likt løser likt**", "såpe, vitamin A, PCB i fett, hemoglobin som klumper seg"], ["**Energi i pakker**", "UV som skader DNA, farger i lyset fra en stjerne"], ["**Kode og beskjed**", "32 nuller, 64 kodoner, guide-RNA"], ["**Alt må bli til noe**", "hydrogen i sola, karbon i lufta, gift i en måke"], ["**Variasjon**", "fem målinger som ikke er like, harer som ikke er like"]] },
    `Den siste raden er verdt å stoppe ved. I kapittel 1 var variasjon et problem. Du ville ha *ett* tall og fikk fem. I kapittel 7 var variasjon hele poenget, for uten den kan ingenting utvikle seg. Det er den samme ideen. Det er bare du som har skiftet spørsmål.

### Slik øver du

Trekk to kapitler tilfeldig og finn noe de har felles. Først går det tregt. Kapittel 3 og 8? *En strålingskontroll og en PCR-prøve trenger begge et tomt rør ved siden av.* Kapittel 2 og 7? *Begge sender en beskjed som må tåle feil underveis.* Slike setninger kan du ikke lese deg til, og sensorer blir svært våkne av dem.`,
    { eks: "«Hvorfor er karbon-14 og koffein i samme oppgave?»", navn: "Slik tenker du når du får et tema du ikke har forberedt", los: ["**Hva har de felles?** Begge forsvinner med en halveringstid: 5730 år og omtrent 5 timer.", "**Er det samme årsak?** Nei. Det ene er kjerner som går i stykker av seg selv. Det andre er en lever som jobber.", "**Hva betyr forskjellen?** Halveringstiden til karbon-14 kan ikke endres. Den til koffein er ulik fra person til person.", "**Hvorfor samme formel likevel?** Fordi det i begge tilfeller er en fast *andel* av det som er igjen, som forsvinner per tid.", "**Grensen:** Drikker du veldig mye, får ikke leveren tatt unna en fast andel lenger, og modellen slutter å gjelde. Det gjør den aldri for karbon-14."] },
    `### Det vi ikke vet

En lærebok gir lett inntrykk av at alt er ferdig. Her er noe som ikke er det. Ingen vet hva mørk materie består av. To måter å måle universets utvidelse på gir ulike svar. Ingen har laget liv av det som ikke lever. Vi kan lese alle de tre milliarder bokstavene i DNA-et ditt og forstår en liten del. Og vi vet hva som må til for å stanse oppvarmingen, men ikke om vi kommer til å gjøre det. Det siste er ikke et naturfaglig spørsmål alene.

### Loggen: Stille

*Tirsdag 16. juni 2026.* Tillatelsen kommer på e-post. Den er på halvannen side og gir dem ett forsøk. Styrken er lav, tidspunktet er avtalt, og alle som måler på stasjonen, har fått beskjed.

*Fredag 19. juni.* Tormod har stilt antennene bort og låst dem. Neste måleøkt begynner klokka 15. På bordet ligger en sender på størrelse med en fyrstikkeske, koblet til en PC. Forskeren i Skottland er med på telefon. Han har skrevet beskjeden, og Eirin har lest den tolv ganger.

Senderen skal svare idet den hører et rop. Det er ingenting å trykke på. De sitter bare der.

Klokka 13.07.`,
    { f: stille(), t: "Støymottakeren, fredag 19. juni 2026." },
    `*Tsjk.* Og rett etter, 0,4 sekunder av noe annet. Så i fire sekunder en lyd ingen av dem har hørt før. Det er hun som svarer. Hun sender fra seg alt hun har: to måneder, et punkt hvert kvarter, fra et jorde i Skottland til en holme på 79 grader nord.

Så blir det stille.

«Var det alt?» sier Kasper.

Tormod ser på klokka. De venter i ti minutter. De venter i ti til. Hanna står ved vinduet med teleskopet.

«Hun har reist seg», sier hun. «Hun snur eggene.» Og litt etter: «Hun har lagt seg igjen.»

Klokka 13.40 åpner Eirin loggen. Hun ser gjennom det hun har skrevet: tolv streker, én linje for hånd nederst, 12 735 rop. Hun fører inn det siste målet, null, og tenker lenge på hva som skal stå under *Merknad*.`,
    { les: "Loggen, fredag 19. juni 2026", tekst: "Den spurte om det var noen der. Vi svarte ja.", av: "Eirin" },
    `Klokka 15 svinger de to skålene opp fra fjorden og finner igjen DA 193. Bølgene derfra la i vei for elleve milliarder år siden. Da fantes det ingen jord, ingen Kongsfjord og ingen til å lytte. De har kommet fram hele tiden, også mens det bråkte.

Nå er det ingenting i veien.`,
    { visste: "**Ekte:** Ny-Ålesund, radiostillheten, de to antennene, kvasaren DA 193, gjessene i Kongsfjorden og ruten deres, og all forskningen boka viser til. **Funnet på:** de fem menneskene, denne ene gåsa og støyen hennes. Lignende sendere på 2,4 gigahertz finnes, og de blir satt på gjess. Så vidt vi vet, har ingen av dem forstyrret antennene.", navn: "Hva var ekte?" }
  ], oppg: [
    { grad: 1, sp: "Hvilken av de seks ideene hører til?\na) En plastpose løser seg ikke i vann.\nb) Et virus blir til to, til fire, til åtte.\nc) Atomene i pusten din har vært i et tre.", svar: "a) likt løser likt  b) halvering og dobling  c) alt må bli til noe" },
    { grad: 2, sp: "Ropene varte i 0,0040 sekunder hver, og det kom 12 735 av dem. Hvor lang tid bråkte gåsa til sammen? Sammenlign med svaret på 0,4 sekunder og de fire sekundene hun sendte etterpå.", svar: "$12\\,735 \\cdot 0{,}0040 \\approx 51$ sekunder, fordelt på to somrer. Svaret og sendingen hennes var 4,4 sekunder, altså under en tidel." },
    { grad: 3, sp: "Gåsa lagret ett punkt hvert kvarter. Hvert punkt er på 160 biter, og hun hadde sist levert for 66 døgn siden. Senderen klarer 250 000 biter i sekundet. Vis at sendingen må ta omtrent fire sekunder.", svar: "Punkter: $66 \\cdot 24 \\cdot 4 = 6336$. Biter: $6336 \\cdot 160 = 1\\,013\\,760$. Tid: $1\\,013\\,760 : 250\\,000 \\approx 4{,}1$ s." },
    { grad: 3, sp: "Trekk to tall mellom 1 og 8 (kast en mynt tre ganger for hvert, eller bruk en kalender). Finn noe de to kapitlene har felles, og skriv det i én setning. Gjør det tre ganger.", svar: "Eksempler: 1 og 6: Både en måling og et helseråd kan være presist sagt og likevel galt. 2 og 3: Radiobølger og gammastråling er det samme, med ulik frekvens. 4 og 5: Alt karbon er laget i stjerner. 5 og 8: Hydrogenbindinger er svake nok til at PCR virker. 6 og 7: Bakterier blir motstandsdyktige mot antibiotika ved naturlig utvalg.\nEt godt svar sier *hva* som er felles, og ikke bare at begge handler om natur." },
    { grad: 4, sp: "Gå gjennom saken fra kapittel 1 til 7. Finn ett sted der gruppa gjorde noe som er god naturvitenskap, og ett sted der de gjorde en feil. Hva kostet feilen dem?", svar: "Godt: Eirin skrev en forutsigelse i desember som kunne slå feil, og godtok 1. mai at den hadde gjort det. Eller: De trakk ut støpselet til mikrobølgeovnen i stedet for å krangle om den.\nFeil: De strøk biologenes merker fordi 23 merker på en liste brukte 401 MHz, uten å spørre om det kunne finnes merker som ikke sto der. Det kostet ni måneder. Eller: Ingen sammenlignet datoene sine med Hannas bok." },
    { grad: 4, sp: "«Modellen var feil, så den var bortkastet.» Bruk to modeller fra boka, fra to ulike kapitler, til å vise hvorfor dette er en dårlig setning. Finn også ett tilfelle der en feil modell gjør skade.", svar: "Eksempler: Modellen for reinsdyr uten bæreevne tok feil, og nettopp det viste at noe bremset veksten. Bohrs modell av atomet er for enkel, men gir riktig svar på bindinger. Den rette linja for utakt hos gjess gjelder ikke i 2070, men forteller hva som skjer hvis ingenting endres.\nSkade: Når noen stoler på modellen utenfor det området den er laget for, som å si at en medisin prøvd på voksne virker likt på små barn." },
    { grad: 5, sp: "Skriv en side til den som skal lese denne boka neste år. Velg *én* ting i naturfag som endret hvordan du ser på noe. Forklar den så godt at en som ikke har faget, forstår den. Ta med hvordan vi vet det, og hva du fortsatt lurer på.", svar: "**Slik kan teksten vurderes:** *Middels:* Teksten forteller at noe er interessant og ramser opp riktige fakta. *Godt:* Den holder seg til én ting, bruker et eksempel leseren kjenner, forklarer mekanismen uten å gjemme seg bak fagord, sier hvilke observasjoner det bygger på, og ender med et spørsmål som faktisk er åpent. Les den høyt før du er ferdig. Der du snubler, er det som regel tanken som er uklar, og ikke setningen." }
  ] }
  ],
  sam: ["Standpunkt viser hva du kan når året er over.", "På muntlig-praktisk eksamen teller bare det du viser på dagen. Forberedelsen er til for å bomme.", "Les verbet: beskrive, forklare, vurdere, drøfte.", "Etter et svar: «Det kommer av at …» og «Det vet vi fordi …».", "Lite spørsmål, ett forsøk, og én feilkilde som gjelder akkurat *ditt* forsøk.", "Kan du ikke svaret, si hva du vet, og tenk høyt derfra.", "Usikkerhet sier hvor like målingene er. Den sier ikke om du målte det riktige.", "Noen få ideer går igjen. Lær å kjenne dem i nye klær."],
  samf: flytkort([["ett ord", "#dbe8f5"], ["ett spørsmål", "#fdf0c8"], ["ett forsøk", "#f6dccb"], ["én forklaring", "#e3dcf0"], ["«det vet jeg\nikke, men …»", "#dcead4"]], { alt: "Fra ett ord, til ett spørsmål, til ett forsøk, til én forklaring, og til det du ikke vet, men kan tenke videre fra" })
}
]];
}
