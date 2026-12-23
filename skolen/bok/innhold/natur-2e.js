/* Naturfag 2, kapittel 5: mars. Leker med sansene, bakterier og virus, kroppen som borg. Vannet i Plaskomaten lukter, så nummer 4 må kunne vaskes. */
BOKER["natur-2"].mer = [...(BOKER["natur-2"].mer || []), () => {
const { lapper, dings, S, P, C, E, R, G, TX, EM, N, fig, klipp, scene, ark, person, selma, sol, sky, bolge, FOLK, hode, hodet, ho, vi, midt, d, dyr, plante, bilde, ut, pil, merk, skilt, lys, farget, tust, draape, lupen, potte, flaska, glasset, plaskomat, drivhus, loggside, kort, strek, kasser, jn, felt, telletabell, soyle, ramme } = BOKER["natur-2"].v();
/* ---------- Tegninger ---------- */
const virus = (x, y, s = 1, f = "#e2604e", munn = true) => G(x, y, s, [...Array(10)].map((_, i) => { const v = i * Math.PI / 5; return farget(`M${rd(20 * Math.cos(v))} ${rd(20 * Math.sin(v))}L${rd(30 * Math.cos(v))} ${rd(30 * Math.sin(v))}`, S, 3.4) + C(31 * Math.cos(v), 31 * Math.sin(v), 4.6, f, 2); }).join("") + C(0, 0, 21, f, 2.8) + (munn ? C(-7, -4, 3, S, 0) + C(7, -4, 3, S, 0) + farget("M-7 8Q0 3 7 8", S, 2.4) : ""));
const bakterie = (x, y, s = 1, f = "#7fc46a", v = 0, glad = true) => `<g transform="translate(${x} ${y}) rotate(${v}) scale(${s})">` + farget("M30 0q8 -8 14 0t14 0t14 0", S, 2.6) + R(-34, -16, 66, 32, f, 16, 2.8) + C(-20, -3, 3, S, 0) + C(-6, -3, 3, S, 0) + farget(glad ? "M-19 5Q-13 11 -7 5" : "M-19 8Q-13 3 -7 8", S, 2.2) + "</g>";
const dunst = (x, y) => [-14, 0, 14].map(k => farget(`M${x + k} ${y}q-9 -12 0 -24t0 -24`, "#7f9a3a", 4)).join("");
const bilde5 = () => drivhus("mars", { alt: "Drivhuset i mars. Små spirer stikker opp. Una holder seg for nesa ved et glass med grønt vann.", kar: { munn: "ler" },
  inne: G(724, 556, .8, ho("leo", { munn: "smil", v: [-40, -84] })), foran: G(424, 634, .74, plaskomat(0, 0, 1, { hva: "", vf: "#a9bf5a" })) + dunst(424, 548) + G(330, 636, .86, ho("una", { munn: "sur", oye: "lukket", v: [-34, -60], h: [14, -116] })) + G(560, 634, .9, ho("omar", { munn: "o", v: [-40, -84] })) + G(884, 634, .86, ho("mira", { munn: "ler", v: [-40, -78], over: G(-50, -56, .56, potte(0, 0, 1, "spire")) })) });
const lurebilder = () => ark(1000, 330, ramme(5, 5, 490, 320) + ramme(505, 5, 490, 320) + [[110, 1], [230, -1]].map(([y, k]) => farget(`M130 ${y}H370`, S, 7) + farget(k > 0 ? `M160 ${y - 28}L130 ${y}L160 ${y + 28}M340 ${y - 28}L370 ${y}L340 ${y + 28}` : `M100 ${y - 28}L130 ${y}L100 ${y + 28}M400 ${y - 28}L370 ${y}L400 ${y + 28}`, S, 7)).join("") + TX(40, 120, "A", { s: 34 }) + TX(40, 240, "B", { s: 34 })
  + C(640, 146, 30, "#e2406a", 2.6) + [...Array(6)].map((_, i) => C(640 + 78 * Math.cos(i * Math.PI / 3), 146 + 78 * Math.sin(i * Math.PI / 3), 37, "#9ac7e8", 2.6)).join("") + C(890, 146, 30, "#e2406a", 2.6) + [...Array(8)].map((_, i) => C(890 + 50 * Math.cos(i * Math.PI / 4), 146 + 50 * Math.sin(i * Math.PI / 4), 11, "#9ac7e8", 2.2)).join("") + TX(640, 306, "C", { s: 34 }) + TX(890, 306, "D", { s: 34 }), "To streker med piler, og to røde sirkler med blå sirkler rundt");
const hjernen = () => scene(1000, 330, `<rect width="1000" height="330" fill="#fdf0e2"/>` + dyr("katt", 150, 262, 200) + G(480, 190, 1.9, hode(FOLK.mira, { munn: "smil", se: -3 })) + pil(270, 190, 380, 206, "#d8432a", 7) + pil(590, 200, 690, 200, "#d8432a", 7) + R(710, 110, 250, 150, "#fff", 24, 3) + TX(835, 170, "Hjernen sier:", { s: 28, v: 600 }) + TX(835, 214, "En katt!", { s: 38 }) + TX(150, 306, "Øynene ser", { s: 28 }), "Mira ser en katt. Øynene sender beskjed til hjernen, og hjernen forstår at det er en katt.");
const boks = () => scene(1000, 280, `<rect width="1000" height="280" fill="#e6f5e2"/>` + P("M-10 240H1010V290H-10Z", "#a6d877", 2.4) + farget("M236 128H764", S, 3) + [0, 1].map(k => { const x = k ? 790 : 210; return P(k ? `M${x - 26} 108H${x + 26}V148H${x - 26}Z` : `M${x - 26} 108H${x + 26}V148H${x - 26}Z`, "#e8b04f", 3); }).join("") + G(140, 262, 1.24, ho("leo", { munn: "aapen", h: [36, -84], se: 3 })) + G(860, 262, 1.24, ho("mira", { munn: "smil", v: [-36, -92], se: -3 })) + [360, 440, 520, 600].map(x => farget(`M${x} 112q8 -8 16 0t16 0`, "#d8432a", 4)).join(""), "Leo snakker i en boks. En stram snor går til boksen Mira holder mot øret.");
// Håndvask i seks steg
const vask = () => kort([["💧", "1 Fukt"], ["🧼", "2 Såpe"], ["👏", "3 Gni flatene"], ["👐", "4 Mellom fingre"], ["👍", "5 Tomlene"], ["🚿", "6 Skyll og tørk"]], { kol: 3, h: 190, s: 32 });
// Borgen
const vakt = (x, y, s = 1, snu) => G(x, y, s, C(0, -22, 24, "#fff", 2.8) + C(-8, -26, 3, S, 0) + C(8, -26, 3, S, 0) + farget("M-8 -15Q0 -9 8 -15", S, 2.4) + P("M-22 -36Q0 -62 22 -36Z", "#8fa2cc", 2.6) + P("M22 -34H48V-16C48 -4 40 4 35 8C30 4 22 -4 22 -16Z", "#4a8fd6", 2.6) + farget("M35 -28V-2M27 -18H43", "#fff", 3.4), { speil: snu });
const borg = () => { const mur = "#f2c7a8", tinne = (x0, x1, y) => { let s = `M${x0} 390V${y}`; for (let x = x0; x < x1; x += 40) s += `H${x + 22}V${y + 22}H${Math.min(x1, x + 40)}V${y}`; return s + `V390Z`; };
  return scene(1000, 520, `<rect width="1000" height="520" fill="#cfe9f7"/>` + G(120, 66, 1, sky()) + G(820, 54, .8, sky()) + P("M-10 390H1010V530H-10Z", "#a6d877", 2.4) + P("M90 402H910L940 470H60Z", "#8fd0b4", 2.6) + bolge(140, 434, 120, "#d9f3e6") + bolge(440, 450, 140, "#d9f3e6") + bolge(730, 436, 110, "#d9f3e6")
    + P(tinne(180, 820, 210), mur, 3) + P("M150 390V130H270V390ZM730 390V130H850V390Z", mur, 3) + P("M140 134L210 60L280 134ZM720 134L790 60L860 134Z", "#d8432a", 3) + R(190, 170, 40, 50, "#4b2530", 18, 2.6) + R(770, 170, 40, 50, "#4b2530", 18, 2.6)
    + P("M430 392V310C430 250 570 250 570 310V392Z", "#4b2530", 3) + P("M418 392H582V414H418Z", "#c98f55", 2.6) + vakt(470, 392, 1) + vakt(536, 392, 1, true) + vakt(320, 214, .9) + vakt(410, 214, .9) + vakt(590, 214, .9, true) + vakt(680, 214, .9, true)
    + G(640, 372, 1, P("M-26 0C-44 -34 -14 -44 -14 -74C10 -58 6 -44 14 -40C18 -48 16 -54 16 -58C38 -34 34 -8 24 0Z", "#ff9a3c", 2.8) + P("M-10 0C-18 -18 -2 -26 0 -40C12 -26 14 -10 10 0Z", "#ffd23f", 0))
    + virus(70, 330, 1) + virus(52, 440, .8, "#c45fb0") + bakterie(934, 330, .9, "#7fc46a", 0, false) + virus(936, 440, .9) + bakterie(300, 498, .7, "#e0b04a", 0, false) + virus(700, 496, .7, "#c45fb0")
    + skilt(342, 300, "huden = mur", "#fff") + skilt(500, 442, "slim, spytt og tårer = vollgrav", "#fff", 30) + skilt(500, 118, "hvite blodceller = vakter", "#fff", 30) + skilt(660, 276, "feber = varme", "#fff", 28), "Kroppen tegnet som en borg, med mur, vollgrav, vakter og bål. Bakterier og virus står utenfor."); };
return [
{ navn: "Kroppen din", f: bilde5(),
  laer: ["leker som viser hva sansene kan", "hva bakterier og virus er", "vanlige sykdommer og hvordan du unngår smitte", "hvordan kroppen forsvarer seg"],
  inn: [
    "**Mars.** Det drypper fra taket. Snøen er grå og blaut. Sola varmer mer for hver dag, og inne i drivhuset skjer det noe: Små, grønne spirer stikker opp av jorda!",
    "For to uker siden hentet barna Plaskomaten ned fra hylla og fylte den med vann. Så glemte de den i sola. Nå lukter Una på vannet. «ÆSJ!» Det er grønt og stinker.",
    "Noe lever i vannet. Noe så lite at ingen kan se det. Dette kapitlet handler om hvordan kroppen din merker verden, og hvordan den passer på seg selv.",
    { gjor: "Les av termometrene, og tell pottene **på benken** som har noe grønt i seg.", navn: "Loggboka", f: loggside(4), bred: true }
  ],
  del: [
  { navn: "Lek med sansene", ferd: ["nf2-sansebruk"], km: "KM13813 KM13806", antall: [0, 1, 1, 1, 1], inn: [
    "Det var **nesa** til Una som reddet henne. Hun så at vannet var grønt, og hun luktet at det var dårlig. Da drakk hun det ikke. Sansene passer på oss hele dagen.",
    "Du har fem sanser: **syn**, **hørsel**, **lukt**, **smak** og **følelse**. Øynene, ørene, nesa, tunga og huden sender beskjeder til **hjernen**. Det er hjernen som forstår hva det er.",
    { f: hjernen(), t: "Øynene ser, men hjernen forstår." },
    "Tunga kjenner fem smaker: **søtt**, **surt**, **salt**, **bittert** og **umami**. Umami er den gode smaken i ost, kjøtt og sopp.",
    { gjor: "**Mysterieposen.** En voksen legger tre ting i hver sin tøypose, for eksempel en stein, en kongle og en skje. Først rister du på posen og lytter. Så kjenner du utenpå. Så stikker du hånda ned. Når ble du sikker? Forskere bruker flere sanser, for da blir svaret sikrere." },
    { gjor: "**Blindløypa.** Bind et tau mellom fire eller fem trær. Heng små ting på tauet: en kvast gran, en myk ullklut, noe som lukter godt. Gå langs tauet med bind for øynene, og en venn ved siden av. Hva la du merke til som du aldri ser ellers? Ta ned tauet når dere er ferdige." },
    { gjor: "**Bokstelefon.** Lag hull i bunnen av to plastbegre. Tre ei snor på fem meter gjennom, og knyt en knute på innsiden. Stram snora. En hvisker, og en lytter. Lyden går gjennom snora! Hva skjer når snora er slapp?", f: boks(), bred: true },
    "### Sansene kan bli lurt\nSe på tegningen. Hvilken strek er lengst, A eller B? Hvilken rød sirkel er størst, C eller D? Gjett først. Mål så med linjal.",
    { f: lurebilder(), t: "Stoler du på øynene dine?" },
    "De er like lange og like store! Hjernen gjetter hele tida, og av og til gjetter den feil. Derfor bruker forskere linjal, vekt og termometer. Linjalen blir ikke lurt av piler og sirkler.",
    { regel: "Lukt forsiktig på ting du ikke kjenner. Smak bare når en voksen sier at det er greit. Høy lyd og sterk sol kan skade ører og øyne." }
  ], oppg: [
    { grad: 1, sp: "Hvilken sans bruker du mest? Tegn strek.", f: strek([["t@se på\nen film", "👁️"], ["t@kjenne om\nputa er myk", "🖐️"], ["t@høre\nfugler", "👂"], ["t@lukte\npå mat", "👃"]], [2, 3, 0, 1], { h: 380, s: 30 }), svar: "Film: øynene. Puta: huden. Fugler: ørene. Mat: nesa." },
    { grad: 1, sp: "Sett kryss for tingene du kan bruke nesa til.", f: kort([["🧦", "sure sokker"], ["🌈", "regnbue"], ["🌹", "ei rose"], ["🎵", "musikk"]], { rute: true, h: 260 }), svar: "Sure sokker og ei rose. Regnbuen ser du, og musikk hører du." },
    { grad: 2, sp: "Hvilken smak er det? Skriv **søtt**, **surt**, **salt** eller **bittert**.\n\na) sitron\n\nb) honning\n\nc) potetgull\n\nd) svart kaffe", svar: "a) surt, b) søtt, c) salt, d) bittert" },
    { grad: 3, sp: "Gå ut og stå stille i ett minutt. Skriv én ting for hver sans du bruker.", linjer: 4, svar: "For eksempel: Jeg ser ei skjære. Jeg hører en bil. Jeg lukter våt jord. Jeg kjenner vind på kinnet." },
    { grad: 4, sp: "Stå på ett bein i 20 sekunder. Prøv så med øynene lukket. Hva var vanskeligst? Hva forteller det deg om synet?", linjer: 2, svar: "Det er vanskeligst med øynene lukket. Øynene hjelper oss med å holde balansen." },
    { grad: 5, sp: "Lag en egen sanselek for to. Skriv reglene, og prøv den. Hva måtte du endre?", linjer: 4, svar: "For eksempel: En gjemmer en klokke som tikker. Den andre skal finne den med ørene. Vi måtte ha det helt stille i rommet." }
  ] },
  { navn: "Bakterier og virus", ferd: ["nf2-bakterier"], km: "KM13814", antall: 1, inn: [
    "Hva var det som stinket i Plaskomaten? Det grønne var **alger**, som er bitte små og liker sol. Lukta kom fra **bakterier**. Det er også små, levende vesener. De er så små at tusen av dem kan stå på rekke på en millimeter! I det gamle vannet spiste de og ble flere og flere.",
    "Mira skrubber plastglasset med såpe og varmt vann. Hun bytter tråden også. **Plaskomat nummer 4** kan tas fra hverandre og vaskes. Det skal den bli en gang i uka.",
    { f: scene(1000, 270, `<rect width="1000" height="270" fill="#f4f6e8"/>` + [[120, 90, 1.3, "#7fc46a", 12], [330, 180, 1.2, "#8ec9e8", -20], [520, 84, 1.1, "#e0b04a", 8]].map(([x, y, s, f, v]) => bakterie(x, y, s, f, v)).join("") + virus(760, 110, 1.4) + virus(890, 190, 1, "#c45fb0") + TX(300, 254, "bakterier", { s: 32 }) + TX(820, 254, "virus", { s: 32 }), "Bakterier og virus tegnet svært store"), t: "Slik kan vi tegne bakterier og virus. På ordentlig har de ikke øyne." },
    "Er alle bakterier farlige? Nei! De aller fleste er **ufarlige**, og mange er **nyttige**. Noen lager yoghurt av melk. Noen gjør gamle blader til ny jord. I magen din bor det mange som hjelper deg.",
    "**Virus** er enda mindre. De må inn i noe som lever, for å bli flere. Kommer de inn i oss, kan vi bli syke.",
    { tab: [["Sykdom", "Kommer av", "Slik kan det kjennes"], ["Forkjølelse", "virus", "Nesa renner, og du nyser."], ["Omgangssyke", "virus", "Du kaster opp og er slapp."], ["Vannkopper", "virus", "Du får prikker som klør."], ["Influensa", "virus", "Du får feber og vondt i kroppen."], ["Halsbetennelse", "ofte virus, av og til bakterier", "Det gjør vondt å svelge."]] },
    "### Slik smitter det\nOmar nyser: ATSJO! Små dråper flyr ut. Leo puster dem inn. Omar tar på dørhåndtaket. Mira tar på det samme håndtaket og gnir seg i øyet. Nå har viruset **smittet** begge to.",
    { f: bilde("smitte"), t: "To måter det smitter på, og to måter å stoppe det på." },
    { gjor: "**Kanelvirus.** Ha en dråpe matolje i hånda, og dryss litt kanel på. Kanelen er «virus». Hils på en venn. Ta på døra, en blyant og et glass. Hvor har kanelen havnet etter fem minutter? Vask hendene bare med kaldt vann. Vask igjen med såpe. Hva virker best? Ikke gni deg i øynene før du er ferdig." },
    "### Vask hendene\nVask før du spiser og etter at du har vært på do. Bruk 40 til 60 sekunder. Såpa løsner skitten, og vannet skyller den bort. Syng «Bæ, bæ, lille lam» to ganger, så passer det omtrent.",
    { f: vask(), t: "Seks steg til rene hender." },
    { regel: "Slik verner vi hverandre:\n- Vask hendene med såpe.\n- Host og nys i albuen.\n- Ikke del flaske og skje.\n- Er du syk med feber, blir du hjemme og hviler." },
    { gjor: "**Brødforsøket.** **Voksen med.** Ta tre brødskiver og tre poser som kan lukkes tett. La alle ta på den første med uvaskede hender. Ta på den andre med nyvaskede hender. Ta på den tredje med en ren gaffel. Lukk posene, og merk dem. Se på dem hver dag i to uker.\n\nDet som vokser, er mest mugg, som er en slags sopp. **Åpne aldri posene igjen.** Kast dem lukket." }
  ], oppg: [
    { grad: 1, sp: "Når skal du vaske hendene? Sett kryss.", f: kort([["🍽️", "før mat"], ["🚽", "etter do"], ["😴", "når du sover"], ["🐐", "etter fjøset"]], { rute: true, h: 260 }), svar: "Før mat, etter do og etter at du har vært i fjøset." },
    { grad: 2, sp: "Stemmer det? Sett kryss.", f: jn([["🦠", "Alle bakterier er farlige."], ["🥛", "Bakterier kan lage yoghurt."], ["🤧", "Forkjølelse kommer av virus."]]), svar: "Nei, ja, ja. De fleste bakterier er ufarlige." },
    { grad: 3, sp: "Leo hoster i hånda og åpner så døra. Hva skjer med den neste som åpner døra? Hva kunne Leo gjort?", linjer: 3, svar: "Den neste kan få viruset på hånda og bli syk. Leo kunne hostet i albuen, for den tar ikke på dører." },
    { grad: 4, sp: "I brødforsøket er det tre skiver. Hvorfor har vi med en skive som ingen har tatt på?", linjer: 2, svar: "Da kan vi sammenligne. Vi ser hva som skjer med brød som ingen hender har tatt på." },
    { grad: 5, sp: "Klassen din får omgangssyke. Lag en plan med fire råd til klassen. Skriv hvorfor hvert råd virker.", linjer: 5, svar: "For eksempel: Vask hendene med såpe, for da skylles viruset bort. Vask dørhåndtak, for mange tar på dem. Del ikke mat og flasker, for viruset kan være i spyttet. Bli hjemme når du er syk, så smitter du ingen." }
  ] },
  { navn: "Kroppen er en borg", ferd: ["nf2-forsvar"], km: "KM13814", antall: [1, 1, 1, 1, 0], inn: [
    "Bakterier og virus er overalt. Likevel er du frisk de fleste dagene. Hvorfor det? Fordi kroppen din har et **forsvar**. Tenk deg at kroppen er en borg.",
    { f: borg(), t: "Borgen din. Hvem holder fiendene ute, og hvem slåss hvis de kommer inn?" },
    "**Muren** er huden. Den er tett, så bakteriene kommer ikke gjennom. **Vollgraven** er slim, spytt og tårer. De fanger fiendene og skyller dem bort. Når nesa renner, er det forsvaret som jobber!",
    "**Vaktene** er de hvite blodcellene. De svømmer rundt i blodet og leter. Finner de en fiende, spiser de den eller ødelegger den. Noen ganger skrur kroppen opp varmen for å hjelpe vaktene. Det er **feber**.",
    "### Hull i muren\nMira har skrapt opp kneet. Nå er det hull i muren! Heldigvis kan kroppen reparere seg selv:",
    { f: bilde("saar"), t: "1 Det blør. 2 Blodet blir tykt og tetter hullet. 3 Det blir en skorpe, og vaktene rydder. 4 Ny hud er klar." },
    { gjor: "**Slik steller du et sår.**\n\n1. Vask hendene.\n2. Skyll såret med rent vann.\n3. Tørk rundt det.\n4. Sett på et rent plaster.\n\nIkke pill på skorpa. Den er lokket på såret. **Hent en voksen** hvis såret er stort, blør mye eller blir rødt og varmt." },
    { feil: "Mange tror at de er syke fordi forsvaret ikke virker.", rett: "Når du nyser og har feber, er det nettopp fordi forsvaret virker. Det kaster fiendene ut og skrur opp varmen. Kroppen trenger hvile mens det jobber." },
    "### Vaktene kan øve\nVaktene husker. Har de slåss mot en sykdom før, kjenner de den igjen. Da vinner de fort. En **vaksine** viser vaktene hvordan sykdommen ser ut, uten at du blir ordentlig syk. Det er en øvelse. Kommer den ekte sykdommen, er vaktene klare.",
    { f: bilde("vaksinering"), t: "Sprøyta stikker et øyeblikk. Vaktene husker lenge." },
    { regel: "Hjelp borgen din: Sov godt, spis variert, vær ute, vask hendene og hvil når du er syk." },
    { snakk: "Hva gjør dere når noen er syke hjemme? Hva hjelper best når man har feber? Hvem kan du si fra til på skolen når du kjenner deg dårlig?" }
  ], oppg: [
    { grad: 1, sp: "Hva i kroppen er hva i borgen? Tegn strek.", f: strek([["t@mur", "t@hud"], ["t@vollgrav", "t@slim og\ntårer"], ["t@vakter", "t@hvite\nblodceller"]], [1, 2, 0], { h: 370, s: 36 }), svar: "Mur: hud. Vollgrav: slim og tårer. Vakter: hvite blodceller." },
    { grad: 2, sp: "Sett i riktig rekkefølge. Skriv 1, 2, 3 og 4.\n\na) Det blir en skorpe.\n\nb) Omar faller og får et sår.\n\nc) Skorpa faller av, og huden er ny.\n\nd) Blodet tetter hullet.", svar: "b) 1, d) 2, a) 3, c) 4" },
    { grad: 3, sp: "Una har fått et skrubbsår med jord i. Hva bør hun gjøre først, og hvorfor?", linjer: 2, svar: "Skylle såret med rent vann. Da forsvinner jorda og bakteriene som kan komme inn gjennom hullet i huden." },
    { grad: 4, sp: "Tegn en tegneserie: En bakterie prøver å komme inn i borgen. Hva møter den?", f: felt(["1", "2", "3"], { h: 300 }), svar: "For eksempel: 1 Den møter huden og kommer ikke inn. 2 Den prøver nesa og setter seg fast i slim. 3 Den finner et sår, men der tar en hvit blodcelle den." },
    { grad: 5, sp: "Lillebroren til Aisha gruer seg til vaksine. Forklar ham hva som skjer i kroppen, så en på fem år forstår det.", linjer: 4, svar: "For eksempel: Inni deg bor det små vakter. Vaksinen viser dem et bilde av sykdommen, så de vet hvem de skal se etter. Det stikker et lite øyeblikk. Etterpå er vaktene klare i lang tid." }
  ] }
  ],
  samf: lapper([[R(-26, -160, 52, 320, "#c98f55", 0, 2.6) + dings(2, 0, 2.3), "Dingsen i mars.\nFortsatt helt stille."], [R(-240, 104, 480, 60, "#d8a468", 0, 2.4) + G(-34, 104, 2, plaskomat(0, 0, 1, { hva: "liten" })) + [[-150, -20, 20], [-120, -70, 13], [-164, -84, 9], [130, -96, 15], [164, -50, 10]].map(q => C(...q, "#fff", 2.4)).join(""), "Plaskomat nummer 4\nkan vaskes."]], "To lapper på veggen: Dingsen på stolpen i mars, og Plaskomat nummer 4 med rent vann og såpebobler"),
  sam: ["Sansene sender beskjeder til **hjernen**, og hjernen forstår hva det er.", "Sansene kan bli lurt. Derfor bruker forskere målere.", "**Bakterier** og **virus** er bitte små. De fleste bakterier er ufarlige, og mange er nyttige.", "Forkjølelse, omgangssyke, vannkopper og influensa kommer av virus og kan **smitte**.", "Vask hendene med såpe i 40 til 60 sekunder, og host i albuen.", "Huden er muren, og de hvite blodcellene er vaktene. En **vaksine** lar vaktene øve."] }
]; }];
