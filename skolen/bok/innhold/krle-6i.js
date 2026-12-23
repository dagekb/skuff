/* KRLE 6, kapittel 9: etiske forbilder, Aristoteles og et dilemma. Avstemningen 26. juli: 11 stemmer (parsell 1–11; Jonny er bortreist, 13 mangler), 6 mot 5.
   Ideene på tavla er gjengitt med egne ord, ikke som sitater. Muhammed står bare med navn, uten bilde. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { notat, S, FA, HAND, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, byste, muren, hage, kortrad, sti, sky, blad, tavle, vekt, sporkort, tre, brakka, kanne } = BOKER["krle-6"].v();
const unge = (x, y, k = 1) => G(x, y, k, E(0, 2, 15, 5, "#6b4a33") + L("M0 0V-46", FA.trem, 4) + blad(0, -14, .9, -56, "#6f9a4a") + blad(0, -18, .9, 54, "#7fa854") + blad(0, -32, .85, -46, "#7fa854") + blad(0, -36, .85, 44, "#6f9a4a") + blad(0, -46, .9, 4, "#8fb962"));
const sju = () => scene(1000, 300, toning(1000, 170, "#cfe4ec", "#f7e6b8") + C(130, 60, 28, "#f6cf5a") + P("M0 176Q120 118 260 150T520 140T780 150T1000 126V190H0Z", "#9db782") + R(0, 170, 1000, 130, "#c98f5a") + [...Array(26)].map((_, i) => L(`M${(i * 83) % 1000} ${190 + (i * 41) % 100}h${14 + i % 12}`, "#b57c49", 3)).join("") + [300, 384, 468, 552, 636, 720, 804].map((x, i) => unge(x, 262 - (i % 2) * 12, 1.15)).join("") + G(180, 288, 1.14, kropp("luwam", { v: [16, 8], h: [58, 84], skjort: "#2f7a5a", bukse: "#c9743a", ny: { hud: "#6a4330", haar: "#231a1a", fris: "knute", klaer: "#d98a3a", voksen: 1 } })), { alt: "Ei kvinne i oransje bluse og grønt skjørt står ved sju nyplantede trær på rød jord." });
// Lykeion: lærer og elever går mellom trær og søyler
const lykeion = () => scene(1000, 320, toning(1000, 200, "#bcdcea", "#f3ecd0") + R(0, 196, 1000, 124, "#d9c79a") + P("M0 210H1000V236H0Z", "#c9b682") + [60, 170, 280, 760, 870, 960].map(x => R(x - 17, 70, 34, 134, "#f4eee0") + [-9, 0, 9].map(d => L(`M${x + d} 80V196`, "#ddd3bd", 3)).join("") + R(x - 24, 58, 48, 14, "#fbf7ec") + R(x - 24, 198, 48, 12, "#fbf7ec")).join("") + R(20, 40, 290, 20, "#efe7d4", 3) + R(720, 40, 260, 20, "#efe7d4", 3) + tre(430, 214, 1.5) + tre(640, 216, 1.3)
  + [["#f3efe2", "#cdb48f", "#8d8378", 330, 1.18, 1], ["#d9a05a", "#c99c78", "#3a2c24", 452, 1.06, 0], ["#86a9bd", "#b98a66", "#2b211c", 546, 1.02, 0], ["#b5788a", "#d8ae8c", "#6b4a30", 690, 1.05, 0]].map(([kl, hud, haar, x, k, sk]) => G(x, 306, k, P("M-24 -8L-30 -112Q0 -130 30 -112L24 -8Q0 2 -24 -8Z", kl) + P("M-28 -108L26 -34L22 -12L-26 -84Z", mork(kl, .86)) + E(-10, -2, 11, 5, "#8a5f3c") + E(10, -2, 11, 5, "#8a5f3c") + G(0, -140, .56, byste({ hud, haar, fris: "tett", klaer: kl, voksen: 1, skjegg: sk ? haar : "", munn: "smil" })))).join("") + G(596, 312, 1, L("M0 0V-40", "#5f8f4a", 4) + blad(0, -10, .8, -56) + blad(0, -20, .8, 56) + C(0, -46, 8, "#8a6cc0")), { alt: "Fire menn i greske drakter går mellom søyler og trær. En av dem har grått skjegg og er læreren." });

const kap = { navn: "Paragraf sju", f: hage({ tid: "juli", vis: [13, 14] }), inn: [
  `Dagen før kvelden på teppet, torsdag 23. juli, var det gått fire uker siden noen hadde sett Oddvar.

Kåre leste høyt på trappa til brakka. Han leste sakte, som om han håpet at det skulle stå noe annet denne gangen. «*En parsell som ikke er stelt på fire uker, går til den neste på ventelista.*»

Øverst på ventelista står Daniela. Hun er 36 år og har tvillinger på seks. De bor i tredje etasje uten balkong, og de har ventet i fire år.

«Hun har bakt brød til oss to ganger», sa Janne, moren til Eskil. «Hun spør aldri når det blir hennes tur. Det er nesten verst.»

«Vi stemmer søndag», sa Kåre. «Bruk tida godt.»

Berit tok ned kalenderen fra brakkeveggen og hengte opp ei korktavle. «Hvis du kunne spurt hvem som helst om råd», sa hun, «hvem ville du spurt? Heng opp navnet.»`
], laer: ["hvilke ideer noen kjente etiske forbilder sto for", "hvordan du kan bruke en idé uten å være enig i alt", "hva Aristoteles mente med dyder og den gylne middelvei", "hvordan du kan drøfte et dilemma der flere svar er gode"], del: [
  { navn: "Ti råd på ei tavle", ferd: ["kr6-forbilder"], km: "KM14603", antall: [2, 2, 2, 2, 2], inn: [
    `Lørdag morgen hang det ti lapper der. Et **etisk forbilde** er en person som viser hvordan man kan leve godt. Du trenger ikke dele troen til personen for å lære av tanken.`,
    { f: tavle([{ t: "Jesus", l: ["Elsk også fienden din.", "(Marisol)"] }, { t: "Muhammed", l: ["Gi til dem som trenger", "det, og vær rettferdig.", "(Halima)"] }, { t: "Buddha", l: ["Vis medfølelse, og", "hold deg unna", "ytterpunktene. (Nok)"] }, { t: "Hillel", l: ["Det du ikke liker selv,", "skal du ikke gjøre", "mot andre. (Ruth)"] }, { t: "Guru Nanak", l: ["Ingen står over", "noen. (Harleen)"] }, { t: "Gandhi", l: ["Kjemp mot urett", "uten å skade noen.", "(ammamma)"] }, { t: "Fridtjof Nansen", l: ["Se mennesket bak", "papirene. (Berit)"] }, { t: "M. L. King", l: ["Hat blir ikke borte", "av mer hat.", "(melding fra Jonny)"] }, { t: "Malala", l: ["Alle barn skal få", "gå på skole. (Thivya)"] }], { kol: 3, w: 236, maks: 720 }), t: "Ni av lappene. De er skrevet med egne ord og er ikke sitater. Den tiende var fra Luwam, og den kommer snart." },
    `Halima hadde ikke hengt opp noe bilde. Mange muslimer mener at man ikke skal lage bilder av profeten Muhammed, så hun hadde skrevet navnet med ekstra fin skrift.

### Ideer som kan brukes
**Den gylne regel** sier at du skal være mot andre slik du vil at de skal være mot deg. Den finnes i en eller annen form i nesten alle religioner og livssyn. Rabbi **Hillel** sa den for omtrent to tusen år siden.

**Mahatma Gandhi** møtte du i kapittel 2. Å bryte en lov åpent og uten vold fordi man mener at den er urett, heter **sivil ulydighet**. Den amerikanske presten **Martin Luther King jr.** (1929–1968) lærte av ham. I byen Montgomery måtte svarte sitte bakerst i bussen. I 381 dager gikk de til jobben i stedet for å ta bussen, og de slo aldri tilbake. Da måtte loven endres.

**Fridtjof Nansen** var polfarer og forsker. Etter første verdenskrig hadde hundretusener av flyktninger ikke noe land og ingen papirer. Nansen fikk laget et pass til dem, **Nansenpasset**. Han fikk Nobels fredspris i 1922. Han tilhørte ikke noen kirke.

**Malala Yousafzai** er muslim og vokste opp i Pakistan. Hun skrev om jenters rett til skole, og i 2012 ble hun skutt for det. Hun overlevde og fortsatte. To år senere fikk hun fredsprisen, bare 17 år gammel.`,
    { les: "Sju trær", av: "Om den tiende lappen, som Luwam hadde skrevet", f: sju(), tekst: `**Wangari Maathai** vokste opp på landet i Kenya. Der hun hentet vann som barn, sto det et stort fikentre som moren sa at ingen fikk hugge. Det tilhørte Gud.

Hun reiste ut og ble forsker. Da hun kom hjem igjen, var treet borte. Bekken var tørr. Kvinnene i landsbyen måtte gå langt etter ved, og jorda rant vekk når det regnet.

«Hvorfor planter vi ikke trær?» spurte hun.

Den 5. juni 1977 plantet hun og vennene hennes sju stykker i en park i Nairobi. Det så ikke ut som så mye.

Så lærte hun kvinner over hele landet å gjøre det samme. De fikk litt penger for hvert tre som levde. Mektige menn ville bygge i parkene og hogge i skogene, og hun sa nei. Hun ble slått, og hun ble satt i fengsel. Hun fortsatte å plante.

I 2004 fikk hun Nobels fredspris. Da var det blitt mange millioner trær.` },
    `Maathai var katolikk, og hun hadde også lært av de gamle fortellingene i folket sitt, kikuyuene. Hun mente at når vi skader jorda, skader vi oss selv.`,
    { eks: "Hva kan Wangari Maathai lære oss om noe som skjer på skolen din?", los: ["**Hva gjorde hun?** Hun plantet sju trær og fikk andre med seg.", "**Hvilken idé ligger bak?** Du kan begynne med noe lite. Du må ikke vente på at noen mektige skal fikse det.", "**Er ideen god?** Ja, hvis man fortsetter. Sju trær alene hadde ikke hjulpet Kenya.", "**Hvordan kan jeg bruke den?** I skolegården sitter en i femte alene. Jeg kan sette meg der i dag og i morgen, og ta med én til."], navn: "Fra forbilde til hverdag" },
    { feil: "«Et forbilde må være perfekt.»", rett: "Forbilder er mennesker, og de gjør feil. Du kan beundre én idé uten å være enig i alt personen sa og gjorde. Forbildet kan også være en du kjenner." },
    { tenk: "Eskil sto lenge foran tavla. Så hengte han opp en lapp til. Det sto: *Den som vanner parsell 13.* Hva er det Eskil synes er bra med en person han ikke vet hvem er?", svar: "Eksempel: At personen gjør noe bra uten å få noe igjen, ikke skryter av det og gir av sitt eget vann når alle har lite." }
  ], oppg: [
    { grad: 1, sp: "Hvem passer til?\na) fikk laget et pass til flyktninger\nb) plantet trær i Kenya\nc) sa den gylne regel for to tusen år siden", svar: "a) Fridtjof Nansen b) Wangari Maathai c) Hillel" },
    { grad: 2, sp: "Hva er sivil ulydighet? Bruk ordene *åpent*, *vold* og *urett*.", linjer: 2, svar: "Å bryte en lov åpent og uten vold fordi man mener at loven er urett." },
    { grad: 3, sp: "Folk i Montgomery gikk til fots i 381 dager. Hvorfor kan det være sterkere enn å ødelegge en buss?", linjer: 3, svar: "Eksempel: Ingen kunne si at de var farlige eller kriminelle. Busselskapet tapte penger, og alle så hvor viktig det var for dem. Når ingen ble skadet, fikk de flere på sin side." },
    { grad: 4, sp: "Velg to lapper fra tavla som kan gi *ulike* råd om paragraf sju. Forklar.", linjer: 4, svar: "Eksempel: Hillel: Du ville ikke likt å miste hagen din mens du var borte, så vent på Oddvar. Muhammed: Gi til dem som trenger det. Daniela og barna har ingenting, og det er urettferdig at jorda står ubrukt." },
    { grad: 5, sp: "Noen sier at sivil ulydighet er farlig, for da kan alle bryte lover de ikke liker. Hva svarer du? Lag to regler for når det kan være riktig.", linjer: 5, svar: "Eksempel: Det kan bare være riktig når loven skader mennesker, og når man har prøvd å endre den på vanlig måte først. Man må gjøre det åpent, ikke skade noen og være villig til å ta straffen. Et annet godt svar er å være enig: Man bør heller demonstrere, skrive og stemme. Da må du også si hva man kan gjøre hvis det ikke hjelper." }
  ] },
  { navn: "Midt imellom", ferd: ["kr6-aristoteles"], km: "KM14611", antall: [2, 1, 2, 2, 2], inn: [
    `«Du mangler en gammel greker», sa Ruth da hun hadde lest alle lappene.

**Aristoteles** (384–322 f.Kr.) kom til Aten da han var sytten år og ble elev av **Platon**. Senere startet han sin egen skole, **Lykeion**. Det fortelles at han likte å undervise mens han gikk. Eleven **Theofrastos** skrev ned alt han fant ut om planter: hvordan de spirer, hva de trenger, og hvorfor noen dør. Han kalles ofte botanikkens far, og bøkene hans finnes ennå.

Aristoteles spurte om noe annet også: Hva skal til for at et *menneske* skal bli slik det kan bli?`,
    { f: lykeion(), t: "Skolen Lykeion i Aten, slik den kan ha sett ut. Aristoteles er den med grått skjegg." },
    `### Målet
Han kalte målet **eudaimonia**. Det betyr et helt liv som går godt fordi du bruker evnene dine og er et godt menneske. Det er ikke det samme som å være glad en ettermiddag. «Én svale gjør ingen vår», skrev han, og én fin dag gjør heller ikke et helt liv godt.

### Dydene
En **dyd** er en god egenskap, som mot, ærlighet, tålmodighet eller gavmildhet. Etikk som spør hva slags menneske du vil være, heter **dydsetikk**.

Ingen blir født modig. Du må øve, akkurat som når du lærer å svømme. Første gang du sier unnskyld, er det vondt i magen. Tiende gang går det lettere. Til slutt er du blitt en som sier unnskyld. Det du gjør ofte, blir en vane, og vanene former **karakteren** din.

### Den gylne middelvei
Hvor mye skal man øve på, da? Berit pekte på tomatene. «For lite vann, og de visner. For mye, og røttene råtner. Aristoteles ville likt å ha hage.»

Dyden ligger mellom for lite og for mye. Det kalles **den gylne middelvei**.`,
    { f: vekt([["gjerrig", "gavmild", "gir bort alt"], ["sier aldri fra", "ærlig og snill", "sier alt høyt"], ["gir opp straks", "tålmodig", "venter for alltid"], ["feig", "?", "overmodig"]]), t: "Fire middelveier. **Hvilket ord skal stå på streken?**" },
    `Midten er ikke nøyaktig halvparten. En livredder som hopper uti for å redde noen, er modig. En som *ikke* kan svømme og gjør det samme, er overmodig. For ham er det klokt å rope på hjelp og kaste ut noe som flyter. Det kommer an på hvem du er, og hva som skjer. Derfor trenger du **klokskap**: å se hva som er rett akkurat nå.`,
    { eks: "Hvor mye av de tjue literne sine burde en dyrker gi bort til en annen?", los: ["**Hvilken egenskap gjelder det?** Gavmildhet.", "**Hva er for lite?** Å si nei når noen trenger det, og du har nok til at plantene dine klarer seg.", "**Hva er for mye?** Å gi bort alt, så dine egne planter dør, og du selv må be om hjelp.", "**Hva er klokt her?** Det kommer an på hva du dyrker. En som har kaktus, kan gi mer enn en som har salat. Finn et tall du kan stå for."], navn: "Middelveien med ei bøtte i hånda" },
    { feil: "«Middelveien er alltid litt av alt, så litt mobbing er greit.»", rett: "Aristoteles mente at noe er galt uansett hvor lite det er. Middelveien gjelder gode egenskaper, ikke hvor mye galt man kan gjøre." },
    `### Venner
Aristoteles mente at ingen kan leve godt uten venner. Noen vennskap har vi fordi vi har *nytte* av hverandre, og noen fordi vi har det *gøy*. De beste vennene ønsker hverandre godt for den andres skyld. Slike er det få av, for de tar lang tid å få.

Han tok også feil i noe viktig. Han mente at kvinner og slaver var mindre verdt enn frie menn. Vi kan bruke det han tenkte klokt om, og si klart fra om resten.`,
    { regel: "Slik bruker du den gylne middelvei: Finn egenskapen. Spør hva som er for lite, og hva som er for mye. Finn ut hva som er klokt for akkurat deg, akkurat nå. Øv.", navn: "Oppskrift fra Lykeion" },
    { tenk: "Kåre har stelt jorda si i 31 år. Er det en dyd å være tålmodig hvis man *aldri* gir opp noe? Finn et eksempel der det er klokt å slutte.", svar: "Eksempel: Hvis en plante er syk og smitter de andre, er det klokt å ta den bort. Da er det å vente for alltid for mye tålmodighet." }
  ], oppg: [
    { grad: 1, sp: "Hvem lærte av hvem? Sett i rekkefølge: Theofrastos, Platon, Aristoteles.", svar: "Platon, Aristoteles, Theofrastos" },
    { grad: 2, sp: "Lag to nye rader til figuren «Fire middelveier». Bruk egenskapene *hjelpsom* og *ryddig*.", linjer: 4, svar: "Eksempel: ser en annen vei – hjelpsom – gjør alt for andre. Kaos – ryddig – tåler ikke en blyant på feil plass." },
    { grad: 3, sp: "Forklar setningen «Én svale gjør ingen vår» med et eksempel fra livet ditt.", linjer: 3, svar: "Eksempel: Jeg ryddet rommet én gang uten å bli bedt om det. Det gjør meg ikke til en ryddig person. Da må jeg gjøre det mange ganger." },
    { grad: 4, sp: "Hvilken dyd mener du at en god lagkamerat trenger mest? Hva er for lite og for mye av den?", linjer: 4, svar: "Eksempel: Å være oppmuntrende. For lite: Man sier ingenting når noen strever. For mye: Man roper «bra!» til alt, så ingen tror på det lenger. Mot, ærlighet og tålmodighet er også gode valg." },
    { grad: 5, sp: "Aristoteles tok feil om kvinner og slaver. Skal vi likevel lese ham? Skriv et svar med en grunn for og en innvending.", linjer: 6, svar: "Eksempel: Ja, for tankene om å øve seg til å bli et godt menneske er nyttige for alle, også for dem han tok feil om. Innvending: Hvis vi bare hyller ham, glemmer vi hvem det gikk ut over. Derfor må vi lære om begge deler." }
  ] },
  { navn: "Elleve stemmer", ferd: [], km: "KM14604 KM14602", inn: [
    `Et **dilemma** er et valg der du må gi opp noe viktig, uansett hva du velger. Søndag 26. juli satt elleve parseller i ring på hagestoler. Jonny var bortreist, og stolen til Oddvar var tom. Daniela hadde fått komme og si noe. Tvillingene lekte ved tanken.

«Jeg har mest lyst til at han kommer tilbake», sa Daniela. «Så har jeg lyst til at barna mine skal få se en gulrot som ikke ligger i en pose. Det er alt.»

Etterpå var det stille. Så begynte alle å snakke samtidig, og Kåre brukte klubba.`,
    { f: F.bilde("etikk", { navn: true, anim: false }), t: "Fire måter å tenke på når noe er vanskelig. **Hvilken bruker du oftest?**" },
    { tab: [["Spørsmålet", "Vent på Oddvar", "Gi parsellen til Daniela"], ["**Hva er regelen?**", "Den sier «stelt», og noen har stelt den.", "Regler gjelder for alle, også når det er trist."], ["**Hva blir følgen?**", "Oddvar har noe å komme hjem til.", "Tre mennesker får en hage nå, og jorda blir brukt."], ["**Hva slags menneske vil jeg være?**", "En som er trofast mot gamle naboer.", "En som er rettferdig mot dem som venter."], ["**Hvem sitter foran meg?**", "Oddvar kan ikke si noe selv.", "Daniela sitter her."]], t: "De samme fire spørsmålene, og to svar på hvert. Ingen av kolonnene er dum." },
    `«Paragrafen er grei», sa Janne. «Fire uker er gått.»

«Den sier at parsellen må være *stelt*», sa Kåre. Han så ned i arket. «Den sier ikke av hvem.»

Alle så bort på parsell 13. Jorda der var mørk. Mellom de grønne tustene fantes det ikke et eneste ugress.

«Det er juks», sa Nok. «Det er jo bare gress! Jeg gir tjue liter til mat, og noen gir vann til gress.»

«I templene hjemme», sa ammamma, og Thivya oversatte, «gir vi til den som er sulten først.»

«Vi vet ikke engang om han lever», sa Asmerom stille.

Da sa Marisol noe. Hun hadde ikke sagt et ord på hele møtet, og hun så på hendene sine.

«Jeg synes vi skal vente», sa hun. «Jeg kan ikke si hvorfor.»`,
    { f: F.soyler([["vent", 6], ["Daniela", 5]], { over: true, enhet: "stemmer" }), t: "Seks stemte for å vente til slutten av august. Fem stemte for å gi parsellen til Daniela." },
    `Etterpå hjalp Kåre Daniela med å bære stolene inn. «Var det feil?» spurte Eskil moren sin. Hun hadde stemt på Daniela.

«Nei», sa hun. «Det var bare ikke det jeg mente.»`,
    { snakk: "Hold møtet på nytt i klassen.\n\na) Fordel rollene: Kåre, Daniela, Nok, Janne, Marisol og ammamma.\n\nb) Alle må først si det beste argumentet for den andre siden.\n\nc) Stem. Ble det likt som i boka? Finnes det en løsning som ingen har foreslått?", navn: "Elleve stoler" },
    { regel: "I en god samtale prøver du å forstå før du svarer. Gjenta det den andre sa, med dine egne ord, og spør: «Var det slik du mente det?» Så kan du være uenig.", navn: "Slik drøfter du et dilemma" },
    `### Onsdag 29. juli
Eskil hadde nå fem spor. Han hadde spurt mange også. Ingen hadde løyet, tenkte han. Men ingen hadde svart.`,
    { rad: [{ f: sporkort("tresko", ["ons. 29. juli, 06.40", "Dype, brede avtrykk"], { maks: 200 }), t: "Spor nummer fem" }, { f: fig(470, 300, R(3, 3, 464, 294, "#fffaf0", 8, 2) + TX(24, 38, "Hva de sa", { a: "start", s: 21, v: 800 }) + [["Halima:", "«Da skal man ikke grave.»"], ["Marisol:", "«Jeg kan ikke si noe om det.»"], ["Kåre:", "«Det står ingenting i reglene.»"], ["Harleen:", "«Er det viktig hvem?»"], ["Berit:", "«Hva tror du selv?»"]].map(([a, b], i) => TX(24, 84 + i * 45, a, { a: "start", s: 19, v: 700, h: HAND }) + TX(130, 84 + i * 45, b, { a: "start", s: 18, v: 400, h: HAND })).join(""), { maks: 400, alt: "Hva de sa. Halima: Da skal man ikke grave. Marisol: Jeg kan ikke si noe om det. Kåre: Det står ingenting i reglene. Harleen: Er det viktig hvem? Berit: Hva tror du selv?" }), t: "Fra hageboka" }], t: "**Bla tilbake til kapittel 7, og finn de fire første sporene.**" },
    { tenk: "Fem spor, og alle er ved parsell 13. Lag en tabell med dag, klokkeslett og spor. Hva er likt, og hva er ulikt?", svar: "10. juli kl. 07.05: våt jord og et blad. 13. juli kl. 08.10: sko med hull. 16. juli kl. 21.45: ring i støvet. 19. juli kl. 20.15: knær og lukt bed. 29. juli kl. 06.40: dype, brede skoavtrykk. Likt: Jorda er våt eller stelt hver gang. Ulikt: tida på døgnet, skoene og redskapet. Løsningen kommer i kapittel 10." }
  ], oppg: [
    { grad: 1, sp: "Er dette et dilemma?\na) Skal jeg ha rød eller blå lue?\nb) Skal jeg si sannheten når den sårer en venn?\nc) Skal jeg gå på trening eller hjelpe bestemor som har falt?", svar: "b og c. I a mister du ikke noe viktig." },
    { grad: 2, sp: "Hvem sa noe om hva regelen sier, og hvem sa noe om hvem som trenger det mest?", linjer: 2, svar: "Regelen: Janne og Kåre. Hvem som trenger det mest: ammamma (den som er sulten først). Nok tenkte også på mat." },
    { grad: 3, sp: "Marisol kunne ikke si hvorfor hun ville vente. Kan man stole på et argument man ikke får høre? Hva ville du gjort?", linjer: 4, svar: "Eksempel: Et argument må vanligvis sies høyt for at andre skal kunne vurdere det. Men jeg kjenner henne og vet at hun ikke pleier å tulle. Jeg ville spurt om hun kunne si noe mer, og så tenkt over om det er noe hun ikke har lov til å fortelle. Et annet godt svar: Nei, for da kan hvem som helst si «stol på meg». Når valget gjelder mange, må alle få vurdere grunnene." },
    { grad: 4, sp: "Ta et dilemma fra en skoledag, og bruk de fire spørsmålene fra tabellen på det.", linjer: 6, svar: "Eksempel: En venn vil skrive av leksa mi. Regel: Det er juks. Følge: Hun slipper trøbbel nå, men lærer det ikke. Hva slags menneske vil jeg være: hjelpsom og ærlig. Hvem sitter foran meg: en som er stresset. Jeg kan hjelpe henne med å gjøre den selv." },
    { grad: 5, sp: "Var avstemningen rettferdig? Oddvar og Jonny var ikke der, og Daniela fikk ikke stemme. Drøft.", linjer: 6, svar: "Eksempel: Det var rettferdig fordi alle som har parsell, fikk én stemme, og fordi Daniela fikk snakke. Men de to som avgjørelsen gjaldt mest, fikk ikke stemme. Kanskje burde Jonny ha fått stemme på telefon. Det kan også være klokt at de det gjelder, ikke bestemmer selv." }
  ] }
], sam: [
  "Et etisk forbilde viser hvordan man kan leve godt. Du kan bruke en idé uten å være enig i alt.",
  "Den gylne regel finnes i en eller annen form i nesten alle religioner og livssyn.",
  "Gandhi og King kjempet mot urett uten vold. Nansen hjalp flyktninger, Malala kjemper for skole til alle, og Wangari Maathai plantet trær.",
  "Aristoteles mente at vi blir gode mennesker ved å øve på gode egenskaper, dyder.",
  "Den gylne middelvei ligger mellom for lite og for mye. Klokskap er å se hva som er rett akkurat nå.",
  "I et dilemma må du gi opp noe viktig uansett. Prøv å forstå den andre siden før du velger.",
  "Fire spørsmål hjelper deg: Hva er regelen? Hva blir følgen? Hva slags menneske vil jeg være? Hvem sitter foran meg?"
], samf: notat("Hageboka, 29. juli", ["Vannet igjen: 5120 liter. Vi får 20 hver.", "6 mot 5. Vi venter på Oddvar.", "Fem spor. Fem svar som ikke er svar.", "Den som vanner, må være veldig snill", "eller veldig rar. Kanskje begge deler."]) };
return [kap]; }];
}
