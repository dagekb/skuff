/* Kjemi 1, kapittel 12: Vis hva du kan. Muntlig-praktisk eksamen, og svaret på gåten om elva.
   Vurdering: Udir, slått opp 25. desember 2026: bare muntlig-praktisk eksamen med forberedelsesdel, lokal. Forskrift til opplæringslova: 24 til 48 timer forberedelsesdel, inntil 45 minutter per elev, minst én ekstern sensor.
   Kobber og fisk: Taylor mfl. 2003 og Matsuo mfl. 2004 (kobber hemmer opptaket av natrium i gjellene; kalsium og løst organisk stoff demper giftigheten). Eom og Wood 2023: 147 mL vann per kg i minuttet over gjellene hos ørret på 236 g i hvile, altså 50 L i døgnet.
   Kobber til mennesker: 900 µg om dagen (Nordic Nutrition Recommendations 2023).
   Folldal: tiltaksplan 2022 (trinn, kostnader, fisk 2021), planprogram 9.2.2026 (frist, nullalternativ, metode ikke bestemt, harr merket på 1970-tallet), DMF årsrapport 2025, Prop. 1 S (2026–2027).
   Målingene på skjellsanden er laget for boka og regnet ut i et skript. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, soylediagram, blande, flaske, etikett, ion, vannmol, beger, trippel, sym, landskap } = BOKER["kjemi-1"].v;
const rom = () => fig(640, 246, R(0, 0, 640, 246, "#e9edef", 6, 0) + R(196, 14, 250, 98, "#2f4a43", 4, 3, "#8b6b45") + TX(321, 46, "Kalk mot surt vann", { s: 20, f: "#f4f1e6" }) + TX(321, 76, "CaCO₃ + 2 H⁺", { s: 19, f: "#f4f1e6", v: 500 }) + TX(321, 100, "→ Ca²⁺ + CO₂ + H₂O", { s: 19, f: "#f4f1e6", v: 500 }) + R(0, 196, 640, 50, "#b9925f", 0, 0) + strek("M0 196H640", MORK, 2.6) + [[96, "#3f6f8f"], [544, "#7a5b86"], [480, "#a2674a"]].map(([x, f]) => P(`M${x - 34} 196V160Q${x - 34} 132 ${x} 132T${x + 34} 160V196Z`, f, 2.4) + C(x, 108, 21, "#e8c3a0", 2.4)).join("") + P("M76 104Q74 84 96 84T117 104Q108 94 96 94T76 104Z", "#4a3426", 2) + P("M524 104Q526 84 546 86T565 106Q556 96 544 96T524 104Z", "#c9b79a", 2) + P("M460 106Q458 86 480 86T500 106Q490 92 480 94T460 106Z", "#3b3330", 2) + beger(196, 196, 48, 58, "#e6eef3", .6) + G(256, 196, .8, R(-46, -22, 92, 22, "#dfe5ea", 5, 2.4) + R(-38, -30, 76, 8, "#aab4bc", 3, 2)) + flaske(346, 196, .26, { vann: "#e8d9b8", etikett: false }) + R(384, 180, 60, 14, "#fff", 1, 2), "En elev står bak en benk med begerglass, vekt og en flaske. På den andre siden sitter en lærer og en sensor. På tavla står det Kalk mot surt vann", 640);
const lop = () => { const X = t => 30 + t / 50 * 580; return fig(640, 176, R(X(0), 62, X(48) - X(0), 30, LYSBLA, 4, 2.2) + R(X(48), 62, X(50) - X(48), 30, ROD, 2, 2.2) + [[0, "du får temaet", 0, "start"], [48, "du er inne\ni 45 minutter", 0, "end"]].map(([t, n, , a]) => TX(t ? X(50) : X(0), t ? 22 : 44, n, { s: 18, a })).join("") + [[0, 16, "spørsmål\nog plan"], [16, 32, "øve på forsøk\nog regning"], [32, 48, "si det høyt,\nsove"]].map(([a, b, n], i) => (i ? strek(`M${rd(X(a))} 62V92`, S, 2) : "") + TX((X(a) + X(b)) / 2, 122, n, { s: 18, v: 500 })).join("") + TX(X(24), 83, "24–48 timer", { s: 18, f: MORK }), "En tidslinje. Du får temaet, har 24 til 48 timer til spørsmål og plan, øving, og til å si det høyt og sove. Så er du inne i inntil 45 minutter", 620); };
const skjell = () => trippel(beger(102, 186, 96, 132, "#e6eef3", .74, { inni: P("M57 184V172Q80 162 104 168T147 170V184Z", "#e8dcc0", 1.4) + seri(12, i => { const r = terning(3 + i); r(); return C(66 + r() * 74, 100 + r() * 62, 3 + r() * 3, "#fff", 1.3); }) }) + TX(102, 40, "bruser", { s: 18, v: 500 }), seri(3, i => ion(46 + i * 56, 158, 17, "Ca²⁺", "#cfd6db", { s: 14 }) + ion(46 + i * 56 + 0, 190 - 0, 0, "", "#fff")).replace(/<circle[^>]*r="0"[^>]*>/g, "") + seri(3, i => C(74 + i * 56, 158, 9, "#5b6671", 1.5)) + C(50, 64, 7, "#5b6671", 1.5) + C(38, 64, 6, "#e4523b", 1.5) + C(62, 64, 6, "#e4523b", 1.5) + TX(50, 44, "CO₂", { s: 17 }) + G(148, 72, 1.15, C(-11, 9, 6.5, "#fff", 1.5) + C(11, 9, 6.5, "#fff", 1.5) + C(0, -13, 6.5, "#ffd76a", 1.5) + C(0, 0, 10.5, "#e4523b", 1.6)) + TX(150, 44, "H₃O⁺", { s: 17 }) + pil(140, 98, 124, 136, S, 2.8) + pil(60, 136, 52, 84, S, 2.8) + TX(102, 196, "kalkgitter", { s: 17, v: 500 }), sym(["CaCO₃(s)", "+ 2 H⁺(aq)", "→ Ca²⁺(aq)", "+ CO₂(g)", "+ H₂O(l)"], { y: 52, d: 32, s: 19 }), "Kalk i syre. Det vi ser: det bruser. Partiklene: H3O+ treffer karbonat i gitteret, og CO2 slippes ut. Symbolene: CaCO3 + 2 H+ gir Ca2+ + CO2 + H2O");
const stige = () => fig(640, 306, [["Hva skjer?", "Det bruser og varmes litt.", "#f4f1e6"], ["Hvorfor?", "Karbonat er en base og tar H⁺.", LYSGUL], ["Hos partiklene?", "H₃O⁺ må treffe overflaten.", LYSBLA], ["Med symboler?", "CO₃²⁻ + 2 H⁺ → H₂O + CO₂", LYSLILLA], ["Hvor sikkert?", "18,3 ± 0,4 mmol per gram", LYSGRONN], ["Hvor ellers?", "Folla, magen, sur nedbør", LYSROD]].map(([a, b, f], i) => R(4 + i * 24, 252 - i * 50, 178, 44, f, 5, 2.2) + TX(93 + i * 24, 280 - i * 50, a, { s: 18, f: MORK }) + TX(194 + i * 24, 280 - i * 50, b, { s: 18, a: "start", v: 500 })).join(""), "En trapp med seks spørsmål fra nederst til øverst: Hva skjer? Hvorfor? Hos partiklene? Med symboler? Hvor sikkert? Hvor ellers? Hvert trinn har et eksempel om kalk i syre", 620);
/* ---------- Gåten ---------- */
const gjelle = () => { const kanal = (x, stengt) => R(x - 26, 128, 52, 34, "#fff", 0, 0) + strek(`M${x - 26} 126V164M${x + 26} 126V164`, "#a3543f", 5) + (stengt ? ion(x, 122, 21, "Cu²⁺", "#7db8e0", { s: 17 }) : pil(x, 104, x, 188, GRONN, 4)); return fig(640, 236, R(0, 0, 640, 128, "#dff0f7", 0, 0) + R(0, 162, 640, 74, "#f7dcd3", 0, 0) + R(0, 128, 640, 34, "#eda68b", 0, 2) + kanal(180, false) + kanal(360, true) + kanal(520, true) + ion(180, 76, 19, "Na⁺", "#ffd76a", { s: 16 }) + ion(310, 60, 19, "Na⁺", "#ffd76a", { s: 16 }) + ion(430, 74, 19, "Na⁺", "#ffd76a", { s: 16 }) + ion(576, 60, 19, "Na⁺", "#ffd76a", { s: 16 }) + ion(180, 212, 17, "Na⁺", "#ffd76a", { s: 15 }) + TX(12, 28, "elvevann", { s: 19, a: "start" }) + TX(12, 218, "inne i fisken", { s: 19, a: "start" }) + TX(440, 214, "saltet kommer ikke inn", { s: 19, f: ROD }), "Utsnitt av gjellen til en fisk. Natriumioner i elvevannet skal inn gjennom åpninger i gjellen. En åpning er åpen. To er blokkert av kobberioner, og der kommer ikke natrium inn", 620); };
const mengde = () => { const fisk = (x, y, s) => G(x, y, s, P("M-70 0Q-40 -34 20 -28Q56 -20 74 0Q56 22 20 28Q-40 34 -70 0Z", "#a9b9a0", 2.4) + P("M-64 0L-104 -26Q-96 0 -104 26Z", "#93a58a", 2.4) + C(52, -7, 4, "#1c242b", 0) + strek("M34 -18Q24 0 34 18", S, 2.4) + seri(9, i => C(-44 + i * 9, -10 + (i * 7) % 15, 2.2, i % 3 ? "#5b6671" : ROD, 0))); return fig(640, 210, fisk(140, 74, 1.1) + pil(272, 74, 236, 74, "#3f8fc0", 3.4) + TX(130, 146, "50 liter vann\nover gjellene i døgnet", { s: 18, v: 500 }) + TX(130, 204, "890 µg kobber forbi", { s: 19, f: ROD }) + strek("M320 10V200", GRA, 1.6) + C(480, 24, 17, "#e8c3a0", 2.4) + P("M450 108V70Q450 46 480 46T510 70V108Z", "#5a86a8", 2.4) + P("M528 108L524 74H550L546 108Z", "#dff0f7", 2.4) + TX(480, 146, "2 liter vann\ndrukket på et døgn", { s: 18, v: 500 }) + TX(480, 204, "36 µg kobber", { s: 19, f: GRONN }), "En fisk på et kvart kilo får 50 liter vann over gjellene i døgnet, med 890 mikrogram kobber. Et menneske som drikker 2 liter av det samme vannet, får i seg 36 mikrogram", 620); };
const tiltak = () => landskap({ over: [[92, 196, "1", LYSBLA], [330, 168, "2", LYSGRONN], [470, 236, "3", LYSGUL]].map(([x, y, n, f]) => C(x, y, 19, f, 2.6) + TX(x, y + 7, n, { s: 21 })).join("") + R(10, 8, 204, 28, "#fffdf6", 4, 1.6, S, 'opacity=".9"') + TX(18, 28, "Skarbekken, tre steder", { s: 17, a: "start" }) });
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 12 VIS HVA DU KAN ==================== */
{ navn: "Vis hva du kan", f: rom(),
  laer: ["vite hvordan muntlig-praktisk eksamen er lagt opp", "gå fra et tema til et spørsmål, et forsøk og et resultat med usikkerhet", "svare slik at du viser sammenheng, og ikke bare fakta", "forklare hvorfor elva mangler fisk", "vurdere tiltakene i Folldal med kjemien du har lært"],
  inn: [
    `I mai holder Reidun prøveeksamen for hele klassen. Hun har leid inn en sensor, som er søsteren hennes, og som underviser i kjemi i en annen by. Søsteren har bare bedt om én ting: å få se flaska først.

Dette kapitlet følger Oda og Birk gjennom hele løpet, fra konvolutten med temaet til siste spørsmål. Så gjenstår det som står på tavla.`
  ],
  del: [
  { navn: "Fra tema til forsøk", ferd: [], km: "KM6238 KM6233", inn: [
    `### Slik er det lagt opp

Du får én standpunktkarakter i Kjemi 1, og den bygger på alt du har vist gjennom året: skriftlige prøver, forsøk, rapporter, samtaler. I tillegg kan du trekkes ut til **muntlig-praktisk eksamen med forberedelsesdel**. Den lages lokalt, og det finnes ingen skriftlig eksamen i Kjemi 1. Praktisk betyr at du skal gjøre noe med hendene, som regel et forsøk.`,
    { f: lop(), t: "Tidene står i forskriften til opplæringsloven. Skolen din sier hva som gjelder for deg." },
    `Tre ting er verdt å vite. Bare det du viser *på selve dagen*, teller, og ikke hvor mye du skrev i forberedelsen. Det er minst én sensor til stede som ikke kjenner deg. Og sensoren stiller ofte vanskeligere spørsmål når det går bra. Da er de ute etter å finne taket ditt.

Hvilke hjelpemidler som er lov, og hva som gjelder for kunstig intelligens, sier læreren din. Reglene kan endre seg, så sjekk udir.no det året du skal opp.

### Konvolutten

Reidun har skrevet dette:`,
    { les: "Tema: Kalk mot surt vann", tekst: `Forbered en presentasjon på inntil ti minutter om hvordan kalkholdige stoffer kan brukes til å nøytralisere surt vann.

På eksamensdagen får du et kalkholdig materiale, 0,200 mol/L HCl, titrerløsning av NaOH, vekt og vanlig utstyr. Finn ut hvor mye syre materialet kan ta opp per gram.

Vær forberedt på spørsmål fra hele faget.`, av: "Laget for boka" },
    `Temaet er vidt med vilje. Det første Oda gjør, er å lage et spørsmål som kan få et svar hun ikke vet: *Holder skjellsand mål som erstatning for kjøpt kalk?* Så setter hun opp dagene.`,
    { tab: [["Når", "Hva", "Hvorfor"], ["Kveld 1", "Problemstilling, likninger og et overslag", "Vite hva tallet *bør* bli før hun måler"], ["Dag 2, formiddag", "Metoden steg for steg, risiko og avfall", "Ikke lete i boka på eksamen"], ["Dag 2, kveld", "Presentasjonen høyt for noen, med klokke", "Ti minutter er kortere enn det høres ut"], ["Dag 3, morgen", "Bare stikkordene", "Hodet trenger ro, ikke mer stoff"]] },
    `Overslaget er det viktigste hun gjør den første kvelden. Ren kalsiumkarbonat tar opp to mol H⁺ per mol, og det blir 20 millimol per gram. Får hun 18, er alt i orden. Får hun 180, har hun flyttet et komma, og hun oppdager det mens hun fortsatt har utstyret foran seg. Uten et overslag er alle tall like troverdige.

Hun skriver også ned hva som ville overraske henne. Skjellsand er ikke et rent stoff. Er det mye vanlig sand i den, blir tallet mye lavere, og da er svaret på spørsmålet hennes nei. Det er lov. Et forsøk som bare kan ende på én måte, er en demonstrasjon.

### Metoden

Kalk reagerer langsomt på slutten, og et endepunkt som kryper, er umulig å treffe. Oda velger derfor å gå baklengs. Hun har i mer syre enn nødvendig, lar alt reagere ferdig og titrerer det som er *igjen*. Det heter **tilbaketitrering**.`,
    { f: skjell(), t: "Skjellsand er knuste skall av kalsiumkarbonat, med litt sand og organisk stoff i." },
    { gjor: `**På skolen med lærer.** Briller og frakk. HCl 0,200 mol/L og NaOH 0,200 mmol/g er ganske fortynnet, men skal ikke i øyet.

1. Vei omtrent 0,300 g skjellsand nøyaktig i en kolbe.
2. Tilsett 50,0 mL 0,200 mol/L HCl med pipette. Vent til det slutter å bruse.
3. Kok forsiktig i to minutter, og kjøl. Da er CO₂ borte.
4. Tilsett tre dråper fenolftalein. Titrer med NaOH fra dryppflaske til svakt rosa som holder i 30 sekunder.
5. Gjør det to ganger, og helst tre om tiden tillater det.
6. Restene er nesten nøytralt saltvann og kan i vasken.`, navn: "Hvor mye syre tar ett gram?" },
    { tab: [["Parallell", "Skjellsand (g)", "NaOH (g)"], ["1", "0,302", "22,36"], ["2", "0,298", "22,64"]] },
    { eks: "Regn ut hvor mange mmol syre ett gram skjellsand tar opp, og hvor mange prosent CaCO₃ det svarer til.", los: ["Syre tilsatt: $0{,}200 \\cdot 50{,}0 = 10{,}00$ mmol", "Igjen i parallell 1: $0{,}200 \\cdot 22{,}36 = 4{,}47$ mmol. Tatt opp: $10{,}00 - 4{,}47 = 5{,}53$ mmol", "Per gram: $\\dfrac{5{,}53}{0{,}302} = 18{,}3$ mmol/g. Parallell 2 gir $\\dfrac{5{,}47}{0{,}298} = 18{,}4$ mmol/g.", "Ren CaCO₃ tar to H⁺ per enhet: $\\dfrac{2}{100{,}09} \\cdot 1000 = 20{,}0$ mmol/g", "$\\dfrac{18{,}3}{20{,}0} = 92$ prosent. Usikkerheten er rundt 2 prosent, mest fra konsentrasjonene: **18,3 ± 0,4 mmol/g**."] },
    `Går noe galt på dagen, er det ikke slutt. Søler du en parallell, så si hva som skjedde, hvilken vei det ville påvirket resultatet, og hva du gjør i stedet. En sensor som ser deg redde et forsøk, har fått vite mer enn av et som gikk på skinner.`
  ], oppg: [
    { grad: 1, sp: "Nevn tre ting du alltid gjør før du begynner på et praktisk forsøk.", svar: "For eksempel: Ta på briller og frakk, lese faremerkingen på det du skal bruke, og finne ut hvor avfallet skal." },
    { grad: 2, sp: "Hvorfor koker Oda løsningen før hun titrerer? Hvilken vei blir feilen hvis hun glemmer det?", svar: "Løst CO₂ gir H₂CO₃, som reagerer med NaOH. Da går det med mer NaOH, det ser ut som om det er mer syre igjen, og kapasiteten blir for lav." },
    { grad: 3, sp: "Hvor mange gram skjellsand per liter ville flaska trenge (65 mmol/L)? Hvorfor er dette svaret for optimistisk?", svar: "65 : 18,3 = 3,6 g. Kalkstein og skjell klarer ikke å løfte pH til 8,3 alene, sink og noe kobber blir igjen, og Fe(OH)₃ legger seg som et belegg utenpå kornene." },
    { grad: 4, sp: "Lag tre mulige problemstillinger til temaet «Farger i kjemien». Hver av dem skal kunne undersøkes med et forsøk på skolen på under 45 minutter. Hvilken er best, og hvorfor?", svar: "For eksempel: Hvor nær kan rødkål anslå pH sammenlignet med et pH-meter? Hvor mye kobbersulfat er det i en ukjent blå løsning (standardserie)? Kan flammefarge skille mellom fire ukjente salter? Den beste har et tall eller en klar avgjørelse som svar, og gir mulighet for å snakke om partikler, modeller og usikkerhet." },
    { grad: 5, sp: "Lag en egen prøveeksamen for en medelev: tema, praktisk del, en liste over utstyr og fem spørsmål fra ulike kapitler. Lag også en halv side om hva du vil se etter i svarene.", svar: "En god prøveeksamen har et tema som er vidt nok til at eleven må velge, et forsøk som gir egne data, og spørsmål som går fra «hva» til «hvorfor» til «hvor sikkert». Kriteriene bør skille mellom det å huske og det å bruke." }
  ] },
  { navn: "Samtalen", ferd: [], km: "KM6209 KM6234 KM6225", inn: [
    `Etter forsøket setter alle seg. Nå kan spørsmålene komme fra hvor som helst i faget, og de henger sjelden sammen på overflaten. Det er *du* som skal vise at de gjør det.

Et godt svar har flere trinn. Du trenger ikke gå hele veien hver gang, men du bør vite hvilket trinn du står på, og gå ett opp uten å bli spurt.`,
    { f: stige(), t: "Seks trinn for ett svar. De fleste stopper på det andre." },
    `### Samme spørsmål, to svar

Først er det Birk som er inne. Sensoren peker på kolben som bruser.`,
    { les: "Birk og sensoren", tekst: `**Sensor:** Hva er det som skjer her?

**Birk:** Det er kalken som reagerer med syra. Det blir CO₂, det er derfor det bruser.

**Sensor:** Hvordan vet du at det er CO₂?

**Birk:** Det står i likningen. Karbonat og syre gir alltid CO₂.

**Sensor:** Hva ville skjedd om du brukte en hel stein i stedet?

**Birk:** Da ville det gått saktere. På grunn av overflaten.

**Sensor:** Er saltsyre en sterk syre?

**Birk:** Ja, den er veldig sterk. Den etser.`, av: "Middels. Kjemien er riktig, men han svarer bare på det han blir spurt om, og stopper før partiklene. På det siste blander han sterk med etsende. «Med sterk mener vi …» ville løftet svaret." },
    { les: "Oda og sensoren", tekst: `**Sensor:** Hva er det som skjer her?

**Oda:** Karbonationene i kalken tar opp to protoner hver og blir til vann og CO₂. Det er en syre-base-reaksjon, og karbonat er basen. Kalsium er bare med på laget.

**Sensor:** Hvordan vet du at det er CO₂?

**Oda:** Det vet jeg fra likningen, men jeg har ikke vist det. Jeg kunne ledet gassen ned i kalkvann. Blir det hvitt, er det CO₂.

**Sensor:** Hva ville skjedd om du brukte en hel stein?

**Oda:** Færre karbonationer ligger på overflaten, så det blir færre støt i sekundet, og det går saktere. Men det blir like mye CO₂ til slutt. I Folldal er det verre, for der er det jern i vannet. Det feller ut akkurat der pH stiger, altså på steinen, og så er den pakket inn i rust.

**Sensor:** Er saltsyre en sterk syre?

**Oda:** Ja. Det betyr at praktisk talt alle HCl-molekylene har gitt fra seg protonet. Hvor farlig den er, handler mer om konsentrasjonen. Den her er sterk, men ganske fortynnet.

**Sensor:** Kan du tegne CO₂ for meg, og si om det er polart?

**Oda:** *(tegner)* To dobbeltbindinger, og ingen ledige par på karbonet, så det er lineært. Hver binding er polar, men de peker hver sin vei og opphever hverandre. Hele molekylet er upolart. Derfor løser det seg ganske dårlig i vann, og derfor kunne jeg koke det bort. Jeg er litt usikker på hvor mye av det som blir til karbonsyre.

**Sensor:** Det er de fleste av oss.`, av: "God. Hun går fra det hun ser, til partiklene, sier hva hun *ikke* har vist, og kobler sammen fire kapitler. Usikkerheten til slutt er en styrke: Den er avgrenset." },
    { eks: "«Hva skjer hvis du slipper en bit magnesium i flaska?» Ingen har øvd på det. Bruk trinnene.", los: ["**Ser:** Det bruser, vannet blir varmere, og biten får et mørkt belegg.", "**Hvorfor:** Magnesium er et uedelt metall og gir lett fra seg elektroner. I vannet er det to som vil ha dem: H⁺ og Cu²⁺.", "**Partiklene:** To H⁺ får ett elektron hver og blir til H₂. Et Cu²⁺ får to og blir til et kobberatom på overflaten.", "**Symboler:** $\\text{Mg} + 2\\,\\text{H}^+ \\rightarrow \\text{Mg}^{2+} + \\text{H}_2$ og $\\text{Mg} + \\text{Cu}^{2+} \\rightarrow \\text{Mg}^{2+} + \\text{Cu}$", "**Hvor sikkert:** Det mørke belegget kan også inneholde jern. Jeg måtte løst det opp og testet.", "**Hvor ellers:** Det er samme slags reaksjon som når jernskrap henter kobber ut av gruvevann, i kapittel 4."] },
    { tab: [["", "Middels", "God"], ["**Begreper**", "Kjenner ordene", "Bruker dem presist, og skiller mellom like ord"], ["**Tre nivåer**", "Sier hva som skjer", "Går mellom det vi ser, partiklene og symbolene"], ["**Data**", "Oppgir svaret", "Oppgir usikkerhet og hva den kommer av"], ["**Modeller**", "Bruker dem", "Sier hva de forenkler"], ["**Sammenheng**", "Ett tema om gangen", "Henter forklaringer fra andre kapitler"]], t: "En forenkling, laget for boka. Skolen din har sine egne kjennetegn." },
    `### Når du ikke vet

Det kommer et spørsmål du ikke kan. Det er meningen. Si hva du vet som ligger nær, og resonner høyt derfra: «Jeg har ikke lært om akkurat det stoffet, men det er et ionisk salt med store ladninger, så jeg ville gjettet på at det er tungtløselig.» Det svaret viser mer kjemi enn en definisjon på rams. Å si «det vet jeg ikke» er også et svar, og mye bedre enn å finne på noe.

Bruker du en modell, så si det. Bohr-modellen forklarer spektrallinjene til hydrogen og nesten ingenting om binding. Prikkmodellen viser hvor elektronene hører til, men ikke hvor de er. Kulene i en støtmodell har ingen elektroner. En modell er god når den er enkel nok til å brukes og ærlig nok til å legges bort.`,
    { gjor: `Dere er tre: én elev, én lærer og én sensor. Bytt etter tolv minutter.

1. Eleven trekker en av oppgavene under og svarer uten notater i to minutter.
2. Læreren stiller ett spørsmål som går *ned* (forklar det hos partiklene) og ett som går *ut* (hvor ellers gjelder dette?).
3. Sensoren sier ingenting underveis, men noterer hvilke trinn i trappa eleven var på.
4. Avslutt med to setninger: én ting som var bra, og ett trinn til.`, navn: "Prøv det på hverandre" }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre nivåer beveger vi oss mellom i kjemi? Bruk is som smelter, som eksempel.", svar: "Det vi ser: is blir til vann ved 0 °C. Partiklene: molekylene får nok energi til å bryte noen av hydrogenbindingene og løsne fra gitteret. Symbolene: H₂O(s) → H₂O(l), endoterm." },
    { grad: 1, sp: "Hvilket kapittel i boka har du brukt minst i svarene dine så langt? Slå opp «Test deg selv» der, og velg to oppgaver.", svar: "Egen vurdering. De fleste sensorer spør der eleven ikke har vært." },
    { grad: 2, sp: "Tilbakemelding fra sensor: «Du skriver at jernet *forsvant*.» Hva bør du si i stedet når et metall løses i syre?", svar: "At jernatomene ga fra seg elektroner og ble til Fe²⁺-ioner i løsning. Atomene er bevart, og massen kan gjøres rede for." },
    { grad: 2, sp: "Forklar forskjellen på disse parene med én setning hver:\na) atommasse og massetall\nb) sterk og konsentrert\nc) endepunkt og ekvivalenspunkt\nd) presis og nøyaktig\ne) kovalent binding og hydrogenbinding.", svar: "a) Massetallet er antall nukleoner i ett atom, atommassen er massen, som regel snittet for isotopene. b) Hvor stor del som har protolysert, og hvor mye det er per liter. c) Der fargen skifter, og der stoffmengdene stemmer. d) Hvor like målingene er, og hvor nær de er det riktige. e) Et felles elektronpar inne i et molekyl, og en svakere tiltrekning mellom molekyler." },
    { grad: 3, sp: "Svar i tre trinn: Hvorfor leder saltvann strøm, og ikke sukkervann?", svar: "1) Det vi måler: Lampen lyser med salt og ikke med sukker. 2) Partiklene: Salt er bygd av ioner som løsner og kan flytte seg. Sukker løser seg som hele, nøytrale molekyler. 3) Symboler: NaCl(s) → Na⁺(aq) + Cl⁻(aq), og C₁₂H₂₂O₁₁(s) → C₁₂H₂₂O₁₁(aq)." },
    { grad: 3, sp: "Hva er styrken og svakheten ved:\na) skallmodellen?\nb) VSEPR?\nc) en likning som 2 H₂ + O₂ → 2 H₂O?", svar: "a) Forklarer grupper, ioneladninger og spektrallinjer enkelt. Viser ikke underskall eller hvor elektronene faktisk er. b) Gir riktig form på små molekyler ut fra telling. Sier ikke hvorfor, og treffer dårlig på mange innskuddsmetaller. c) Viser forholdet mellom stoffmengdene. Sier ingenting om farten, varmen, eller at noen må tenne på." },
    { grad: 3, sp: "Et ukjent hvitt pulver løser seg i vann, leder strøm, gir gul flamme og bruser med saltsyre.\na) Hva kan det være?\nb) Hvilken kontroll ville skilt mellom de to beste forslagene?", svar: "a) Na₂CO₃ eller NaHCO₃: gul flamme er natrium, og CO₂ kommer fra karbonat eller hydrogenkarbonat. b) Måle pH (0,1 mol/L Na₂CO₃ er rundt 11,6, NaHCO₃ rundt 8,3), eller varme forsiktig: NaHCO₃ mister masse som CO₂ og H₂O." },
    { grad: 3, sp: "Et varmeelement til kaffe bruker brent kalk og vann. 40 g CaO reagerer.\na) Hvor mye varme blir det (ΔH = −64,5 kJ/mol)?\nb) Hvor mye kan 200 mL vann varmes hvis alt går dit?\nc) Hvorfor blir det mindre i praksis?", svar: "a) 40 : 56,08 = 0,713 mol gir 46 kJ. b) 46 000 : (200 · 4,18) = 55 °C. c) Beholderen, kalken og lufta blir også varme, og noe vann damper bort." },
    { grad: 3, sp: "En innsjø har 0,02 mmol/L HCO₃⁻ og får sur nedbør. En annen har 1,0 mmol/L.\na) Hva skjer med pH i de to?\nb) Hva kan berggrunnen være?\nc) Foreslå et tiltak, og en ulempe ved det.", svar: "a) Den første har nesten ingen evne til å ta opp H⁺, og pH faller fort. Den andre merker lite. b) Granitt og gneis i den første, kalkrik stein i den andre. c) Kalking. Det må gjentas, og det fjerner ikke årsaken." },
    { grad: 4, sp: "Sensoren sier: «Gull reagerer ikke med oksygen. Er det termodynamikk eller kinetikk?» Du har ikke lært om gull. Resonner deg fram med det du vet om entalpi og aktiveringsenergi, og si hva du måtte slå opp.", svar: "To mulige grunner: Reaksjonen går ikke av seg selv fordi oksidet er mindre stabilt enn grunnstoffene, eller den er svært langsom fordi aktiveringsenergien er høy. Jeg ville slått opp dannelsesentalpien til Au₂O₃. Er den positiv eller nær null, peker det på den første forklaringen. (Den er målt til −13 kJ/mol, altså nesten null, og oksidet spaltes til gull og oksygen før det er 300 °C varmt.)" },
    { grad: 4, sp: "Følg et svovelatom fra fjellet til sjøen: svovelkis i berget, sulfat i bekken, gips i slammet. Skriv formel, type binding og én egenskap for hvert stoff.", svar: "FeS₂: gitter av Fe²⁺ og S₂²⁻, tungtløselig og metallglinsende. SO₄²⁻(aq): sammensatt ion med kovalente bindinger inni, løst med vannmolekyler rundt. CaSO₄·2H₂O: ionegitter med krystallvann, litt løselig (ca. 2,4 g/L)." },
    { grad: 4, sp: "Birk vil vise CO₂ i pusten sin på eksamen med kalkvann. Lag forsøket: spørsmål, kontroll, likning, sikkerhet og én svakhet.", svar: "Er det mer CO₂ i pust enn i romluft? Pust gjennom et sugerør i kalkvann i ett glass, og pump romluft gjennom et annet like lenge (kontroll). Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. Kalkvann etser: briller, og ikke sug. Svakhet: Det viser forskjell, men ikke hvor mye, med mindre tiden eller bunnfallet måles." },
    { grad: 5, sp: "Trekk to kapitler tilfeldig, for eksempel 2 og 8, og lag et spørsmål som krever begge.\na) Skriv spørsmålet.\nb) Skriv et middels og et godt svar.\nc) Marker i det gode svaret hvor det går fra ett nivå til et annet.", svar: "Eksempel med 2 og 8: Hvorfor trenger N₂ + 3 H₂ så høy temperatur når den er eksoterm? Middels: Fordi aktiveringsenergien er høy. God: Trippelbindingen i N₂ krever 945 kJ/mol å bryte (partiklene, kapittel 2), så svært få støt er harde nok ved romtemperatur. Katalysatoren gir en vei med lavere topp. Samtidig taper vi likevekt på å varme, for reaksjonen er eksoterm (kapittel 8)." }
  ] },
  { navn: "Det som står på tavla", ferd: [], km: "KM6226 KM6236 KM6225", inn: [
    `Når Oda reiser seg for å gå, sier sensoren: «Bare én ting til. Det er ikke en del av eksamen. Hvorfor er det ikke fisk i den elva?»

Alle fire setningene har stått på tavla siden august. Vannet i flaska er like surt som cola. Elva er klar og nesten nøytral. Det er over hundre ganger mindre kobber i den enn det er lov å ha i drikkevann. Og det er nesten ikke fisk der.

«Vi trodde lenge at en av dem måtte være feil», sier Oda. «Men alle er riktige. De handler bare om to forskjellige dyr.»

### Et menneske drikker. En fisk bader innvendig.

Grensen på 2,0 mg/L er satt for deg. Kobber er et næringsstoff, og kroppen har leveren til å sende ut det den ikke trenger. Voksne er anbefalt rundt 900 mikrogram om dagen. Drikker du to liter av Folla nedenfor gruva, får du i deg 36. Du ville faktisk ikke fått nok.

En ørret på et kvart kilo pumper rundt femti liter vann over gjellene i døgnet når den ligger stille. Det er to hundre ganger dens egen vekt.`,
    { f: mengde(), t: "Regnet med 17,8 µg/L, som var snittet tre kilometer nedenfor gruva i 2025." },
    `Det er heller ikke magen det går ut over. Gjellene er en hinne som er noen tusendels millimeter tykk, og den har to jobber. Den tar opp oksygen, og den holder på saltet. En ferskvannsfisk er saltere enn elva og lekker natrium hele tiden. Den må pumpe det inn igjen, ion for ion.

Kobber kommer til vannet som Cu²⁺, et lite ion med to ladninger som binder seg sterkt til proteiner. I gjellene fester det seg til dem som henter natrium. Da fylles ikke saltet på, og fisken lekker seg i hjel, eller den lar være å svømme inn i vannet i utgangspunktet.`,
    { f: gjelle(), t: "En forenkling. Det er proteiner, og ikke hull, men virkningen er den samme." },
    `Det forklarer også hvorfor et tall i mikrogram per liter ikke er nok alene. Det er de *frie* Cu²⁺-ionene som gjør skade. Har elva mye kalsium, konkurrerer Ca²⁺ om de samme plassene. Har den mye humus fra myr, pakkes kobberet inn i store molekyler som fisken ikke tar opp. Er pH lav, slipper kobberet løs igjen. Myndighetene setter derfor grensen i en elv ut fra hva det mest følsomme livet tåler. Kravet for Folla er 7,8 µg/L, 256 ganger strengere enn for springen.

Er det sikkert at kobberet har skylda alene? Nei. Sink og kadmium kommer fra det samme stedet og stenger for kalsium på en lignende måte, og løst aluminium kan også skade gjellene. Rusten forklarer lite: Da elva ble undersøkt tre kilometer nedenfor gruva i 2021, stod det bra til med insektene og de andre bunndyrene. Likevel var det nesten ikke fisk der.

Ett funn passer dårlig: Det var få fisk ovenfor gruva også, der vannet er godt. Kanskje kommer de ikke forbi på vei opp fra Glomma. Det er en hypotese, og ikke et svar.

Kobberet har likevel de beste bevisene mot seg. I forsøk med regnbueørret bremset det natriumopptaket allerede ved rundt 12 µg/L, og i Folla er det mer. Derfor har staten fått et krav for kobber og sink.

«Det er pent», sier sensoren. Så ser hun på flaska. «Hva skal dere gjøre med den?»

### Tre steder å begynne

Tiltaksplanen fra 2022 har tre trinn. Med det du kan nå, ser du hva hvert av dem gjør med *reaksjonen*.`,
    { f: tiltak(), t: "1: grøfter som leder rent vann utenom. 2: tett dekke over gruvemassene. 3: renseanlegg før vannet når elva." },
    { tab: [["Trinn", "Kjemien", "Pris og status"], ["1. Grøfter", "Mindre vann i kontakt med svovelkisen. Fjerner en reaktant og transporten", "10 mill. Første del ferdig 2025, resten 2026–2027"], ["2. Tildekking", "Stenger ute oksygen og vann. Jern(III) kan likevel holde det i gang en stund", "60 mill. Satt på vent"], ["3. Rensing", "Base, felling og et slam som må lagres", "150 mill. pluss drift. Frist 1. juni 2028"]], t: "Prisene er anslag fra 2022. Status fra statsbudsjettet for 2027." },
    `De to første går løs på *årsaken*, det tredje på *følgen*. I grønn kjemi står det første prinsippet på den siden. Men masser som har reagert siden 1748, slutter ikke fordi noen legger på et lokk, og gruvegangene under dem kan ingen dekke til.

Kostnadene har også to sider. Renseanlegget må drives så lenge vannet renner. Uten tiltak regner myndighetene med at det kan vare i flere hundre år.

### Tre meninger i samme klasse

**Birk** vil ha rensing med kalk så fort som mulig. «Vi vet at det virker. pH opp, metallene ned, ferdig. Hvert år vi venter, går det ni tonn kobber i elva.» Kjemien holder. Svakheten er slammet: 650 tonn tørt i året, et deponi med plass til førti år, og så er det noen andre sin tur.

**Yonas** vil hente ut metallene hvert for seg. «Det er ikke avfall, det er malm i flytende form.» Kommunestyret i Folldal mente det samme i 2010. Kjemien er mulig, du har sett kurven. Svakheten er at det er dyrere, mer komplisert og ikke gjort på akkurat dette vannet i stor skala.

**Oda** vil begynne med grøftene og måle lenge før hun bygger noe. «Vi har 29 millimol i literen som ingen har sagt hva er.» Det er god vitenskap. Svakheten er at elva har ventet siden 2003, da staten fikk det første pålegget, og at det alltid går an å måle litt til.

Alle tre har rett i kjemien. De er uenige om hva som haster, og hvem som skal bære risikoen. Det kan ingen titrere seg fram til.`,
    { eks: "Hvor mange prosent av kobberet fra gruva må bort for at Folla skal komme under kravet?", los: ["Ovenfor gruva: 1,3 µg/L. Nedenfor: 17,8 µg/L (snitt i 2025).", "Gruva står for $17{,}8 - 1{,}3 = 16{,}5$ µg/L.", "Kravet er 7,8 µg/L, så $17{,}8 - 7{,}8 = 10{,}0$ µg/L må bort.", "$\\dfrac{10{,}0}{16{,}5} \\cdot 100\\,\\% = 61\\,\\%$", "Forutsetning: Kobberet følger vannet, og vannføringen er den samme. Et anlegg bør ta mer enn dette, for kravet gjelder også i en tørr sommer."] },
    { les: "Odas forslag, kortet ned", tekst: `Kravet er 7,8 µg/L kobber. I 2025 var snittet 17,8 nedenfor gruva og 1,3 ovenfor. Da må 61 prosent av det gruva tilfører, bort.

Jeg mener rensing er nødvendig. Grøftene kan minske vannmengden, men syren og metallene som alt er dannet, må tas hånd om. Jeg foreslår felling i to trinn: først jern ved pH 3,5, så resten. Da blir det meste av slammet jernhydroksid uten kobber, og den lille delen med kobber kan lagres for seg eller selges.

Ulempen er at to trinn er dyrere og kan gå galt på flere måter. Jeg har ikke tall for det. Jeg vet heller ikke hvor mye kalsium og magnesium vannet har, og det avgjør hvor mye gips det blir. Det bør måles før noen bestemmer seg.

Hvis målingen viser at gips gjør skillet umulig, faller forslaget mitt, og da ville jeg valgt lut.`, av: "God. Hun gjør kravet om til en prosent, velger, begrunner med kjemi, sier hva hun ikke vet, og hva som ville fått henne til å skifte mening." },
    `### Det ingen har svart på

Det ville vært fint å slutte med at elva ble reddet. Det er ikke skrevet ennå. I planprogrammet fra februar 2026 står det at metoden for å rense vannet ikke er bestemt. I årsrapporten for 2025 skriver Direktoratet for mineralforvaltning at det ikke finnes løsninger i dag, og at de «må skapes gjennom prosessen». I statsbudsjettet for 2027 står det at det er for tidlig å si om tiltakene er tilstrekkelige.

Det er uvanlig ærlig skrevet, og det betyr at oppgaven er ledig.

I juni kjører klassen til Folldal. De går i gruvemuseet, spiser is på tunet og ser trekkspillklubben øve med vinduene åpne. Bygda er mye mer enn en bekk. Ovenfor gruva er Folla så klar at det går an å telle steinene. Reidun leverer det som er igjen i flaska til dem som tar prøvene, for det skal ikke tilbake i vannet. Etiketten beholder hun.

På 1970-tallet merket noen harr i Glomma. Femten prosent av den ble fanget igjen ved Grimsbru i Folla, sytti kilometer unna. Lokalkjente har fortalt at den vandret opp om våren og hjem igjen om høsten. Da elva ble undersøkt i 2024, ble det funnet ungfisk der. Ikke mange, men de var der.

Fisken vet altså veien.`,
    { f: etikett(10), t: "Reiduns etikett. Du vet hvordan noen fant ut hver eneste linje." }
  ], oppg: [
    { grad: 1, sp: "Hvorfor kan vann være trygt å drikke for mennesker, men skadelig for fisk?", svar: "Vi drikker et par liter og kan skille ut overskuddet. Fisken har tusenvis av ganger mer vann i kontakt med gjellene i forhold til vekten, og kobberet virker rett på gjellene." },
    { grad: 2, sp: "Et menneske på 70 kg drikker 2,0 L vann med 17,8 µg/L kobber. En ørret på 0,24 kg får 50 L av det samme vannet over gjellene.\na) Regn ut mikrogram kobber per kilo kroppsvekt for begge.\nb) Hvor mange ganger så mye er det for fisken?\nc) Hvorfor er dette et overslag, og ikke en dose?", svar: "a) Menneske: 35,6 : 70 = 0,51 µg/kg. Fisk: 890 : 0,24 = 3700 µg/kg. b) Over 7000 ganger. c) Ikke alt kobberet som passerer, fester seg. Men heller ikke alt mennesket drikker, blir tatt opp." },
    { grad: 3, sp: "61 prosent av kobberet fra gruva må bort. Kravet til sink er 11 µg/L, og i 2024 var snittet i Folla rundt 30.\na) Hvor mange prosent må sinkinnholdet i elva ned?\nb) Gruva slapp i snitt ut 8,9 tonn kobber i året. Hvor mye kan slippes ut etterpå, med samme vannføring?\nc) Hvilken forutsetning er mest usikker?", svar: "a) 19 : 30 = 63 %, omtrent som for kobber. b) 39 prosent av 8,9 er 3,5 tonn. c) For eksempel at vannføringen er den samme, at kobberet følger vannet uten å felles ut eller løses på veien, og at tallene fra 2016–2019 og 2025 kan settes sammen." },
    { grad: 3, sp: "Forklar med likevekt eller støtteori hvorfor:\na) tildekking bremser forvitringen av svovelkis.\nb) det kan ta lang tid før virkningen vises i bekken.", svar: "a) Mindre O₂ gir færre støt mellom O₂ og Fe²⁺, og bakteriene får ikke det de trenger. b) Fe³⁺ som alt er løst, kan oksidere svovelkis uten oksygen, og sure salter som har lagt seg i massene, vaskes ut lenge etterpå." },
    { grad: 4, sp: "Velg enten Birk, Yonas eller Oda.\na) Skriv det sterkeste argumentet for synet, med minst ett tall fra boka.\nb) Skriv det sterkeste motargumentet.\nc) Hvilken måling ville hjulpet mest for å avgjøre uenigheten?", svar: "For eksempel Birk. a) 65 mmol OH⁻ per liter er kjent, metoden er prøvd andre steder, og ni tonn kobber stoppes hvert år. b) 650 tonn slam i året i flere hundre år er å flytte problemet. c) Et pilotforsøk som måler slammengde og kobber i det rensede vannet." },
    { grad: 5, sp: "Skriv din egen vurdering av hva som bør gjøres i Folldal, på 300–400 ord.\na) Begynn med kravet, og hva det betyr i prosent.\nb) Velg tiltak, og begrunn med minst tre ulike deler av pensum.\nc) Ta med minst to kilder, og si hva hver av dem ikke kan svare på.\nd) Ta hensyn til dem som bor der.\ne) Avslutt med hva som ville fått deg til å endre mening.", svar: "Bruk Odas forslag og tabellen over middels og gode svar som mal. Et godt svar har riktig kjemi (syre-base, felling, fart, stoffmengde), et regnestykke med enheter, og skiller mellom det som er målt, det som er anslått, og det du mener. Det nevner at bygda har ønsket gjenvinning siden 2010, at et anlegg også gir trafikk, slam og arbeidsplasser, og at gruvehistorien er noe de lever av i dag. Tre mennesker med samme data kan lande på tre forskjellige svar, og alle kan være gode." }
  ] }
  ],
  sam: [
    "Muntlig-praktisk eksamen er lokal. Det er bare det du viser på dagen, som teller.",
    "Lag et **spørsmål** som kan få et svar du ikke vet, og regn ut hva tallet bør bli før du måler.",
    "I en **tilbaketitrering** har du i for mye, lar alt reagere og måler det som er igjen.",
    "Et godt svar går mellom det vi ser, partiklene og symbolene, og sier hvor sikkert det er.",
    "Si hvilken **modell** du bruker, og hva den ikke viser.",
    "Det samme tallet kan være trygt for deg og farlig for en fisk. En grense gjelder alltid for noen.",
    "Tiltak kan ta **årsaken** eller **følgen**. Folldal trenger trolig begge deler."
  ],
  samf: fig(640, 300, [["tema", "lag et spørsmål som kan slå feil", "regn et overslag før du måler", LYSBLA], ["forsøk", "si hva som skjer mens du gjør det", "resultat ± usikkerhet", LYSROD], ["samtale", "gå ett trinn opp selv", "det vi ser, partikler, symboler", LYSGUL], ["fisken", "50 liter over gjellene i døgnet", "Cu²⁺ stenger for saltet", LYSGRONN], ["Folldal", "kjemien sier hva som er mulig", "verdiene sier hva vi velger", "#f3d3b8"]].map(([a, c, d, f], i) => { const y = 2 + i * 60; return R(2, y, 122, 52, f, 6, 2) + TX(63, y + 33, a, { s: 20, f: MORK }) + TX(140, y + 22, c, { s: 19, a: "start" }) + TX(140, y + 46, d, { s: 18, a: "start", v: 500 }); }).join(""), "Oppsummering av kapitlet: tema, forsøk, samtale, fisken og Folldal")
}
]];
}
