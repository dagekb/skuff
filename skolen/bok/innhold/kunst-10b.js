/* Kunst og håndverk 10, kapittel 2: Materialer og verksted. Rammen, tabellene og hjelperne er forklart i kunst-10.js */
{
const { S, ROD, GRONN, BLA, GUL, GRA, TRE, FINER, STAL, MORK, KJOK, KJOKM, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, NUM, tavle, spor, arbeid, sjekk, tegn, kv, steg, papir } = BOKER["kunst-10"].v;

const benkeplate = () => fig(620, 200, R(0, 20, 200, 90, "#6d7f6a", 0) + R(200, 20, 200, 90, STAL, 0) + R(400, 20, 200, 90, "#e3bd86", 0) + seri(5, i => strek(`M400 ${36 + i * 17}H600`, "#c0965a", 1.4)) + [0, 200, 400].map(x => G(x, 0, 1, seri(6, i => strek(`M${40 + i * 7} ${40 + (i % 3) * 4}l22 34`, x === 200 ? "#8b969d" : "#3a2c1c", 1.8)) + C(130, 66, 20, "none", 2.2, x === 200 ? "#8b969d" : "#3a2c1c", 'stroke-dasharray="5 4"') + strek("M168 46l10 40", x === 200 ? "#8b969d" : "#3a2c1c", 3))).join("") + TX(100, 138, "linoleum", { s: 20 }) + TX(300, 138, "stål", { s: 20 }) + TX(500, 138, "bøk", { s: 20 }) + TX(310, 176, "kutt · ring etter varm kjele · skrap: de samme merkene i alle tre", { s: 18, v: 500 }), "En benkeplate i tre deler: linoleum, stål og bøk. I hver del er det seks kutt, en ring og et skrapemerke på samme sted.");
const stempel = () => fig(420, 110, R(0, 0, 420, 110, "#e3bd86", 2) + seri(6, i => strek(`M0 ${14 + i * 17}H420`, "#cfa268", 1.4)) + `<g transform="rotate(-3 210 55)" opacity=".85">` + R(60, 20, 300, 70, "none", 4, 3, "#3b3a5c") + TX(210, 50, "KVERNSUND TRELAST", { s: 24, v: 700, f: "#3b3a5c" }) + TX(210, 78, "4-3-57", { s: 24, v: 700, f: "#3b3a5c" }) + "</g>", "Et blått stempel på undersiden av en treplate: Kvernsund Trelast, 4-3-57", 420);
const sokkel = () => fig(640, 340, G(30, 20, 1, P("M0 30L70 0L140 30L70 60Z", FINER) + P("M0 30V250L70 282V60Z", TRE) + P("M140 30V250L70 282V60Z", "#cfa066") + TX(70, 308, "300 × 300 × 900", { s: 18, f: BLA, v: 700 })) + G(250, 14, .24, R(0, 0, 1220, 1220, "#f6ecd5", 0, 6) + [[0, 300, "300"], [303, 300, "300"], [606, 276, "276"], [885, 276, "276"]].map(([x, b, t]) => R(x, 0, b, 888, FINER, 0, 6) + TX(x + b / 2, 440, t, { s: 84 })).join("") + R(0, 891, 300, 300, TRE, 0, 6) + TX(150, 1070, "topp", { s: 84 }) + TX(760, 1090, "til overs", { s: 84, v: 500 })) + mm(560, 14, 560, 227, "888", { hoyre: true }) + mm(250, 312, 542, 312, "1220", { under: true }), "Til venstre en sokkel, 300 ganger 300 ganger 900 millimeter. Til høyre en plate på 1220 ganger 1220 der fire sider og en topp er tegnet opp ved siden av hverandre.");
const ramme = () => fig(640, 270, G(20, 24, 1, P("M0 0H240V200H0Z M26 26V174H214V26Z", TRE, 2.4, S, 'fill-rule="evenodd"') + strek("M0 0L26 26M240 0L214 26M0 200L26 174M240 200L214 174", S, 1.8) + strek("M0 0L240 200", ROD, 2.6, 'stroke-dasharray="8 6"') + strek("M240 0L0 200", BLA, 2.6, 'stroke-dasharray="8 6"') + TX(120, 228, "like lange = rett", { s: 19 })) + G(330, 40, 1, TX(140, -10, "sett fra siden", { s: 19 }) + R(0, 40, 110, 70, TRE, 0) + R(28, 110, 82, 42, FINER, 0) + R(-90, 110, 114, 6, "#fff", 0) + TX(55, 82, "20", { s: 20 }) + TX(70, 138, "15", { s: 20 }) + TX(-60, 142, "arket", { s: 18, f: BLA }) + pil(166, 60, 120, 66, GRA) + TX(172, 66, "ramme", { s: 18, a: "start" }) + pil(166, 132, 120, 132, GRA) + TX(172, 138, "baklist", { s: 18, a: "start" })), "En ramme med stiplede diagonaler. Snittet viser at baklisten er 15 millimeter bred og ligger 5 millimeter innenfor rammelista, så arket får en kant å ligge mot.");
const hengsel = () => fig(620, 250, [0, 1].map(i => G(20 + i * 320, 6, 1, R(0, 0, 150, 200, KJOK, 2) + R(12, 12, 126, 176, "none", 2, 1.6, KJOKM) + [40, 160].map(y => (i ? R(-8, y - 12, 18, 26, STAL, 2) + C(1, y - 5, 2.6, "#444", 0) + C(1, y + 6, 2.6, "#444", 0) + C(143, y - 5, 5, FINER, 1.6) + C(143, y + 6, 5, FINER, 1.6) : R(140, y - 12, 18, 26, STAL, 2) + C(149, y - 5, 2.6, "#444", 0) + C(149, y + 6, 2.6, "#444", 0))).join("") + C(i ? 128 : 22, 176, 6, "#f3ead2") + (i ? C(22, 176, 5, FINER, 1.6) : "") + TX(75, 232, i ? "nå" : "slik den var", { s: 20 }))).join("") + G(510, 40, 1, TX(0, 40, "tettet\nmed treplugg\nog malt over", { s: 18, a: "start", v: 500 })), "Den samme skapdøra to ganger. Før satt hengslene til høyre. Nå sitter de til venstre, og de gamle hullene er tettet med treplugger.");
const lampe = () => fig(640, 300, G(130, 20, 1, P("M-40 26V206M-24 20V212M24 20V212M40 26V206", "none", 2) + R(-40, 20, 80, 192, "#fdf0c4", 6, 0) + [-90, 40].map(x => R(x, 12, 50, 208, FINER, 1)).join("") + [52, 116, 180].map(y => P(`M-80 ${y}a80 18 0 0 0 160 0v7a80 18 0 0 1 -160 0Z`, TRE)).join("") + [-64, 30].map(x => R(x, 14, 34, 208, "#dcb67c", 1)).join("") + R(-4, 16, 8, 208, FINER, 1) + TX(0, 252, "8 ribber, 3 ringer", { s: 19 })) + G(330, 10, 1, R(0, 20, 56, 200, FINER, 1) + [52, 116, 180].map(y => R(0, y, 26, 7, "#fff", 0)).join("") + mm(0, 240, 56, 240, "50", { under: true }) + mm(74, 20, 74, 220, "200", { hoyre: true })) + G(530, 116, 1, C(0, 0, 90, TRE) + C(0, 0, 45, "#fff") + seri(8, i => `<g transform="rotate(${i * 45})">` + R(66, -3.5, 26, 7, "#fff", 0) + "</g>") + TX(0, 6, "80", { s: 19, f: BLA, v: 700 }) + TX(0, 124, "160 ytterst", { s: 19, f: BLA, v: 700 })), "En lampe av åtte loddrette ribber og tre ringer. Ribben er 50 ganger 200 millimeter med tre spor. Ringen er 160 millimeter ytterst og 80 innerst, med åtte spor fra ytterkanten.");
const spormal = () => fig(620, 150, R(0, 0, 620, 90, FINER, 2) + [["3,6", 60], ["3,7", 180], ["3,8", 300], ["3,9", 420], ["4,0", 540]].map(([t, x], i) => R(x - 9 - i, 0, 18 + i * 2, 50, "#fff", 0) + TX(x, 78, t, { s: 20 })).join("") + pil(300, 142, 300, 98, ROD) + TX(318, 132, "her satt plata fast", { s: 19, a: "start", f: ROD }), "En prøvelapp med fem spor merket 3,6 til 4,0 millimeter. En pil peker på sporet på 3,8.");
const streif = () => fig(600, 170, G(0, 0, 1, R(20, 116, 240, 14, KJOK, 0) + strek("M80 116v3M120 116v3M160 116v3M200 116v3", S, 2) + P("M120 20h30l8 26h-46Z", GUL) + seri(5, i => strek(`M${124 + i * 6} 48L${80 + i * 27} 112`, GUL, 2.4)) + TX(140, 156, "rett på: strekene forsvinner", { s: 18 })) + G(320, 0, 1, R(20, 116, 240, 14, KJOK, 0) + [70, 120, 170, 220].map(x => P(`M${x} 116h12v3h-12Z`, MORK, 0)).join("") + P("M-6 82l26 -8l4 24l-26 6Z", GUL) + seri(4, i => strek(`M28 ${84 + i * 5}L${110 + i * 40} ${108 + i * 2}`, GUL, 2.4)) + TX(140, 156, "fra siden: strekene får skygge", { s: 18 })), "Til venstre lyser en lampe rett på en flate. Til høyre kommer lyset lavt fra siden, og små fordypninger får skygge.");

BOKER["kunst-10"].mer = [...(BOKER["kunst-10"].mer || []), () => [
{ navn: "Materialer og verksted", laer: ["å gå fra krav til materiale, og regne ut hvor mye du trenger", "å sette mål på hvor nøyaktig noe må være", "å finne ut hvorfor noe røk, før du reparerer det", "å bruke digitale verktøy sammen med hånda"],
  inn: [
    `I slutten av september er sakslista på tavla blitt lang: sokler til gjenstander, rammer til bilder, lys, garderobe. Alt må lages, og klassen har 4000 kroner og et skap med rester.

    På siden av tavla henger det en annen liste. Der skriver de det de vet om kjøkkenet. Den er kortere.`,
    spor([["Bare det man tar i, er ekte.", "Rommet skulle brukes med hendene.", "utstilling man bare ser på"], ["Fire høyder på benken, alle brukt.", "Høyden var viktig.", "hybel"], ["Sideveggen er flyttet to ganger, 30 cm hver gang.", "Noen planla det.", "teaterkulisse"]], "Tavla etter kapittel 1. Ingen av teoriene er strøket ennå.")
  ],
  del: [
    { navn: "Velg materiale med grunner", ferd: ["kh10-materialvalg"], antall: [2, 2, 1, 2, 1], inn: [
      `«Hva skal soklene lages av?» er feil spørsmål å begynne med. Spør først hva de skal tåle. En sokkel skal bære noe, stå støtt når noen dulter borti den, og holde én måned. Den skal kunne males, og to elever må kunne løfte den.

      Skriv de tre viktigste kravene. Da faller de fleste materialene bort av seg selv.`,
      { tab: [["Egenskap", "Spørsmålet", "Mye", "Lite"], ["styrke", "Når ryker det?", "stål", "pappkrus"], ["stivhet", "Hvor mye bøyer det seg?", "glass", "gummi"], ["hardhet", "Er det lett å lage merker?", "keramikk", "furu"], ["seighet", "Gir det etter, eller sprekker det?", "lær", "glass"]], t: "Fire egenskaper som ofte blandes sammen" },
      `Glass er både hardt og stivt, men det er ikke seigt. Lær er det motsatte. Og et tre er ikke bare et tre: Furu er mykt nok til at du kan lage merke med neglen, mens bjørk og bøk tåler mer.`,
      { rad: [{ f: F.stoffprove("bjork", { b: 150 }), t: "**bjørk:** hard og jevn, god til ting som slites" }, { f: F.stoffprove("furu", { b: 150 }), t: "**furu:** lett å bearbeide, får merker" }, { f: F.stoffprove("bolgepapp", { b: 150 }), t: "**bølgepapp:** stiv på langs, svak på tvers" }] },
      `### Prøv før du velger
      Skjær fem like store biter, og gi alle samme behandling: skrap med en spiker, legg på en dråpe vann i ti minutter, bøy over en kant, og gni femti ganger med en klut. Bitene må være like tykke. Ellers sammenligner du tykkelse og ikke materiale.`,
      kv("babylon_love", 440),
      `Veggen i Babylon er over 2500 år gammel. Hver murstein ble formet, glasert og brent for seg. Glasur er glass som er smeltet fast på leira, så fargen sitter i en overflate som tåler både sol og regn. **Se etter:** Finn fugene mellom steinene. Hva måtte de som laget løven, ha oversikt over før den første steinen ble brent?`,
      `### Svinn
      Det du betaler for, men ikke får brukt, heter **svinn**. Hvert sagkutt tar rundt 3 mm. Tegn derfor opp alle delene på plata før du kjøper den. En slik oversikt heter **kappliste** når den er skrevet som tabell.`,
      { eks: "Klassen skal lage en sokkel på 300 × 300 × 900 mm av 12 mm finér. Får de alle delene ut av en halv plate på 1220 × 1220 mm?", los: ["Toppen ligger over sidene: 300 × 300 mm.", "Da er sidene 900 − 12 = 888 mm høye.", "To av sidene er 300 mm brede. De to andre står mellom dem og er 300 − 12 − 12 = 276 mm brede.", "Ved siden av hverandre: 300 + 300 + 276 + 276 = 1152 mm. Tre sagkutt à 3 mm gir 1161 mm. Det er mindre enn 1220.", "Under: 888 + 3 + 300 = 1191 mm. Det er også mindre enn 1220. Alt får plass, og det blir en stor bit til overs til neste arbeid."] },
      arbeid(5, "en sokkel som bærer", { tid: "fire økter, og tørk mellom dem", trenger: "en halv plate finér på 12 mm (1220 × 1220), trelim, 28 skruer 3 × 30 mm, bor på 3 mm til hullene og 2 mm til forboring, vinkel, tvinger, sandpapir P120, sparkel, maling, og fire filtknotter.", bytt: "To lag bølgepapp som er limt med bølgene på kryss, bærer en keramikkskål i en måned. Da er platene omtrent 12 mm til sammen, og alle målene er de samme.", trygt: "Sagingen gjør dere der dere har fått opplæring og læreren sier ja. En plate på over en meter skal to personer holde." }),
      { f: sokkel(), t: "Mål i millimeter. Delene er tegnet opp på plata før saging.", stor: true },
      `1. Tegn opp delene etter eksemplet. Merk hver del med blyant på innsiden: A og B er 300 mm brede, C og D er 276.
      2. Sag, og kontroller at A og B er nøyaktig like høye. Det samme gjelder C og D. Er de ikke det, legger du dem oppå hverandre og pusser dem like.
      3. Bor fem hull på 3 mm langs hver langside i A og B, 6 mm fra kanten. Det første er 60 mm fra enden, og så er det 192 mm mellom dem. Bor fire i toppen også. Forbor 2 mm i kanten skruen skal inn i, ellers sprekker finéren.
      4. **Tørrmonter.** Sett alt sammen uten lim, og se om C og D står inni.
      5. Lim og skru sidene sammen. Skal sokkelen bære noe høyt, skrur du en bunnplate på 276 × 276 mm av restene inn nederst og legger en stein på 5 kg oppå. Legg på toppen mens limet er vått. Den retter opp vinklene. Tørk bort lim som tyter ut, med en fuktig klut.
      6. Sparkle skruehull, puss, og mal to strøk. Sett filtknotter under.`,
      sjekk("Sokkelen", "den bærer 10 kg, ikke vipper når du dytter øverst med én finger, og toppen er i vater.", "Vipper den, er bunnen skjev: Sett den på sandpapir på et flatt gulv og dra den fram og tilbake. Er det sprekker i hjørnene, er C og D skåret for smale. Lim inn en tynn list.", "Hva om sokkelen ikke er hvit? La fargen, høyden eller materialet svare på noe ved tingen som skal stå der."),
      `### Undersiden
      Kjøkkenbenken har stått på tavla som «ett stykke». Da Sverre vasker den, ser han at det er tre.`,
      { f: benkeplate(), t: "Benkeplata sett ovenfra", stor: true },
      `Noen har altså gjort de samme prøvene som klassen, på tre materialer, ved siden av hverandre: skåret, satt fra seg noe varmt, skrapt. «Fem like biter», sier Dagrun. «Eller tre.»

      Så legger Jakub seg på ryggen og lyser opp under plata.`,
      { f: stempel(), t: "Under benkeplata" },
      { tenk: "Hva kan de nå stryke fra lista? Og hva beviser stempelet *ikke*?", svar: "Krigen sluttet i 1945, så teorien om at noen gjemte seg der under krigen, faller. Stempelet viser når plata ble solgt eller levert, 4. mars 1957. Rommet må være bygd den dagen eller senere. Det viser ikke hvor lenge det var i bruk, eller hvem som bygde det." },
      tegn(4, "tre overflater", "Tegn tre firkanter på 6 × 6 cm. Finn et blankt metall, et stykke tre og et stoff. Tegn et utsnitt av hver, så store at du ikke ser omrisset. Du får bare bruke valør og strek, ikke skrive hva det er. Metall har hopp fra helt lyst til helt mørkt. Tre har streker i samme retning. Stoff har myke overganger. La noen gjette hvilken som er hvilken.")
    ], oppg: [
      { grad: 1, sp: "Hvilken egenskap handler det om? a) Hylla henger ned på midten. b) Bordplata får merker etter blyanten. c) Koppen knuser når den faller.", svar: "a) stivhet (for lite) b) hardhet (for lite) c) seighet (for lite)" },
      { grad: 2, sp: "En list er 2400 mm lang. Hvert kutt tar 3 mm. Hvor mange deler på 300 mm får du?", svar: "Sju. Sju deler er 2100 mm, og sju kutt er 21 mm. Da er det 279 mm igjen, og det er for lite til en åttende." },
      { grad: 3, sp: "En benk til 900 kr varer i 6 år. En annen koster 2400 kr og varer i 24 år. Regn ut pris per år, og skriv én grunn til å velge den dyreste måten likevel.", svar: "900 : 6 = 150 kr per år, og 2400 : 24 = 100 kr per år. Den billigste i butikken er dyrest i lengden. En grunn til å velge den: Dere trenger den bare i ett år, eller har ikke 2400 kr nå." },
      { grad: 4, sp: "En gruppe prøvde vannfastheten til 12 mm furu, 3 mm papp og 18 mm finér. Furua vant. Hva er galt med prøven, og hvordan ville du gjort den?", svar: "Bitene var ulikt tykke, så de vet ikke om det var materialet eller tykkelsen som avgjorde. Skjær like tykke og like store biter, gi dem like mye vann like lenge, og avgjør på forhånd hva dere måler, for eksempel hvor mange millimeter tykkelsen øker." },
      { grad: 5, sp: "«Vi bruker tre, for det er naturlig og derfor best for miljøet.» Diskuter påstanden. Bruk minst tre spørsmål et bevisst valg bør svare på.", svar: "For eksempel: Har vi noe fra før? Hvor lenge skal det vare? Kan delene skilles og brukes igjen? Hvor langt er det fraktet, og hva er det malt eller limt med? En ny finérplate til én måned er ikke nødvendigvis bedre enn gamle plastkasser som er brukt i ti år. Tre er ofte et godt valg, men «naturlig» er ikke en grunn i seg selv." }
    ] },

    { navn: "Nøyaktig der det trengs", ferd: ["kh10-kvalitet"], antall: [2, 2, 1, 1, 2], inn: [
      `Godt håndverk er ikke det samme som blankt håndverk. Kvalitet betyr at tingen gjør jobben sin lenge, og at den er utført slik du hadde bestemt. En grov benk kan være godt håndverk. En fin eske med løs bunn er det ikke.

      Vil du se om noe er skikkelig laget, ser du på skjøtene, kantene, overflaten og det du ikke var ment å se: baksiden, innsiden, bunnen. Det siste avslører mest.`,
      kv("waka_huia", 460),
      `En **waka huia** er en eske der maorier på New Zealand oppbevarer dyrebare ting. Den hang i taket, så folk så den nedenfra. **Se etter:** Mønsteret går rundt hele esken, også under. Undersiden var ikke baksiden. Skurden har egne navn og betydninger for maoriene, og derfor kopierer vi den ikke som pynt. Hva i ditt eget arbeid blir sett fra et sted du ikke tenkte på?`,
      `### Toleranse
      **Toleranse** er avviket du godtar. Skriver du 60 ± 0,5 mm, er alt fra 59,5 til 60,5 mm godt nok. Et oppheng til et bilde tåler 2 mm feil. En skuff tåler ikke det. Bruk tida der den trengs.

      Små feil legger seg sammen. Er ti deler en halv millimeter for lange, blir rekka 5 mm for lang. Mål alle merkene fra samme ende i stedet for fra det forrige merket. Skal mange deler bli like, setter du en **stoppkloss** på sagen, så slipper du å måle mer enn én gang.`,
      { f: F.treskjot("gjaering", { b: 420 }), t: "Gjæring: to ender på 45°. Skjøten er pen og svak, så den må ha hjelp." },
      `### Er den rett?
      En ramme med fire riktige sider kan likevel være skjev. Kontroller **diagonalene**. Er sidene parvis like lange og diagonalene like, er alle hjørnene 90°. Er den ene lengre, trykker du forsiktig over den lengste mens limet er vått. Etterpå er det for sent.`,
      { eks: "En ramme skal passe til et A4-ark (210 × 297 mm). Lista er 20 mm bred, og arket skal ligge 5 mm inn bak lista på alle kanter. Hvor lange skal delene være?", los: ["Åpningen du ser, er 5 mm mindre på hver side: 210 − 10 = 200 mm og 297 − 10 = 287 mm.", "Ytterst kommer det 20 mm list på hver side: 200 + 40 = 240 mm og 287 + 40 = 327 mm.", "Delene i en gjæring måles på ytterkanten, altså to på 240 og to på 327 mm.", "I alt: 2 · 240 + 2 · 327 = 1134 mm. Med kutt og litt å gå på bør lista være 1200 mm.", "Diagonalen kan du regne ut: √(240² + 327²) ≈ 405,6 mm. Begge skal være så lange."] },
      arbeid(6, "en ramme i gjæring", { tid: "tre økter", trenger: "1,2 m list på 20 × 15 mm, 1,2 m baklist på 15 × 8 mm, gjæringskasse og ryggsag, trelim, hyssing til å spenne og henge med, sandpapir P120 og P180, en pappskive på 209 × 296 mm til bakside, og to ringskruer.", bytt: "Gulvlist fra byggavfall. Ta ut alle spiker først. Uten gjæringskasse kan du bruke butte skjøter: to sider på 327 og to på 200 mm.", trygt: "Hold lista mot anlegget, og tommelen unna sporet. Sag uten å presse. Sagen skal gjøre jobben." }),
      { f: ramme(), t: "Diagonalene viser om rammen er rett. Snittet viser hvor arket ligger.", stor: true },
      `1. Sag den første enden på 45°. Mål fra spissen, og sag den andre enden motsatt vei. Bruk den første delen som mal for den like store.
      2. Legg delene på et flatt bord uten lim, og se mot lyset i hjørnene. Er det sprekk innerst, er spissen for spiss. Er det sprekk ytterst, er den for butt. Puss litt av gangen på en plate med P120, og prøv igjen.
      3. Lim i begge endene. Endeved suger, så ta et tynt lag, vent i ett minutt, og ta ett til.
      4. Spenn hyssing rundt hele rammen. Mål begge diagonalene, rett opp, og la den tørke flatt på bakepapir.
      5. Lim baklistene på baksiden, i flukt med ytterkanten. Lista er 15 mm bred, og da stikker rammen 5 mm lenger inn. Den kanten holder arket. Baklistene går over hjørnene og gjør dem sterkere.
      6. Bryt kantene, puss, og olje eller mal. Legg i arket og pappen, og fest med små biter av bøyd kartong eller teip.
      7. Skru en ringskrue inn i baklista på hver side, en tredel ned fra toppen, og knyt hyssing mellom dem.`,
      sjekk("Rammen", "diagonalene er like på en millimeter nær, og lyset ikke slipper gjennom hjørnene.", "Er hjørnene åpne, kan du gni fint sagmugg i limet. Er rammen skjev og tørr, saler du ikke om: Lag en trekant av tynn finér og lim i hvert hjørne bak.", "Rammen er en del av bildet. Prøv tre bredder i papp rundt samme bilde før du velger list."),
      `### Under malingen
      Klassen henger den ferdige rammen ved siden av kjøkkenet og sammenligner. Skapene er skrudd sammen med skruehodene synlige. Kantene på platene er ikke dekket. Bak står det blyanttall og piler. «Slurv», sier Sverre.

      Jakub har målt. «Benkene er 60,0 dype på begge sider. Skuffene er like på millimeteren. Hyllene er i vater ennå. De har slurvet med alt vi ser på, og vært kjempenøye med alt vi tar i.»`,
      { tenk: "Et utstillingskjøkken i en butikk skal selge et kjøkken. Hva ville den som laget det, vært nøye med? Passer funnene?", svar: "Der ville det synlige vært finest: dekkede kanter, blanke overflater, skjulte skruer. Bak kunne det vært juks. Her er det omvendt. Avstandene er nøyaktige og overflaten er grov. De som bygde det, var altså mer opptatt av mål enn av utseende. Teorien om utstillingskjøkken får en strek." }
    ], oppg: [
      { grad: 1, sp: "Hvilke fire steder ser du på når du vil vite om noe er godt laget?", svar: "Skjøtene, kantene, overflaten og det som ikke synes (baksiden, innsiden, bunnen)." },
      { grad: 2, sp: "En del skal være 85 ± 0,5 mm. Hvilke er godkjent: 84,4 · 84,6 · 85,5 · 85,6?", svar: "84,6 og 85,5. Grensene er 84,5 og 85,5." },
      { grad: 3, sp: "Du skal bore åtte hull med 40 mm mellomrom. Du måler hvert hull fra det forrige og bommer 0,5 mm hver gang, alltid samme vei. Hvor feil sitter det siste hullet? Hvordan unngår du det?", svar: "Det er sju mellomrom, så feilen blir 7 · 0,5 = 3,5 mm. Mål alle fra samme ende: 0, 40, 80, 120 … Da blir ingen av hullene mer enn 0,5 mm feil." },
      { grad: 4, sp: "Klassen skal lage tolv like rammer. Lag en kontrolliste med fem punkter, og skriv ved hvert punkt når i arbeidet det må sjekkes.", svar: "For eksempel: 1) Delene er parvis like (etter saging). 2) Hjørnene er tette uten lim (før liming). 3) Diagonalene er like (mens limet er vått). 4) Limrester er borte (før olje). 5) Arket går inn (før baklisten limes). Poenget er at hver feil blir funnet mens den kan rettes." },
      { grad: 5, sp: "«Baksiden på et skap skal være like fin som forsiden, selv om ingen ser den.» Er du enig? Ta stilling, og bruk både sokkelen, waka huia og kjøkkenet i svaret.", svar: "Et godt svar skiller mellom ting som blir sett fra alle kanter (waka huia), ting der baksiden må være solid, men ikke pen (sokkelen), og ting der noe helt annet er viktigst (kjøkkenet, der målene er nøyaktige og overflaten grov). Kvalitet er å være nøye der det betyr noe for bruken, og å kunne si hvorfor." }
    ] },

    { navn: "Finn ut hvorfor det røk", ferd: ["kh10-reparasjon"], antall: [2, 2, 1, 2, 1], inn: [
      `Den som reparerer, begynner som en lege: med å stille en **diagnose**. Hvor røk det? Hva gjorde du da? Er det slitt andre steder også? Retter du bare det du ser, ryker det gjerne på samme sted igjen.

      Hullet er **symptomet**. **Årsaken** kan være at stoffet er tynt i et mye større område, at en skrue er for kort, eller at noen har løftet stolen i ryggen i ti år.`,
      { tab: [["Skaden", "Mulig årsak", "Reparer"], ["hull på albuen", "stoffet er gnidd tynt rundt", "stor lapp, festet i helt stoff"], ["stolbeinet er løst", "gammelt lim har sluppet", "skrap bort lim, lim på nytt"], ["skruen snurrer", "hullet er blitt for stort", "treplugg med lim, nytt hull"], ["sekken røk i sømmen", "for tung last på ett punkt", "bånd som fordeler kraften"]], t: "Rett årsaken, ikke bare hullet" },
      { f: F.reparasjon("jakke", "begge"), t: "Lappen må nå ut til stoff som er helt" },
      `### Lim er ikke bare lim
      **Trelim** binder rent tre til rent tre. Det må ha et tynt lag og press, og det fester ikke på gammelt lim. **Kontaktlim** er til lær, gummi og tekstil. Det lukter sterkt og brukes bare sammen med en voksen og med god lufting. **Tokomponentlim** fyller sprekker, men på skolen er det en jobb for voksne.

      Prøv alltid sammen uten lim først. Når limet er på, er det for sent å oppdage at beinet skal andre veien.`,
      { regel: "Reparer ikke selv det som går på strøm fra veggen, batterier som er bulkete eller varme, eller utstyr der livet henger på styrken, som hjelmer, klatreutstyr og barneseter. Limt porselen er til å se på, ikke til å spise av.\n\nHar du kjøpt noe som røk uten at det var din skyld, kan du klage til butikken. Fristen er to år, og fem år for ting som er ment å vare vesentlig lenger. Klag før du reparerer.", navn: "Når du skal la være" },
      `### Skal reparasjonen synes?
      Du kan reparere så ingen ser det, eller så alle ser det. Begge er like riktige. En usynlig reparasjon passer når tingen skal være som før. En synlig sier at tingen har levd og er verdt å ta vare på.

      På museer velger de gjerne en tredje vei. Der skal reparasjonen ikke forstyrre, men den som ser etter, skal kunne finne den. Og alt som gjøres, blir skrevet ned.`,
      arbeid(7, "en vinkelrift, og anvisning til neste", { tid: "to økter", trenger: "et plagg eller en sekk med en rift, et stykke stoff som er litt tynnere enn plagget og 30 mm større enn riften på alle kanter, synål, tråd i samme farge og i en synlig farge, knappenåler, strykejern, saks.", bytt: "Har du ingenting som er revet, klipper du en vinkel på 40 × 40 mm i et gammelt laken og øver på den.", trygt: "Strykejernet settes på høykant på en plate, og ledningen skal ikke henge ut over kanten. Kjenn etter hva plagget tåler: Kunstfiber smelter." }),
      steg("lapp", { min: 210 }),
      `Slik gjør du med en rift formet som en vinkel:

      1. **Diagnose.** Hold stoffet mot lyset. Slipper det gjennom mye lys rundt riften, er det tynt. Da må lappen være større. Skriv årsaken i én setning.
      2. Klipp bort løse tråder, men ikke stoff. Legg kantene i riften mot hverandre slik de lå.
      3. Legg lappen på *baksiden*, med trådretningen samme vei som i plagget. Fest den med nåler, omtrent 20 mm utenfor riften.
      4. Sy riften sammen med små sting på tvers, omtrent 3 mm mellom hvert. I hjørnet av vinkelen syr du tettere, for der drar det mest.
      5. Sy lappen fast rundt kanten med kastesting eller forsting.
      6. Sy fem til ti rader med forsting på tvers av riften, gjennom begge lagene. De fordeler kraften, så stoffet ikke revner langs lappen.
      7. Press. Skriv **anvisning**: hva røk, hvorfor, hva du gjorde, hvilken tråd du brukte, og dato. Legg lappen i lomma eller i feltmappa.`,
      sjekk("Reparasjonen", "plagget tåler en uke i bruk, og en annen kan lese anvisningen og reparere likt.", "Bulker det, dro du i tråden. Sprett opp, og sy med stoffet flatt på bordet. Revner det ved siden av, festet du lappen i det tynne stoffet.", "Velg om raden med forsting skal synes. Kanskje kan den følge et mønster som forteller hvordan det skjedde."),
      `### Skapet over benken
      Oliwia skriver anvisninger for alt som er reparert i lokalet. Da kommer hun til skapdøra over vasken. Den er ikke reparert. Den er flyttet.`,
      { f: hengsel(), t: "Døra åpnet mot høyre en gang. Nå åpner den mot venstre.", stor: true },
      `Hullene etter hengslene er tettet med treplugger, slik boka sier at man skal, og malt over. Håndtaket er også flyttet. «Døra var ikke ødelagt», sier hun. «Noen ville bare at den skulle gå andre veien.»

      Hun prøver. Når døra går mot venstre, står den mot veggen og er ute av veien. Går den mot høyre, må du bøye deg unna mens du har hendene i vasken.`,
      { tenk: "Hva må noen ha gjort før de flyttet hengslene? Og hvorfor skriver vi «nå» og «slik den var» i stedet for «riktig» og «feil»?", svar: "Noen må ha brukt skapet og merket at døra var i veien. Vi vet at den er flyttet, for hullene er der. At det ble bedre, er vår egen erfaring, og den kan vi prøve. «Riktig» er en tolkning." },
      tegn(5, "hender i arbeid", "Hender er vanskelige fordi vi tror vi vet hvordan de ser ut. Tegn først hånda som en vott: håndflaten er omtrent en firkant, og langfingeren er nesten like lang som håndflaten. Del så opp i fingre. Tegn den andre hånda di mens den holder en saks, en nål eller en tang. Lag fem skisser på to minutter hver, og én på femten. Se på mellomrommene mellom fingrene. De er lettere å se enn fingrene.", F.tegnesteg("hand", "alle", { tekst: false }))
    ], oppg: [
      { grad: 1, sp: "Symptom eller årsak? a) Hullet på kneet. b) Stoffet er gnidd tynt. c) Bordet vingler.", svar: "a) symptom b) årsak c) symptom" },
      { grad: 2, sp: "Hvilket lim, eller ingen? a) stolbein i bjørk b) såle på en joggesko c) sykkelhjelm med sprekk", svar: "a) trelim på rent tre b) kontaktlim, sammen med en voksen og med lufting c) ingen. Hjelmen skal kastes." },
      { grad: 3, sp: "Et hengsel er løst fordi skruehullet er for stort. Skriv reparasjonen som fire steg.", svar: "1) Skru av og ta bort løst tre. 2) Lim inn en treplugg, og la limet tørke. 3) Kapp pluggen i flukt, og bor et nytt hull som er smalere enn skruen. 4) Skru fast, og prøv døra." },
      { grad: 4, sp: "Den samme stolen har vært limt tre ganger. Skriv tre spørsmål du vil ha svar på før du limer en fjerde gang, og forklar hva svarene kan føre til.", svar: "For eksempel: Ble det gamle limet fjernet? Hvis ikke, må det skrapes bort. Hvordan sitter folk på den? Vipper de på bakbeina, trengs kanskje en skråstiver. Er tappen for smal for hullet? Da må den fores med tynt tre, for trelim fyller ikke sprekker." },
      { grad: 5, sp: "Vaktmesteren vil at alt skal repareres usynlig. En kunstner vil reparere en benk på skolen med knallrøde lapper. Skriv ned det beste argumentet for hver av dem, og foreslå en regel for når skolen gjør hva.", svar: "For vaktmesteren: Det ser stelt ut, og folk behandler det bedre. For kunstneren: Det viser at ting kan repareres, og at noen gjorde det. En mulig regel: usynlig der reparasjonen kan forstyrre eller forvirre, som på skilt og trapper, og synlig der tingen brukes av mange og historien er verdt å fortelle. Begge skal tåle det samme." }
    ] },

    { navn: "Fra fil til ferdig", ferd: ["kh10-digitalt"], antall: [2, 1, 1, 2, 1], inn: [
      `En maskin gjør nøyaktig det filen sier. Er målet feil, blir feilen svært nøyaktig utført. Derfor er rekkefølgen den samme uansett om du skjærer, skriver ut eller broderer: Tegn med ekte mål, lag et **prøvestykke**, mål det, rett filen, og lag delen. Så pusser og setter du sammen for hånd.`,
      { tab: [["Maskin", "God til", "Dårlig til"], ["laserkutter", "flate deler, mange like", "tykt tre, ukjent plast"], ["3D-skriver", "små, romlige deler", "store flater, tung last"], ["broderimaskin", "merker og mønster på stoff", "store, fylte flater"], ["hånda", "én ting, eller noe skjevt", "hundre helt like"]], t: "Velg maskin etter jobben" },
      { f: F.bilde("laserkutter", { navn: true }), t: "Laserkutteren. Lokket er lukket, avsuget går, og en voksen er til stede hele tida." },
      `### Snittet har bredde
      Laserstrålen brenner bort litt materiale, ofte mellom 0,1 og 0,4 mm. Et spor blir derfor bredere enn du tegnet det, og en brikke blir smalere. Hvor mye, avhenger av maskinen og plata. Mål det med en prøvelapp hver gang du bytter materiale.`,
      { f: spormal(), t: "Prøvelapp for en plate som er 4 mm tykk", stor: true },
      `En 3D-utskrift har en annen svakhet. Den er bygd lag på lag og ryker lettest mellom lagene, slik tre ryker lettest langs fibrene. Legg delen så kraften går langs trådene, ikke på tvers av dem. En krok skrives ut liggende.

      Digitalt broderi har sine regler: Store, fylte flater gjør stoffet stivt. Streker under én millimeter forsvinner. Legg **vlies** bak, så stoffet ligger i ro.

      Tegn med verdier som kan endres. Heter tykkelsen «t» i filen, kan samme lampe lages i 3 mm kartong og 4 mm finér ved å endre ett tall. Lagre hver utgave med nummer, og skriv hva du gjorde.`,
      { regel: "Maskinene brukes der du har fått opplæring og læreren sier ja. **PVC, vinyl, kunstskinn og ukjent plast skal aldri i laseren.** De gir giftig gass. Ingen går fra laseren mens den arbeider. Dysen på 3D-skriveren er varm lenge etter at den er ferdig.", navn: "Trygt ved maskinene" },
      kv("atkins_alge", 330),
      `Anna Atkins trengte ikke kamera. Hun la tangen rett på papir som var følsomt for lys, og satte det i sola. Der planten lå, forble papiret hvitt. **Se etter:** Hva er skarpt, og hva er litt uskarpt? Hvorfor? Bildet er en silhuett, akkurat som en laserfil: Lys på det ene, ikke lys på det andre.`,
      arbeid(8, "lampe av slisser", { tid: "fire økter", trenger: "4 mm finér eller 4 mm tykk papp: åtte ribber på 50 × 200 mm og tre ringer som er 160 mm ytterst og 80 mm innerst. Et ark tegnepapir på 200 × 255 mm, og en LED-lampe på batteri.", bytt: "Uten laser: papp på 3–4 mm og papirkniv. Skjær ringene som åttekanter, så slipper du runde kutt.", trygt: "Bruk bare LED på batteri. En vanlig pære blir varm nok til å antenne papp og papir." }),
      { f: lampe(), t: "Sporene er 20 mm dype i begge delene. De møtes på midten.", stor: true },
      `1. **Prøvelapp.** Skjær fem spor på 3,6 til 4,0 mm. Finn det som holder plata når du snur lappen opp ned, og som du kan åpne igjen med fingrene.
      2. Tegn ribben: 50 × 200 mm, med tre spor inn fra den ene langsiden, 20 mm dype. Sett dem 40, 100 og 160 mm fra bunnen, målt til midten av sporet.
      3. Tegn ringen: åtte spor inn fra ytterkanten, 20 mm dype, med 45° mellom hvert.
      4. Skjær én ribbe og én ring i papp, og prøv dem sammen. Sporene går 20 mm inn i hverandre fra hver sin side, så ribben skal stikke 50 − 40 = 10 mm ut fra ringen. Hele lampa blir da 160 + 10 + 10 = 180 mm bred.
      5. Rett filen, og skjær resten.
      6. Puss de svidde kantene, eller la dem være mørke med vilje. Legg de tre ringene over hverandre på klosser, i samme høyde som sporene i ribben. Skyv den første ribben inn utenfra, i alle tre ringene på en gang. Ta så den rett overfor, og deretter resten.
      7. Rull papiret til et rør som er 78 mm bredt. Omkretsen er π · 78 ≈ 245 mm, og med 10 mm til lim må arket være 255 mm langt. Sett røret inn i ringene, og lampa inni der.`,
      sjekk("Lampa", "den står uten lim, og du kan ta den fra hverandre igjen.", "Er sporene for trange, sprekker finéren. Puss forsiktig, og rett filen før neste del. Er de for vide, setter du inn en tynn papirstrimmel.", "Ribbene kan ha en hvilken som helst ytterkant. Tegn silhuetten av noe fra stedet ditt, og la den gå rundt."),
      `### Lys fra siden
      Nour setter lampa på benken i kjøkkenet for å se skyggene. Alle dørene står åpne. Da ser hun at det er noe på innsiden av skapdøra over vasken. Det er så svakt at det forsvinner når hun flytter lampa.`,
      { f: streif(), t: "Streiflys. Blyanten har trykket små spor i malingen.", stor: true },
      `Lys som kommer nesten langs en flate, kalles **streiflys**. Museer bruker det for å se spor og riper som ellers er usynlige. Nour holder lampa lavt til venstre. Jakub tar bildet, gjør det om til gråtoner og øker kontrasten. Så blir det stille.`,
      { f: tavle({ dunk: true }), t: "Innsiden av skapdøra, avskrevet av klassen", stor: true },
      { feil: "«Det er barn som er blitt målt. Vi har det samme på dørkarmen hjemme.»", rett: "Se på tallene i tredje kolonne. De er mellom 155 og 174, og det er bare én linje per navn. Barn som måles hjemme, vokser, og da er det flere streker etter samme navn. Dette er tolv nesten utvokste mennesker, målt én gang hver." },
      { tenk: "Hva kan kolonnene bety? Regn ut gjennomsnittet i I, II og III. Kjenner du igjen noen av tallene i den siste kolonnen?", svar: "Gjennomsnittene er 146, 92 og 97. Den siste kolonnen har bare fire verdier: 80, 85, 90 og 95. Det er de samme fire tallene som hullene i benkebeina. Tre kolonner passer med tre rekker hull i gulvet. Hva som er telt, vet de ikke ennå, og heller ikke hva «dunk» er." }
    ], oppg: [
      { grad: 1, sp: "Sett i riktig rekkefølge: mål prøvestykket · puss og sett sammen · tegn med ekte mål · rett filen · lag et prøvestykke · lag delen", svar: "tegn med ekte mål · lag et prøvestykke · mål prøvestykket · rett filen · lag delen · puss og sett sammen" },
      { grad: 2, sp: "Plata er 3 mm tykk, og laseren tar bort 0,2 mm. Hvor bredt skal du tegne sporet?", svar: "2,8 mm. Sporet blir 0,2 mm bredere enn tegnet, og 2,8 + 0,2 = 3,0 mm." },
      { grad: 3, sp: "Du skal lage a) en ny knott til en gammel radio, b) tolv like bokstaver i finér, c) en benk til garderoben. Velg maskin eller hånd, og gi én grunn hver.", svar: "a) 3D-skriver, for knotten er liten og romlig. b) Laserkutter, for bokstavene er flate og skal være like. c) For hånd (eller med vanlig sag), for delene er store og rette, og det er bare én." },
      { grad: 4, sp: "Et broderi av klassens logo bulker, og de tynne strekene er borte. Skriv tre endringer i filen og én ting du gjør med stoffet.", svar: "For eksempel: Gjør den fylte flaten til et omriss eller et mønster med luft. Gjør strekene tykkere enn 1 mm. Bruk færre detaljer og farger. Legg vlies bak, og spenn stoffet i rammen uten å dra det skjevt." },
      { grad: 5, sp: "«En ting er ikke håndverk når en maskin har skåret den.» Ta stilling. Hvor i arbeidet med lampa tas valgene som avgjør om den blir god?", svar: "Et godt svar peker på at maskinen utfører, men ikke velger. Passformen, formen på ribbene, materialet, prøvestykket og avslutningen er bestemt av den som lager. Samtidig kan man mene at noe går tapt når hånda ikke kjenner motstanden i materialet. Begge syn kan begrunnes, også ut fra at en symaskin er en maskin." }
    ] },
    { navn: "Test deg selv: kapittel 2", km: "KM13546 KM13547 KM13549", inn: [
      `### Slik viser du det: arbeidsøkta
      I verkstedet blir du ikke bare vurdert på tingen du leverer. Læreren ser hvordan du arbeider: om du har en plan, om du kontrollerer underveis, om du velger riktig verktøy og bruker det trygt, og hva du gjør når noe går galt. Alt dette kan øves.`,
      { tab: [["Når", "Gjør", "Si høyt"], ["før", "les tegningen, finn alt fram", "«Jeg begynner med de lange delene.»"], ["underveis", "mål etter hvert steg", "«1 mm for kort, så jeg pusser den andre.»"], ["ved feil", "stopp, finn årsaken", "«Bladet var løst.»"], ["etterpå", "rydd, merk, skriv", "«Neste gang borer jeg først.»"]], t: "En arbeidsøkt som viser at du kan faget" },
      `**Å si høyt hva du gjør** kjennes rart, men da slipper læreren å gjette. «Jeg borer før jeg skrur, ellers sprekker endeveden» tar fire sekunder og viser at du kan både materiale og metode.

      **Rekkefølgen** avgjør mer enn farten. Tenk etter hva som er vanskelig å gjøre senere. Hull bores før delen sages ut, mens det er noe å spenne fast. Innsiden pusses før kassen limes. Det som skal bli likt, sages samtidig med stoppkloss. Det som tørker, settes i gang før pausen.

      **Feil** er ikke det motsatte av kvalitet. Alle som lager noe, gjør dem. Forskjellen er hva som skjer etterpå. Den ene dekker over sprekken med lim og håper. Den andre stopper, finner ut at sagen hadde feil vinkel, sager en ny del og skriver det opp. Den andre har vist mer kunnskap enn en som bare hadde flaks.

      **Trygghet** er en del av håndverket: emnet spent fast, briller på før du tar i maskinen, fri plass rundt deg, og spørsmål før du bruker noe du ikke har fått opplæring på. Å spørre teller ikke mot deg. Å la være gjør det.

      Tre feil går igjen. Den første er å begynne å lime uten å ha prøvd delene sammen. Den andre er å måle én gang og stole på det hele økta. Den tredje er å bruke de siste ti minuttene på å bli ferdig i stedet for å rydde og skrive ned hvor du stoppet.

      Sett av de samme minuttene hver gang. Skriv dato, hva som er ferdig, hva som er neste steg, og hvilket mål du må sjekke først. Da er du i gang på ett minutt neste uke, mens de andre leter etter delene sine.

      ### Saken
      Skolekjøkkenet gir bort en brødkasse av 9 mm bjørkefinér. Den er 400 mm lang, 250 dyp og 200 høy utvendig. Lokket er løst fordi skruehullene er slitt, bunnen har svarte flekker, og ett hjørne har åpnet seg. Klassen vil bruke den som pengekasse i galleriet. Da må den ha en sprekk i lokket, en lås og et skilt.`,
      { tab: [["Skade", "Det vi ser"], ["lokket", "to av fire skruer snurrer"], ["bunnen", "flekker, men hard når vi trykker"], ["hjørnet", "2 mm sprekk, gult lim på begge sider"], ["oversiden", "riper på kryss og tvers"]], t: "Tilstanden da de fikk den" },
      `Klassen har to økter, trelim, tvinger, treplugger, en laser på naboskolen og ingen ny finér på lager. Kassen skal stå på en sokkel ved døra i fire uker, og folk kommer til å løfte på lokket for å se om det går.`
    ], oppg: [
      { grad: 1, sp: "Hvilken av skadene i tabellen er bare på overflaten, og kan pusses bort?", svar: "Ripene på oversiden. Finér har tynne lag, så puss lite." },
      { grad: 2, sp: "Sidene står oppå bunnen, og langsidene dekker endene på kortsidene. Hvor lange er kortsidene?", svar: "Kassen er 250 mm dyp, og langsidene er 9 mm tykke hver: 250 − 9 − 9 = 232 mm." },
      { grad: 3, sp: "Skriv hvordan du reparerer hjørnet, med minst fire steg. Hvorfor holder det ikke å fylle på med nytt lim?", svar: "Ta hjørnet fra hverandre så langt det er løst. Skrap bort alt det gule limet. Prøv sammen uten lim, og se om det er tett. Lim, sett på tvinge, og kontroller vinkelen. La det tørke. Trelim fester ikke på gammelt, hardt lim, så uten skraping slipper det igjen." },
      { grad: 4, sp: "Skiltet skal skjæres med laser i 3 mm finér og stå i et spor i lokket. Prøvelappen viser at 2,8 mm passer. Neste uke kjøper dere ny finér som er 3,2 mm. Hva gjør dere, og hvorfor kan dere ikke bare bruke samme fil?", svar: "Lag en ny prøvelapp. Snittet er omtrent likt, så 3,0 mm er et godt sted å begynne, men ny plate kan ha annet lim og brenne annerledes. Er sporet tegnet med en verdi som heter t, endres bare ett tall." },
      { grad: 5, sp: "Et annet forslag er å kjøpe en ferdig pengekasse i metall. Sammenlign de to løsningene med minst fire krav, der ett handler om miljø og ett om sikkerhet, og ta et valg.", svar: "For eksempel: sikkerhet (metall er vanskeligere å åpne), pris (den gamle koster litt lim og en lås), miljø (den gamle finnes alt), uttrykk (brødkassen passer med utstillingen) og tid. Med mye penger i kassa bør sikkerheten veie tyngst. Tømmes den hver dag, kan brødkassen være et godt valg. Valget er godt når vektingen er forklart." }
    ] }
  ],
  sam: ["Skriv kravene først, og prøv like store biter av materialene.", "Tegn opp delene før du sager, og husk både tykkelsen på plata og sagkuttet.", "Sett toleransen der den trengs. Like diagonaler betyr rette hjørner.", "Reparer årsaken, og fest lappen i det som er helt.", "Prøvestykke, mål, rett filen. Så lager du delen."] }
]];
}
