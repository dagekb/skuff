/* Norsk 7, kapittel 6. Rammen står øverst i norsk-7.js. Uke 19: redaksjonsmøtet er torsdag 13. mai, avis nr. 6 kommer fredag 14. mai.
   Viktig for gåten: Spørsmål 6 («Hva er du redd for?») blir strøket på møtet og står aldri på trykk. Bare de seks i rommet vet om det. */
{
const { chat7, PAPIR, BL, OSP, OSP2, GUL, ROD, BLAA, LILLA, GRONN, ORA, GRAA, MONO, p7, r7, c7, e7, g7, t7, ark7, pil7, maskin, logg, blad, avis, vegg, setn, maskinSvg, konvolutt, uker7 } = BOKER["norsk-7"].v;
let nr6 = 0;
const flagg6 = (x, y, b, rot = 0) => { const u = b / 22; return `<g transform="translate(${rd(x)} ${rd(y)}) rotate(${rot})"><path d="M0 ${rd(-2 * u)}V${rd(30 * u)}" stroke="#6b4a2a" stroke-width="${rd(Math.max(1.6, u * 1.3))}" stroke-linecap="round"/>` + r7(0, 0, b, 16 * u, "#ba0c2f") + r7(6 * u, 0, 4 * u, 16 * u, "#fff") + r7(0, 6 * u, b, 4 * u, "#fff") + r7(7 * u, 0, 2 * u, 16 * u, "#00205b") + r7(0, 7 * u, b, 2 * u, "#00205b") + `</g>`; };
/* En i toget, sett bakfra eller fra siden: enkel, uten ansikt */
const gjest6 = (x, y, s, f, h, flagg = true) => g7(x, y, s, p7("M-20 0C-22 -40 -20 -58 0 -60C20 -58 22 -40 20 0Z", f) + c7(0, -74, 14, "#e9c3a2") + p7("M-14 -74C-16 -94 16 -94 14 -74C8 -82 -8 -82 -14 -74Z", h) + r7(-14, 0, 11, 24, "#2b2f3c", 2) + r7(3, 0, 11, 24, "#2b2f3c", 2) + (flagg ? flagg6(22, -92, 30, 8) : ""));
const snegle6 = (x, y, s) => g7(x, y, s, p7("M-46 14C-20 8 -6 14 22 12C34 10 38 -2 44 -10C50 -8 52 4 46 12C40 20 -20 20 -46 14Z", "#c9a071", "#7b5a37", 2) + c7(-2, -8, 20, "#b9653b", `stroke="#6e3417" stroke-width="2.4"`) + p7("M-2 -8C2 -12 8 -8 5 -2C0 6 -12 2 -12 -8C-12 -20 4 -22 11 -14", "none", "#6e3417", 2.4) + p7("M44 -10L48 -24M40 -8L38 -23", "none", "#7b5a37", 2.4) + c7(48, -26, 3, "#2a1d1a") + c7(38, -25, 3, "#2a1d1a") + e7(12, -16, 4, 6, "#dff0fa", `opacity=".9"`));
const barn6 = (x, y, s) => g7(x, y, s, p7("M-46 74C-52 24 -36 -6 0 -8C36 -6 52 24 46 74Z", "#f2bd2e", "#a97a10", 2.4) + p7("M0 -6V74", "none", "#a97a10", 2) + c7(0, 20, 3.4, "#a97a10") + c7(0, 44, 3.4, "#a97a10") + p7("M-40 70C-54 78 -50 96 -34 98L-8 96V72ZM40 70C54 78 50 96 34 98L8 96V72Z", "#33507e") + p7("M-44 96q-2 14 10 14h20v-14ZM44 96q2 14 -10 14h-20v-14Z", "#c23f1c", "#7d2210", 2)
  + p7("M-36 -28C-40 -78 40 -78 36 -28C38 -4 22 10 0 10C-22 10 -38 -4 -36 -28Z", "#f2bd2e", "#a97a10", 2.4) + e7(0, -26, 25, 27, "#e8b98f") + p7("M-25 -30C-22 -56 22 -56 25 -30C16 -42 4 -44 -4 -40C-12 -38 -20 -38 -25 -30Z", "#3a2418") + e7(-8, -22, 5.4, 5.8, "#fff") + e7(11, -22, 5.4, 5.8, "#fff") + c7(-10, -20, 3.4, "#231712") + c7(9, -20, 3.4, "#231712") + p7("M-13 -31q5 -4 10 -1M7 -32q5 -3 10 1", "none", "#3a2418", 2) + e7(2, -5, 4, 3, "#8a3a32") + p7("M0 -16q3 5 5 1", "none", "#b57a55", 1.800) + c7(-15, -12, 4.500, "#df8f6f", `opacity=".55"`) + c7(18, -12, 4.500, "#df8f6f", `opacity=".55"`)
  + p7("M42 26C60 34 66 48 60 62", "none", "#f2bd2e", 15) + c7(60, 64, 7, "#e8b98f") + flagg6(58, 20, 40, 14));
const tog6 = (vb, b, alt) => `<svg viewBox="${vb}" class="fig" style="max-width:${b}px;border:3px solid var(--ink);background:#cfdbe6;overflow:hidden" role="img" aria-label="${escT(alt)}">${r7(0, 0, 900, 560, "#cddae6") + [[0, 130, 150, "#c96a4b"], [160, 90, 140, "#e2d6b3"], [310, 120, 170, "#8fa8b9"], [490, 80, 130, "#b9804e"], [630, 110, 150, "#dcd3c6"], [790, 95, 130, "#a65b4f"]].map(([x, y, w, f]) => p7(`M${x - 6} ${y}L${x + w / 2} ${y - 62}L${x + w + 6} ${y}Z`, "#4a4e58") + r7(x, y, w, 300 - y, f) + [.18, .58].map(q => [22, 80].map(z => r7(x + w * q, y + z, w * .22, 34, "#f8f3df", 1, `stroke="#fff" stroke-width="3"`)).join("")).join("")).join("") + r7(0, 296, 900, 110, "#8c8f98") + r7(0, 400, 900, 16, "#c9c6bd") + r7(0, 414, 900, 150, "#b5b1a6")
  + [[40, "#3b5b8c", "#5b3a24"], [96, "#a93b3b", "#20242c"], [150, "#476b4e", "#caa15a"], [208, "#3b3f55", "#8d5a34"], [264, "#7a4b7a", "#20242c"], [322, "#a96f2f", "#d9b978"], [380, "#3b5b8c", "#20242c"], [438, "#7e3440", "#6b4326"], [496, "#3f6f73", "#20242c"], [552, "#3b3f55", "#c98a4a"], [610, "#a93b3b", "#5b3a24"], [668, "#476b4e", "#20242c"], [726, "#7a4b7a", "#d9b978"], [784, "#3b5b8c", "#5b3a24"], [842, "#a96f2f", "#20242c"]].map(([x, f, h], i) => gjest6(x + 6, 352 + (i % 3) * 8, .9 + (i % 2) * .08, f, h, i % 3 !== 1)).join("")
  + barn6(600, 420, 1.050) + snegle6(470, 516, .62) + Array.from({ length: 60 }, (_, i) => p7(`M${(i * 157) % 900} ${(i * 83) % 540}l-4 13`, "none", "#fff", 1.500, `opacity=".65"`)).join("")}</svg>`;
/* Samme person sett nedenfra og ovenfra */
const vinkel6 = [ark7(210, 230, r7(0, 0, 210, 230, "#bcd3e6", 6) + p7("M0 208H210V230H0Z", "#8a8d86") + p7("M50 210L84 92H126L160 210Z", "#3b3f55") + p7("M105 130L96 210H114Z", "#bcd3e6") + p7("M34 218q6 -18 40 -14l6 14ZM176 218q-6 -18 -40 -14l-6 14Z", "#1d1a18") + p7("M80 96C78 66 88 52 105 52C122 52 132 66 130 96Z", "#476b4e") + e7(105, 40, 12, 14, "#e8b98f") + p7("M93 38C92 22 118 22 117 38C112 31 98 31 93 38Z", "#5b3a24") + p7("M80 66L62 104M130 66L148 104", "none", "#476b4e", 11), "En person sett nedenfra. Skoene er store, hodet er lite, og bak er det bare himmel."),
  ark7(210, 230, r7(0, 0, 210, 230, "#a9ab9f", 6) + p7("M0 70H210M0 150H210M70 0V230M140 0V230", "none", "#979a8d", 2) + e7(116, 190, 46, 10, "rgba(0,0,0,.16)") + p7("M92 182l-3 12h14l3 -14ZM118 182l3 12h-14l-3 -14Z", "#1d1a18") + p7("M88 132H122L116 186H94Z", "#3b3f55") + p7("M62 92C70 72 140 72 148 92L128 146H82Z", "#476b4e") + e7(105, 66, 36, 34, "#5b3a24") + p7("M80 82C86 102 124 102 130 82C122 92 88 92 80 82Z", "#e8b98f") + p7("M66 96L70 134M144 96L140 134", "none", "#476b4e", 12), "Den samme personen sett ovenfra. Hodet er stort, beina er korte, og rundt er det bare asfalt.")];
/* Arket som blir ei lita avis: åtte ruter, snittet i midten. Øverste rad står på hodet */
const ark6 = (() => { const x0 = 14, y0 = 10, b = 104, h = 74, cel = (i, j, n, opp) => { const x = x0 + i * b, y = y0 + j * h, m = `translate(${x + b / 2} ${y + h / 2})${opp ? " rotate(180)" : ""}`; return r7(x, y, b, h, n === 1 ? "color-mix(in srgb,#e8b93a 35%,var(--kort))" : "var(--kort)", 0, `stroke="var(--ink)" stroke-width="1.6" stroke-dasharray="6 5"`) + `<g transform="${m}">${t7(0, 4, n, { s: 28 })}${t7(0, 23, n === 1 ? "forside" : n === 8 ? "bakside" : "", { s: 13, v: 600 })}</g>`; };
  return ark7(444, 172, [7, 6, 5, 4].map((n, i) => cel(i, 0, n, 1)).join("") + [8, 1, 2, 3].map((n, i) => cel(i, 1, n, 0)).join("") + r7(x0, y0, b * 4, h * 2, "none", 0, `stroke="var(--ink)" stroke-width="2.6"`) + p7(`M${x0 + b} ${y0 + h}H${x0 + 3 * b}`, "none", ROD, 5), "Et ark delt i åtte ruter. Øverst, opp ned: side 7, 6, 5 og 4. Nederst: side 8, 1, 2 og 3. En rød strek i midten viser hvor du skal klippe."); })();
const steg6 = [ark7(130, 96, p7("M10 14H120V84H10Z", "var(--kort)", "var(--ink)", 2.4) + p7("M10 49H120M37.500 14V84M65 14V84M92.500 14V84", "none", GRAA, 1.6, `stroke-dasharray="5 4"`), "Ark med åtte ruter av bretter"), ark7(130, 96, p7("M10 14H120V84H10Z", "var(--kort)", "var(--ink)", 2.4) + p7("M10 49H37M93 49H120M37.500 14V84M65 14V84M92.500 14V84", "none", GRAA, 1.6, `stroke-dasharray="5 4"`) + p7("M37.500 49H92.500", "none", ROD, 5), "Snitt gjennom de to midterste rutene"), ark7(130, 96, p7("M10 78L38 58L65 80L92 58L120 78V44L92 24L65 46L38 24L10 44Z", "none", "none") + p7("M8 34H40L65 18L90 34H122V74H90L65 58L40 74H8Z", "none", "none") + p7("M8 40L40 40L40 80L8 80ZM90 40L122 40L122 80L90 80Z", "var(--kort)", "var(--ink)", 2.4) + p7("M40 40L65 26L90 40V80L65 66L40 80Z", "color-mix(in srgb,#2f6690 20%,var(--kort))", "var(--ink)", 2.4) + p7("M40 40L65 54L90 40V80L65 94L40 80Z", "color-mix(in srgb,#2f6690 9%,var(--kort))", "var(--ink)", 2.4) + pil7(4, 12, 34, 12, ROD) + pil7(126, 12, 96, 12, ROD), "Arket er brettet på langs og skyves sammen fra endene, så snittet åpner seg"), ark7(130, 96, p7("M36 14H92V84H36Z", "color-mix(in srgb,#e8b93a 35%,var(--kort))", "var(--ink)", 2.6) + p7("M92 14l7 4v70l-7 -4M99 18l6 4v68l-6 -2", "var(--kort)", "var(--ink)", 1.8) + t7(64, 56, "1", { s: 26 }), "Ferdig hefte med side 1 foran")];
/* Bladstilkene: snitt gjennom ospestilk og bjørkestilk */
const stilk6 = ark7(440, 230, g7(112, 128, .92, blad()) + t7(112, 22, "Osp", { s: 18 }) + e7(52, 204, 6, 18, OSP2, `stroke="#5b7422" stroke-width="2.6"`) + t7(66, 209, "flatklemt stilk", { s: 14, a: "start", v: 600 })
  + g7(322, 128, .92, p7("M0 0C5 16 3 30 9 48", "none", "#6b5a22", 3.4) + p7("M0 0C-12 -6 -30 -14 -34 -30C-30 -34 -34 -40 -28 -46C-26 -56 -18 -62 -12 -72L0 -92L12 -72C18 -62 26 -56 28 -46C34 -40 30 -34 34 -30C30 -14 12 -6 0 0Z", "#6d9a3f", "#42662a", 2.2) + p7("M0 0V-84M0 -16L-24 -34M0 -16L24 -34M0 -36L-20 -52M0 -36L20 -52", "none", "#42662a", 1.5)) + t7(322, 22, "Bjørk", { s: 18 }) + c7(292, 204, 11, "#8fae5a", `stroke="#42662a" stroke-width="2.6"`) + t7(310, 209, "rund stilk", { s: 14, a: "start", v: 600 }) + t7(218, 196, "snitt gjennom", { s: 13, v: 600 }) + t7(218, 213, "stilkene", { s: 13, v: 600 }), "Et ospeblad og et bjørkeblad. Under er stilkene skåret over: Ospestilken er flatklemt, bjørkestilken er rund.");
const kapittel6 = { navn: "17. mai-nummeret", laer: ["å gjennomskue virkemidler i reklame", "å fortelle med utsnitt, vinkel og bildetekst", "å lese og skrive instrukser som virker", "å finne byggeklossene i en fagtekst", "å stille spørsmål som får folk til å fortelle"],
  inn: [`Nummeret før 17. mai skulle bli dobbelt så tykt som de andre. Problemet var penger. Trykkeriet ville ha 900 kroner, og i kassa til redaksjonen lå det 312, pluss en knapp.

«Vi må ha annonser», sa Vilde.

Det ble en uke der alle gjorde noe de ikke hadde gjort før. Inga solgte. Zofia prøvde seg på vitenskap. Sindre valgte forsidebilde og sa for én gangs skyld hele setninger om det. Og torsdag, på det siste møtet før avisa gikk i trykken, tok de en avgjørelse som skulle vise seg å bli viktig. Ingen av dem visste det da.`],
  del: [
    { navn: "Verdens beste is", ferd: ["l7-reklame"], antall: [1, 1, 1, 1, 1], inn: [
      `Første svar kom fra iskiosken på kaia. De ville ha en hel side.`,
      { f: F.kilde("**VERDENS BESTE IS!**\n\nAlle i Ospevik elsker softisen vår. Bare på 17. mai: opptil 50 % rabatt!\n\nGi barna det de fortjener.\n\nFra 29 kr.", { slag: "reklame", tenkt: true }) },
      `**Reklame** er en tekst som er laget for at du skal kjøpe eller gjøre noe. For å få det til bruker den **virkemidler**. De virker best når du ikke legger merke til dem, og derfor er det nyttig å kunne navnene.`,
      { tab: [["Virkemiddel", "I annonsen", "Hva det gjør med deg"], ["**pris og tid**", "«Bare på 17. mai»", "Du får det travelt og glemmer å tenke."], ["**flokk**", "«Alle i Ospevik elsker …»", "Du vil ikke stå utenfor."], ["**ekspert eller kjendis**", "(ikke brukt her)", "Du låner tilliten du har til noen andre."], ["**følelser**", "«Gi barna det de fortjener»", "Det blir nesten slemt å la være."]] },
      `### Små ord med store hull

*Verdens beste* er skryt, og det skjønner nesten alle. Skriver du derimot *billigst i byen*, må du kunne bevise det. De små ordene er vanskeligere å oppdage. **Opptil** 50 % betyr at *noe* er satt ned med 50 %, og at resten kan være satt ned med 2. **Fra** 29 kroner er prisen på den minste. **Kan** hjelpe betyr at det også kan la være.`,
      { eks: "Inga ringte kiosken og fikk hele prislista. Liten is: 29 kr, ingen rabatt. Middels: 45 kr, 10 % rabatt. Stor med alt: 90 kr, 50 % rabatt. Hva er sant i annonsen, og hva skjuler den?", los: ["«Opptil 50 %» er sant. Den største isen er satt ned til 45 kr.", "«Fra 29 kr» er sant. Men den isen er ikke satt ned i det hele tatt.", "Den som leser fort, tror at en is til 29 kroner blir enda billigere. Det står ikke der, men det er lett å tro.", "Annonsen lyver altså ikke. Den ordner sannheten slik at vi selv lager feilen."] },
      `### Hvem snakker den til?

**Målgruppen** er dem reklamen er laget for. «Gi barna det de fortjener» er ikke skrevet til barna. Det er skrevet til dem som har lommeboka. Se på ordene, bildene og hvor reklamen henger, så finner du ut hvem den vil ha tak i.

### Reklame i forkledning

Kiosken ga seg ikke. «Hvis dere heller skriver *en sak* om hvor god isen er», sa stemmen i telefonen, «får hele redaksjonen gratis is i sommer.»

Det ble stille lenge. Så sa Inga nei.

Hvorfor det? Fordi leserne tror at det som står i avisa, er det redaksjonen mener. Blir de betalt for å mene det, er det reklame i forkledning, og da er leserne lurt. I Norge skal reklame være **merket**, så ingen er i tvil. Det gjelder også når noen med mange følgere får penger, gaver eller rabattkoder for å vise fram noe i en video. Se etter ordet *reklame* eller *annonse*, ofte i liten skrift i et hjørne.`,
      { feil: "Mange tror at reklame bare virker på andre: «Jeg blir ikke påvirket, for jeg vet at det er reklame.»", rett: "Det tror nesten alle om seg selv. Ingen bruker milliarder av kroner på noe som ikke virker. Å kjenne virkemidlene gjør deg ikke usårlig, men det gir deg et lite sekund til å spørre: Trenger jeg den?" },
      { snakk: "Kiosken fikk en halv side med *ANNONSE* øverst, og de fire andre annonsene ble solgt på en dag. Hvilke annonser burde en skoleavis si nei til, selv om de betaler godt?" }],
      oppg: [
        { grad: 1, sp: "Hvilket virkemiddel er det? a) *Siste sjanse! Stenger kl. 18.* b) *Tannleger bruker den selv.* c) *Over en million fornøyde kunder.* d) *Fordi du er verdt det.*", svar: "a) Pris og tid. b) Ekspert. c) Flokk. d) Følelser." },
        { grad: 2, sp: "Hvem er målgruppen? a) *Slutt på skriking i baksetet! Nettbrettholder til bilen.* b) *Knærne dine har fortjent en pause.* c) *Vær den første i klassen som har den.*", svar: "a) Foreldre med små barn. b) Eldre, eller folk som har vondt i knærne. c) Barn og ungdom." },
        { grad: 3, sp: "Hva betyr de små ordene? Skriv det annonsen *ikke* sier. a) *Opptil 70 % på alle sko* b) *Kan gi hvitere tenner* c) *Nesten uten sukker*", svar: "For eksempel: a) Bare noen av skoene er satt ned 70 %. b) Kan også la være å gi hvitere tenner. c) Det er sukker i den." },
        { grad: 4, sp: "Lag en ærlig annonse for noe helt vanlig, for eksempel et brukt viskelær. Lag så en annonse for det samme med alle de fire virkemidlene.", linjer: 7, svar: "For eksempel: *Viskelær. Brukt. Virker for det meste.* / *BARE I DAG! Hele klassen har det. Tegnere velger det. Fordi du fortjener å få gjøre feil.*" },
        { grad: 5, sp: "En du følger på nettet, skriver: «Mange spør hvor genseren er fra 💙 Bruk koden MIO20!» Hvordan tjener MIO på dette? Hvorfor kan det virke sterkere enn en plakat?", linjer: 5, svar: "MIO får trolig penger når noen bruker koden. Det virker sterkere fordi det ser ut som et råd fra en venn og ikke som reklame, og fordi vi alt liker MIO." }] },
    { navn: "Sneglen som kom på forsiden", ferd: ["s7-sammensatt"], antall: [1, 1, 1, 1, 1], inn: [
      `Sindre hadde 214 bilder fra 17. mai-toget i fjor. Vilde ville ha det med mest folk på.`,
      { f: tog6("0 0 900 560", 560, "Totalbilde: 17. mai-tog i regn foran fargede hus. Nederst til høyre sitter et barn i gul regnjakke og ser på en snegle."), t: "Bilde 88. «Her er alle», sa Vilde." },
      `«Nei», sa Sindre. «Her er alle, unntatt én.»

Han klippet bort alt annet.`,
      { f: `<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:600px;margin:0 auto;align-items:start">${tog6("470 300 260 240", 260, "Halvtotalt bilde: Hele barnet i gul regnjakke med flagg. Noen bein i toget bak.")}${tog6("545 345 110 102", 260, "Nærbilde: Ansiktet til barnet. Øynene ser ned mot siden, munnen er litt åpen.")}${tog6("415 445 110 102", 260, "Ultranært bilde: En snegle på asfalten.")}</div>`, t: "Halvtotalt bilde, nærbilde og ultranært bilde. Alt er klippet ut av bilde 88." },
      `En **sammensatt tekst** bruker flere uttrykk på en gang: bilde, ord, farger, lyd. En avisforside er en slik tekst. En film, en tegneserie og en plakat er det også. Den som lager dem, tar valg for deg uten å si fra.

### Valg 1: Utsnittet

**Utsnittet** er hvor mye som er med. Et *totalbilde* viser stedet. Et *halvtotalt* bilde viser hva noen gjør. Et *nærbilde* viser følelsen. Et *ultranært* bilde peker på en detalj og sier: *Denne er viktig.* Jo nærmere du går, desto mer tar du bort, og det som er igjen, får hele oppmerksomheten.

### Valg 2: Vinkelen`,
      { rad: [{ f: vinkel6[0], t: "Froskeperspektiv: sett nedenfra. Personen virker mektig." }, { f: vinkel6[1], t: "Fugleperspektiv: sett ovenfra. Personen virker liten." }] },
      `I *normalperspektiv* er kameraet på høyde med øynene. Da møter vi personen som en likemann. Vil du ta et ordentlig bilde av et barn eller en hund, må du altså ned på kne.

### Valg 3: Ordene rundt

Bildeteksten kan forandre et bilde uten å røre det.`,
      { tab: [["Bildetekst til nærbildet", "Hva vi tror"], ["*Bortkommen på 17. mai*", "Barnet er redd."], ["*Årets beste tog!*", "Barnet er henført av musikken."], ["*Alle så på toget. Ett barn så på en snegle.*", "Barnet har oppdaget noe vi andre gikk forbi."]], t: "Samme bilde, tre historier" },
      `Den tredje var den eneste som var **sann**. I ei avis er det ikke nok at bildet er ekte. Bilde og tekst må være sanne *sammen*. Vær Varsom-plakaten sier at bilder ikke må endres slik at de gir et falskt inntrykk. Å gjøre et bilde litt lysere er greit. Å klippe inn en snegle som ikke var der, er det ikke.`,
      { eks: "Hvorfor valgte redaksjonen nærbildet og ikke totalbildet til forsiden?", los: ["Hva sier totalbildet? *Det var mange folk.* Det vet alle fra før.", "Hva sier nærbildet? Et barn ser på noe som er *utenfor* bildet. Vi blir nysgjerrige. Hva ser det på?", "Hva gjør bildeteksten? Den gir svaret, og det er ikke det vi ventet.", "Bildet stiller et spørsmål, og ordene svarer. Ingen av delene klarer jobben alene. Det er det som gjør teksten *sammensatt*."] },
      { feil: "Mange bruker bare totalbilder når de lager film eller tegneserie, for å få med alt.", rett: "Da kommer vi aldri nær nok til å bry oss. Vis først *hvor* (totalt), så *hva* (halvtotalt), så *hvordan det kjennes* (nært). Gå helt inn når noe viktig skjer." },
      { gjor: "Ta ett bilde av noe i klasserommet fra tre avstander og to vinkler. Skriv to bildetekster til hvert, begge sanne. Avbilder dere folk, spør dere først, og dere sletter bildene den som er avbildet, ikke liker.", navn: "Fem bilder, ti tekster" },
      `Moren til barnet i gul jakke hadde fått bildet på e-post og sagt ja. Det hadde Sindre sørget for, tre uker tidligere. «Hvordan visste du at vi kom til å bruke det?» spurte Vilde. «Det visste jeg ikke», sa han. «Men man spør *før*.»`],
      oppg: [
        { grad: 1, sp: "Hvilket utsnitt? a) Et helt fjell med et bitte lite telt. b) En hånd som slipper et brev. c) Et ansikt som prøver å ikke le. d) To som bærer en sofa.", svar: "a) Totalbilde. b) Ultranært bilde. c) Nærbilde. d) Halvtotalt bilde." },
        { grad: 2, sp: "Hvilken vinkel vil du bruke, og hvorfor? a) En skurk kommer inn i rommet. b) En ny elev står alene i skolegården. c) To venner prater.", svar: "a) Froskeperspektiv, for da virker skurken stor og farlig. b) Fugleperspektiv, for da virker eleven liten og alene. c) Normalperspektiv, for da er vi på høyde med dem." },
        { grad: 3, sp: "Et bilde viser en mann som løper med en veske i hånda. Skriv tre bildetekster som gir tre ulike historier.", linjer: 4, svar: "For eksempel: *Veskerøver tatt på fersk gjerning.* / *Han rakk bussen med to sekunders margin.* / *Fremmed mann løp etter Aud (81), som hadde glemt veska.*" },
        { grad: 4, sp: "Tegn en tegneserie på fire ruter der noen mister noe. Bruk fire ulike utsnitt. Skriv under hver rute hva utsnittet heter, og hvorfor du valgte det.", linjer: 4, svar: "For eksempel: 1. Totalt: brua, så vi vet hvor vi er. 2. Halvtotalt: Hun lener seg over rekkverket. 3. Ultranært: Ringen glir av fingeren. 4. Nært: ansiktet, så vi ser hva det betydde." },
        { grad: 5, sp: "Finn et bilde på en nyhetsside eller i ei avis. Hva kan ligge rett utenfor kanten? Skriv om hvordan saken kunne ha endret seg hvis bildet hadde vært tatt fra et annet sted.", linjer: 6, svar: "For eksempel: Bildet viser en politibil og røyk. Sett lenger bakfra ville vi kanskje ha sett at det var ei øvelse. Et utsnitt er alltid også et valg om hva vi *ikke* får se." }] },
    { navn: "Ei avis av ett ark", ferd: ["l7-instruks"], antall: [1, 0, 0, 1, 0], inn: [
      `De små på 1. trinn ville også ha avis. Reidar viste redaksjonen et gammelt triks: åtte sider av ett eneste ark, uten lim og uten stifter. Yusuf skrev det ned, slik at andre kunne gjøre det samme.`,
      { les: "Slik lager du ei minavis", av: "Fra Ospeløvet nr. 6", tekst: `**Du trenger:** ett A4-ark, saks.

1. Legg arket på tvers foran deg. Brett det på midten nedenfra og opp. Brett ut igjen.
2. Brett det på midten fra side til side. Brett ut igjen.
3. Brett de to kortsidene inn til midten. Brett ut. Nå har arket **åtte ruter**.
4. Klipp langs den vannrette bretten, men **bare gjennom de to rutene i midten**. Arket skal fortsatt henge sammen i begge ender.
5. Brett arket på langs igjen. Hold i hver ende, og skyv endene mot hverandre til snittet åpner seg som et nebb.
6. Skyv videre til arket ser ut som et pluss når du ser det ovenfra. Legg sidene rundt til et hefte.

Skriv og tegn helst *før* du klipper. Se på tegningen hvor sidene kommer.` },
      { f: `<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;max-width:560px;margin:0 auto">${steg6.map((q, i) => `<div style="text-align:center">${q}<small>${["Steg 3", "Steg 4", "Steg 5", "Ferdig"][i]}</small></div>`).join("")}</div>` },
      { f: ark6, t: "Her havner sidene. Klipp bare langs den røde streken. Øverste rad skal stå på hodet." },
      `En **instruks** er en tekst som får noen til å gjøre noe riktig. Du kjenner den igjen på tre ting: Den sier *hva du trenger*, den har **steg i rekkefølge**, og verbene gir beskjed: *legg, brett, klipp, skyv*. Formen på verbet heter **imperativ**.

Hvorfor imperativ? Fordi den er kortest. «Man bør deretter brette arket» gjør leseren usikker på om det er nødvendig. «Brett arket» gjør det ikke.

### Ordene som avgjør

I en instruks er det ofte et bittelite ord som skiller et hefte fra to halve ark: ***bare** gjennom de to rutene i midten*. Se etter *bare, minst, høyst, ikke, før, etter, unntatt* og *til*. Les også hele oppskriften **før** du begynner. Yusufs viktigste råd, å skrive før du klipper, står helt til slutt. Da er det for seint for den som ikke har lest så langt.`,
      { tenk: "Hvor burde rådet om å skrive og tegne før du klipper, ha stått?", svar: "Foran steg 4, eller aller øverst. En advarsel må komme *før* det den advarer mot." },
      { eks: "På døra til svømmehallen står det: *Åpent alle dager 12–20, unntatt mandag. Barn under 10 år må ha med en voksen. Siste innslipp en time før stengetid.* Lea er 10 år og kommer alene klokka 19.15 på en tirsdag. Slipper hun inn?", los: ["Dagen: Unntaket gjelder mandag. Tirsdag er greit.", "Alderen: *Under* 10 år betyr 9 eller yngre. Lea er 10, så hun kan gå alene.", "Tida: Det stenger klokka 20. *Siste innslipp en time før* er klokka 19.", "Klokka er 19.15. Hun slipper ikke inn. To av tre regler var i orden, men alle må være det."] },
      { feil: "Mange slutter å lese når de finner et tall som ligner på svaret: «Åpent 12–20, og klokka er 19.15, så det går bra.»", rett: "Unntakene står nesten alltid *etter* regelen. Les til bunnen før du svarer, også det som er skrevet med liten skrift og stjerne foran." },
      `### Test den på noen

Det finnes bare én måte å finne ut om en instruks virker på: Gi den til en som ikke har gjort det før, og **ti stille**. Yusuf testet på Vilde. Hun klippet arket i to. «Der står det jo at jeg skal klippe langs bretten!» Den gangen manglet ordet *bare*. Etterpå satte han det inn, med fete typer.`],
      oppg: [
        { grad: 1, sp: "Gjør om til imperativ: a) Man skal vaske hendene først. b) Deretter bør du røre forsiktig. c) Det er viktig at du leser hele teksten.", svar: "a) Vask hendene først. b) Rør forsiktig. c) Les hele teksten." },
        { grad: 2, bred: true, sp: "Lag minavisa, og brett den ut igjen. Hvilke sider ligger ved siden av side 1? Hvilken står rett over?", svar: "Side 8 og side 2 ligger ved siden av. Side 6 står rett over, på hodet." },
        { grad: 3, sp: "Hva forandrer seg? a) *minst 12 år* / *over 12 år* b) *gjelder til 1. juni* / *gjelder fra 1. juni* c) *vask ikke over 40 grader* / *vask på 40 grader*", svar: "a) Minst 12: Du kan være 12. Over 12: Du må være 13. b) Den ene slutter 1. juni, den andre begynner. c) Den ene setter en grense, så 30 er lov. Den andre sier at det skal være 40." },
        { grad: 4, sp: "Skriv en instruks på 5–7 steg for å knyte et skjerf, pakke en sekk eller lage en rosett av agurk til et smørbrød. Test den på en som følger den helt bokstavelig. Hvilket ord måtte du legge til?", linjer: 8, svar: "For eksempel måtte jeg skrive *fra venstre*, for testpersonen brettet fra feil side. Ofte er det plassord (over, under, foran) som mangler." },
        { grad: 5, sp: "Skriv en instruks for noe som ikke lar seg instruere, for eksempel *Slik blir du venn med en katt* eller *Slik sier du unnskyld*. Hva skjer når formen er så streng og innholdet så mykt?", linjer: 7, svar: "For eksempel: *1. Sett deg på gulvet. 2. Se en annen vei. 3. Vent. 4. Vent lenger enn du hadde tenkt.* Det blir både morsomt og litt alvorlig, fordi vi vet at det ikke finnes noen garanti." }] },
    { navn: "Derfor skjelver ospa", ferd: ["l7-fagtekst"], antall: [0, 1, 1, 1, 0], inn: [
      `Zofia hadde tegnet ospa utenfor vinduet nitten ganger. Nå i mai hadde den endelig fått blader, og med en gang begynte de å skjelve. «*Hvorfor* gjør den det?» spurte hun. Ingen visste det. Så skrev hun en fagtekst for å finne det ut.`,
      { les: "Derfor skjelver ospa", av: "Av Zofia, nr. 6", tekst: `Osp er et løvtre som vokser over nesten hele Norge. På latin heter den *Populus tremula*, og *tremula* betyr «skjelvende».

**En flat stilk**

Hemmeligheten sitter i bladstilken, den tynne delen som fester bladet til greina. På de fleste trær er stilken rund. På ospa er den klemt flat, på tvers av bladet. Du kan kjenne det hvis du ruller stilken mellom fingrene: Den vil ikke rulle.

En flat stilk er stiv den ene veien og myk den andre, slik som en linjal. Derfor vipper bladet fram og tilbake selv i en vind du ikke merker på kinnet.

**Hva er det godt for?**

Det er ikke forskerne helt sikre på. Noen mener at bladene slipper unna sterk vind når de vrir seg. Andre mener at mer lys når ned til de nederste bladene. En tredje forklaring er at insekter får det vanskelig med å holde seg fast. Kanskje er det litt av alt.

**Mange trær, ett tre**

Osp formerer seg ofte med *rotskudd*, altså nye stammer som vokser opp fra røttene til et gammelt tre. En hel lund kan derfor være ett eneste individ. Over jorda ser det ut som tjue trær som står hver for seg. Under jorda holder de hverandre i hånda.` },
      { f: stilk6, t: "Et ospeblad og et bjørkeblad, tegnet av Zofia" },
      `### Byggeklossene

En **fagtekst** skal gi kunnskap, og den er bygd av noen få slags klosser. Kjenner du dem igjen, finner du raskere fram, og du kan skrive selv.`,
      { tab: [["Kloss", "Svarer på", "Fra teksten"], ["definisjon", "Hva er det?", "«den tynne delen som fester bladet til greina»"], ["forklaring", "Hvorfor? Hvordan?", "«Derfor vipper bladet …»"], ["sammenligning", "Hva ligner det på?", "«slik som en linjal»"], ["eksempel", "Vis meg!", "«Du kan kjenne det hvis du ruller …»"], ["fagord", "Hva heter det?", "*rotskudd, individ*"]] },
      `**Temasetningen** står gjerne først i avsnittet og sier hva resten handler om: *Hemmeligheten sitter i bladstilken.* Leser du bare temasetningene i en lang tekst, får du et sammendrag på kjøpet.

**Fagord** blir ofte forklart rett etterpå, bak et komma eller etter *altså* og *det vil si*. Hopp ikke over dem. De er nøklene til resten.`,
      { eks: "Hva kan vi være sikre på i teksten, og hva er usikkert?", los: ["Jeg leter etter ord som viser hvor sikker forfatteren er: *er, vokser, sitter* mot *mener, kanskje, ikke helt sikre*.", "Sikkert: at stilken er flat, og at det er derfor bladet vipper. Det kan jeg sjekke selv med fingrene.", "Usikkert: hva ospa *har igjen* for det. Der står det tre ulike forklaringer.", "En god fagtekst skiller mellom de to. Det er et tegn på kvalitet når noen skriver *det vet vi ikke ennå*."] },
      { feil: "Mange svarer med det de trodde fra før: «Bladene skjelver fordi de er så lette.»", rett: "Det står ikke i teksten. Bjørkeblader er også lette. Gå tilbake og finn setningen: *På ospa er den klemt flat.* Kan du ikke peke på en setning, er det ikke teksten som har svart, men du." },
      `Den siste setningen, *Under jorda holder de hverandre i hånda*, er strengt tatt ikke fagspråk. Trær har ikke hender. Magnhild satte et spørsmålstegn i margen. Så visket hun det ut igjen. Et bilde er lov i en fagtekst når det gjør noe *klarere*, og ingen kommer til å tro at det er bokstavelig ment.`,
      { visste: "I Utah i USA står det en ospelund av en nær slektning av ospa vår. Den heter Pando, og det er latin for «jeg brer meg». Den har over 40 000 stammer, og forskerne mener at alle sammen er det samme treet." }],
      oppg: [
        { grad: 1, sp: "Finn temasetningen i avsnittet: *Mange blader blir gule om høsten. Det grønne fargestoffet blir brutt ned, og treet tar vare på næringen. Da kommer de gule fargene til syne. De har vært der hele tida.*", svar: "«Mange blader blir gule om høsten.» Resten forklarer hvorfor." },
        { grad: 2, sp: "Hvilken byggekloss er det? a) *Et individ er én enkelt levende organisme.* b) *Kronglete som en gammel nøkkel.* c) *Bladene blir gule fordi det grønne fargestoffet forsvinner.* d) *Et slikt tre står ved kirka i Ospevik.*", svar: "a) Definisjon. b) Sammenligning. c) Forklaring. d) Eksempel." },
        { grad: 3, sp: "Svar med egne ord, og skriv setningen i teksten som viser det: Hvorfor kan tjue ospetrær være ett tre?", linjer: 4, svar: "For eksempel: Stammene har vokst opp fra røttene til det samme gamle treet. «Osp formerer seg ofte med *rotskudd*, altså nye stammer som vokser opp fra røttene til et gammelt tre.»" },
        { grad: 4, sp: "Yusuf satte en vifte på laveste trinn foran ti ospeblader og ti bjørkeblader. Etter ti sekunder rørte 9 ospeblader og 3 bjørkeblader på seg. Lag en tabell eller et søylediagram, og skriv to setninger om hva tallene viser, og hva de *ikke* viser.", linjer: 4, svar: "For eksempel: *Ni av ti ospeblader beveget seg, mot tre av ti bjørkeblader. Forsøket viser at ospeblader rører seg lettere i svak vind, men det viser ikke hvorfor, og ti blader av hvert slag er ikke mange.*" },
        { grad: 4, sp: "Skriv et avsnitt på 60–80 ord om et dyr eller en plante du kan noe om. Bruk minst fire av de fem klossene, og skriv navnet på klossen i margen.", linjer: 7, svar: "Sjekk at temasetningen kommer først, at fagordet blir forklart, og at du ikke har med *Jeg synes*." },
        { grad: 5, sp: "Zofia avslutter med et språklig bilde. Forklar hvordan bildet passer til fakta i avsnittet. Hvordan kan det også sies å passe til en skole?", linjer: 5, svar: "For eksempel: Stammene ser ut som enkeltstående trær, men er forbundet gjennom røttene. På en skole kan alle se ut som om de står hver for seg, men de hører sammen og påvirker hverandre på måter som ikke synes." }] },
    { navn: "Seks spørsmål på tavla", km: "KM14169 KM14181", inn: [
      `Torsdag 13. mai satt de seks rundt bordet. Døra var lukket. Alt var ferdig til 17. mai-nummeret, bortsett fra et tomt felt på side sju.

«Vi intervjuer Ingen», sa Inga.

«Hvordan intervjuer man en som ikke er her?» sa Yusuf.

«Vi trykker spørsmålene. Så får vi se om noen svarer.»

### Åpent eller lukket?

Et **lukket spørsmål** kan besvares med ett ord. Et **åpent spørsmål** får folk til å fortelle. Du trenger begge slag, men til ulike ting: lukkede for å sjekke fakta, åpne for å få vite noe du ikke visste at du skulle spørre om.`,
      { tab: [["Lukket", "Åpent"], ["Liker du å skrive?", "Hvorfor skriver du?"], ["Var du redd?", "Hva tenkte du da du hørte lyden?"], ["Er det gøy å være vaktmester?", "Fortell om en dag da alt gikk galt."]], t: "Hvilke svar tror du kommer?" },
      { regel: `- **Forbered deg:** Finn ut det du kan på forhånd. Da kan du spørre om resten.
- **Begynn med noe lett**, og ta de vanskelige spørsmålene når dere er blitt litt kjent.
- **Lytt til svaret** i stedet for å tenke på neste spørsmål. Det beste oppfølgingsspørsmålet er ofte bare: *Hvordan da?*
- **Tål stillhet.** Tell til fem inni deg. Mange sier det viktigste etter pausen.
- **La den andre lese sitatene sine** før de kommer på trykk.`, navn: "Slik intervjuer du" },
      `De skrev forslag på tavla, alle på en gang. Så ble de stående og se på dem, og nå begynte det egentlige arbeidet. Det handlet ikke om å få *sine egne* spørsmål med, men om å gjøre dem til *de beste*.`,
      { f: `<div style="max-width:480px;margin:0 auto;background:#2f4a40;color:#f4f1e4;border:9px solid #8a6238;border-radius:5px;padding:14px 20px;text-align:left;line-height:1.7"><b>SPØRSMÅL TIL INGEN</b><br>1. Hvorfor skriver du?<br>2. Hva så du i går som ingen andre la merke til?<br>3. Hvem ville du ha intervjuet hvis du jobbet hos oss?<br>4. Hvilket ord liker du best?<br>5. Hva skal til for at du skriver videre?<br><s>6. Hva er du redd for?</s></div>`, t: "Tavla etter møtet" },
      ...[0, 4].map(i => ({ f: chat7([["Vilde", "Nummer seks er det beste. Det tar vi først!"], ["Inga", "Jeg vil stryke det."], ["Vilde", "Hvorfor? Det er jo det alle lurer på."], ["Inga", "Akkurat derfor. Hvis hele skolen leser at vi spør hva han er redd for, er det som å lyse på ham med lommelykt."], ["Yusuf", "Så du mener at spørsmålet er greit, men ikke at alle ser det?"], ["Inga", "Ja. Det er noe man spør om når man sitter ved siden av noen."], ["Vilde", "Hm. Okei. Du har rett. Vi stryker det."]], i, i + 4), t: i ? "Fra møtet" : undefined })),
      `Se hva som skjer her. Inga er uenig og gir en **grunn**. Yusuf **sier det tilbake** med egne ord for å sjekke at han har forstått. Og Vilde **skifter mening** høyt, foran alle. Det er kanskje det modigste i hele kapitlet.

Zofia tok svampen og visket ut tavla. Fredag sto fem spørsmål på side sju, og nederst: «Hei, Ingen. Svar på dem du vil. Ta deg god tid.»`,
      { eks: "Reidar svarte «Nei» på spørsmålet *Var det gøy på skolen da du var liten?* Hvordan kan Inga komme videre?", los: ["Spørsmålet var lukket, og svaret ble det også. Det er ikke Reidar sin feil.", "Hun kan stille et åpent spørsmål om det samme: *Hvordan var det?*", "Eller hun kan be om en bestemt dag: *Fortell om en dag du husker.* Det er lettere.", "Hun prøvde det siste. Reidar tenkte seg lenge om. Så fortalte han om en lærer som slo av radioen."] },
      { feil: "Mange stiller to spørsmål på en gang: «Hvorfor begynte du, og var det vanskelig, og hva sa moren din?»", rett: "Da får du svar på det siste, eller på det letteste. Still ett spørsmål, og vent." },
      { gjor: "Intervju en voksen på skolen i ti minutter. Forbered fem åpne spørsmål. Bruk *Hvordan da?* minst to ganger. Skriv etterpå en tekst på 150 ord med overskrift, ingress og minst tre sitater, og la den du intervjuet, lese gjennom før noen andre får se den.", navn: "Intervjuet" }],
      oppg: [
        { grad: 1, sp: "Åpent eller lukket? a) Hvor gammel er du? b) Hva gjør du når du er sint? c) Liker du fisk? d) Hvordan lærte du å sy?", svar: "a) Lukket. b) Åpent. c) Lukket. d) Åpent." },
        { grad: 2, sp: "Gjør om til åpne spørsmål: a) *Var det vanskelig å flytte til Norge?* b) *Er du fornøyd med kampen?* c) *Er katten din snill?*", svar: "For eksempel: a) Hvordan var den første uka i Norge? b) Hva tenker du om kampen? c) Fortell om noe katten din har gjort." },
        { grad: 3, sp: "Hvem i samtalen gjør hva: gir en grunn, sier det tilbake, skifter mening?", svar: "Inga gir en grunn. Yusuf sier det tilbake. Vilde skifter mening." },
        { grad: 4, sp: "Skriv tre oppfølgingsspørsmål til dette svaret: *«Den sommeren sov jeg i båten hver natt. Hjemme var det ikke plass, sa de.»*", linjer: 2, svar: "For eksempel: *Hvordan var det å sove i båten? Du sier «sa de». Hvordan så du på det selv? Hva hørte du om natta?*" },
        { grad: 5, sp: "Var det riktig å stryke spørsmål 6? Grunngi det du mener, og ta med det beste argumentet på den andre siden.", linjer: 4, svar: "For eksempel: *Ja, for den som har valgt å være anonym, skal slippe å bli presset foran alle. På den andre siden kan et slikt spørsmål vise at noen bryr seg. Derfor kunne de heller ha spurt på en måte bare Ingen så.*" }] }],
  sam: ["**Reklame** bruker pris og tid, flokk, eksperter og følelser. Se etter *opptil, fra* og *kan*. Reklame skal være merket.", "**Utsnitt** (totalt, halvtotalt, nært, ultranært) og **vinkel** (froske-, fugle- og normalperspektiv) styrer det vi tenker.", "En **instruks** har det du trenger, steg i rekkefølge og verb i imperativ. Se etter *bare, minst* og *unntatt*.", "En **fagtekst** er bygd av definisjoner, forklaringer, sammenligninger, eksempler og fagord. **Temasetningen** står ofte først.", "**Åpne spørsmål** får folk til å fortelle. Lytt, vent og spør: *Hvordan da?*"] };
BOKER["norsk-7"].mer = [...(BOKER["norsk-7"].mer || []), () => [kapittel6]];
}
