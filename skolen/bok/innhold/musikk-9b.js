/* Musikk 9, kapittel 2: samspill, improvisasjon og tradisjoner. Rammen og svarene på gåten står øverst i musikk-9.js.
   Spor her: bildet av byorkesteret i 1950 og de fire som het A. Strand (2C). */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, LILLA, TURKIS, GRA, LYS, KOBBER, P, C, E, R, G, TX, strek, pil, fig, seri, O, sang, akkOver, LAAT, laatLyd } = BOKER["musikk-9"].v;
// Hvem ser på hvem: bandet sett ovenfra
const bandkart = () => fig(640, 300, R(0, 0, 640, 300, "#f3ead9", 14, 1.8) + seri(9, i => strek(`M0 ${30 + i * 32}H640`, "#e2d3b6", 1.2)) + [["Malik", "trommer", 320, 70, GRONN], ["Ebba", "bass", 510, 120, TURKIS], ["Vetle", "gitar", 130, 120, BLA], ["Samira", "sang", 320, 226, ROD]].map(([n, i, x, y, f]) => C(x, y, 34, f, 2.4) + TX(x, y + 7, n, { s: 18, f: "#fff" }) + TX(x, y + 56, i, { s: 18, v: 500 })).join("") + pil(474, 112, 362, 78, S, 3) + pil(362, 96, 472, 128, S, 3) + pil(166, 112, 278, 78, S, 3) + pil(302, 188, 306, 142, S, 3), "Et band sett ovenfra. Trommene står bakerst i midten, bass til høyre, gitar til venstre og sang foran. Piler viser at bass og gitar ser på trommene, og at trommene og bassen ser på hverandre");
// En øvingstime som en stripe
const oveplan = () => { const d = [["Stem og\nvarm opp", 8, "#dfe8f6"], ["Vanskelig\nsted, sakte", 14, "#ffe2a6"], ["Med takten\nfør og etter", 8, "#ffe2a6"], ["Hele låta,\nta opp", 9, "#d9ecdf"], ["Hør og\nbestem", 6, "#f7d8d0"]]; let x = 4; return fig(640, 132, d.map(([t, m, f]) => { const w = m * 632 / 45, u = R(x, 6, w - 4, 82, f, 8, 2) + TX(x + w / 2 - 2, 42, t, { s: 17 }) + TX(x + w / 2 - 2, 116, m + " min", { s: 18, v: 500 }); x += w; return u; }).join(""), "En øvingstime på 45 minutter delt i fem deler: 8 minutter oppvarming, 14 minutter på det vanskelige stedet, 8 minutter med takten før og etter, 9 minutter med hele låta og 6 minutter til å høre og bestemme"); };
const PENT = { fra: "A3", til: "A4", merk: { A3: "A", C4: "C", D4: "D", E4: "E", G4: "G", A4: "A" } };
// Bildet fra 1950: fire personer foran, resten av orkesteret som omriss
const orkesterbilde = () => { const mann = (x, y, k, f, haar, ting = "") => G(x, y, k, P("M-24 86C-26 40 -20 28 0 26C20 28 26 40 24 86Z", f, 2) + P("M-6 28L0 44L6 28Z", "#f3eee2", 1.4) + E(0, 8, 13, 16, "#e6cfae", 2) + haar + C(-5, 7, 1.5, "#4a3a28", 0) + C(5, 7, 1.5, "#4a3a28", 0) + strek("M-4 15Q0 17 4 15", "#4a3a28", 1.6) + ting);
  const kort = P("M-13 6C-15 -12 15 -12 13 6C10 -4 -8 -4 -13 6Z", "#4a3a28", 1.4), knute = P("M-14 8C-17 -14 17 -14 14 8C11 -3 -11 -3 -14 8Z", "#5c4630", 1.4) + C(0, -12, 6, "#5c4630", 1.4);
  return fig(640, 316, R(0, 0, 640, 316, "#f5efdf", 6, 2) + R(16, 16, 608, 236, "#d9c8a5", 2, 1.6) + seri(11, i => G(52 + i * 54, 74 - (i % 2) * 6, .74, P("M-24 86C-26 40 -20 28 0 26C20 28 26 40 24 86Z", "#a8916a", 1.2, "#8a744f") + E(0, 8, 13, 16, "#c9b48c", 1.2, "#8a744f"))) + P("M250 252V176Q250 164 262 164H366Q402 168 404 196V252Z", "#5a452e", 2) + R(258, 206, 138, 13, "#f3eee2", 1, 1.4) + seri(12, i => strek(`M${269 + i * 11} 206v13`, "#4a3a28", 1.2)) + mann(130, 146, 1.15, "#3e3324", kort, strek("M26 48L48 14", "#f8f2e2", 3)) + mann(318, 118, 1.05, "#7a6547", knute) + mann(452, 150, 1.1, "#6b563c", knute, strek("M-34 62V104M34 62V104", "#4a3a28", 0)) + mann(560, 146, 1.1, "#4a3c2a", kort, C(4, 64, 15, "#c9a55c", 2) + C(4, 64, 6, "#d9c8a5", 1.6) + P("M18 70L40 88L24 92Z", "#c9a55c", 2)) + ["Alf", "Agda", "Astrid", "Arne"].map((t, i) => TX([130, 318, 452, 560][i], 284, t, { s: 21, serif: true, v: 500 })).join("") + TX(320, 306, "Sundvær byorkester, 17. mai 1950", { s: 17, serif: true, v: 500, f: "#6b5a3e" }), "Et gammelt brunt fotografi. Foran et orkester står fire personer med navn under: Alf med taktstokk, Agda ved klaveret, Astrid og Arne med horn"); };
const flette = (a, b) => fig(640, 178, [["Spiller 1", a, ROD, 12], ["Spiller 2", b, BLA, 56], ["Sammen", null, null, 116]].map(([n, m, f, y]) => TX(104, y + 24, n, { s: 18, a: "end" }) + seri(16, i => { const c = m ? m[i] !== "." ? f : null : a[i] !== "." ? ROD : BLA; return R(116 + i * 32.4, y, 28, 34, c || "#f1f3f8", 5, c ? 1.6 : 0) + (c ? TX(130 + i * 32.4, y + 24, m ? m[i] : a[i] !== "." ? a[i] : b[i], { s: 18, f: "#fff" }) : ""); })).join("") + strek("M10 103H630", "#b9c2d2", 1.6), "To spillere deler en melodi på seksten korte toner. Den ene spiller der den andre har pause, og til sammen er alle rutene fylt");
const FA = "C.DC.DC.DC.DC.DC", FB = ".G..A..G..A..G..";
// Tolvtaktersbluesen som ruter
const bluesruter = (rad, navn) => fig(640, 196, rad.map((a, i) => { const x = 4 + (i % 4) * 159, y = 4 + (i >> 2) * 64, fa = { i: "#dcebe1", iv: "#dbe7f5", v: "#f6d9d3" }[a[0]]; return R(x, y, 153, 58, fa, 8, 2) + TX(x + 14, y + 22, i + 1, { s: 17, v: 500, a: "start" }) + TX(x + 70, y + 40, a[1], { s: 24 }) + TX(x + 124, y + 38, a[0], { s: 19, v: 500 }); }).join(""), `Tolv ruter, én for hver takt i ${navn}: ` + rad.map((a, i) => `takt ${i + 1} ${a[1]}`).join(", "));
// Veien en joik kan gå når kjeden fra eldre til yngre er brutt
const arkivvei = () => { const b = (x, y, w, t, f, tf = S) => R(x, y, w, 62, f, 10, 2.2) + TX(x + w / 2, y + (t.includes("\n") ? 26 : 38), t, { s: 18, f: tf }); return fig(640, 226, R(0, 0, 640, 226, PAPIR, 12, 1.6) + b(20, 22, 150, "Den som kan\ntradisjonen", BLA, "#fff") + b(470, 22, 150, "Den som\nlærer den", GRONN, "#fff") + strek("M176 53H282M358 53H448", S, 3, 'stroke-dasharray="9 8"') + pil(440, 53, 466, 53) + strek("M306 34L334 72M334 34L306 72", ROD, 4) + TX(320, 98, "brudd", { s: 18, f: ROD }) + b(170, 142, 130, "Opptak", GUL) + b(350, 142, 130, "Arkiv", GUL) + pil(95, 90, 164, 164) + pil(304, 173, 346, 173) + pil(484, 164, 545, 90), "Øverst går en stiplet vei fra den som kan tradisjonen, til den som lærer den, med et brudd på midten. Under går en omvei: fra den som kan, til et opptak, til et arkiv og derfra til den som lærer"); };
BOKER["musikk-9"].mer = [...(BOKER["musikk-9"].mer || []), () => [
{ navn: "Spill sammen", f: F.bilde("oving", { anim: false }), laer: ["å holde sammen, lytte og finne balansen i et band", "å planlegge en øving som gir resultat", "å improvisere med få toner og gode pauser", "å bruke rytmer og danser fra levende tradisjoner med respekt"],
  inn: [
`Å spille inn en låt hver for seg er én ting. Å spille den sammen, foran folk, er noe annet. 9B skal ha skolekonsert i mars, og «Kvart over» står på programmet. De har fire uker og ett øvingsrom, og det deles med korpset.

I dette kapitlet lærer du det som må til for at flere kan lage musikk samtidig: å holde pulsen, å gi plass og å finne på noe når det trengs. Du får også møte musikk som har vært i bruk i hundrevis av år fordi noen hele tiden har gjort den til sin.`,
    { snakk: "Tenk på en gang du gjorde noe vanskelig sammen med andre: en lagidrett, en forestilling, en flytting. Hva gjorde de andre som hjalp deg? Hvilke av de tingene tror du gjelder i et band?" }
  ],
  del: [
  { navn: "Samspill i band", ferd: ["mu9-samspill"], km: "KM13732", antall: [0, 1, 1, 1, 0], inn: [
`Den første øvingen gikk dårlig, og ingen skjønte hvorfor. Alle spilte riktig. Til slutt tok Malik opp ett refreng på telefonen, og da hørte de det: Ebba lå litt bak hele tiden. Ikke mye. Kanskje så langt som et øyeblink.

### Timing

Feil toner er borte etter et halvt sekund. Dårlig **timing** varer hele låta. I tempo 96 er det 0,625 sekunder mellom slagene. Kommer bassen en tidel for sent på hvert slag, hører alle at noe skurrer, men nesten ingen kan si hva.

Målet er **groove**: at pulsen er så stødig at kroppen vil være med. Den bor i samarbeidet mellom bass og trommer. Derfor bør de to stå nær hverandre og kunne se hverandre.`,
    { f: bandkart(), t: "Bandet sett ovenfra. Pilene viser hvem som ser på hvem. Trommene er midtpunktet, ikke sangeren." },
    { eks: "Hvor lenge varer et refreng på åtte takter i 4/4 når tempoet er 96? Og hvor lenge blir det hvis bandet drar opp til 104?", los: ["8 takter · 4 slag = 32 slag.", "32 · 60 : 96 = **20 sekunder**.", "32 · 60 : 104 ≈ **18,5 sekunder**.", "Halvannet sekund høres lite ut, men det er sangeren som må få plass til like mange ord på kortere tid. Nesten alle band øker tempoet når de er nervøse. Bruk metronom på øving, og la én person telle inn."] },
    { feil: "Jeg spilte feil, så jeg stoppet og begynte på nytt.", rett: "Da stopper alle. Hold pulsen i hodet, og hopp på igjen på neste ener. Øv på det: La én falle ut med vilje i to takter og komme inn igjen." },
`### Alle har en jobb

Under er refrenget til «Kvart over» delt på fire. Det kan spilles med det dere har: Bassen kan være et piano, trommene kan være en pult og en bok. Lær én stemme først, og bytt etterpå. Den som bare har spilt melodien, vet ikke hvor mye arbeid bassen gjør.`,
    { f: F.hor(laatLyd(["refr"], { mi: "klarinett" }), { takt: "4/4", toneart: 1, b: 620, akk: akkOver(LAAT.refr.n, LAAT.refr.akk), navn: true, t: "Hør hele bandet", alt: "Melodien i refrenget med tonenavn og akkorder" }), t: "**1. Melodi**, med tonenavn. Syng eller spill." },
    { f: F.hor({ n: "G2:1.5 G2:.5 G2:2 | D3:1.5 D3:.5 D3:2 | E3:1.5 E3:.5 E3:2 | C3:1.5 C3:.5 C3:2 | G2:1.5 G2:.5 G2:2 | D3:1.5 D3:.5 D3:2 | C3:1.5 C3:.5 C3:2 | G2:4", i: "elbass", bpm: 96 }, { takt: "4/4", nokkel: "f", toneart: 1, b: 620, navn: true, alt: "Bassstemmen i refrenget i F-nøkkel: grunntonene G, D, E, C, G, D, C, G" }), t: "**2. Bass**, i F-nøkkel. Bare grunntoner, i samme rytme som basstromma." },
    { rad: ["G", "D", "Em", "C"].map(a => ({ f: F.grep("gitar", a), t: a })), t: "**3. Akkorder** på gitar. Slå på hvert slag, og demp litt på 2 og 4." },
    { f: F.trommer({ hihat: "x.x.x.x.x.x.x.x.", skarptromme: "....x.......x...", basstromme: "x.....x.x......." }, { spill: true, bpm: 96, tall: true }), t: "**4. Trommer.** Uten trommesett: hi-hat er fingrene på pulten, skarptromma er et klapp, og basstromma er foten." },
    { eks: "Vetle kan bare gripe G5 på strømgitaren, altså tonene G og D. Passer det i stedet for G?", los: ["G-dur er G – H – D. Tersen H mangler.", "Uten ters er akkorden verken dur eller moll. Den heter en **kvintakkord** (power chord på engelsk) og skrives med et femtall.", "Melodien i takt 1 er D og H. Sangen gir altså tersen selv, og øret setter akkorden sammen til dur.", "Det passer. Kvintakkorder er dessuten rene når gitaren er vrengt, mens terser fort blir til grums."] },
`### Å telle når du ikke spiller

Den vanskeligste tonen er den første etter en lang pause. Tell takter, ikke bare slag, ved å bytte ut eneren med taktnummeret: **1**-2-3-4, **2**-2-3-4, **3**-2-3-4.`,
    { eks: "Koret har åtte takters pause i 3/4 og skal inn på takt 9. Tempoet er 90. Hvor lenge er pausen, og hvordan teller de?", los: ["8 takter · 3 slag = 24 slag.", "24 · 60 : 90 = **16 sekunder**.", "De teller **1**-2-3, **2**-2-3 og videre til **8**-2-3, og puster på det siste slaget.", "Den som bare venter på følelsen av at det er på tide, kommer inn for tidlig. Seksten sekunder er lenge når alle ser på deg."] },
`### Balanse

Den som har melodien, skal høres best. Hører du ikke sangen, er det sjelden sangen som er for svak. Det er resten som er for sterkt. **Skru ned, ikke opp.** Skrur alle opp litt etter tur, ender det med at øvingsrommet er ubehagelig for alle.

Det handler om ørene også. Må dere rope for å snakke med en som står en meter unna, er det for høyt. Bruk ørepropper når dere øver med trommer og forsterkere, ta pauser, og flytt forsterkeren opp på en stol så den peker mot øret i stedet for knærne. Piper det i ørene etterpå, var det for mye. Hørselsskader fra lyd går ikke over.

### Cuer

En **cue** er et avtalt tegn: et nikk før refrenget, et løft med gitarhalsen før slutten, et fyll i trommene. Avtal tre ting før dere begynner:

1. Hvem teller inn?
2. Hvem gir tegn når noe skal skje?
3. Hvordan slutter låta?

Punkt 3 blir nesten alltid glemt. Da slutter låta fire ganger.`,
`### En øving med et mål

Å spille låta fra begynnelse til slutt seks ganger er ikke å øve. Det er å gjenta feilene. Velg ett sted som ikke sitter, og bruk mesteparten av tida der.`,
    { f: oveplan(), t: "En plan for 45 minutter. Under en firedel av tida går til å spille hele låta." },
    { eks: "Overgangen til broen går galt i tempo 96. Hvordan øver bandet på den i 14 minutter?", los: ["Velg fire takter: de to siste i refrenget og de to første i broen. Det er 16 slag, altså 10 sekunder i fullt tempo.", "Begynn i et tempo der alle får det til. Her er det 60, og da tar det 16 sekunder.", "Spill det riktig **tre ganger på rad**. Går det galt, begynner tellingen på nytt.", "Øk med 8–10 slag i minuttet om gangen: 60, 70, 80, 88, 96.", "Med pauser blir det rundt tretti forsøk på et kvarter. Spilte de hele låta i stedet, hadde de fått til sju."] },
`Skriv ned til slutt hva dere bestemte. «Vi tar broen neste gang» holder. Ellers begynner neste øving med ti minutter diskusjon om hva dere gjorde sist.`,
    { gjor: "Fire personer, én stemme hver, refrenget to ganger.\n\n- **Runde 1:** Spill i tempo 72.\n- **Runde 2:** Tempo 96. Én tar opp.\n- **Runde 3:** Trommene stopper i fire takter midt i. Alle andre fortsetter. Når trommene kommer inn igjen: Er dere fortsatt sammen?\n\nHør på opptaket, og bli enige om **én** ting dere vil gjøre bedre. Ikke tre.", navn: "Bandprøven" },
    { tenk: "Lyd går omtrent 340 meter i sekundet. På en stor scene står bassisten ti meter fra trommene. Hvor mye forsinket er lyden, og hvorfor bruker musikere på store scener høyttalere rett ved seg?", svar: "10 : 340 ≈ 0,03 sekunder, altså rundt tre hundredeler. Det er nok til at samspillet kan føles litt seigt når flere venter på hverandre. En høyttaler eller propp ved øret gjør at alle hører trommene samtidig." }
  ], oppg: [
    O(1, "Hvilke to instrumenter har hovedansvaret for grooven i et vanlig band?", "Bass og trommer."),
    O(1, "Nevn tre ting et band bør avtale før de begynner å spille.", "Hvem som teller inn, hvem som gir tegn underveis, og hvordan låta slutter."),
    O(2, "Du hører ikke sangeren. Hva bør dere prøve først?", "Å skru ned de andre lagene i stedet for å skru opp sangen."),
    O(2, "Du skal ha pause i seks takter i 4/4. Hvordan kan du telle så du kommer inn riktig?", "Tell 24 slag med taktnummeret på eneren: 1-2-3-4, 2-2-3-4, 3-2-3-4 og så videre til 6-2-3-4."),
    O(3, "Et band spiller 40 takter i 4/4 i tempo 120. Hvor lenge varer låta?", "160 slag · 60 : 120 = 80 sekunder, altså 1 minutt og 20 sekunder."),
    O(3, "På et opptak teller du 26 slag på 15 sekunder i refrenget, men bare 24 i verset. Hva er tempoet i de to delene?", "26 · 4 = 104 og 24 · 4 = 96 slag i minuttet. Bandet øker i refrenget."),
    O(3, "Hvorfor hjelper det å øve på takten før og takten etter det vanskelige stedet?", "Fordi det ofte er overgangen som svikter. Får du til stedet alene, må det også settes sammen med det som kommer før og etter.", { linjer: 3 }),
    O(4, "Tre elever øver slik: De spiller låta sju ganger på rad og er ferdige. Skriv en bedre plan for de samme 35 minuttene, og begrunn rekkefølgen.", "En god plan har oppvarming, minst én lang bolk på et bestemt vanskelig sted i sakte tempo, overgangene rundt det, én hel gjennomspilling med opptak, og lytting til slutt. Begrunnelsen bør si at gjentakelse av hele låta også gjentar feilene.", { linjer: 6 }),
    O(5, "Etter konserten sier trommeslageren at bassisten «dro», og bassisten sier at trommene «løp». Dere har et opptak. Beskriv hvordan dere kan finne ut hvem som har rett, og hvordan dere vil snakke om det uten at noen slutter i bandet.", "Sett på en metronom eller tell slag i 15 sekunder på flere steder i opptaket, og sammenlign med tempoet dere begynte i. Øker tempoet, har bandet løpt, og er det jevnt mens bassen ligger bak, har bassen dratt. Snakk om stedet i låta og ikke om personen, og avtal hva alle skal gjøre neste gang.", { linjer: 7 })
  ] },

  { navn: "Improvisasjon", ferd: ["mu9-improvisasjon"], km: "KM13730 KM13738", antall: [0, 1, 0, 0, 1], inn: [
`Samira er hes uka før konserten. Midt i låta skal det være åtte takter uten sang, og noen må fylle dem. Alle ser på Vetle, og Vetle ser på gulvet.

Å **improvisere** er å lage musikk i samme øyeblikk som du spiller den. Det ligner på å snakke. Du har ikke øvd inn setningene du sier i friminuttet, men du kan ordene fra før. I musikk er ordene skalaer, rytmer og motiver.

### Fem toner som er til å stole på

**Femtoneskalaen** (pentaton) har ingen halvtoner. Derfor finnes det ingen tone i den som skurrer kraftig mot de andre. I a-moll er tonene A, C, D, E og G, og alle er hvite tangenter.`,
    { f: F.klaver(PENT), t: "A-mollpentaton. Hopp over H og F." },
`Den samme formen virker i alle tonearter. Verset i «Kvart over» går i e-moll, og der er tonene **E, G, A, H og D**. Trinnene er alltid de samme: 1, 3, 4, 5 og 7 i mollskalaen.`,
    { eks: "En låt går i h-moll. Hvilke fem toner kan du bruke?", los: ["Skriv opp h-mollskalaen. Den har de samme fortegnene som D-dur, altså Fiss og Ciss: H, Ciss, D, E, Fiss, G, A.", "Plukk ut trinnene 1, 3, 4, 5 og 7: **H, D, E, Fiss, A**.", "Kontroll: De to som ble igjen, Ciss og G, er de som ligger en halvtone fra en nabo. Det er alltid de to som skal bort."] },
`### Begynn med to toner

Den vanligste feilen er å bruke alle fem med en gang, så fort som mulig. Begynn med to. Når du har få toner, blir du nødt til å gjøre noe med **rytmen**, og det er der det morsomme ligger.

En solo trenger tre ting:

- **En idé.** Et lite motiv, gjerne bare tre toner.
- **Pauser.** De gir lytteren tid til å oppfatte ideen, og de gir deg tid til å finne på den neste.
- **En retning.** Begynn lavt og lite, og slutt høyere, sterkere eller tettere.

### Spørsmål og svar

Spill en frase som slutter åpent. Svar med omtrent samme rytme, men land på grunntonen.`,
    { f: F.hor({ bpm: 92, spor: [{ n: "A4 C5:.5 D5:.5 E5 D5 | r:1 E5:.5 D5:.5 D5:2 | A4 C5:.5 D5:.5 C5 A4 | r:1 C5:.5 G4:.5 A4:2", i: "tenorsaks", s: .95 }, { n: "A3+C4+E4:4 G3+B3+D4:4 A3+C4+E4:4 A3+C4+E4:4", i: "piano", s: .4 }] }, { takt: "4/4", b: 620, navn: true, alt: "Fire takter: et spørsmål som slutter på D, og et svar som lander på A" }), t: "Takt 1–2 slutter på D og spør. Takt 3–4 begynner likt og lander på A." },
    { gjor: "Gå sammen to og to. Den ene spiller, synger eller plystrer et spørsmål på to takter med tonene A, C og D. Den andre svarer på to takter. Pulsen skal gå hele veien, så klapp eller tramp. Bytt etter fire runder. Har dere ikke instrumenter, virker det like godt med rytme alene, på bordet.", navn: "Samtale uten ord" },
`### Land på akkordtonene

En **akkordtone** er en tone som er med i akkorden akkurat nå. Lander du på en av dem på eneren, høres det sikkert ut. De andre tonene er til å gå mellom.`,
    { tab: [["Akkord", "Akkordtoner", "Av dem i a-mollpentaton"], ["Am", "A, C, E", "A, C, E"], ["F", "F, A, C", "A, C"], ["C", "C, E, G", "C, E, G"], ["G", "G, H, D", "G, D"]], t: "Rekka Am – F – C – G. Hver akkord har minst to trygge landingssteder i skalaen." },
    { eks: "Rekka er Am – F – C – G. Du vil holde én og samme tone gjennom hele rekka. Finnes det en som er akkordtone i alle fire?", los: ["A er med i Am og F, men ikke i C og G.", "C er med i Am, F og C, men ikke i G.", "G er med i C og G, men ikke i de to første.", "Nei. Men **C** passer i tre av fire. Hold C i tre takter, og flytt deg til D eller G i den siste. Den ene bevegelsen høres da ut som en beslutning."] },
    { eks: "Lag en solo på fire takter over Em – C – G – D med tonene i e-mollpentaton.", f: F.hor({ bpm: 96, spor: [{ n: "E4 G4 B4:2 | r:1 B4:.5 A4:.5 G4:2 | E4 G4 B4:2 | r:1 B4:.5 A4:.5 D5:2", i: "gitar", s: .95 }, { n: "B3+E4+G4:4 C4+E4+G4:4 B3+D4+G4:4 A3+D4+F#4:4", i: "piano", s: .35 }] }, { takt: "4/4", toneart: 1, b: 620, navn: true, akk: ["Em", "", "", "C", "", "", "", "G", "", "", "D"], alt: "En solo på fire takter i e-moll. Lange toner på H, G, H og D" }), los: ["Velg landingstoner først, én per takt på slag 3: H over Em, G over C, H over G og D over D. Alle fire er akkordtoner.", "Lag et motiv som fører til den første: E – G – H, kort, kort, lang.", "Takt 2 begynner med en pause. Svaret går ned: H – A – G.", "Takt 3 gjentar motivet uten forandring. Akkorden er en annen, så det høres nytt ut likevel.", "Takt 4 begynner som takt 2, men springer opp til **D**, det høyeste punktet. Der er det en god grunn til å stoppe."] },
`### Blåtonen

Legg tonen **Ess** mellom D og E, og du har **bluesskalaen** i a-moll. Ess skurrer, og det er meningen. Bruk den som du bruker chili: Gli innom, og bli ikke der.

Prøv det over en **tolvtaktersblues** i a-moll. Den har bare tre akkorder: Am7, Dm7 og Em7. Alle tonene i a-mollpentaton virker hele veien, så du kan bruke kreftene på rytme og pauser.`,
    { f: bluesruter([["i", "Am7"], ["i", "Am7"], ["i", "Am7"], ["i", "Am7"], ["iv", "Dm7"], ["iv", "Dm7"], ["i", "Am7"], ["i", "Am7"], ["v", "Em7"], ["iv", "Dm7"], ["i", "Am7"], ["v", "Em7"]], "bluesen i a-moll"), t: "Tolv takter, tre linjer. Første linje blir hjemme, andre drar bort og kommer tilbake, og tredje har det sterkeste draget. Siste takt peker mot en ny runde." },
    sang("blues_am", { om: "Tre roller: Én holder akkordene, én spiller grunntonene på hvert slag, og én improviserer i tolv takter. Bytt når rekka er ferdig. Den som improviserer, begynner med **to** toner." }),
`En **gående bass** spiller én tone på hvert slag og vandrer fra akkord til akkord. Den er et godt eksempel på planlagt frihet: Bassisten velger tonene underveis, men lander på grunntonen når akkorden skifter.`,
    sang("bass_spaserturen", { om: "Finn grunntonen på eneren i hver takt: C, A, D, G. Se så på siste tone i hver takt. Den ligger ofte et halvt eller helt trinn fra den neste grunntonen." }),
    { tenk: "Hvilken durpentaton har de samme fem tonene som a-mollpentaton, og hvorfor?", svar: "C-durpentaton (C, D, E, G, A). A-moll og C-dur er parallelltonearter og bruker de samme tonene. Det er bare grunntonen som er en annen." },
    { feil: "Jeg traff en gal tone. Nå er soloen ødelagt.", rett: "Du er aldri mer enn en halvtone eller to unna en riktig. Gli dit. Gjentar du bevegelsen én gang til, høres den planlagt ut. Det er et gammelt triks, og det brukes av folk som er svært gode." },
`Vetle endte med å bruke tre toner i åtte takter: E, G og A, med en pause etter hver frase. Etter konserten spurte en i publikum hvor lenge Vetle hadde øvd på den soloen.`,
    { snakk: "Er det forskjell på å improvisere og å tulle seg fram? Prøv å bli enige om hva som må være med for at noe er en improvisasjon. Bruk soloen til Vetle som eksempel." }
  ], oppg: [
    O(1, "Hva er tonene i a-mollpentaton?", "A, C, D, E og G."),
    O(1, "Nevn tre ting en god solo gjerne har.", "En idé som kommer igjen, pauser og en retning."),
    O(2, "Akkorden er F. Hvilke av tonene i a-mollpentaton er akkordtoner?", "A og C."),
    O(2, "Skriv akkordene i en tolvtaktersblues i e-moll. Bruk trinnene i, iv og v.", "Fire takter Em7, to takter Am7, to takter Em7, og så Hm7, Am7, Em7 og Hm7."),
    O(2, "Hvilken tone gjør a-mollpentaton til en bluesskala?", "Ess, mellom D og E."),
    O(3, "Finn d-mollpentaton. Bruk trinnene 1, 3, 4, 5 og 7 i mollskalaen D, E, F, G, A, B, C.", "D, F, G, A og C."),
    O(3, "Skriv et svar på to takter til dette spørsmålet i a-moll: A – C – D – E, D. Svaret skal bruke samme rytme og lande på A.", "Mange løsninger, for eksempel E – D – C – D, A. Rytmen skal være den samme, og siste tone skal være A.", { linjer: 2 }),
    O(4, "To soloer bruker nøyaktig de samme tonene, men den ene kjennes interessant og den andre som en øvelse. Forklar hva som kan være forskjellen, med minst tre av disse ordene: rytme, pause, motiv, toppunkt, akkordtone.", "Den interessante har trolig et motiv som gjentas og forandres, pauser som gir det plass, en variert rytme og et toppunkt mot slutten. Den andre kan være jevne toner opp og ned skalaen uten hvile. Akkordtoner på tunge slag gjør også at den første høres mer bestemt ut.", { linjer: 5 }),
    O(5, "Planlegg en solo på åtte takter over Em – C – G – D (to ganger) uten å skrive ned tonene. Beskriv motivet, hvor pausene kommer, hvor toppunktet ligger, og hvilken tone du lander på i hver av de fire siste taktene. Begrunn landingene med akkordtoner.", "Et eksempel på landinger: E over Em, G over C, H over G og A eller D over D. Planen bør ha et kort motiv i takt 1, gjentakelse med pause i takt 2 og 4, og toppunkt rundt takt 6. Alle landingene må være med i akkorden.", { linjer: 8 })
  ] },

  { navn: "Tradisjoner som fornyes", ferd: ["mu9-tradisjoner"], km: "KM13735 KM13730", antall: [1, 1, 0, 1, 0], inn: [
`Birger Aune ringte. En av dem som var med i det gamle byorkesteret, hadde et fotografi. «Dere spurte om A. Strand», sa Birger. «Jeg er redd det blir verre.»`,
    { f: orkesterbilde(), t: "Bildet fra 1950. Alle fire i første rekke het Strand til etternavn." },
    { tab: [["Navn", "Hvem", "Musikk"], ["Alf Strand", "bror til Agda", "dirigent, skrev marsjer for korpset"], ["Agda Strand", "søster til Alf", "klaverlærer, jobbet på sentralbordet"], ["Astrid Strand", "gift med Alf", "organist i kirken"], ["Arne Strand", "sønn av Alf og Astrid", "blåste horn, var urmaker og satte opp klokkespillet"]], t: "Fire personer kan ha skrevet «A. Strand» på esken." },
`«Alf har en vei oppkalt etter seg», sa Malik. «Arne satte opp klokkene», sa Vetle. Ebba skrev alle fire navnene øverst på tavla og strøk ingen.

Mens saken hviler, skal vi se på noe familien Strand visste godt: Musikk lever bare så lenge noen bruker den.

### Noe beholdes, og noe er nytt

En **tradisjon** er noe som gis videre fra dem som kan, til dem som lærer. Den er sjelden helt lik fra gang til gang. I Zimbabwe har shonafolket spilt **mbira** i mange hundre år: metalltunger på en treplate, spilt med tomlene og en pekefinger, ofte med rangler til. På 1970-tallet begynte gitarister å spille de samme mønstrene på elgitar, og **Thomas Mapfumo** sang på shona over dem. Musikken fikk navnet **chimurenga**, et ord for kamp. Det hvite mindretallsstyret i landet likte den så dårlig at den ble stengt ute fra statsradioen, og Mapfumo ble satt i fengsel uten dom. Tonene var gamle, men bruken var ny.

En tradisjon kan altså fornyes på tre måter, og ofte på flere samtidig: med **nye instrumenter**, med en **ny blanding** eller med en **ny bruk**.

**Fela Kuti** fra Nigeria laget afrobeat av vestafrikanske rytmer, storband og politiske tekster. **Astor Piazzolla** fra Argentina tok med jazz og klassisk musikk inn i tangoen, og mange tangoelskere ble rasende. **Gåte** blander kveding og fele med rock. **Klezmer** var opprinnelig bryllupsmusikk hos jøder i Øst-Europa. Mye av miljøet ble utslettet under holocaust. Fra 1970-årene begynte unge musikere, mange av dem i USA, å lete fram gamle plater og lære av de få eldre som var igjen. I dag spilles klezmer på konserter og festivaler i mange land.`,
    { eks: "Et band i Bergen spiller en slått fra Setesdal på elgitar, med trommer fra reggae, i en reklamefilm. Hva er beholdt, og hva er nytt?", los: ["**Beholdt:** melodien, og kanskje de skjeve betoningene i slåtten, hvis gitaristen har lært den ordentlig.", "**Nye instrumenter:** elgitar i stedet for hardingfele.", "**Ny blanding:** rytmen kommer fra Jamaica.", "**Ny bruk:** Slåtten var til å danse til. Nå skal den selge noe. Det er den forandringen det er vanskeligst å bli enige om, og ingen av de andre avhenger av den."] },
`### Når kjeden ryker

Samisk joik har flere navn, for det finnes flere samiske språk og flere måter å joike på. På nordsamisk heter en joik *luohti*, på lulesamisk *vuolle* og på sørsamisk *vuelie*. Østsamene har *leu’dd*, som er lange sanger som forteller om livet til bestemte folk. Mange regner den som en egen form.

Felles for joikene er dette: Man joiker ikke *om* noen, man joiker *noen*. En personjoik regnes som den joikedes egen, og den ble gitt videre fra munn til øre. Slik går det så lenge de unge hører de eldre joike. Men i tiden med fornorsking ble joik mange steder forbudt i skolen og fordømt fra prekestolen, og noen foreldre sluttet å joike så barna hørte det. Én generasjon er nok til at en kjede ryker.

Det finnes en vei rundt bruddet. De eldste opptakene av joik er fra 1905. Den svenske jernbanemannen **Karl Tirén** reiste rundt med voksruller noen år etter og tok opp over hundre joikere. I alt ligger det rundt 14 000–15 000 joiker i arkiver i Norden.`,
    { f: arkivvei(), t: "Når kjeden fra eldre til yngre er brutt, kan et opptak bli en omvei. Den virker bare hvis noen går den helt fram." },
`**Marja Mortensson** kommer fra en reindriftsfamilie i Engerdal og har joiket siden tiårsalderen. Den sørsamiske joiken var nesten taus. Sammen med musikeren **Frode Fjellheim** gikk Mortensson til opptakene, skrev dem ned, øvde dem inn og sang dem på scenen, sammen med blant annet tuba og trommer. Albumet «Mojhtestasse» fra 2018 bygger på sørsamiske og umesamiske joiker fra arkivene, og det ga en Spellemannpris. I Finland arbeider forskere og østsamer sammen om det samme: De gamle opptakene av *leu’dd* føres tilbake til folket de kom fra, så de kan brukes til å lære av.

### Et arkiv er ikke nøytralt

Ikke alle ville bli tatt opp. **Kristina Stinnerbom** nektet å joike for Tirén. Barnebarnet Leif Stinnerbom har kalt det motstand: Så enkelt skulle ikke en fremmed få joiken. De som kom utenfra, hadde ofte tatt mer enn de ga. Samtidig håper Leif Stinnerbom at samlingen kan være til hjelp for unge samer i dag. I 2025 kom den med i UNESCOs register over arkiver som er viktige for hele verden.

Begge deler er sant samtidig. Uten opptakene hadde mye vært borte. Og et opptak gjør det mulig for hvem som helst å bruke noe som ikke er deres. Vil du bruke en joik, bør du derfor spørre deg fram først, akkurat som bandet må med de åtte tonene:

- Hvem er joiket, og hvem joiker?
- Er de spurt, eller er familien det?
- Hva skal joiken brukes til?

Joiken er i dag i bruk hjemme, på festivaler og konserter, i kirker, i rock og elektronisk musikk. De som fornyer den, er stort sett de samme som har arbeidet mest med å lære den gamle.`,
    { tab: [["Måte", "Styrke", "Svakhet"], ["Fra person til person", "alt følger med: pust, plass, når og hvorfor", "ryker hvis én generasjon hopper av"], ["Opptak i arkiv", "tåler hundre år", "viser én gang, uten sammenhengen"], ["Noter", "lette å spre", "får ikke med klang og små toneforskyvninger"], ["Scene og plate", "når mange nye", "kan forandre det til underholdning"]], t: "Fire måter å ta vare på musikk på. De fleste levende tradisjoner bruker flere." },
    { tenk: "Hvorfor er det ikke nok å legge alle joiker i et arkiv for å si at tradisjonen er bevart?", svar: "Fordi en tradisjon er noe folk gjør. I arkivet finnes lyden, men ikke noen som kan den, bruker den eller lager nye. Først når noen lærer av opptaket og gir joiken videre, er kjeden hel igjen." },
    { regel: "Si **hva** det er, og **hvor** det er fra: «gamelan fra Bali», «klezmer fra jødiske miljøer i Øst-Europa», «sørsamisk joik». Ord som «eksotisk» forteller bare hvem som er vant til hva.", navn: "Navngi musikken" },
    { tab: [["Tradisjon", "Hvor", "Hva du hører"], ["Hindustansk musikk", "India", "sitar og tabla, en raga som utfolder seg langsomt"], ["Djembe", "Mali og Guinea", "trommer der hver spiller har sitt mønster"], ["Qawwali", "Pakistan", "kor, klapp og en sanger som bygger opp i en time"], ["Mariachi", "Mexico", "fioliner, trompeter og gitarer til fest"], ["Steelpan", "Trinidad og Tobago", "melodier hamret inn i oljefat"]], t: "Fem tradisjoner å lytte til. **Nusrat Fateh Ali Khan** gjorde qawwali kjent langt utenfor Pakistan." },
`### Mønstre du kan spille

Mye cubansk musikk er bygd rundt et mønster på fem slag, **son-clave**. De fem slagene står fast, og alle andre legger seg rundt dem.`,
    { f: F.trommer({ claves: "x..x..x...x.x...", kabasa: "x.x.x.x.x.x.x.x." }, { spill: true, bpm: 92, tall: true }), t: "Son-clave, skrevet med tre slag i første halvdel og to i andre. Kabasaen holder jevne åttedeler." },
    { tenk: "Tell rutene mellom slagene i claven, med de seksten rutene som en ring. Hvilke fem tall får du, og hva må summen bli?", svar: "3, 3, 4, 2 og 4. Summen må bli 16, for mønsteret har seksten ruter og begynner på nytt." },
    { eks: "**Tresillo** er første halvdel av claven: åtte ruter delt i 3 + 3 + 2. Hvordan spiller du den mot en jevn puls?", f: F.trommer({ claves: "x..x..x.x..x..x.", basstromme: "x...x...x...x..." }, { spill: true, bpm: 90, tall: true }), los: ["Tell åtte raske: **1**-2-3-**4**-5-6-**7**-8. Klapp på 1, 4 og 7.", "Tramp en jevn puls på 1 og 5. Bare det første klappet treffer sammen med foten.", "Klapp nummer to kommer **før** andre tramp, og nummer tre etter. Begge er synkoper.", "Mønsteret finnes i cubansk musikk, i mye popmusikk og i reggaeton. Når du først kan det, hører du det overalt."] },
`På Bali spilles gamelan av grupper der to musikere ofte deler én rask melodi. Den ene spiller tonene den andre hopper over. Ingen av dem kunne spilt alt så fort alene, og ingen av delene gir mening uten den andre. Teknikken heter **kotekan**.`,
    { f: flette(FA, FB), t: "En flettet melodi laget til denne boka, i samme ånd. Spill hver deres stemme på et piano. Begynn langsomt, og tell seksten." },
    { gjor: "To grupper. Gruppe 1 klapper claven. Gruppe 2 lager et mønster som **bare** bruker de rutene der claven er stille. Skriv det inn i rutene først. Når det sitter, bytter dere. Til slutt lager en tredje gruppe en basslinje på to toner.", navn: "Fyll hullene", f: F.trommer({ claves: "x..x..x...x.x...", klapp: "................", treblokklav: "................" }, { tall: true }) },
`### Polka

Tradisjoner sitter også i beina. **Polkaen** kom fra Böhmen, i dagens Tsjekkia, og gikk som en farsott over Europa på 1840-tallet. Noen syntes den var uanstendig, for den som danset, holdt rundt den andre og snurret. Etter noen tiår var den norsk folkedans. Denne er fra Saltdal i Nordland.`,
    { f: F.dansetrinn("polka", { maks: 460 }), t: "Polkasteget sett ovenfra. Blå er venstre fot, oransje er høyre." },
    { feil: "Skal vi ta vare på en tradisjon, må den ikke forandres.", rett: "Den må læres nøyaktig av noen og prøves ut av andre. Uten de første er det ingenting å fornye. Uten de andre blir den et museum. De fleste gode fornyere kan den gamle måten svært godt." },
    { snakk: "Finnes det musikk eller dans i din familie eller blant dem du kjenner, som de har lært av noen eldre? Hva ville gått tapt hvis ingen lærte den videre? Det er lov å si at svaret er «ingenting»." },
    sang("polka_saltdal", { b: 740, om: "Klapp på åttedelene først. Dans så åtte polkasteg bortover i salen, og snurr videre rundt. Musikken skifter toneart midtveis, fra D-dur til G-dur. Hør etter det: Da slipper dere, klapper to ganger og finner en ny å danse med." }),
`### En sang som har reist

«Mo li hua» er en kinesisk folkesang fra 1700-tallet. Ingen vet hvem som laget den. Den finnes i mange utgaver, for den er slipt av alle som har sunget den. Italieneren Giacomo Puccini brukte melodien i operaen «Turandot», som ble satt opp første gang i 1926. Puccini var aldri i Kina og hadde melodien blant annet fra en spilledåse. Sangen har altså reist fra landsbyer til spilledåse til opera, og så til skoler over hele verden.

Melodien er pentaton. Finn de fem tonene før du synger.`,
    sang("mo_li_hua", { b: 740, om: "Lag deres egen utgave: Velg om den skal få en beat, et nytt mellomspill eller en motstemme. Bestem på forhånd **én** ting som ikke skal forandres. Skriv i programmet hva sangen heter, og hvor den er fra.", uttale: true, oversatt: true })
  ], oppg: [
    O(1, "Hva er en mbira, og hvor er den fra?", "Et instrument med metalltunger på en treplate, spilt med tomlene og en pekefinger. Den brukes av shonafolket i Zimbabwe."),
    O(1, "Hva heter joik på sørsamisk, og hva heter det på nordsamisk?", "Vuelie på sørsamisk og luohti på nordsamisk."),
    O(1, "Hvor kommer polkaen fra?", "Böhmen, i dagens Tsjekkia."),
    O(2, "Hva betyr det at en melodi er flettet mellom to spillere?", "At de deler på tonene. Den ene spiller der den andre har pause, og sammen blir det én melodi."),
    O(2, "Forklar forskjellen på å joike noen og å synge om noen.", "I samisk tradisjon er joiken en måte å gjøre personen til stede på, ikke en beskrivelse av den. Derfor sier man at man joiker noen, ikke at man joiker om noen."),
    O(2, "Nevn tre måter å fornye en tradisjon på, med ett eksempel til hver.", "Nye instrumenter (mbiramønstre på elgitar), ny blanding (tango og jazz hos Piazzolla) og ny bruk (chimurenga som protestmusikk)."),
    O(3, "Skriv son-claven som tall for hvilke av de seksten rutene som har slag.", "1, 4, 7, 11 og 13."),
    O(3, "Hva ble beholdt, og hva ble nytt, da mbiramønstre ble spilt på elgitar?", "Tonene og mønstrene ble beholdt. Klangen, instrumentene og ofte besetningen ble ny.", { linjer: 2 }),
    O(3, "Hva hadde den sørsamiske joiken tapt, og hvordan kom noe av det tilbake?", "Kjeden fra eldre til yngre var brutt. Utøvere som Marja Mortensson har lært av opptak i arkiver, sunget joikene på scenen og gitt dem videre.", { linjer: 3 }),
    O(4, "En produsent vil bruke et gammelt opptak av en personjoik i en danselåt. Hva bør produsenten tenke gjennom, og hvem bør spørres?", "Joiken regnes som den joikedes, så personen, eller familien hvis personen er død, bør spørres. Den som joiker på opptaket og den som eier opptaket, har også rettigheter. Produsenten bør tenke over sammenhengen: Er det greit for dem det gjelder at joiken blir dansemusikk?", { linjer: 6 }),
    O(4, "Kristina Stinnerbom sa nei til å bli tatt opp. Andre sa ja. Forklar hvordan begge valgene kan ha vært riktige.", "Den som sa nei, vernet noe personlig mot folk utenfra som ofte hadde tatt uten å gi tilbake. De som sa ja, gjorde det mulig for etterkommere å lære joiken igjen. Det er forskjell på hva man tapte og hva man risikerte, og hver og en rådde over sin egen joik.", { linjer: 5 }),
    O(5, "Velg en sang eller dans fra denne boka eller fra ditt eget liv. Skriv en plan for å fornye den. Hva skal være uforandret, hva skal være nytt, og hva vil du si til en som mener at du ødelegger den?", "En god plan nevner konkrete ting som beholdes (melodi, rytme, språk, trinn) og konkrete ting som endres. Svaret til kritikeren bør ta innvendingen på alvor og vise at du kjenner den gamle utgaven.", { linjer: 8 })
  ] }
  ], sam: ["Timing er viktigere enn mange toner. Bass og trommer holder grooven, og alle andre lytter til dem.", "Skru ned i stedet for opp, og hopp på igjen på neste ener når du faller ut.", "Øv mest på det som ikke sitter. Hør på et opptak, og bestem én ting til neste gang.", "Improviser med få toner, pauser og et motiv som kommer igjen. Land på akkordtoner.", "En tradisjon holdes i live av dem som lærer den nøyaktig, og av dem som gjør noe nytt.", "Spor i saken: Fire personer het A. Strand."] }
]];
}
