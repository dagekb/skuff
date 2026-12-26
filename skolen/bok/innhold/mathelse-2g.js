/* Mat og helse 2, kapittel 7: Grytas oppslag. Mål, koketider, holdbarhet og bytter, registeret over alle 18 oppskriftene og et tomt oppskriftskort.
   Tegnesakene kommer fra BOKER["mathelse-2"].v() i mathelse-2.js */
BOKER["mathelse-2"].mer = [...(BOKER["mathelse-2"].mer || []), () => {
const { S, FA, G, C, P, R, E, TX, TL, strek, flate, rekt, vri, toning, scene, fig, ark, tegn, boble, hus, sky, brygge, bolge, selma, mat, rett, red, M, RT, RE, inni, gryta, lokket, pp, hd, O, kort, kobl, rader, VG, OPP, slump, bilde, rute } = BOKER["mathelse-2"].v();
// Alle kortene: id, hvor de står, tegn (🔥 komfyr, 🔪 kniv eller rivjern, ❄️ kjøles eller fryses)
const KORT = [["dipp", "1A", "🔪"], ["baeris", "1B", "❄️"], ["grot", "2A", "🔥"], ["rakost", "2B", "🔪"], ["pannekaker", "2C", "🔥"], ["agurk", "3A", "🔪"], ["skaal", "3B", ""], ["egg", "3B", "🔥"], ["vann", "3C", "🔪❄️"], ["fat", "4A", "🔪"], ["smor", "4B", ""], ["flatbrod", "4B", "🔥"], ["dadel", "5A", "❄️"], ["spyd", "5A", "🔪"], ["lomper", "5B", "🔪"], ["bananpk", "6A", "🔥"], ["krutonger", "6A", "🔥🔪"], ["suppe", "6B", "🔥🔪"]];
const register = () => ark(1000, 1376, KORT.map(([id, hvor, m], i) => { const y = 6 + i * 76, p = OPP[id]; return R(4, y, 992, 70, i % 2 ? "#fff" : "#f3f8fd", 12, 2) + rute(20, y + 11, 48) + inni(p.bilde(), 84, y + 3, 86, 64) + TX(188, y + 47, p.navn, { s: Math.min(34, 1080 / p.navn.length + 1), a: "start" }) + TX(830, y + 47, m, { s: 32 }) + R(900, y + 13, 80, 44, FA.bla, 22, 2.2) + TX(940, y + 45, hvor, { s: 29, f: "#fff" }); }).join(""), "Liste over de 18 oppskriftene med rute til å krysse av i");
const maalene = () => rader([[RE("teskje", 90), "1 ts", "5 ml, en teskje"], [RE("spiseskje", 96), "1 ss", "15 ml, det samme som 3 ts"], [RE("desilitermal", 96), "1 dl", "100 ml, nesten 7 ss"], [RE("litermal", 96), "1 liter", "10 dl"]], { h: 112, s: 36, vb: 170 });
const tomtkort = () => ark(1000, 1330, R(8, 8, 984, 1314, "#fffdf6", 28, 5) + R(8, 8, 984, 214, "#ffe9e6", 28, 5) + rekt(12, 190, 976, 36, "#fffdf6") + strek("M8 206H992", S, 4) + TX(44, 66, "Dette lager jeg:", { s: 32, a: "start" }) + strek("M290 72H690", "#8d93a8", 3) + TX(44, 126, "Til hvor mange:", { s: 32, a: "start" }) + strek("M290 132H430", "#8d93a8", 3) + TX(450, 126, "Tid:", { s: 32, a: "start" }) + strek("M516 132H690", "#8d93a8", 3) + TX(44, 184, "Kokk:", { s: 32, a: "start" }) + strek("M134 188H690", "#8d93a8", 3) + R(722, 26, 246, 164, "#fff", 16, 3) + TX(845, 118, "tegn retten", { s: 24, f: "#a9b1c4" })
  + TX(44, 264, "Du trenger", { s: 36, a: "start", f: FA.rod }) + [0, 1, 2, 3].map(i => [0, 1].map(j => rute(44 + j * 474, 284 + i * 62, 34) + strek(`M${94 + j * 474} ${318 + i * 62}H${478 + j * 474}`, "#8d93a8", 3)).join("")).join("") + TX(44, 574, "Slik gjør du", { s: 36, a: "start", f: FA.rod }) + [0, 1, 2, 3, 4, 5].map(i => { const x = 40 + (i % 3) * 312, y = 596 + Math.floor(i / 3) * 350; return R(x, y, 296, 220, "#fff", 18, 3) + C(x + 34, y + 34, 22, FA.rod, 2.4) + TX(x + 34, y + 45, i + 1, { s: 30, f: "#fff" }) + strek(`M${x + 6} ${y + 264}H${x + 290}M${x + 6} ${y + 312}H${x + 290}`, "#8d93a8", 3); }).join(""), "Et tomt oppskriftskort med plass til navn, ingredienser og seks steg");
const morgen = () => scene(1000, 500, toning(1000, 360, "#bfe6f7", "#fff3d6") + G(140, 90, .9, sky()) + G(720, 70, .8, sky()) + rekt(0, 250, 1000, 80, "#5fb3d9") + bolge(60, 284, 130) + bolge(700, 290, 150) + rekt(0, 330, 1000, 170, FA.tre) + [380, 440].map(y => strek(`M0 ${y}H1000`, S, 2.4)).join("") + strek("M0 330H1000", S, 3) + G(500, 440, 1.8, gryta(1, { lapp: true })) + G(500, 246, 1.8, lokket(1)) + G(824, 530, 1.4, pp("solfrid", { munn: "ler", v: [-58, -122], h: [38, -80], se: -3 })) + G(182, 470, 1.3, selma({ munn: "smil", v: [-44, -40], h: [54, -86] })), "Gryta står på brygga med lokk på og en lapp på hanken. Solfrid og Selma står ved siden av");
return [
{ navn: "Grytas oppslag", laer: ["**Slå opp** i en tabell.", "Finne en oppskrift som passer deg.", "Skrive **ditt eget kort**."], inn: [
  { f: morgen(), t: "Søndag morgen. Gryta er vasket, og lokket er på plass. **Hva tror du det står på lappen?**", stor: true },
  "«Hva gjør vi med alle kortene?» sier Leo.\n\n«Vi lager bok», sier Mira.\n\nDet er boka du holder i. Her bakerst står det en kokk lurer på midt i matlagingen. Slå opp når du trenger det!"
], del: [
  { navn: "Slå opp", oppg: [
    O(1, "Hvor mange desiliter er en liter? Se på figuren.", "", "10 dl.", { linjer: 1 }),
    O(2, "Mira vil ha hardkokt egg. Hvor mange minutter skal egget koke? Slå opp.", "", "10 minutter.", { linjer: 1 }),
    O(3, "Suppa ble laget på mandag. Nå er det søndag. Er resten fortsatt trygg å spise? Slå opp.", "", "Nei. Rester holder seg i to til fire dager. Søndag er seks dager etter mandag.", { linjer: 1 }),
    O(4, "Nils tåler ikke melk. Hvilke bytter må Leo gjøre i den oransje dippen?", "", "Rømma må byttes med rømme av havre eller soya. De må også lese på ketchupen og karrien.", { linjer: 1 })
  ], inn: [
    "### Målene",
    { f: maalene(), t: "Mål med **strøket** mål: helt fullt og flatt på toppen.", stor: true },
    { tab: [["Dette skal koke", "Så lenge"], ["Egg, mykt", "6 minutter"], ["Egg, hardt", "10 minutter"], ["Havregrøt", "ca. 5 minutter"], ["Pasta", "ca. 10 minutter, se på pakken"], ["Ris (1 dl ris, 2 dl vann)", "ca. 20 minutter"], ["Brokkoli i buketter", "ca. 4 minutter"], ["Gulrot i skiver", "ca. 8 minutter"], ["Poteter, hele", "ca. 20 minutter"]], t: "**Koketider.** Start klokka når vannet koker. Stikk med en gaffel for å kjenne etter." },
    { tab: [["Maten", "Slik holder den seg"], ["Middagsrester", "2–4 dager i kjøleskapet"], ["Mat på bordet", "høyst 2 timer"], ["Fruktvann", "samme dag"], ["Agurksalat", "2 dager i kjøleskapet"], ["Rått kjøtt og rå fisk", "se på datoen på pakken"], ["Brød og bær", "lenge i fryseren"]], t: "**Hvor lenge holder maten seg?** Er du i tvil, spør en voksen." },
    { tab: [["Tåler du ikke …", "Bruk heller"], ["melk eller rømme", "det samme av havre eller soya"], ["ost og kremost", "hummus"], ["egg i pannekaker", "lag smoothie eller flatbrød i stedet"], ["gluten i havregryn", "havregryn merket «glutenfri»"], ["gluten i brød og lomper", "brød og lomper merket «glutenfri»"]], t: "**Bytteliste.** Er noen allergiske, må en voksen lese på pakken **hver gang**." },
    { regel: "- Kniv, rivjern, komfyr og varmt vann: alltid **sammen med en voksen**.\n- **Brent deg?** Skyll med lunkent vann med en gang, i inntil 20 minutter. Rop på en voksen.\n- **Kuttet deg?** Trykk med noe rent, og hold hånda høyt. Rop på en voksen.\n- Er det alvorlig: Ring **113**.", navn: "Kokkens sikkerhetskort" }
  ] },
  { navn: "Kokeboka og ditt kort", oppg: [
    O(1, "Hvilken oppskrift likte du best? Tegn den, og skriv navnet.", tegn(330), "", { svar: "Det er du som bestemmer." }),
    O(2, "Finn en oppskrift der du **ikke** trenger komfyr, kniv eller kjøleskap. Se i lista.", "", "Frokostskål i fire lag eller smør du rister selv.", { linjer: 1 }),
    O(3, "Du skal ha gjester om en halv time. Ingen voksne kan stå ved komfyren. Hva kan dere lage? Skriv to retter.", "", "For eksempel råkost, oransje dipp, fruktspyd, lomperull eller frokostskål. Bær-is tar for lang tid.", { linjer: 2 }),
    O(4, "Lag en meny til en fest med tre ting fra boka: noe å spise, noe søtt og noe å drikke.", "", "For eksempel havnesuppa, dadelkuler og fruktvann.", { linjer: 3 }),
    O(5, "Hvem i nærheten av deg skulle ha fått en gryte på trappa? Hva ville du ha skrevet på lappen?", "", "For eksempel: «Kom på suppe på lørdag!» til en nabo som bor alene.", { linjer: 2 })
  ], inn: [
    { f: register(), t: "**Kryss av når du har laget retten.** 🔥 komfyr · 🔪 kniv eller rivjern · ❄️ må stå kaldt. Tallet til høyre viser hvor kortet står i boka.", stor: true },
    "### Det siste kortet\n\nSolfrid legger noe oppi gryta og setter på lokket. Så skriver hun en ny lapp og binder den fast.\n\n«Hvem skal få den nå?» sier Una.\n\nSolfrid peker. Hun peker rett ut av boka.\n\n**Fyll meg. Send meg videre.**\n\nHer er kortet hun la i gryta. Det er tomt, for det er **ditt**. Lag noe godt sammen med en voksen, og skriv det ned slik at noen andre kan lage det samme.",
    { f: tomtkort(), t: "**Ditt kort.** Tegn stegene, og skriv få ord. Så gir du det til noen!", stor: true }
  ] }
], sam: ["**Slå opp** når du lurer. Det gjør kokker hele tida.", "En god oppskrift har **navn, mengder, utstyr** og **steg**.", "Mat smaker best når noen spiser den **sammen med deg**."] }
];
}];
