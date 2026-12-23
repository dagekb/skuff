/* KRLE 6, kapittel 6: livssynshumanisme. Berit er seremonileder og snakker for seg selv. Oddvar sår på parsell 13: hva det er, står først i kapittel 10. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { notat, S, FA, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, byste, muren, hage, kortrad, sti, gren, sky, blad, kaal, kanne, flamme, brakka, tre, toBlad } = BOKER["krle-6"].v();
const roek = (x, y, k) => G(x, y, k, `<g opacity=".5">` + E(0, 0, 26, 14, "#d8d3cc") + E(14, -34, 34, 18, "#d8d3cc") + E(40, -74, 44, 22, "#e2ddd6") + E(82, -116, 56, 24, "#ebe7e1") + "</g>");
const baal = () => scene(1000, 372, toning(1000, 220, "#5f7fa8", "#f3c08a") + sky(260, 60, 1, "#f3d9c4", .7) + muren(0, 132, 1000, 86, 9) + R(0, 216, 1000, 156, "#7f9f60") + roek(520, 214, 1.1) + P("M310 250H730L780 340H260Z", "#3d342e") + [...Array(30)].map((_, i) => L(`M${330 + (i * 47) % 400} ${262 + (i * 29) % 66}l${10 + i % 9} ${i % 2 ? -7 : 6}`, "#6b4a33", 5)).join("") + [[360, 300, 1.5], [430, 282, 1.9], [500, 306, 2.2], [570, 284, 1.7], [640, 304, 1.9], [690, 286, 1.3]].map(q => flamme(...q)).join("") + G(170, 354, 1.2, kropp("oddvar", { v: [14, 8], h: [40, 60], bukse: "#54606b" })) + L("M214 250L300 300M300 300l18 -4M300 300l12 12M300 300l3 18", FA.trem, 5) + G(860, 354, 1.2, kropp("kaare", { v: [56, 84], h: [14, 8] })) + P("M790 250Q770 246 760 252L758 262Q778 262 792 266Z", "#5c7a86") + L("M806 262Q840 300 880 330Q930 356 1000 348", "#3f7a55", 9) + G(938, 360, .9, kanne(0, 0, 1)), { alt: "Oddvar raker i et lite bål av granbar på parsell 13. Kåre står klar med hageslangen." });
const bord = () => { const l = [["asmerom", 90], ["luwam", 172], ["harleen", 254], ["jaswinder", 340], ["ruth", 428], ["solveig", 516], ["thivya", 600], ["ammamma", 684], ["jonny", 772], ["nok", 858], ["ellemaret", 936]]; return scene(1000, 330, toning(1000, 160, "#cfe4ec", "#f6edcf") + sky(140, 46, 1) + sky(840, 50, 1.1) + tre(60, 176, 1.1) + tre(950, 180, 1.2) + R(0, 160, 1000, 170, "#a3c181") + L("M60 92Q300 150 500 96T940 96", S, 2) + [...Array(16)].map((_, i) => { const x = 96 + i * 54, y = 104 + Math.sin(i * .78) * 14; return P(`M${x} ${y}l16 0l-8 18z`, ["#c9463a", "#f3bd4a", "#4d92b5", "#7b5c98"][i % 4]); }).join("") + l.map(([n, x], i) => G(x, 216, .68, byste(n))).join("") + P("M26 236H974L1000 296H0Z", "#fbf6e8") + L("M0 296H1000", "#d9cfb6", 5) + [70, 200, 330, 470, 610, 750, 890].map((x, i) => [E(x, 258, 30, 9, "#dfe5e6") + C(x - 8, 252, 7, "#d2452f") + C(x + 5, 250, 7, "#f0982c") + C(x + 14, 255, 6, "#7fae62"), P(`M${x - 11} 262V236H${x + 11}V262Z`, "#a9d0e0") + E(x, 236, 11, 3, "#cfe7f0") + blad(x - 2, 238, .7, -20) + E(x, 224, 6, 8, "#8a6cc0"), G(x, 260, .5, kaal(0, 0, 1))][i % 3]).join("") + R(60, 296, 14, 34, FA.trem) + R(926, 296, 14, 34, FA.trem), { alt: "Et langbord i hagen med flagg over. Elleve av dyrkerne sitter rundt bordet." }); };
const erte = () => fig(480, 300, L("M80 292Q110 200 90 120T140 20", "#5f8f4a", 6) + L("M92 150Q50 140 40 110Q38 92 54 94Q66 100 56 110", "#5f8f4a", 3) + blad(92, 214, 1.3, 62) + blad(94, 218, 1.3, -64) + G(220, 130, 1, P("M0 60C-74 40 -78 -50 0 -62C78 -50 74 40 0 60Z", "#c9a9df") + P("M0 62C-46 44 -48 -8 0 -16C48 -8 46 44 0 62Z", "#8a5cb0") + P("M0 66C-20 52 -18 24 0 18C18 24 20 52 0 66Z", "#f3e3f6") + P("M-12 66Q0 82 12 66L6 58H-6Z", "#5f8f4a")) + L("M280 86H330M262 128H330M236 164H330", "var(--ink)", 2) + TL(338, 92, ["fanen lokker insekter"], { a: "start", s: 15, v: 600, f: "var(--ink)" }) + TL(338, 134, ["to vinger der bien lander"], { a: "start", s: 15, v: 600, f: "var(--ink)" }) + TL(338, 170, ["kjølen gjemmer", "det som blir en ert"], { a: "start", s: 15, v: 600, f: "var(--ink)", lh: 19 }), { maks: 430, alt: "En erteblomst med navn på delene: fanen som lokker insekter, to vinger der bien lander, og kjølen som gjemmer det som blir en ert." });

const kap = { navn: "Den lengste dagen", f: hage({ tid: "juni", vis: [8, 13] }), inn: [
  `Det hadde regnet i åtte dager da Oddvar fikk brannvesenet i telefonen. Fredag 19. juni om kvelden brente han granbar på parsell 13. Kåre sto ved siden av med hageslangen og så ut som en mann som venter på det verste.

Det skjedde ingenting. Det ble et teppe av svart aske.

Lørdag morgen kom Eskil forbi. Oddvar lå på kne i bedet med en liten tøypose i hånda. Aska var fortsatt varm. Han tok ett og ett av noe som var så lite at Eskil ikke kunne se det, og trykket det ned i jorda med tommelen. Han gjorde det med god avstand, nesten en halv meter.

«Hva er det?» spurte Eskil.

«Tålmodighet», sa Oddvar.

Eskil skrev det i hageboka. Han visste ikke hvordan det skulle staves, så han skrev det to ganger.`,
  { f: baal(), t: "Fredag 19. juni, klokka ni på kvelden." }
], laer: ["hva en livssynshumanist tror på, og hva hen ikke tror på", "hvordan man kan finne mening og moral uten en gud", "hvordan humanistbevegelsen i Norge ble til", "hva seremonier er godt for, både religiøse og ikke-religiøse"], del: [
  { navn: "Uten gud, med mening", ferd: ["kr6-humanisme"], km: "KM14609", antall: [2, 2, 2, 1, 1], inn: [
    `21. juni er den lengste dagen i året. Det er også **humanistdagen**, og den feires flere steder i verden. Berit fra parsell 8 hadde bedt alle i hagen til bords.

«Er det en religiøs dag?» spurte Luwam.

«Nei», sa Berit. «Vi feirer at det er lyst, og at vi er her.»

Berit er **livssynshumanist**. Hun tror ikke at det finnes noen gud, og hun tror ikke på et liv etter døden. En som mener at det ikke finnes noen gud, kalles **ateist**. En **agnostiker** mener at vi ikke kan vite det. Noen livssynshumanister er det ene, og noen det andre.

Men humanister vil helst ikke bli beskrevet med det de *ikke* tror på. Spør heller hva de mener er viktig.`,
    { f: bord(), t: "Humanistdagen i Nonnehagen, søndag 21. juni. Oddvar hadde fått en stol, men han satt på trappa til brakka." },
    { f: kortrad([{ t: "Menneskeverd", i: F.symbol ? C(0, -14, 13, "#b65a3c") + P("M0 2C-20 -2 -34 -14 -40 -26C-24 -14 -10 -8 0 -8C10 -8 24 -14 40 -26C34 -14 20 -2 0 2ZM-9 0Q0 6 9 0L16 40H7L0 14L-7 40H-16Z", "#b65a3c") : "", u: ["Alle er like mye verdt,", "bare fordi de er", "mennesker."] }, { t: "Fornuft", i: C(0, -8, 24, "none", 7, "#2f7391") + L("M17 10L36 32", "#2f7391", 9), u: ["Tenk selv, undersøk,", "og bytt mening når", "du finner bedre svar."] }, { t: "Medfølelse", i: P("M0 34C-44 4 -38 -32 -16 -32C-6 -32 0 -24 0 -16C0 -24 6 -32 16 -32C38 -32 44 4 0 34Z", "#c9463a"), u: ["Kjenn etter hvordan", "andre har det, og", "gjør noe med det."] }], { w: 250, h: 226, midt: .44, maks: 700 }), t: "Tre ord som går igjen når livssynshumanister forteller hva de står for." },
    `### Hvor kommer rett og galt fra?
«Hvis det ikke finnes noen gud, hvem bestemmer hva som er rett?» spurte Asmerom fra parsell 10. Han er ortodoks kristen, og han lurte virkelig på det.

«Vi gjør det», sa Berit. «Sammen. Vi må finne ut hva som skader folk, og hva som hjelper. Så må vi snakke om det, for vi kan ta feil.»

«Det høres slitsomt ut», sa Asmerom.

«Det *er* slitsomt», sa Berit. «Men du må jo også finne ut hva Gud mener, og hva du skal gjøre på en tirsdag.»

Asmerom lo. Det hadde hun rett i.

### Hva er meningen med livet?
I mange religioner har livet en mening som Gud har gitt det. En livssynshumanist mener at vi må skape meningen selv. Den kan ligge i folk du er glad i, i noe du lager, i å hjelpe eller i å forstå noe. At livet tar slutt, gjør det ikke mindre verdt. Mange humanister vil si det motsatte: Vi har bare ett, så vi må ta godt vare på det og på hverandre.`,
    { feil: "«Humanister tror ikke på noe.»", rett: "De tror ikke på en gud. Men de har et livssyn, akkurat som troende har. De mener blant annet at alle mennesker er like mye verdt, og at vi har ansvar for hverandre og for naturen. Det finnes også religiøse mennesker som kaller seg humanister, fordi de mener menneskeverdet er viktig." },
    { les: "Om en erteblomst", av: "Berit, 67 år, fra talen ved langbordet", f: erte(), tekst: `Jeg var biologilærer i trettiseks år. Hver vår kom det en elev og sa: «Er det ikke litt trist at du kan forklare alt? Da er det jo ikke noe magisk igjen.»

Da tok jeg fram denne.

Når bien setter seg på vingene, blir hun så tung at kjølen åpner seg. Det er som en dør med fjær i. Ingen har tegnet den døra. Den er blitt til litt etter litt, gjennom millioner av år, fordi de blomstene som hadde den, fikk flere barn.

Jeg vet hvordan den virker. Jeg synes fortsatt at den er noe av det vakreste jeg har sett. Når du forstår noe, forsvinner ikke undringen. Du får bare flere ting å undre deg over.

Skål for den lengste dagen. Og send potetsalaten til Jonny før den er borte.` },
    `### En botaniker med en idé
Tanken om at mennesker har verd og kan forme sitt eget liv, er gammel. I 1486 skrev italieneren Pico della Mirandola en berømt tale om menneskets verdighet. Han var kristen.

I Norge var kirken lenge det eneste stedet å gå når man skulle bli voksen, gifte seg eller begraves. **Kristian Horn** var botaniker og forsket på planter, og han savnet noe for dem som ikke trodde. Han var med på å lage den første **borgerlige konfirmasjonen** i 1951. 34 ungdommer var med. I 1956 startet han **Human-Etisk Forbund** sammen med noen andre, og han ble den første lederen.

I 2026 var omtrent 159 000 mennesker i Norge medlemmer i livssynssamfunn som ikke er religiøse. De aller fleste var med i Human-Etisk Forbund.`,
    { f: gren([["1486", ["Pico skriver om", "menneskets verdighet"]], ["1951", ["34 ungdommer i", "borgerlig konfirmasjon"]], ["1956", ["Human-Etisk", "Forbund starter"]], ["1981", ["Livssyn får støtte", "slik kirker får"]]], { b: 900 }), t: "**Hvor mange år gikk det mellom den første konfirmasjonen og starten på forbundet?**" },
    { tenk: "Kristian Horn forsket på planter, og Berit var biologilærer. Må man velge mellom naturvitenskap og å tro på Gud? Hva tror du at Berit og Asmerom ville svart?", svar: "Eksempel: Berit ville kanskje sagt at naturvitenskapen er nok for henne. Asmerom ville kanskje sagt at han kan studere hvordan blomsten virker, og samtidig tro at Gud står bak. Mange forskere er religiøse, og mange er det ikke." }
  ], oppg: [
    { grad: 1, sp: "Hvem mener hva? Skriv *ateist* eller *agnostiker*.\na) «Det finnes ingen gud.»\nb) «Vi kan ikke vite om det finnes en gud.»", svar: "a) ateist b) agnostiker" },
    { grad: 3, sp: "Asmerom og Berit finner ut hva som er rett, på ulike måter. Hva er likt, og hva er ulikt?", linjer: 3, svar: "Asmerom spør hva Gud mener. Berit spør hva som skader eller hjelper folk. Likt: Begge må tenke selv for å finne ut hva de skal gjøre i en vanlig situasjon." },
    { grad: 4, sp: "«At livet tar slutt, gjør det mer verdt.» Er du enig? Skriv én grunn for og én innvending.", linjer: 4, svar: "Eksempel: For: Vi tar bedre vare på det vi vet at vi kan miste. Innvending: For den som har mistet noen, føles det ikke mer verdt, bare trist. Mange får trøst av å tro at de møtes igjen." },
    { grad: 5, sp: "Skriv en kort tale (minst fem setninger) om noe i naturen du synes er vakkert, og som også kan forklares. Bruk talen til Berit som mønster.", linjer: 8, svar: "Eksempel: En regnbue blir til når sollys brytes i vanndråper. Hver farge bøyes litt forskjellig. Det betyr at du og jeg aldri ser nøyaktig den samme regnbuen. Jeg vet at det bare er lys og vann. Likevel stopper jeg hver gang." }
  ] },
  { navn: "Festene vi trenger", ferd: [], km: "KM14601 KM14609", inn: [
    `Midt i måltidet reiste tanten til Eskil seg. Hun hadde babyen på armen. Hun het Live og var fire måneder.

«Skal hun døpes?» hvisket Harleen.

«Nei», hvisket Eskil. «Hun skal ha **navnefest**.»

En navnefest er en seremoni der et barn blir ønsket velkommen uten at det blir med i en religion. Foreldrene valgte et dikt, Jonny spilte trekkspill, og Berit holdt en tale. Hun er **seremonileder**, og det betyr at hun leder slike fester.

En **seremoni** er en høytidelig handling med faste deler. Den hjelper oss gjennom store forandringer. Noen få ganger i livet trenger de fleste å stoppe opp sammen med andre, og det gjelder både troende og ikke-troende.`,
    { rad: [{ f: F.bilde("navnefest", { navn: false, anim: false }), t: "Navnefest" }, { f: F.bilde("humankonfirmasjon", { navn: false, anim: false }), t: "Humanistisk konfirmasjon" }], t: "To humanistiske seremonier. Det som før het borgerlig konfirmasjon, heter nå humanistisk konfirmasjon." },
    { tab: [["Når?", "I Den norske kirke", "Humanistisk"], ["Et barn er født", "**dåp**: vann og Guds navn. Barnet blir med i kirken.", "**navnefest**: tale, musikk og navnet lest høyt"], ["På vei til å bli voksen", "**konfirmasjon**: undervisning, forbønn og gudstjeneste", "**humanistisk konfirmasjon**: kurs om etikk og kritisk tenkning, seremoni"], ["To vil leve sammen", "**vigsel** i kirken, med løfter foran Gud", "**vigsel** med løfter til hverandre"], ["Noen dør", "**begravelse** med håp om et liv hos Gud", "**gravferd** med minner om livet som var"]], t: "Fire forandringer i livet, og to måter å markere dem på." },
    `Legg merke til hvor mye som er likt. Folk kler seg fint. Noen holder en tale, og det er musikk, blomster og ofte mat. Forskjellen ligger i hva ordene sier. I kirken er Gud med. I den humanistiske seremonien er det menneskene som lover, takker og husker.

### Hva sier kirken selv?
«For meg er dåpen noe Gud gjør», sa Kåre til Eskil. «Babyen har ikke gjort noe som helst for å fortjene det. Det liker jeg.»

«For meg er navnefesten noe *vi* gjør», sa Berit. «Vi lover å passe på henne.»

De så på Live, som sov.

«Hun klarer seg nok», sa Kåre.

Kåre og Berit er uenige om det største spørsmålet som finnes. De har delt drivhus i elleve år.`,
    { eks: "Hvordan forstår man en seremoni man ikke har sett før?", los: ["**Se hva som skjer.** Hvem er med? Hva gjør de med hendene, stemmen og tingene?", "**Spør hva som forandres.** Hva er annerledes for den det gjelder etterpå?", "**Hør på ordene.** Hvem snakker de til: Gud, menneskene eller begge?", "**Spør noen som er med,** hva det betyr for dem. Du kan ikke se det utenfra."] },
    { gjor: "Lag en seremoni for noe som ikke har noen: å bytte skole, å få briller, å miste den siste melketanna, å gi bort et kjæledyr eller å slutte på mellomtrinnet.\n\n1. Bestem hva som blir forandret.\n2. Velg én ting, ett sted og én lyd.\n3. Skriv to eller tre setninger som alle sier sammen.\n4. Prøv den i en gruppe.", navn: "Lag en ny seremoni" },
    { snakk: "a) Noen har både tro og tvil i familien. Hvordan kan man lage en gravferd som passer for alle?\n\nb) Bør man konfirmeres når man er 14 eller 15, eller er det for tidlig å velge?", navn: "To spørsmål til bordet" },
    `Mandag kveld, den 22. juni, regnet det en halv time. Eskil skrev: *3 mm.* Så lukket han boka.

Det var det siste regnet på 47 dager.`
  ], oppg: [
    { grad: 1, sp: "Hvilken seremoni er det?\na) Et barn blir ønsket velkommen uten å bli med i en religion.\nb) Et barn får vann på hodet i Guds navn.\nc) To mennesker gir hverandre løfter og blir gift.", svar: "a) navnefest b) dåp c) vigsel" },
    { grad: 2, sp: "Finn to ting som er like i en dåp og en navnefest, og to som er ulike.", linjer: 4, svar: "Likt: Barnets navn blir sagt høyt, og familien samles til fest. Ulikt: I dåpen brukes vann, og barnet blir med i kirken. Navnefesten har ikke noe med Gud å gjøre." },
    { grad: 3, sp: "Bruk forskjellen Kåre og Berit forklarte: Hvem er det som *gjør* noe i en dåp, og hvem er det i en navnefest?", linjer: 2, svar: "For Kåre er dåpen noe Gud gjør for barnet. For Berit er navnefesten noe menneskene gjør når de lover å passe på barnet." },
    { grad: 4, sp: "Hvorfor kan to som er uenige om Gud, være gode naboer i elleve år? Bruk Kåre og Berit som eksempel.", linjer: 3, svar: "Eksempel: De er enige om mye annet, som at man skal ta vare på folk og planter. De spør hverandre og tåler svaret, og ingen av dem prøver å tvinge den andre." },
    { grad: 5, sp: "«Seremonier er bare gammel vane. Vi trenger dem ikke.» Skriv et svar med minst to argumenter.", linjer: 5, svar: "Eksempel: Når noen dør, vet mange ikke hva de skal si eller gjøre. Seremonien gir oss noe å holde fast i. Den viser også at det som har skjedd, er viktig for flere enn oss selv. Derfor lager også folk uten religion seremonier. Er du enig i påstanden, kan du skrive at man kan minnes noen alene, og at det du gjør hver dag, betyr mer enn én fest." }
  ] }
], sam: [
  "Livssynshumanister tror ikke på noen gud. De bygger på menneskeverd, fornuft og medfølelse.",
  "En ateist mener at det ikke finnes noen gud. En agnostiker mener at vi ikke kan vite det.",
  "En humanist mener at vi selv må skape mening i livet og finne ut sammen hva som er rett.",
  "Den første borgerlige konfirmasjonen i Norge var i 1951. Human-Etisk Forbund ble startet i 1956 med Kristian Horn som leder.",
  "Navnefest, humanistisk konfirmasjon, vigsel og gravferd er seremonier uten religion.",
  "Seremonier hjelper mennesker gjennom store forandringer, enten de er religiøse eller ikke."
], samf: notat("Hageboka, juni", ["19. juni. Oddvar brant granbar. Kåre brukte ikke slangen.", "20. juni. Oddvar la noe i jorda på parsell 13. Ett og ett.", "21. juni. Langbord. Potetsalaten holdt ikke.", "22. juni. Regn: 3 mm."]) };
return [kap]; }];
}
