/* Kunst og håndverk 4, kapittel 7 (å slå opp i). Rammen, målene og sporene står øverst i kunst-4.js. Bildelista må ha med alle verkene i boka, også dem i oppgavene fra fag/. */
BOKER["kunst-4"].mer = [...(BOKER["kunst-4"].mer || []), () => {
const X = BOKER["kunst-4"].v(), { G, P, R, C, E, S, TX, TL, sl, fl, pil, maal, inni, hvit, O, rute, tegnark, felt, vt, sp, T, stegrad, verk, ark, FA, fig, rd } = X;
/* ---------- Kapittel 7 ---------- */
const KILDER = ["baade_borgund","benin_plate","bolgen","brudeferd","ciwara","danseklassen","dipylonkrater","dragekrukke","edenshaw","fire_aarstider","flodhest","gogh_selv","inkatunika","labille_guiard","macke","marc_tiger","mayaskaal","mihrab","moche","mosaikkgulv","muybridge","regn_shono","rembrandt","rod_fuji","rosekiste","rustning","rutevev","savio_reinokser","soverommet","taj_mahal","tang_hest","thonet"];
const vm = id => F.vaskemerke(id, { b: 84 });
const TING = ["Knaggrekke", "Krukke med lokk", "To pulsvarmere", "Tre kasteposer", "Underlag til gryta", "Grindvevd bånd", "Eske med ranke", "Lommevegg", "Modell av boda", "Tittekasse", "Portrett av en på kaia", "Postkort", "Papptrykk", "Mønsterpapir", "Krukker fra to verdensdeler", "Innsats som passer"];
// Skjøter i tre sett fra siden
const SKJOTER = () => { const b = (x, y, w, h, f = FA.furu) => R(x, y, w, h, f, 0, 3); return hvit(280, G(30, 40, 1, b(0, 0, 130, 30) + b(0, 30, 30, 110, "#e0b679") + sl("M14 6V52", "#7a7f92", 5) + C(14, 6, 5, "#7a7f92", 2)) + TX(95, 230, "spiker", { s: 27 }) + G(270, 40, 1, b(0, 0, 130, 30) + b(0, 30, 30, 110, "#e0b679") + R(9, -2, 11, 58, "#a9733f", 3, 2.4)) + TX(335, 230, "treplugg", { s: 27 }) + G(510, 70, 1, b(0, 26, 180, 30, "#e0b679") + b(70, 0, 34, 56)) + TX(600, 230, "halvt i halvt", { s: 27 }) + G(760, 40, 1, b(0, 0, 90, 150) + [0, 1, 2].map(i => b(90, i * 50, 34, 25) + b(90, i * 50 + 25, 34, 25, "#e0b679")).join("") + b(124, 0, 60, 150, "#e0b679")) + TX(850, 230, "fingerskjøt", { s: 27 }), "Fire måter å sette sammen tre på, sett fra siden: med spiker, med treplugg, halvt i halvt og fingerskjøt, der tenner griper i hverandre"); };
const MAALST = () => hvit(300, [["1:10", 20, 15], ["1:20", 10, 7.5], ["1:50", 4, 3]].map(([t, b, h], i) => { const k = 13, x = [60, 420, 690][i]; return R(x, 230 - h * k, b * k, h * k, "#e3bf8b", 0, 3) + TX(x + b * k / 2, 268, t, { s: 28 }) + TX(x + b * k / 2, 230 - h * k - 14, String(b).replace(".", ",") + " cm", { s: 25, f: FA.maal }); }).join("") + TL(800, 120, "Samme bod,\n200 cm bred.", { s: 26, a: "start" }), "Boda tegnet i tre målestokker. I 1:10 er den 20 centimeter bred, i 1:20 er den 10, og i 1:50 er den 4");
return [
{ navn: "Å slå opp i", laer: ["å finne riktig verktøy, sting og skjøt når du trenger dem", "å bruke ord som passer når du snakker om bilder"],
  inn: ["Disse sidene skal ligge oppslått på bordet. De skal få flekker. Ingen kan alt dette utenat: Ellef har en lapp om treplugger på innsiden av skapdøra."],
  del: [
  { navn: "Verktøy og måter å feste på", km: "KM13524 KM13526", antall: 0, inn: [
    "### Verktøy, og det du må huske",
    { rad: [{ f: vt("ryggsag"), t: "**Sag:** spenn fast, start rolig" }, { f: vt("tvinge"), t: "**Tvinge:** en trebit imellom, så det ikke blir merker" }, { f: vt("vinkel"), t: "**Vinkelhake:** tett inntil kanten" }, { f: vt("syl"), t: "**Syl:** lite hull før skruen" }] },
    { rad: [{ f: vt("sandpapir"), t: "**Sandpapir:** lavt tall er grovt, høyt er fint" }, { f: vt("stoffsaks"), t: "**Stoffsaks:** bare til stoff" }, { f: vt("strikkepinner"), t: "**Strikkepinner:** store pinner gir store masker" }, { f: vt("valse"), t: "**Valse:** vask den med en gang" }] },
    "### Fire skjøter i tre",
    { f: SKJOTER(), stor: true, t: "Jo større flate det er lim på, og jo mer delene griper i hverandre, jo sterkere blir skjøten." },
    { tab: [["Skal festes", "Bruk", "Husk"], ["tre", "lim og treplugg", "bor hull først, tynt lag lim, tvinge"], ["tre som skal kunne tas fra hverandre", "skrue", "bor et mindre hull først"], ["leire", "riss, slikker, trykk", "like fuktige deler"], ["stoff", "attersting", "rett mot rett, 1 cm sømrom"], ["papp", "lim og limkant", "brett kanten, press i ett minutt"], ["snor til snor", "halvstikk", "to ganger, og stram"]] },
    "### Fire sting",
    { rad: [{ f: T("attersting", 5), t: "**Attersting:** til sømmer som skal holde" }, { f: T("kastesting", 4), t: "**Kastesting:** rundt kanter som rakner" }, { f: T("tungesting", 3), t: "**Tungesting:** kant på ull og filt" }, { f: T("kjedesting", 3), t: "**Kjedesting:** pynt og bokstaver" }] },
    "### Stoppe et hull i en sokk",
    stegrad("stoppe", [[1, "Legg en stein under hullet. Sy små sting rundt."], [2, "Sy tråder side om side over hullet."], [3, "Vev på tvers: over én, under én."]]),
    "### Fire treslag og fem fibre",
    { rad: [{ f: sp("furu"), t: "**Furu:** lett å sage, til møbler og hus" }, { f: sp("bjork"), t: "**Bjørk:** hard og slitesterk, til leker og redskap" }, { f: sp("eik"), t: "**Eik:** svært hard, til båter og tønner" }, { f: sp("osp"), t: "**Osp:** lys og lett, til benker i badstua" }] },
    { tab: [["Fiber", "Kommer fra", "Slik er den"], ["ull", "sau", "varmer, kan toves"], ["bomull", "frøene til en plante", "myk, sterk når den er våt, tørker sent"], ["lin", "stilken på en plante", "glatt og sterk, krøller lett"], ["silke", "silkeormen", "én lang, tynn tråd"], ["polyester", "olje", "sterk, tørker fort"]] },
    "### Vaskemerker\nEt kryss over betyr alltid: **ikke gjør det**.",
    { rad: [{ f: vm("vask30"), t: "Vask på høyst 30 grader" }, { f: vm("handvask"), t: "Vask for hånd" }, { f: vm("ikkevask"), t: "Ikke vask i vann" }, { f: vm("ikkeblek"), t: "Ikke bruk blekemiddel" }] },
    { rad: [{ f: vm("trommellav"), t: "Tørketrommel, lav varme" }, { f: vm("ikketrommel"), t: "Ikke i tørketrommel" }, { f: vm("strykkald"), t: "Stryk på lav varme" }, { f: vm("rens"), t: "Leveres til rens" }] },
    { regel: "- **Si fra** til en voksen med en gang, også når det er lite.\n- **Kutt:** Trykk rent tøy mot såret, og hold det høyt.\n- **Brannsår:** Hold det under lunkent, rennende vann i 20 minutter. Ikke is.\n- Er det alvorlig, ringer dere **113**.", navn: "Hvis noen skader seg" }
  ], oppg: [
    O(1, "Hva bruker du?\na) To trebiter skal limes, og du skal vente til neste dag.\nb) En ullkant skal pyntes og ikke rakne.\nc) Ei hylle skal kunne skrus fra hverandre når du flytter.", "", "a) tvinge b) tungesting c) skruer", { linjer: 3 }),
    O(4, "Se på vaskemerkene i to plagg du har. Tegn dem, og skriv hvilke som er like. Hvorfor kan plaggene ha ulike merker?", tegnark(230, "Merkene"), "De er laget av ulike fibrer. Ull kan tove seg i varmt vann, og farger kan slippe.")
  ] },
  { navn: "Tegning, farger og ord", km: "KM13530 KM13531 KM13532", antall: 0, inn: [
    "### Målestokk",
    { f: MAALST(), stor: true },
    { tab: [["I virkeligheten", "1:10", "1:20", "1:50", "1:100"], ["1 meter", "10 cm", "5 cm", "2 cm", "1 cm"], ["2 meter", "20 cm", "10 cm", "4 cm", "2 cm"], ["6 meter", "60 cm", "30 cm", "12 cm", "6 cm"]] },
    "### Fargesirkelen",
    { f: F.fargesirkel({ deler: 12, navn: true, maks: 400 }), t: "Farger som står rett overfor hverandre, er mest ulike. Legg dem ved siden av hverandre når noe skal synes." },
    "Bland en farge med **litt** av den som står rett overfor, så blir den roligere og mer grå. Bland med hvitt, så blir den lysere. Begynn alltid med den lyse fargen, og ta inn den mørke litt om gangen.",
    { f: F.fargetrapp("blå", { slag: "hvit", n: 7 }), t: "En fargetrapp: litt mer hvitt for hvert trinn. Det er slik du maler fjell som ligger lenger og lenger borte." },
    "### Ord til å snakke om bilder",
    { tab: [["Ord", "Spør deg selv"], ["motiv", "Hva er det bilde av?"], ["forgrunn, mellomgrunn, bakgrunn", "Hva er nær, og hva er langt borte?"], ["overlapping", "Hva dekker hva?"], ["komposisjon", "Hva ser jeg først? Hvor går blikket så?"], ["symmetri", "Er de to sidene like?"], ["kontrast", "Hvor møtes lyst og mørkt?"], ["regel", "Hva gjentar seg, og hvordan?"], ["materiale", "Hva er det laget av, og hvordan synes det?"], ["utsnitt", "Hva er kuttet bort?"]] },
    "### Det jeg har laget\nSett kryss.",
    { f: ark(1000, 8 * 56 + 14, TING.map((t, i) => { const x = i < 8 ? 10 : 500, y = 8 + (i % 8) * 56; return R(x, y + 4, 40, 40, "#fff", 8, 3) + TX(x + 56, y + 35, i + 1 + "  " + t, { s: 28, a: "start" }); }).join(""), "En liste med de seksten tingene til boda og ruter til å krysse av"), stor: true },
    "### Kunst gjennom tidene",
    { f: F.kunsttid({ ider: ["flodhest", "dipylonkrater", "moche", "mihrab", "benin_plate", "rembrandt", "bolgen", "danseklassen", "soverommet", "savio_reinokser"], maks: 520 }), t: "Ti verk fra boka, fra det eldste til det nyeste." },
    "### Bildene i boka\nDisse verkene finnes på ordentlig. Mange av dem kan du se på et museum.",
    { f: `<div style="font-size:.84em">` + F.kunstkilder(KILDER) + `</div>`, stor: true }
  ], oppg: [
    O(2, "Hvor langt er det på arket?\na) 3 meter i 1:10\nb) 3 meter i 1:50\nc) 3 meter i 1:100", "", "a) 30 cm b) 6 cm c) 3 cm", { linjer: 3 }),
    O(5, "Velg et verk på tidslinja. Skriv tre setninger om det med minst **tre** av ordene i tabellen, uten å si hva det heter. La en venn finne det.", "", "Kjennetegn: Ordene er brukt riktig, og vennen finner verket.", { linjer: 4 })
  ] }
  ],
  sam: ["Slå opp når du lurer. Det gjør alle som lager ting.", "Se først. Lag så. Gi det videre."]
}]; }];
