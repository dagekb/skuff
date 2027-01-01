/* Kunst og håndverk 10, kapittel 5: Bilder og opplevelser. Rammen, tabellene og hjelperne er forklart i kunst-10.js */
{
const { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, FINER, STAL, MORK, KJOK, KJOKM, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, kjokken, kjplan, spor, arbeid, sjekk, tegn, kv, steg, papir } = BOKER["kunst-10"].v;

/* ---------- 5A ---------- */
const soyler = (fra, til, tikk, data, navn) => { const y = v => 200 - (v - fra) / (til - fra) * 160; return strek("M56 30V200H290", S, 3) + tikk.map(t => TX(46, y(t) + 6, t, { s: 18, a: "end", v: 500 }) + strek(`M50 ${rd(y(t))}H56`, S, 2)).join("") + data.map(([n, v], i) => R(86 + i * 100, y(v), 66, 200 - y(v), i ? ROD : GRA, 0) + TX(119 + i * 100, 224, n, { s: 18 })).join("") + TX(172, 256, navn, { s: 19 }); };
const toaksar = () => fig(620, 268, soyler(236, 254, [236, 242, 248, 254], [["2025", 240], ["2026", 252]], "A") + G(310, 0, 1, soyler(0, 300, [0, 100, 200, 300], [["2025", 240], ["2026", 252]], "B")), "To søylediagram med de samme tallene, 240 og 252. I det ene begynner aksen på 236, i det andre på 0.");
const plakat = (x, bg, f, l) => G(x, 0, 1, R(0, 0, 290, 390, bg, 2) + l(f));
const frokost = () => fig(620, 420, plakat(10, "#f6d98a", MORK, f => TX(145, 62, "54 VIL HA", { s: 34, v: 800, f }) + TX(145, 100, "FROKOST", { s: 34, v: 800, f }) + G(145, 200, 1, E(0, 62, 96, 16, "#e0b454", 0) + P("M-78 0H78Q74 58 0 58T-78 0Z", "#fffdf6", 3) + E(0, 0, 78, 17, "#f0dfb4", 3) + seri(5, i => C(-40 + i * 20, -2 + (i % 2) * 5, 6, ROD, 1.4)) + strek("M-34 -34q-10 -12 0 -24t0 -24M0 -34q-10 -12 0 -24M34 -34q-10 -12 0 -24t0 -24", MORK, 3)) + TX(145, 310, "Bare 36 sier nei.", { s: 24, f }) + TX(145, 352, "Spørreundersøkelse, 120 elever", { s: 17, v: 500, f }))
  + plakat(320, "#dfe5ea", S, f => TX(145, 62, "66 AV 120", { s: 34, v: 800, f }) + TX(145, 100, "SA IKKE JA", { s: 34, v: 800, f }) + seri(12, i => G(44 + (i % 6) * 40, 150 + Math.floor(i / 6) * 74, 1, C(0, 0, 11, i < 5 ? GRA : "#fff", 2) + P("M-15 42Q-15 16 0 16T15 42Z", i < 5 ? GRA : "#fff", 2))) + TX(145, 310, "Hvem skal betale?", { s: 24, f }) + TX(145, 352, "Spørreundersøkelse, 120 elever", { s: 17, v: 500, f })), "To plakater om skolefrokost. Den ene er varm og gul, med en dampende skål og teksten «54 vil ha frokost. Bare 36 sier nei». Den andre er grå, med en rad figurer og teksten «66 av 120 sa ikke ja. Hvem skal betale?».");
const brosjyre = () => fig(640, 360, R(6, 6, 628, 348, "#f3ead2", 2, 2.6, "#8a7447") + strek("M320 6V354", "#b9a87e", 2) + TX(163, 56, "Kjøkkenet i Lia", { s: 32, v: 800, f: ROD }) + G(28, 82, .45, kjokken()) + G(178, 146, 1.18, P("M-34 104Q-34 40 0 40T34 104Z", "#e8a08f") + P("M-14 44L-20 104H20L14 44Z", "#fffdf6") + P("M30 60Q50 40 44 14", "none", 9, "#f3d3bd") + E(0, 16, 15, 18, "#f3d3bd") + P("M-17 16Q-22 -9 0 -9T17 16Q12 2 0 2T-17 16Z", "#7a5232") + strek("M-7 21Q0 29 7 21", ROD, 2.6) + C(-5, 14, 1.6, S, 0) + C(5, 14, 1.6, S, 0)) + TX(163, 304, "Alt innen rekkevidde", { s: 23, v: 700 }) + TX(163, 334, "240 × 300 cm", { s: 21, v: 500 })
  + G(352, 40, .84, kjplan(2)) + TX(478, 274, "«En husmor skal ikke behøve", { s: 18, v: 500 }) + TX(478, 298, "å gå et unødig skritt.»", { s: 18, v: 500 }) + TX(478, 334, "Tegnet av arkitekt A. Berg", { s: 18, v: 700 }), "En gammel brosjyre brettet på midten. Til venstre en smilende kvinne i et grønt kjøkken og ordene «Kjøkkenet i Lia. Alt innen rekkevidde. 240 × 300 cm». Til høyre en plan av kjøkkenet og teksten «Tegnet av arkitekt A. Berg».");

/* ---------- 5B ---------- */
const stol = (o = {}) => { const w = o.w || 2.6, f = o.f || S, d = o.d || "", s = o.s || 1; return G(43, 44, s, (o.fyll ? P("M-16 -34H12V2H-16Z", o.fyll, 0) + P("M-16 2H18L24 10H-10Z", o.fyll, 0) : "") + strek("M-16 34V-34H12V2M-16 2H18L24 10H-10ZM18 2V30M24 10V38M-10 10V38M-16 -20H12", f, w, d) + (o.dobb ? G(3, 3, 1, strek("M-16 34V-34H12V2M-16 2H18L24 10H-10ZM18 2V30M24 10V38M-10 10V38", f, 1.4)) : ""), o.v || 0); };
const rute = () => { const r = [seri(6, i => i).split("").map(i => ({ w: [1, 2, 3.4, 5, 7, 9][i] })), ["", 'stroke-dasharray="2 7"', 'stroke-dasharray="10 6"', 'stroke-dasharray="16 4 2 4"', "", ""].map((d, i) => ({ d, dobb: i === 4, w: i === 5 ? 1.2 : 2.6, fyll: i === 5 ? "#c9c4b8" : "" })), [.35, .55, .8, 1, 1.25, 1.7].map(s => ({ s })), [0, 15, 45, 90, 135, 180].map(v => ({ v }))]; return fig(640, 380, ["tykkelse", "strek", "størrelse", "vinkel"].map((t, j) => TX(0, 50 + j * 94, t, { s: 19, a: "start" }) + r[j].map((o, i) => G(110 + i * 88, 2 + j * 94, 1, klipp('<rect width="84" height="90"/>', R(0, 0, 84, 90, "#fffdf6", 0, 0) + stol(o)) + R(0, 0, 84, 90, "none", 0, 1.8))).join("")).join(""), "Et rutenett med tjuefire små tegninger av den samme stolen. I hver rad er bare én ting endret: tykkelse, strek, størrelse eller vinkel."); };

/* ---------- 5C ---------- */
const kurve = () => fig(640, 250, strek("M50 20V200H620", S, 3) + strek("M60 120C120 120 130 70 190 74S270 170 330 172S420 30 470 34S560 110 610 116", ROD, 4) + [[190, 60, "nysgjerrig"], [330, 150, "usikker"], [470, 22, "overrasket"], [596, 84, "rolig"]].map(([x, y, t]) => TX(x, y, t, { s: 19 })).join("") + ["0", "1", "2", "3 min"].map((t, i) => TX(60 + i * 183, 226, t, { s: 18, v: 500, a: i > 2 ? "end" : "middle" })).join(""), "En kurve over tre minutter. Den begynner midt på, faller når den som går inn, blir usikker, stiger bratt til overrasket og ender rolig.");
const roman = () => fig(620, 330, R(10, 10, 420, 270, "#3b3a45", 0, 5) + P("M10 10H430V280H10Z", "none", 6) + strek("M10 190V274", "#fffdf6", 10) + strek("M430 40V124", "#fffdf6", 10) + strek("M200 10V150M300 280V140", "#fffdf6", 6) + C(100, 214, 48, "none", 2.6, GUL, 'stroke-dasharray="7 6"') + C(248, 212, 48, "none", 2.6, GUL, 'stroke-dasharray="7 6"') + pil(24, 232, 60, 226, GUL, 4) + strek("M150 206Q190 180 230 160T300 100", GUL, 4) + pil(330, 90, 414, 82, GUL, 4) + [[60, 60, 1], [250, 60, 2], [370, 230, 3]].map(([x, y, n]) => C(x, y, 17, "#fff") + TX(x, y + 7, n, { s: 20 })).join("") + mm(52, 304, 148, 304, "1,5 m", { under: false }) + TX(446, 46, "1 lav lampe,\nlange skygger", { s: 18, a: "start", v: 500 }) + TX(446, 122, "2 lyd fra tre\nsteder", { s: 18, a: "start", v: 500 }) + TX(446, 198, "3 en stol,\nvarmt lys", { s: 18, a: "start", v: 500 }), "Plan av et mørkt rom med to korte vegger som skjermer for lyset. En stiplet vei går fra inngangen til en egen utgang, forbi tre stasjoner, med to snusirkler på 1,5 meter.");
const teip = () => fig(640, 300, R(0, 0, 640, 300, "#c9b48f", 0, 0) + seri(8, i => strek(`M0 ${i * 40 + 10}H640`, "#b39d76", 1.6)) + G(40, 22, 1.05, ["#fffdf6", "#f3d27a", "#e08d78"].map((f, i) => strek(`M0 ${180 + i * 30}H300`, f, 7, i ? 'stroke-dasharray="26 7"' : 'stroke-dasharray="40 5"')).join("") + strek("M0 0H300V240M0 0V240", "#fffdf6", 7) + strek("M0 60H300", "#fffdf6", 4)) + TX(372, 216, "180", { s: 21, a: "start" }) + TX(372, 248, "210", { s: 21, a: "start" }) + TX(372, 280, "240", { s: 21, a: "start" }) + G(500, 160, 1, seri(3, i => E(-30 + i * 34, 20 - (i % 2) * 40, 11, 22, MORK, 1.6)) + TX(6, 76, "tell alle skrittene", { s: 18 })), "Et tregulv med teip. Et rektangel på 300 cm har tre mulige sidevegger, merket 180, 210 og 240. Ved siden av er det tre fotspor.");

/* ---------- 5D ---------- */
const hand = (x, y, s, v = 0) => G(x, y, s, P("M-40 18Q-20 -2 6 -4L46 -10Q54 -10 53 -4T46 4L22 8L58 8Q66 10 64 16T56 21L24 20L50 26Q56 29 53 34T44 37L10 34Q-14 40 -40 34Z", "#e8c3a4", 2.2), v);
const film = () => fig(640, 330, [["1 helt nært, 4 s", R(0, 0, 200, 112, "#efe3c6", 0, 0) + hand(70, 34, 1.5)], ["2 nært, 6 s", R(0, 0, 200, 112, "#efe3c6", 0, 0) + hand(56, 50, .9) + R(110, 40, 60, 46, FINER)], ["3 halvt, 6 s", R(0, 0, 200, 112, "#dfe7ea", 0, 0) + P("M60 112Q60 56 96 56T132 112Z", ROD) + E(96, 34, 15, 19, "#c99b76") + P("M79 32Q76 8 96 8T113 32Q108 20 96 20T79 32Z", MORK)], ["4 over skuldra, 8 s", R(0, 0, 200, 112, "#efe3c6", 0, 0) + P("M-6 112Q-4 52 40 58T70 112Z", ROD) + E(30, 34, 24, 28, MORK) + R(106, 46, 66, 40, FINER) + hand(96, 74, .6)], ["5 tomt, 3 s", R(0, 0, 200, 112, "#efe3c6", 0, 0) + R(68, 46, 66, 44, FINER) + strek("M20 90H180", S, 2.4)], ["6 helt, 5 s", R(0, 0, 200, 112, "#dfe7ea", 0, 0) + strek("M0 92H200", S, 2) + G(100, 24, .62, P("M-26 96Q-26 38 0 38T26 96Z", ROD) + E(0, 18, 14, 18, "#c99b76") + P("M-16 16Q-18 -6 0 -6T16 16Q12 6 0 6T-16 16Z", MORK) + strek("M-10 96V110M10 96V110", S, 6)) + R(150, 60, 30, 32, FINER)]].map(([t, s], i) => G(8 + (i % 3) * 212, 6 + Math.floor(i / 3) * 160, 1, klipp('<rect width="200" height="112"/>', s) + R(0, 0, 200, 112, "none", 0, 2.4) + TX(100, 136, t, { s: 18 }))).join(""), "Et storyboard med seks ruter: hender helt nært, hender med en kasse, overkroppen på en som arbeider, bilde over skuldra, kassen alene og hele personen ved kassen.");

BOKER["kunst-10"].mer = [...(BOKER["kunst-10"].mer || []), () => [
{ navn: "Bilder og opplevelser", laer: ["å avsløre hvordan bilder og diagrammer overtaler, og bruke grepene redelig selv", "å eksperimentere med en plan og ta vare på det du finner", "å lage en opplevelse folk går inn i, og dele den uten å tråkke på noen"],
  inn: [
    `Bok nummer tre i posen fra biblioteket er ikke en bok. Den er en brosjyre på fire sider, brettet på midten, med merke etter en kaffekopp.`,
    { f: brosjyre(), t: "Salgsbrosjyren for Lia, 1958", stor: true },
    `Noen har gjort seg umake med den. Fargene er varme, rommet ser stort ut, og kvinnen smiler. Det ble trykt 2000 eksemplarer. Ingen av dem nevner Storgata 17.

    Nour leser målene to ganger. Så ringer hun faren sin og ber ham finne tommestokken.`,
    spor([["Kjøkkenet i Lia er 240 × 300 cm.", "Den tredje stillingen på sideveggen er den samme.", "tilfeldig bredde"], ["Hjemme hos Nour er benken 85 cm, og døra har hengsler til venstre.", "Lia-kjøkkenet og rommet i Storgata er tegnet likt.", "privat kjøkken"], ["Rommet har stempel fra 1957, Lia er fra 1958.", "Rommet kom først.", "kopi av Lia"]], "Tavla i februar")
  ],
  del: [
    { navn: "Bilder som overtaler", ferd: ["kh10-virkemidler"], km: "KM13554", antall: [2, 2, 2, 2, 1], inn: [
      `Et bilde kan overtale på tre måter. Det kan vise til **tillit** (en lege i hvit frakk), til **følelser** (et barn som gråter) eller til **fornuft** (et diagram). Ofte brukes alle tre på en gang. Ingen av dem er juks i seg selv. Spørsmålet er om de stemmer med det som faktisk er sant.

      Se på brosjyren igjen. Arkitektens navn gir tillit. Smilet er følelser. Målene og planen er fornuft. Hva får du *ikke* vite?`,
      kv("neshorn", 420),
      `Albrecht Dürer hadde aldri sett et neshorn. Han arbeidet etter en skisse og en beskrivelse, og resultatet er så sikkert tegnet at vi tror på det. **Se etter:** Hvilke deler ser ut som rustning? Finn hornet som ikke skal være der. Et bilde kan være tegnet med stor sikkerhet og likevel ta feil.

      ### Diagrammet er også et bilde
      Diagrammer virker nøytrale. Derfor er de gode til å lure.`,
      { f: toaksar(), t: "Besøkende i et galleri, to år på rad. Tallene er helt like i A og B.", stor: true },
      `I A begynner aksen på 236. Da ser økningen firedoblet ut. I B begynner den på null, og økningen er det den er: 12 av 240, altså 5 prosent. **Finn nullen før du ser på søylene.** Noen ganger er det rimelig å zoome inn, for eksempel på kroppstemperatur. Da skal det stå tydelig.

      Tegninger som vokser i både høyde og bredde, overdriver også. Dobbelt så høy og dobbelt så bred gir *fire* ganger så stor flate.

      ### Det som ikke er med
      **Utvalget** er det sterkeste grepet av alle. Hvem er med, hva er kuttet bort, og hvilket øyeblikk ble valgt av tre hundre bilder? Det er sjelden løgn. Bildeteksten i jubileumsboka løy ikke. Den utelot tolv personer.

      Apper og nettsider styrer deg på samme måte: en klokke som teller ned til et tilbud som ikke slutter, «Nei takk» i blek, liten skrift, røde prikker som ber om å bli fjernet. Reklame der en kropp er endret i form, størrelse eller hud, skal ha merket «Retusjert person» øverst til venstre. Det gjelder influensere også.

      **Propaganda** er bevisst påvirkning med sterke virkemidler for å fremme bestemte meninger og handlinger. Kjennetegn er enkle fiender, gjentakelse, store følelser og ingen plass til tvil.`,
      { regel: "1. Hvem har laget det, og hva vil de at jeg skal gjøre?\n2. Hva viser det til: tillit, følelser eller fornuft?\n3. Hva er målt, og hvor er nullen?\n4. Hva er ikke med?\n5. Hvordan ville motparten laget det?", navn: "Fem spørsmål til et bilde som vil noe" },
      { eks: "En annonse viser to høyblokker. Den ene er 2 cm høy og 1 cm bred (10 000 besøk i fjor). Den andre er 4 cm høy og 2 cm bred (20 000 besøk i år). Hva er galt?", los: ["Besøket er doblet: 20 000 : 10 000 = 2.", "Første tegning: 2 · 1 = 2 cm². Andre tegning: 4 · 2 = 8 cm².", "8 : 2 = 4. Øyet ser fire ganger så mye.", "Redelig: to like blokker ved siden av hverandre, eller én blokk som bare blir høyere."] },
      arbeid(16, "to plakater med samme tall", { tid: "tre økter", trenger: "to ark A3, farget papir, saks, limstift, tusj og en utskrift av tallene. Eller et tegneprogram, og utskrift i A3.", bytt: "Uten farget papir: aviser og reklame sortert etter farge og tone.", f: "" }),
      { f: frokost(), t: "Samme undersøkelse: 54 ja, 36 nei, 30 vet ikke", stor: true },
      `1. Finn en sak skolen er uenig om, og spør minst førti personer. Skriv opp ja, nei og vet ikke.
      2. Bestem reglene: Begge plakatene skal være *sanne*, ha samme format og nevne hvor tallene er fra.
      3. Skriv tre overskrifter til hver side. Prøv å bruke de samme tallene i begge.
      4. Skisser åtte små plakater på størrelse med frimerker. Endre bare utvalg, utsnitt, farge og størrelse.
      5. Velg én farge som skal bære stemningen på hver plakat, og bruk den på mer enn halve flaten.
      6. Lag dem i full størrelse. Overskriften skal kunne leses på fem meter, så store bokstaver bør være minst 5 cm høye.
      7. Heng dem i hver sin ende av gangen. La to grupper se hver sin, og be dem stemme.
      8. Heng dem ved siden av hverandre med alle tallene under. Fortell hva dere gjorde.`,
      sjekk("Plakatene", "de to gruppene stemmer ulikt, og ingen kan peke på noe som er usant.", "Stemmer de likt, er plakatene for høflige. Gjør overskriften kortere. Sier noen at dere lyver, har dere pyntet på et tall. Gå tilbake.", "Lag en tredje plakat som er så redelig du klarer. Er den kjedelig? Må den være det?"),
      `### Et smil i 1958
      «Alt innen rekkevidde», leser Sverre. «Men hvordan *visste* de det?» Han blar fram bildet av tabellen på skapdøra. Der står det skritt. Og en strek med ordet «dunk».`,
      { tenk: "Sammenlign brosjyren med tabellen fra kapittel 2. Hva forteller tabellen som brosjyren har valgt bort?", svar: "Tabellen viser at tolv kvinner har gått fram og tilbake, at det fantes to andre bredder, at 210 ga færre skritt, og at ikke alle var enige om høyden på benken. Brosjyren viser ett ferdig kjøkken, én smilende kvinne og én arkitekt. Ingenting i den er usant." }
    ], oppg: [
      { grad: 1, sp: "Viser det til tillit, følelser eller fornuft? a) «9 av 10 fornøyde». b) En valp i regnvær. c) En kjent idrettsutøver med produktet i hånda.", svar: "a) fornuft (og litt tillit) b) følelser c) tillit" },
      { grad: 2, sp: "Besøket i et galleri økte fra 240 til 252. Hvor mange prosent er det? Skriv en overskrift som er sann, og en som er sann, men misvisende.", svar: "12 : 240 = 0,05 = 5 %. Sann: «Fem prosent flere besøk.» Misvisende: «Besøket stuper oppover» med en akse som begynner på 236." },
      { grad: 3, sp: "Et bilde fra en skolegård viser to elever som slåss. Bak dem, utenfor utsnittet, sto førti som spilte ball. Er bildet falskt? Forklar.", svar: "Slagsmålet skjedde, så bildet er ikke falskt. Men utsnittet gir feil inntrykk av skolegården hvis det ikke sies at resten spilte ball. En sannhet uten sammenheng kan lure like godt som en løgn." },
      { grad: 4, sp: "En strømmetjeneste har knappene «JA, fortsett!» i stor, grønn skrift og «avslutt og mist alt» i liten, grå skrift. Pek på tre grep, og tegn eller beskriv en redelig utgave.", svar: "Størrelse, farge og ordvalg gjør det ene valget lett og det andre skremmende. En redelig utgave har to like store knapper med samme kontrast og nøytrale ord, for eksempel «Fortsett abonnementet» og «Avslutt abonnementet», og en egen linje om hva som skjer med lagrede lister." },
      { grad: 5, sp: "Er det greit å bruke følelser på en plakat for en god sak, for eksempel redningsselskapet? Sett en grense, og test den på et eksempel som er like innenfor og et som er like utenfor.", svar: "Et godt svar viser at følelser ikke er juks når de passer med det som er sant, og når avsenderen er åpen. Like innenfor: et tomt redningsvestskap og antallet utrykninger. Like utenfor: et bilde av et barn som ikke har vært i nød, brukt som om det hadde det. Grensen kan være at følelsen må tåle at du får vite hvordan bildet ble laget." }
    ] },

    { navn: "Eksperimenter med plan", ferd: ["kh10-eksperiment"], km: "KM13554", antall: [0, 3, 2, 1, 1], inn: [
      `Å eksperimentere er ikke å gjøre hva som helst. Du stiller et **spørsmål**: «Hva skjer med stemningen når skyggen blir blå i stedet for svart?» Så prøver du, ser og skriver. Da lærer du noe også når resultatet ikke ble slik du ventet.

      **Endre én ting om gangen.** Bytter du papir, farge og verktøy samtidig, vet du ikke hva som virket. Tolv små prøver lærer deg mer enn ett stort bilde.`,
      kv("hoystakker", 440),
      `Claude Monet malte de samme høystakkene mange ganger, til ulike tider på dagen og året. Motivet lå fast. Lyset var det som endret seg. En slik **serie** er både kunst og undersøkelse. **Se etter:** Skyggene er blå og lilla, ikke svarte. (Bruk siden i farger, eller søk opp bildet.) Hva hadde skjedd hvis han hadde byttet motiv hver gang?`,
      { f: rute(), t: "Tjuefire prøver av samme stol. I hver rad er bare én ting endret.", stor: true },
      `Hvilken rute ser minst ut som en stol? Hvilken er mest *stol*? Svarene er sjelden i samme rad.

      ### Tilfeldighet med regler
      Tilfeldighet hjelper deg forbi vanene dine. Kast terning om fargen, dryss salt på våt maling, eller la et program velge vinkelen. Bestem reglene *før* du begynner, og velg blant resultatene *etterpå*. Da er det fortsatt ditt.

      **Begrensninger** virker på samme måte: bare to farger, bare rette streker, bare ti minutter. Anna Atkins laget blå avtrykk av alger uten kamera. Da ble formen alt.`,
      kv("improvisasjon", 310),
      `Vasilij Kandinskij sammenlignet maleri med musikk. **Se etter:** To kanoner og noen skjeve hus er nesten borte i fargene. Hvor lenge kan du se før du begynner å lete etter ting? Han kunne tatt bort det siste gjenkjennelige. Hvorfor tror du han lot det stå?

      ### Ta vare på funnene
      Skriv bak på hver prøve: hva du brukte, hvor mye, og hva som skjedde. «Fin» hjelper ikke om en måned. «Saltet sugde fargen, stjerner på 1 cm, vått papir» gjør det.`,
      { eks: "Oliwia vil ha en grå flate som ser ut som slitt betong i trykket sitt. Hvordan planlegger hun forsøket?", los: ["Spørsmålet: Hva gir mest struktur, papiret, mengden farge eller det hun tørker av med?", "Fast: samme svarte farge, samme plate, samme trykk med skje.", "Runde 1, bare redskapet: klut, avispapir, svamp, børste. Svampen gir flekker på 2–5 mm.", "Runde 2, bare mengden, med svamp: lite, middels, mye. Lite gir hull, mye gir flyt.", "Funnet: svamp og lite farge. Sju prøver holdt. Å prøve alle blandingene, 4 · 3 = 12, hadde tatt nesten dobbelt så lang tid."] },
      arbeid(17, "tjuefire prøver", { tid: "tre økter", trenger: "en glatt plate av plast eller glass med teipede kanter (ca. 20 × 20 cm), vannbasert trykkfarge i svart og én farge, valse, tolv ark i A4 delt i to, bomullspinner, papp, klut og en treskje.", bytt: "Uten trykkfarge: tykk vannmaling med noen dråper flytende såpe. Uten valse: en flat svamp.", trygt: "Legg avispapir under, ha forkle på, og vask platen med lunkent vann. Glass skal ha teip rundt hele kanten." }),
      steg("monotypi", { min: 160 }),
      `1. Velg en enkel ting du kan tegne på tjue sekunder: en stol, en kopp, en sko.
      2. Tegn et rutenett i skisseboka med fire rader og seks kolonner. Hver rad får *ett* spørsmål, for eksempel trykk, redskap, mengde farge og hvor mye du tørker bort.
      3. Trykk de seks første. Skriv nummer og hva du gjorde bak på arket *mens fargen er våt*.
      4. Bestem rad to etter det du lærte i rad én.
      5. La rad fire være styrt av terning: 1–2 = snu platen, 3–4 = trykk to ganger, 5–6 = legg en tråd imellom.
      6. Legg alle på gulvet når de er tørre. Gå to skritt bak. Ta bort dem som ligner på noe du alt kunne.
      7. Velg én som overrasket deg. Lag den om igjen, dobbelt så stor, med vilje.
      8. Heng hele rutenettet og den store ved siden av hverandre.`,
      sjekk("Prøvene", "en annen kan se hva du endret i hver rad, og du kan peke på én rute du ikke hadde ventet.", "Er alt svart, bruker du for mye farge: Valsen skal hviske, ikke smatte. Er alt likt, var du for forsiktig. Gjør det siste i hver rad så mye at det nesten blir feil.", "La en annen velge favoritten før du sier din. Hva så de?"),
      `### «Endre én ting»
      Jakub har nummerert rutene sine fra 1 til 24 og skriver «hva endret» øverst i hver rad. Så stopper han. Han legger bildet av skapdøra ved siden av.

      Tolv personer. Tre bredder, med benken på samme høyde. Så fire benkehøyder, med bredden på samme sted. Skritt. Dunk. Én valgt høyde.

      «De gjorde *dette*», sier han. «De endret én ting om gangen.»

      Ingen sier noe på en stund. Så reiser Nour seg og går inn i bakrommet og stiller seg ved liksomvasken.

      Det er ikke en utstilling, og det er ikke en kulisse. Noen bygde et kjøkken for å **prøve** det, i full størrelse, før de bygde det ordentlig nittiseks ganger.`,
      { tenk: "Hvor mange forsøk blir det til sammen, når alle tolv prøvde tre bredder og fire høyder? Hvor mange måtte de hatt hvis alle skulle prøvd alle blandinger av bredde og høyde?", svar: "12 · 3 + 12 · 4 = 36 + 48 = 84 forsøk. Alle blandinger hadde vært 12 · 3 · 4 = 144. Ved å endre én ting om gangen sparte de 60 forsøk. Prisen er at de ikke fant ut om den beste høyden hadde vært en annen i et smalere rom." },
      { visste: "Rommet i Storgata 17 er funnet på, men måten å tenke på er ekte. På 1940- og 50-tallet bygde det amerikanske landbruksdepartementet hele kjøkken i et laboratorium i Beltsville. De laget mat og vasket opp i dem, og prøvde ulike benkehøyder, før tegningene ble delt ut. Sverige fikk Hemmens forskningsinstitut i 1944, og Norge hadde Statens forsøksvirksomhet i husstell på Stabekk." }
    ], oppg: [
      { grad: 1, sp: "Hva er endret, og hva er fast? «Seks trykk av samme blad på seks ulike papirer.»", svar: "Papiret er endret. Bladet, fargen og måten å trykke på skal være fast." },
      { grad: 2, sp: "Du vil prøve fire papirer og tre farger. a) Hvor mange prøver blir det hvis alle blandes? b) Hvor mange hvis du først velger papir og så farge?", svar: "a) 4 · 3 = 12 b) 4 + 3 = 7" },
      { grad: 3, sp: "Skriv et spørsmål og en plan med fem prøver for dette: «Jeg vil at vannmalingen skal se ut som tåke.»", svar: "For eksempel: Hva gjør mengden vann med kanten? Samme papir, farge og pensel hele tida. Fem strøk på papir som er tørt, så vidt fuktig, fuktig, vått og blankt av vann. Skriv hvor langt fargen flyter i mm." },
      { grad: 4, sp: "Jakub sier at et program som velger tilfeldig, er kunstneren. Oliwia sier at det er den som skrev reglene. Hva mener du? Bruk ordene regel, tilfeldighet og valg.", svar: "Et godt svar kan si at tilfeldigheten bestemmer det enkelte resultatet, men at noen har laget reglene for hva som kan skje, og at noen velger hvilke bilder som vises. Uten valgene er det bare mange bilder. Andre kan mene at æren bør deles, særlig når resultatet er noe ingen kunne tenkt ut." },
      { grad: 5, sp: "Hva er styrken og svakheten ved å endre én ting om gangen? Bruk både stolene og kjøkkenet, og foreslå ett forsøk nummer 85.", svar: "Styrken er at du vet hva som ga virkningen. Svakheten er at to ting kan virke sammen, og at du aldri ser det: En tynn strek kan være svak på en stor stol og sterk på en liten. I kjøkkenet kunne den beste høyden vært en annen når veggen sto på 210. Forsøk 85 kan være den laveste benken i den smaleste bredden, eller en person på 185 cm, eller to personer samtidig." }
    ] },

    { navn: "Et rom å gå inn i", ferd: ["kh10-opplevelse"], km: "KM13549", antall: [2, 1, 2, 2, 1], inn: [
      `Et bilde ser du *på*. En opplevelse går du *inn i*. Da er det du som komponerer tida: Hva møter folk først, hva skjer midtveis, og hva sitter de igjen med? Tegn det som en linje med følelser før du tegner rommet.`,
      { f: kurve(), t: "En opplevelse på tre minutter" },
      kv("barnedaap", 440),
      `**Se etter:** Harriet Backer lar oss stå i det mørke rommet og se ut i lyset. Hvor er *du* i bildet? Døråpningen er en ramme inni ramma, og noen er på vei inn. Hva hører du? En god opplevelse bruker det samme: mørke der du er, og noe lyst litt lenger borte.`,
      kv("turner", 420),
      `J.M.W. Turner så parlamentet i London brenne i 1834. **Se etter:** Hvor slutter ilden, og hvor begynner vannet? Han valgte bort bygningen og beholdt varmen. Når du lager et rom, kan du også velge bort: Du trenger ikke bygge en skog. En lykt på gulvet, tre greiner og en lyd av grus holder.

      ### Lys, lyd og flater
      - **Lys** fra flere lyskastere legges sammen: rødt og grønt gir gult, rødt og blått gir magenta, grønt og blått gir cyan, og alle tre gir hvitt. Det er motsatt av maling.
      - **Retningen** lager drama. Lavt lys gir lange skygger, også av små ting.
      - **Lyd** i tre lag: noe som varer hele tida, noe som gjentas, og én lyd som overrasker. Stillhet er også lyd.
      - **Projeksjon** legger bildet på ekte flater. I **VR** ser du bare den digitale verdenen. I **AR** ligger det digitale oppå den ekte.

      Noen blir kvalme i VR når bildet beveger seg og kroppen står stille. La folk sitte, hold rundene korte, flytt aldri bildet for dem, og si at de kan ta av brillene når som helst.`,
      { regel: "- 1,5 m fri plass til å snu\n- tekst til det som blir sagt, og lyd eller noe å ta på til det som vises\n- **ingen raske blink**, for de kan utløse anfall hos noen\n- et skilt ute om hva som venter\n- en utgang som er lett å finne, også i mørket\n- ingen lampe tett inntil papir eller stoff, og ingen ledninger over gulvet", navn: "Åpent og trygt for flere" },
      { f: roman(), t: "Rommet Sverre foreslo: én vei inn, en annen ut", stor: true },
      { eks: "Hvert besøk skal vare tre minutter, og det trengs ett minutt til å gjøre klart. Klassen har tre timer på åpningsdagen. Hvor mange får gå inn, og hva kan de gjøre med køen?", los: ["Én runde: 3 + 1 = 4 minutter.", "Tre timer er 3 · 60 = 180 minutter, og 180 : 4 = 45 besøk.", "Kommer det 120 på åpningen, må 75 vente til en annen dag.", "Tiltak: slipp inn to som hører sammen, eller del ut lapper med klokkeslett. Å korte ned til ett minutt gir flere besøk, men tar bort det rolige på slutten."] },
      arbeid(18, "et rom for én", { tid: "seks økter for en gruppe på fire", trenger: "et hjørne på ca. 2 × 2 m, mørke tepper eller papp, to batterilykter, en høyttaler, en stol, og én ting folk kan ta i.", bytt: "Uten hjørne: et stort papphus, eller en skoeske med kikkhull i øyehøyde. Fargefilter kan lages av cellofan.", trygt: "Bruk batterilys, aldri stearinlys eller varme pærer nær stoff. Rom av tepper skal ha to utganger, og en av dere er alltid utenfor. En voksen sjekker det dere henger opp." }),
      `1. **Følelsen.** Velg ett ord for slutten. Bare gruppa vet det.
      2. **Kurven.** Tegn følelseslinja for tre minutter, og sett merker der noe skjer.
      3. **Planen** i 1:20. Sett inn vei, snusirkel, stol, lys og utgang.
      4. **Lyden.** Ta opp fem ekte lyder. Bygg de tre lagene i et gratis lydprogram. Hold volumet så lavt at noen kan snakke normalt utenfor.
      5. **Lyset.** Prøv lykta på gulvet, i hoftehøyde og over hodet. Fotografer. Velg én plassering.
      6. **Tingen.** Hva får folk ta i? Den bør kjennes annerledes enn den ser ut.
      7. **Skiltet:** «Et mørkt rom for én. 3 minutter. Lyd og svakt lys. Ingen blink. Du kan gå ut når du vil.»
      8. **Prøven.** Slipp inn fem. Still ett spørsmål etterpå: «Hvilket ord vil du bruke?» Endre én ting, og slipp inn fem til.`,
      sjekk("Rommet", "tre av fem bruker omtrent det samme ordet, uten at du har sagt hva du ville.", "Ler folk, er det ofte fordi de er usikre på hva de har lov til. Gjør veien tydeligere. Går de ut etter tjue sekunder, skjer det for lite i starten.", "Lag en utgave for en som ikke hører, og en for en som ikke ser. Hvilken lærte dere mest av?"),
      `### Klassen gjør det om igjen
      Den første mandagen i mars er bordene skjøvet inntil veggen. Dagrun har teip i tre farger.`,
      { f: teip(), t: "Tre bredder på samme gulv", stor: true },
      `Oppgaven er den samme for alle: kok kaffe, dekk på til fire, vask opp. Alt er på liksom, bortsett fra skrittene. To teller, og én noterer dunk.`,
      { tab: [["", "180", "210", "240"], ["Nour", "148", "94", "98"], ["Oliwia", "139", "91", "97"], ["Jakub", "133", "87", "93"], ["Sverre", "140", "92", "96"], ["Snitt", "140", "91", "96"], ["Dunk", "2", "44", "5"]], t: "10D, mars 2027. Skritt i hver bredde." },
      `Tallene er nesten de samme som på skapdøra. På 210 går de minst og kolliderer mest. «Selvfølgelig valgte de 240», sier Oliwia og gnir seg på albuen.

      En opplevelse er noe man husker med kroppen. Klassen vet nå nøyaktig hva galleriet skal inneholde.`,
      { snakk: "Hvorfor lærte klassen mer av å gå i teipen enn av å lese tabellen? Finn noe annet du forstår best med kroppen." }
    ], oppg: [
      { grad: 1, sp: "Hvilken farge blir lyset på en hvit vegg? a) rødt + grønt b) rødt + blått c) alle tre", svar: "a) gult b) magenta c) hvitt" },
      { grad: 2, sp: "En runde tar 5 minutter og 1 minutt til klargjøring. Hvor mange får prøve på to timer når to går inn sammen?", svar: "120 : 6 = 20 runder, og 20 · 2 = 40 personer." },
      { grad: 3, sp: "Lag tre lydlag til et rom som skal kjennes som en tom skole om natta.", svar: "For eksempel: hele tida en svak ventilasjonssus, noe som gjentas som et drypp hvert åttende sekund, og én overraskelse, som en dør som går igjen langt borte. Lyden bør være lav, så det tomme høres." },
      { grad: 4, sp: "En gruppe vil ha strobelys, trang gang og hemmelig utgang «for at det skal bli ekstra skummelt». Skriv et svar som tar ideen på alvor, men løser problemene.", svar: "Raske blink kan utløse anfall, en trang gang stenger ute noen og er farlig hvis noen må ut fort, og utgangen må være synlig. Det skumle kan heller komme av lavt sidelys, lange skygger, en lyd bak veggen og at man ikke ser hele rommet på en gang. Et skilt ute sier hva som venter, og utgangen har et svakt lys." },
      { grad: 5, sp: "Klassen vurderer VR-briller som viser kjøkkenet i 1957, i stedet for å la folk gå i det ekte. Drøft hva besøkende får og mister, og foreslå en måte å bruke begge på.", svar: "VR kan vise folkene, lydene og de tre breddene, og flytte veggen på et sekund. Men man mister kroppen: å kjenne benken mot hofta og dunke albuen, som er akkurat det rommet ble bygd for. I tillegg er brillene vanskelige for noen. Et godt forslag lar folk prøve det ekte rommet, og viser de to andre breddene med teip, projeksjon på gulvet eller AR." }
    ] },

    { navn: "Hvem eier bildet?", ferd: ["kh10-rettigheter"], km: "KM13549 KM13554", antall: [2, 2, 2, 1, 1], inn: [
      `Lager du et bilde, en film eller en skulptur som er ditt eget, har du **opphavsrett** med en gang. Du trenger ikke registrere noe, og det gjelder uansett alder. Det er du som bestemmer om verket skal kopieres og vises for andre.

      **Ideer, metoder og stiler er fri.** Alle kan male med prikker. Det er den bestemte utformingen som er vernet. Vil du *bearbeide* en annens verk, må du ha ja. Lager du noe *nytt og selvstendig* etter å ha blitt inspirert, er det ditt.`,
      kv("bolgen", 440),
      `Katsushika Hokusai døde for lenge siden, så *Den store bølgen* er falt i det fri. Derfor finnes den på alt fra sokker til sykkelhjelmer. **Se etter:** Finn det lille fjellet. Finn menneskene. Hvor mange av produktene du har sett bølgen på, har tatt med dem?

      Vernet varer i kunstnerens levetid og 70 år etter utløpet av dødsåret. Edvard Munch døde i 1944, så bildene hans er fri. Hannah Ryggen døde i 1970, og verkene hennes er vernet ut 2040. Også et *foto* av et gammelt verk kan ha vern. Bruk museenes egne frie bilder.`,
      { tab: [["Merke", "Betyr", "Da må du"], ["CC BY", "navngi", "skrive hvem som har laget det"], ["CC BY-SA", "del på samme vilkår", "gi det nye verket samme lisens"], ["CC BY-NC", "ikke for å tjene penger", "la være å bruke det i reklame"], ["CC BY-ND", "ingen endringer", "la være å beskjære og bearbeide"], ["CC0", "fritt", "ingenting, men skriv gjerne kilden"]], t: "Creative Commons: Opphaveren har sagt ja på forhånd, med vilkår" },
      `**Sitat** er lov: Du kan vise et bilde når du faktisk skriver om det, med navn og kilde. Et bilde som bare er pynt, er ikke et sitat. I klasserommet har dere mer frihet enn når noe legges ut på nettet.

      ### Folk er ikke motiver
      Er en person hovedmotivet, må du ha **samtykke** før bildet vises offentlig, også i en lukket gruppe. For barn er det de foresatte som bestemmer, og barnet skal også spørres. Den som har sagt ja, kan ombestemme seg. Blir noen utsatt for at private bilder deles, er det aldri deres skyld. Snakk med en voksen du stoler på, eller ring Alarmtelefonen 116 111.

      ### Når en maskin har vært med
      Et bilde KI har laget nesten alene, har trolig ikke opphavsrett i Norge, men det er ikke helt avklart. Skriv alltid at KI er brukt, og hva du selv har gjort. Reglene er i endring: En ny lov ble vedtatt 18. desember 2026, men den gjaldt ikke ennå da boka ble skrevet. Sjekk derfor hva som gjelder nå.`,
      { feil: "«Jeg fant det på nettet, så det er gratis.» Eller: «Jeg har endret litt på det, så nå er det mitt.»", rett: "At noe er lett å kopiere, sier ingenting om hvem som eier det. Å snu, beskjære og skifte farge er bearbeiding, og da må du ha lov. Let etter en lisens, bruk museenes frie samlinger, ta bildet selv, eller spør. Mange sier ja." },
      { eks: "Klassen vil bruke fire ting i filmen sin: bildet fra jubileumsboka 1983, en låt fra en spilleliste, *Den store bølgen* i en museumsutgave merket CC0, og et klipp av Geir Brenna. Hva må de gjøre?", los: ["Bildet fra boka: tatt i 1958. Fotografen er ikke nevnt, så noen må finne ut hvem det er. De spør forlaget og biblioteket, og venter med å legge det ut til de har fått svar.", "Låta: vernet. Da må de spørre dem som har rettighetene, eller lage lyden selv. De tar opp banking, saging og grus.", "Bølgen: fri. De skriver likevel navn, tittel og museum.", "Geir Brenna: hovedmotiv, så de må ha ja. De viser ham klippet før han svarer.", "Resultat: en liste med fire linjer, der to har merket «venter på svar»."] },
      arbeid(19, "en film på ett minutt", { tid: "fire økter", trenger: "mobil eller kamera, noe å støtte det mot, et redigeringsprogram, seks ark til storyboard og en person som arbeider med hendene og sier ja til å bli filmet.", bytt: "Uten redigeringsprogram: Film alt i riktig rekkefølge, og stopp mellom hvert klipp.", trygt: "Ikke film ved en maskin som er i gang, uten at den som bruker den, vet hvor du står." }),
      { f: film(), t: "Et storyboard: seks av klippene i filmen om Jakub og kassene", stor: true },
      `1. Finn en som gjør noe med hendene: ber, bretter, stemmer et piano, skrur på sykler. Spør om lov, og si hva filmen skal brukes til.
      2. Se på hele arbeidet én gang uten å filme. Hvilket øyeblikk er det viktigste? Hvor oppstår lyden?
      3. Lag et storyboard med ti ruter. Regn: 10 klipp på 6 sekunder er 60 sekunder. Noen må være kortere for at andre kan få være lengre.
      4. Film hvert klipp i ti sekunder med kameraet i ro. Bytt avstand mellom hvert: helt nært, nært, halvt, helt.
      5. Klipp på *bevegelse*. Slutter ett klipp med at hånda senkes, begynner det neste med at den treffer bordet.
      6. Bruk den ekte lyden. La den begynne litt før bildet på ett sted.
      7. Legg på tekst til det som blir sagt, og en rulletekst med navn, lyd og kilder. Tolv linjer er helt greit.
      8. Vis filmen til den du filmet *før* du viser den til andre. Noe de vil ha bort, tar du bort.`,
      sjekk("Filmen", "en som ser den uten lyd, forstår hva som blir laget, og rulleteksten svarer på hvem som eier alt i den.", "Hopper bildet, er to klipp etter hverandre for like. Bytt avstand. Blir det kjedelig midtveis, er klippene like lange.", "Gi filmen til den du filmet. Hva gjør det med hvordan du klipper?"),
      tegn(9, "fra foto til tre toner", "Ta et foto av noe med tydelig lys fra siden, og gjør det svart-hvitt. Mys. Del bildet i tre: lyst, midt og mørkt. Tegn grensene mellom dem som tynne streker, som på et kart. Så fyller du: papiret er lyst, skravering er midt, og svart er mørkt. Ikke tegn omriss rundt ting som har samme tone. La dem gro sammen. Til slutt: Hva skjer hvis du bytter så det midterste blir hvitt?", F.kunstverk("hammershoi", { graa: true, maks: 260 })),
      `### Oppslaget
      Klassen har tolv sett med initialer og et bilde av tolv kvinner. Sverre vil legge begge deler ut på nettet med teksten «Kjenner du disse?». Dagrun ber dem tenke gjennom det først. Kvinnene var voksne i 1957. Noen kan leve, og alle kan ha familie. Ingen av dem har sagt ja til noe.

      De blir enige om en papirlapp i stedet, og henger den i de fire oppgangene i Lia.`,
      { f: papir(["", "Var du, moren din eller bestemoren din med på noe", "i Storgata 17 våren 1957?", "Vi er en skoleklasse som gjerne vil høre om det.", "Du bestemmer selv om navnet ditt skal brukes.", "Klasse 10D, Kvernsund ungdomsskole"], { b: 560 }), t: "Lappen i oppgangen i Lia" },
      `Det går ni dager. Så ringer telefonen på lærerrommet. Stemmen er tynn og veldig klar.

      «Jeg heter Gunvor Aune. Jeg er nittito år og bor i blokk fire. Jeg er nummer én på den døra.»

      Hun vil gjerne komme. Og ja, de kan bruke navnet hennes. På ett vilkår: «Da skal alle tolv stå der.»`,
      { tenk: "Se på lappen igjen. Hvilke tre valg har klassen tatt for at det skal være trygt å svare? Hva kunne gått galt med det første forslaget?", svar: "De nevner ingen navn eller initialer, de sier hvem de er og hva de vil, og de lover at den som svarer, bestemmer selv. Hadde de lagt ut bildet og initialene på nettet, kunne noen gjettet navn på folk som ikke ville, delt det videre, og gjort det umulig å ta det tilbake." }
    ], oppg: [
      { grad: 1, sp: "Lov uten å spørre, eller må du spørre først? a) male i prikker som Seurat b) legge ut et nærbilde av en venn c) bruke et bilde merket CC0 d) trykke en nålevende kunstners maleri på en T-skjorte du selger", svar: "a) lov b) spør først c) lov d) spør først" },
      { grad: 2, sp: "En kunstner døde i 1961. Fra hvilken dato er verkene fri etter 70-årsregelen?", svar: "1961 + 70 = 2031. Vernet varer ut 2031, så de er fri fra 1. januar 2032." },
      { grad: 3, sp: "Skriv en kildelinje til et foto du har funnet: tittel «Naust», tatt av Ane Moe i 2019, lagt ut på et bildearkiv med CC BY-SA. Hva må du passe på hvis du lager en collage av det?", svar: "«Naust», foto: Ane Moe, 2019, navnet på arkivet og adressen, CC BY-SA. Lager du en collage som du deler, må den ha samme lisens, og det bør stå at bildet er endret." },
      { grad: 4, sp: "Du har filmet bestefaren din mens han baker. Han sa ja. Etter premieren angrer han. Filmen er delt med 200 personer. Hva gjør du, og hva kunne du gjort før?", svar: "Ta filmen bort og be dem som har den, om å slette den. Han kan ombestemme seg. Forklar ærlig at du ikke kan garantere at alle gjør det. Før premieren kunne du vist ham den ferdige filmen, sagt hvor mange som skulle se den, og avtalt en utgave der bare hendene vises." },
      { grad: 5, sp: "En elev leverer et bilde laget med KI etter én setning, og en annen har brukt KI til ti skisser og så malt sitt eget bilde for hånd. Hvordan bør de to skrive om hvordan bildet ble til, og hva kan læreren vurdere hos hver av dem?", svar: "Den første skriver hvilket verktøy som er brukt, hva setningen var, og at bildet er laget av KI. Læreren kan vurdere ideen og valget av bilde, men ikke maling eller tegning. Den andre skriver at KI ga ti skisser, hvilke hen brukte og hva som ble endret. Der kan læreren vurdere valgene, malingen og veien fra skisse til ferdig. Begge er ærlige bare hvis det står." }
    ] },
    { navn: "Test deg selv: kapittel 5", km: "KM13554 KM13549", inn: [
      `### Slik viser du det: å være kritisk uten å være sur
      «Vær kritisk» betyr ikke «finn feil». Det betyr å undersøke hvordan noe virker på deg, og om det holder. I dette faget kan du gjøre det på to måter: med ord, og ved å lage noe selv. Den som har laget to plakater med samme tall, har forstått noe som er vanskelig å lese seg til.

      Når du vurderer et bilde som vil noe, går du fra det du ser, til det du mener, uten å hoppe over noe:`,
      { tab: [["Ledd", "Setningen begynner", "Eksempel"], ["avsender", "Den som har laget dette, vil …", "selge leiligheter"], ["grep", "For å få til det brukes …", "kveldssol og vid vinkel"], ["virkning", "Da tror eller føler jeg …", "at rommet er stort og lunt"], ["mangler", "Det som ikke er med, er …", "veien rett utenfor vinduet"], ["dom", "Jeg synes det er …, fordi …", "for drøyt, fordi målene er gjemt"]], t: "Fem ledd i en vurdering" },
      `Det siste leddet er ditt, og der er det lov å være uenig med andre. De fire første kan alle kontrollere.

      Skal du vurdere en *opplevelse*, for eksempel et rom, en utstilling eller et spill, spør du i stedet: Hva skjedde først, i midten og til slutt? Hva gjorde kroppen? Hvem var det laget for, og hvem kunne ikke være med? Skriv det ned samme dag. Følelser blir fort til meninger når de får ligge.

      Skal du vise *eksperimentene* dine, viser du mer enn den beste prøven. Legg fram tre: den første, den som ble feil på en lærerik måte, og den du valgte. Si hva du endret mellom dem. Da ser læreren både plan, mot og blikk.

      Tre feil går igjen. Den første er å skrive at noe «manipulerer» uten å si hvordan. Den andre er å tro at bare de andre lar seg lure. Prøv heller å skrive: «Jeg klikket, og det var fordi …» Den tredje er å glemme kildene. Et arbeid med lånte bilder og ingen kildeliste er ikke ferdig, samme hvor godt det ser ut.

      ### Saken
      Et firma skal bygge nye leiligheter ved siden av Lia. I annonsen er det et bilde som er laget med KI: et lyst kjøkken, tre voksne som ler, fjord og fjell i vinduet. Nederst står det med liten skrift: «Illustrasjon. Avvik kan forekomme.» Et diagram viser at «interessen har eksplodert». Søylene er merket med 190 påmeldte i mai og 200 i juni, og aksen begynner på 188. Den ekte tomta ligger bak en matbutikk. Fra kjøkkenvinduet ser man varelevering.

      Klassen får spørsmål om å lage en motannonse til elevavisa. Den skal være sann, morsom og umulig å saksøke.`,
      { f: F.sammenlign("bolgen", "turner", { tittel: true }), stor: true },
      `Her er to bilder av utsikt til vann, til sammenligning. Ingen av dem er tegnet etter måleband, og ingen av dem prøver å selge deg noe. Hokusai har gjort bølgen større enn fjellet. Turner har latt bygningen forsvinne i lys. Vi godtar det, fordi vi vet hva slags bilder det er. Spør deg selv hva slags bilde boligannonsen later som den er, og hvem som har ansvaret når den som ser, tar feil. Les så saken en gang til, og strek under alle ord som kan bety to ting.`
    ], oppg: [
      { grad: 1, sp: "Hvem er avsenderen av boligannonsen, og hva vil de at leseren skal gjøre?", svar: "Avsenderen er firmaet som bygger. De vil at leseren skal melde seg på eller kjøpe en leilighet." },
      { grad: 2, sp: "Hvor mange prosent økte påmeldingene fra mai til juni? Hvor mange ganger så høy er junisøylen i annonsen?", svar: "10 : 190 ≈ 0,053, altså omtrent 5 %. Søylene er 2 og 12 enheter høye når aksen begynner på 188, så junisøylen er 12 : 2 = 6 ganger så høy." },
      { grad: 3, sp: "Skriv de fem leddene i en vurdering av annonsen.", svar: "Avsender: Firmaet vil selge leiligheter. Grep: Et KI-bilde med fjord, glade folk og et diagram uten null. Virkning: Jeg tror at utsikten er sånn, og at jeg må skynde meg. Mangler: matbutikken og vareleveringen. Dom: For eksempel misvisende, fordi det viktigste for den som skal bo der, bare er dekket av en liten setning om avvik." },
      { grad: 4, sp: "Lag en idé til motannonsen. Bruk ett grep fra annonsen mot den selv, og hold deg til det som er sant.", svar: "For eksempel samme layout og samme font, men med et ekte foto av vareleveringen gjennom et tegnet kjøkkenvindu og teksten «Utsikt til alt du trenger». Nederst med liten skrift: «Fotografi. Ingen avvik.» Diagrammet tegnes om med null på aksen og teksten «Interessen har rolig steget»." },
      { grad: 5, sp: "Firmaet sier at alle skjønner at et bilde merket «illustrasjon» ikke er virkeligheten. Drøft. Trekk inn Dürers neshorn og Turners brann.", svar: "Også Dürer og Turner viste noe annet enn det øyet ville sett. Turner valgte følelse framfor bygning, og alle som så bildet, visste at det var et maleri. Neshornet ble trodd, fordi det så sikkert ut og fordi få kunne kontrollere det. Annonsen ligner mest på neshornet: Den ser ut som et foto, og kjøperen kan ikke sjekke utsikten før huset står. Merket hjelper bare hvis det er tydelig, og hvis avviket ikke gjelder det folk betaler for." }
    ] }
  ],
  sam: ["Finn nullen, finn avsenderen, og spør hva som ikke er med.", "Endre én ting om gangen, og skriv hva som skjedde mens fargen er våt.", "En opplevelse er tid: først, midtveis og sist. Den skal ha plass til flere og en tydelig vei ut.", "Du eier det du lager. Lånte bilder trenger lisens, kilde eller et ja.", "Folk er ikke motiver. Spør før du viser, og ta bort det de angrer på."] }
]];
}
