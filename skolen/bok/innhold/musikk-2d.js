/* Musikk 2, kapittel 4: sanger, sangleker og danser (desember og januar). Rammen og tegnesakene står i musikk-2.js.
   Spor 4: Asta på Solgløtt kjenner igjen melodien og venter på noe. Spor 5: klokkemerket henger i Strandgata, og to vinduer ser rett på hverandre.
   Dansetrinnene til «Pål sine høner» er laget til Skolen, og det skal stå der. */
BOKER["musikk-2"].mer = [...(BOKER["musikk-2"].mer || []), () => {
const { S, P, C, E, R, G, TX, TL, EM, FA, DP, strek, flate, rekt, renn, pp, himmel, havvindu, notene, note8, klokkemerke, sporkort, O, kort, kobl, rader, boksene, VG, ring, sang, visa, scene, boble, bilde, ark, rute, sky, gran, tre, lem } = BOKER["musikk-2"].v();
const dansen = (id, tekst, t, o = {}) => ({ les: F.SANGER[id].t, av: F.SANGER[id].o.replace(/\.$/, ""), f: sang(id, { b: 660, ...o }), t, tekst });
const haanda = () => { const f = [["M452 330L330 236", 62, 334, 240, "tommeltott", 284, 214, "end"], ["M452 270L402 122", 54, 404, 128, "slikkepott", 362, 96, "end"], ["M492 262L484 78", 56, 484, 84, "langemann", 484, 32, "middle"], ["M534 266L564 108", 54, 563, 114, "gullebrann", 604, 92, "start"], ["M572 290L642 174", 46, 639, 179, "lille Per Spellemann", 678, 166, "start"]];
  const hud = "#f0c39a", palme = "M432 262Q500 236 582 270Q600 330 566 400H448Q424 340 432 262Z"; return ark(1000, 396, f.map(k => strek(k[0], S, k[1] + 6)).join("") + `<path d="${palme}" fill="${hud}" stroke="${S}" stroke-width="6"/>` + f.map(k => strek(k[0], hud, k[1])).join("") + flate(palme, hud) + strek("M462 322Q500 296 556 306M470 352Q512 330 560 340", "#c98f63", 3.4) + f.map(k => C(k[2] - 9, k[3] - 4, 3.6, S, 0) + C(k[2] + 9, k[3] - 4, 3.6, S, 0) + strek(`M${k[2] - 9} ${k[3] + 8}q9 10 18 0`, S, 3) + TX(k[5], k[6], k[4], { s: 31, a: k[7] })).join(""), "Ei åpen hånd der hver finger har et navn og et lite ansikt"); };
const pp2 = k => () => G(0, -4, 1, DP(k, 130)());
const mellom = ([noter, ordene], x) => [noter, x, ordene];
const stol = (x, y, s, f) => G(x, y, s, R(-70, -150, 140, 130, f, 26, 3) + R(-84, -70, 34, 62, f, 12, 3) + R(50, -70, 34, 62, f, 12, 3) + R(-60, -52, 120, 40, f, 10, 3) + strek("M-60 -8V6M60 -8V6", S, 8));
const solgloett = () => scene(1000, 580, [
  rekt(0, 0, 1000, 580, "#f7ead7"), rekt(0, 440, 1000, 140, "#c9a27a"), strek("M0 440H1000", S, 2.4),
  havvindu(70, 50, 300, 230, { ute: "#6d7fb5", vann: "#3f5f8f", sno: true }),
  G(850, 450, 2.1, gran()), ...[[850, 214, "#ffd23f"], [826, 292, "#d8432a"], [876, 300, "#2f6fd0"], [796, 384, "#ffd23f"], [846, 372, "#d8432a"], [902, 392, "#ff8fb3"]].map(([x, y, f]) => C(x, y, 11, f, 2.4)),
  R(440, 60, 250, 70, "#fff", 10, 3), TX(565, 106, "Solgløtt", { s: 40 }),
  stol(250, 520, 1.35, "#5b8f7a"), G(250, 520, 1.45, pp("asta", { sitt: true, munn: "smil", v: [-34, -46], h: [36, -46] })),
  G(445, 560, 1.4, pp("omar", { munn: "o", v: [-44, -62], h: [44, -62] })), G(560, 550, 1.45, pp("mira", { munn: "ler", v: [-40, -50], h: [40, -50] })),
  G(670, 552, 1.45, pp("una", { munn: "ler", v: [-36, -50], h: [40, -110] })), G(770, 566, .95, pp("selma", { munn: "o", v: [-46, -40], h: [46, -110] })),
  G(950, 560, 1.45, pp("leo", { munn: "ler", v: [-44, -100], h: [34, -50] }))
].join(""), "2B er på omsorgssenteret Solgløtt. Asta sitter i en stol, og det står et juletre i hjørnet. Ute snør det, og på brygga utenfor vinduet sitter en mann og plystrer to toner, først en lys og så en mørk");
const lytter = () => scene(1000, 400, [
  rekt(0, 0, 1000, 400, "#f3e3cc"), rekt(0, 330, 1000, 70, "#c9a27a"),
  stol(690, 400, 1.7, "#5b8f7a"), G(690, 400, 1.75, pp("asta", { sitt: true, munn: "rolig", oye: "lukket", v: [-32, -46], h: [36, -128] })),
  G(260, 392, 1.75, pp("omar", { munn: "o", v: [-44, -62], h: [44, -62] })),
  ...[["E", 380, 170], ["G", 430, 110], ["E", 480, 170], ["G", 530, 110]].map(([t, x, y]) => C(x, y, 20, { E: "#f2c200", G: "#1b7f3b" }[t], 2.6) + strek(`M${x + 18} ${y}v-62`, S, 5))
].join(""), "Omar nynner. Asta sitter i stolen med lukkede øyne og holder hånda bak øret");
const enebaer = () => scene(1000, 430, [
  himmel(1000, 300, "#cfe3f4", "#f2f7fc"), rekt(0, 220, 1000, 210, "#f7fbff"), strek("M0 220Q250 200 500 220T1000 216", "#9fb6cc", 2.4),
  G(90, 262, 1, gran()), G(910, 264, 1.1, gran()), ...[...Array(26)].map((_, i) => C((i * 137) % 1000, (i * 89) % 200 + 10, 4, "#fff", 1)),
  G(500, 250, 1, P("M-60 60Q-80 0 -40 -30Q-30 -70 0 -76Q34 -70 44 -30Q80 0 62 60Z", "#3f7f4f", 3) + [[-30, 0], [10, -30], [34, 10], [-10, 30], [20, 40]].map(([x, y]) => C(x, y, 7, "#3f4e80", 2)).join("")),
  ring(["linh", "nils", "una", "omar", "leo", "mira", "maja"], { x: 500, y: 330, a: 330, b: 80, s: 1.05 })
].join(""), "Sju barn går i ring rundt en busk i snøen. Omar er med i rullestolen");
const bru = () => scene(1000, 420, [
  himmel(1000, 300, "#cfe3f4", "#f2f7fc"), rekt(0, 270, 1000, 150, "#f7fbff"), strek("M0 270H1000", "#9fb6cc", 2.4),
  G(330, 400, 1.7, pp("una", { munn: "ler", v: [30, -138], h: [56, -138] })), G(570, 400, 1.7, pp("leo", { munn: "ler", v: [-56, -138], h: [-30, -138] })),
  G(450, 408, 1.15, pp("mira", { munn: "ler", v: [-40, -60], h: [40, -60] })), G(140, 404, 1.25, pp("omar", { munn: "ler", v: [-44, -62], h: [44, -62] })), G(760, 408, 1.25, pp("linh", { munn: "ler", v: [-40, -60], h: [40, -60] })), G(890, 408, 1.25, pp("nils", { munn: "o", v: [-40, -60], h: [40, -60] }))
].join(""), "Una og Leo holder hendene høyt og lager ei bru. Mira går under, og Omar venter på tur");
const klappemonster = () => ark(1000, 220, [["👏", "egne\nhender"], ["✋", "høyre\nmot høyre"], ["👏", "egne\nhender"], ["🤚", "venstre\nmot venstre"]].map(([e, t], i) => { const x = 125 + i * 250; return R(x - 118, 6, 236, 208, i % 2 ? "#fff1cf" : "#dceafa", 16, 2.4) + C(x - 90, 34, 18, "#fff", 2.4) + TX(x - 90, 43, i + 1, { s: 25 }) + TX(x, 104, e, { s: 70 }) + TL(x, 156, t, { s: 28, lh: 32 }); }).join(""), "Klappemønster: egne hender, høyre mot høyre, egne hender, venstre mot venstre");
const trinnkart = () => ark(1000, 330, [
  ...[0, 1].map(k => { const cx = 250 + k * 500; return C(cx, 160, 112, "#fbfdff", 2.4) + [...Array(8)].map((_, i) => { const v = (k ? -1 : 1) * i * Math.PI / 4 - Math.PI / 2, x = cx + Math.cos(v) * 112, y = 160 + Math.sin(v) * 112; return C(x, y, 24, k ? "#ffd9c7" : "#cfe3fb", 2.6) + TX(x, y + 10, i + 1, { s: 28 }); }).join("") + TL(cx, k ? 136 : 152, k ? "snu, og gå\n8 steg\ntilbake" : "gå 8 steg\nrundt", { s: 27, lh: 34 }); })
].join(""), "To ringer med åtte nummererte steg. I den ene går stegene den ene veien, i den andre tilbake");
const strandgata = () => { const vegg = (f, m) => m ? `translate(1000 0) scale(-1 1)` : "";
  const hus = (f, tak, side) => rekt(0, 110, 330, 330, f) + P("M-10 116H330V60H60Z", tak, 3) + P("M330 60L420 130V400L330 440Z", side, 3) + strek("M330 60V440", S, 3) + P("M352 176L402 200V286L352 280Z", "#ffe08a", 3) + strek("M377 188V283M352 228L402 243", S, 2.6);
  return scene(1000, 520, [
  himmel(1000, 400, "#e3e8f3", "#f7ead7"), rekt(420, 300, 160, 100, "#5f8fb3"), strek("M420 300H580", S, 2), rekt(0, 400, 1000, 120, "#eef3f8"), P("M420 400H580L670 440L760 520H240L330 440Z", "#d5dee8", 0),
  hus("#d98b6a", "#7a3b2e", "#c27756"), `<g transform="${vegg(0, 1)}">${hus("#8fb0c9", "#3f4e80", "#7698b2")}</g>`,
  R(60, 280, 100, 160, "#4a6a4f", 4, 3), C(144, 366, 6, FA.mess, 2), R(200, 290, 100, 90, "#cfe3f4", 4, 3), R(840, 290, 100, 150, "#5b3b24", 4, 3), R(700, 290, 100, 90, "#cfe3f4", 4, 3),
  strek("M110 160V176M210 160V176", S, 4), R(50, 176, 240, 82, "#f3e3cc", 8, 3), G(92, 217, 1.05, klokkemerke(28)), TX(206, 230, "L I E", { s: 38, f: "#a58d6d" }),
  strek("M410 236H590", "#c0341d", 5, 'stroke-dasharray="4 14"'),
  G(420, 510, 1.1, pp("una", { munn: "o", v: [-36, -50], h: [44, -130] })), G(520, 514, 1.1, pp("omar", { munn: "o", v: [-44, -62], h: [44, -62] })), G(610, 512, 1.1, pp("leo", { munn: "o", v: [-56, -126], h: [34, -50] })), G(320, 512, 1.1, pp("mira", { munn: "o", v: [-60, -126], h: [34, -50] })), G(716, 514, .72, pp("selma", { munn: "o", v: [-46, -40], h: [46, -110] }))
].join(""), "Strandgata i snø. Mellom to hus er det et smalt smug. Oppe i smuget er det ett vindu i hvert hus, og de ser rett på hverandre. Over ei dør henger et gammelt skilt med ei klokke og noen bokstaver"); };
return [
{ navn: "Syng, lek og dans", f: solgloett(), laer: ["synge sanger til jul, bursdag, natt og hverdag", "leke sangleker og si regler i takt", "danse med steg, hopp, snurr og klapp"],
  inn: ["I desember skal 2B synge på Solgløtt. Der bor det gamle folk som trenger litt hjelp. Mange av dem kan flere sanger enn Tiril.\n\n«Umulig», sier Tiril. Etter fem minutter må hun gi seg."],
del: [
{ navn: "En sang til hver dag", ferd: ["mu2-sanger"], km: "KM13712", antall: [0, 0, 0, 0, 0],
  inn: ["Det finnes sanger for nesten alt. Noen vekker oss, og noen får oss til å sove. Noen hører til fest, og noen hører til arbeid. Før i tida sang folk når de rodde, vasket og passet dyr. Da gikk jobben lettere.\n\nMange av sangene er så gamle at **ingen vet hvem som laget dem**. Folk lærte dem av hverandre. En mor sang for barnet sitt, og barnet ble stort og sang for sitt. Slike sanger kaller vi **folkeviser**.",
    { f: ark(1000, 190, [["☀️", "våkne"], ["🧹", "rydde"], ["🎂", "feire"], ["🌙", "sove"]].map(([e, t], i) => { const x = 125 + i * 250; return R(x - 116, 6, 232, 178, ["#fff3c4", "#e6f3e6", "#fde3ec", "#dfe6f8"][i], 14, 2.4) + TX(x, 100, e, { s: 74 }) + TX(x, 162, t, { s: 32 }); }).join(""), "Fire ruter: våkne, rydde, feire og sove"), t: "Kan du en sang til hver rute?" },
    "På Solgløtt begynner 2B med denne. Teksten er over 160 år gammel. Damene på første rad synger med på hvert ord.",
    { gjor: "**Slik gjør dere:** Dette er en rolig sang. Pust inn før hver linje. Syng svakt i vers 2, og prøv å holde den siste tonen til den er helt borte.", navn: "Syng rolig" },
    visa("saa_glad", { b: 660, t: "Visa har mange flere vers. Dette er de to første." }),
    "Etterpå skal alle danse rundt juletreet. De som ikke kan gå, klapper takten.",
    ...visa("naa_er_det_jul", { b: 720, delt: "Når dere synger «Nei, det er ikke sant», snur rekka.", t: "Tell én, to, tre. Det går fort!" }),
    { gjor: "**Slik gjør dere:** Hold hverandre i hendene i en lang rekke. Den første leder rekka rundt treet, gjennom rommet og kanskje ut i gangen. Snu og gå andre veien på «Nei, det er ikke sant».", navn: "Rekka går" },
    { snakk: "Ikke alle feirer jul. Noen feirer id, noen feirer nyttår om våren, og noen har helt andre dager. Hvilke sanger hører til de store dagene hos deg?" },
    "Omar triller bort til vinduet for å hvile armene. Der sitter Asta. Hun har rosa genser og sier nesten ingenting. Omar nynner det som sitter fast i hodet hans: spilledåsens melodi.",
    { f: lytter(), t: "Omar nynner helt til den lange tonen. Så stopper han." },
    { les: "Asta venter", av: "Les selv", dikt: true, tekst: "Asta lukker øynene.\nHun holder hånda bak øret.\nOmar er stille.\nAsta er stille.\nHun venter. Og venter.\nSå åpner hun øynene.\nHun ser ut av vinduet.\nHun ser litt trist ut." },
    "«Asta har mistet mange av ordene sine», sier pleieren. «Men sangene har hun ennå. Hun flyttet hit i august, fra et hus med et helt loft fullt av ting.»\n\n«Hva ventet hun på?» spør Omar. Det vet ikke pleieren.",
    "Klokka tre har Asta bursdag! Hun blir 83 år. Selma får ansvaret for ropene.",
    ...visa("hurra_for_deg", { b: 720, delt: "Alle gjør det sangen sier: marsjere, bukke, nikke, neie og snu seg.", t: "Tell én, to, tre." }),
    { gjor: "**Slik gjør dere:** Stå i ring rundt den som har bursdag. I vers 1 gjør alle bevegelsene. Gå på stedet når dere «marsjerer». I vers 2 velger bursdagsbarnet en å danse med. Den som sitter, kan danse med armene.", navn: "Bursdagsringen" },
    "Så blir det kaker. Og ingen kan spise pepperkaker uten bakeren.",
    visa("bakeren", { b: 660, t: "Sangen gynger. Kjenn to tunge slag i hver takt." }),
    { gjor: "**Slik gjør dere:** Vis det bakeren gjør: rull kringler, vis store og små med hendene, og dryss sukker. Vis på siste linje om dere har penger eller ikke.", navn: "Bak med" },
    "Når det blir mørkt, synger alle en **vuggevise**. Det er en rolig sang for den som skal sove. Denne er til en sliten hest.",
    ...visa("fola_blakken", { b: 640, delt: "Syng svakt og sakte. «Dryg» betyr lang og tung. «Selegnag» er sår etter seletøyet. «Tråve» er å trave.", t: "To slag i hver takt. Vugg fra side til side." }),
    { feil: "Jeg kan ikke synge.", rett: "Nesten alle kan lære det. Stemmen er noe vi øver på, som å sykle. Begynn med en sang med få toner, og syng sammen med noen." }],
  oppg: [
    O(1, "Når passer sangen? Trekk strek.", kobl([["Hurra for deg", [() => TX(0, 22, "🎄", { s: 64 })]], ["Nå er det jul igjen", [() => TX(0, 22, "🌙", { s: 64 })]], ["Fola, fola Blakken", [() => TX(0, 22, "🎂", { s: 64 })]]], [0, 1, 2], { h: 92, bs: 1 }), "Hurra for deg: bursdag. Nå er det jul igjen: jul. Fola, fola Blakken: om kvelden, når noen skal sove."),
    O(2, "Hvilke ord mangler? Syng, og skriv ordene.\n\na) Det bor en baker i Østre …\n\nb) Han baker store, han baker …\n\nc) Han baker noen med … på", "", "a) Aker. b) små. c) sukker.", { linjer: 3 }),
    O(3, "Ett ord er feil i hver linje. Sett strek over det, og skriv det riktige.", rader([["🎄", "Og julen varer helt til høst!"], ["🐴", "Nå er Blakken ung og trett."], ["🎂", "Hurra for deg som mister ditt år!"]], { h: 108, s: 30, bs: .9, alt: "Tre linjer fra sanger med et ord som er feil" }), "Høst skal være påske. Ung skal være god. Mister skal være fyller."),
    O(4, "Spør noen hjemme: Hvilken sang husker du fra du var liten? Hvilket språk er den på? Hvem lærte deg den?", "", "", { linjer: 2 }),
    O(5, "Lag et nytt vers til «Det bor en baker». Kanskje det bor en pilot, en fisker eller ei heks der? Pass på at det får plass til like mange stavelser.", "", "For eksempel: «Det bor ei heks i en gammel støvel, hun koker suppe med salt og grøvel.» Grøvel finnes ikke, og det er lov.", { linjer: 2 })] },
{ navn: "Ringleker og regler", ferd: ["mu2-sangleker"], km: "KM13712", antall: [0, 0, 1, 0, 0],
  inn: ["I januar er skolegården full av snø. Tiril har glemt pipa si. I stedet begynner hun å synge og går i ring rundt en busk. Hun er helt alene i ringen. Det varer ikke lenge.",
    { f: enebaer(), t: "I en ringlek er det plass til alle." },
    "En **sanglek** er en lek med en sang i. Sangen sier hva vi skal gjøre, og når vi skal gjøre det. Mange sangleker er flere hundre år gamle. Barn i mange land leker nesten de samme lekene, for leker følger med folk som reiser.",
    { snakk: "Hvilke leker med sang kan du? Hvem lærte deg dem? Kan noen av dere en lek på et annet språk?" },
    ...mellom(visa("enebaerbusk", { b: 660, delt: "Syng verset om enebærbusken én gang mellom hver dag.", t: "To slag i hver takt. Ett steg på hvert slag." }), { gjor: "**Slik gjør dere:** Hold hender og gå i ring på verset om enebærbusken. Slipp så hendene, og vis det dere synger om: vaske, skylle, henge opp, rulle, stryke. På søndagen går dere to og to. Der det står «…», synger dere linja ferdig som i vers 2.\n\nKan ikke alle gå? Da kan ringen stå stille og alle bruke armene.", navn: "Ei uke i ringen" }),
    ...visa("bro_bro_brille", { b: 720, delt: "Teksten er gammel og litt rar. Ingen vet helt sikkert hva «brille» betyr her.", t: "To slag i hver takt." }), { f: bru(), t: "Hvem blir fanget?" },
    { gjor: "**Slik gjør dere:**\n\n1. To barn holder hender og løfter armene. De er brua. De blir enige om hvert sitt hemmelige ord, for eksempel «gull» og «sølv».\n2. De andre går under brua mens alle synger.\n3. På «gryta» senker brua armene og fanger en.\n4. Den som er fanget, hvisker «gull» eller «sølv» og stiller seg bak den som eier ordet.\n5. Når alle er fanget, er det dragkamp mellom gull og sølv.", navn: "Over brua" },
    { eks: "Hvordan leker vi «Nå går en, nå går to»?", los: ["Gå rundt i ring og syng.", "På «Pass nå på!» stopper dere og klapper to ganger.", "På den siste linja fryser alle. Bli en statue av den dere synger om.", "Et nytt barn velger hvem sangen skal handle om: bakeren, piloten, brannfolk, en robot … Hva med en musikklærer?"], navn: "Steg for steg" },
    visa("naa_gaar_en", { b: 860, t: "På «Pass nå på!» stopper alle og klapper to ganger." }),
    "En **regle** er ord med fast rytme. Vi sier den i kor. Denne regla har voksne kilt inn i små hender i over hundre år.",
    { ...visa("fingrene", { noter: false }), f: haanda(), t: "Hver finger har sitt navn." },
    { gjor: "Ta på én finger for hver linje, fra tommelen til lillefingeren. Kil i håndflata når dere kommer til Per Spellemann. Omtrent slik går rytmen: **ti-ti ta**.", navn: "Slik gjør dere" },
    "Noen regler er til å klappe til. De heter **klappeleker**.",
    { ...visa("pannekaker", { noter: false }), f: klappemonster(), t: "Fire klapp. Så begynner dere på nytt." },
    { gjor: "**Slik gjør dere:** Stå to og to. Klapp mønsteret om igjen og om igjen, ett klapp på hvert slag. På «en, to, tre …» klapper dere begge hendene mot hverandre på hvert tall. Frys på «sju»!\n\nBegynn så sakte at det er kjedelig. Så litt fortere.", navn: "Pannekakeklapp" },
    { tenk: "Klappemønsteret har fire klapp. Hva er klapp nummer 6?", svar: "Høyre mot høyre. Etter fire klapp begynner vi på nytt, så nummer 5 er som nummer 1, og nummer 6 er som nummer 2." }],
  oppg: [
    O(1, "Hvilken lek er det? Trekk strek.", kobl([["Vi går under ei bru.", "Nå går en, nå går to"], ["Vi vasker og stryker tøy.", "Bro, bro, brille"], ["Vi blir til statuer.", "Så går vi rundt\nom en enebærbusk"]], [0, 1, 2], { h: 88, vb: 400, vb2: 380 }), "Bru: Bro, bro, brille. Tøy: Så går vi rundt om en enebærbusk. Statuer: Nå går en, nå går to."),
    O(2, "Slik leker vi «Nå går en, nå går to». Hva kommer først? Skriv 1, 2 og 3.", kort([[pp2("frys"), "Alle er statuer."], [pp2("klapp"), "Klapp to ganger."], [pp2("steg"), "Gå rundt i ring."]], { rute: true, h: 270, s: 27 }), "Gå rundt i ring: 1. Klapp to ganger: 2. Alle er statuer: 3."),
    O(4, "Fire barn står i ring: **Una, Leo, Mira, Omar**. Una peker rundt i ringen, ett barn på hvert ord: «En, to, tre, fire, fem, seks, sju!» Hun begynner på seg selv. Hvem får «sju»?", "", "Mira. Una får 1 og 5, Leo får 2 og 6, og Mira får 3 og 7.", { linjer: 1 }),
    O(5, "Lag en egen sanglek. Velg en sang dere kan. Hva gjør dere når sangen begynner? Hva gjør dere når den stopper? Tegn eller skriv reglene, og lær den bort.", F.folk.tegn(260), "", { fri: true })] },
{ navn: "Steg, hopp og snurr", ferd: ["mu2-danser"], km: "KM13712", antall: [0, 1, 1, 0, 0],
  inn: ["Etter snøen er sokkene våte. I gymsalen tar alle dem av. «Barbeint er best», sier Tiril. Selma har aldri hatt sokker og skjønner ingenting.",
    "En **dans** er bevegelser som passer til musikken. Kroppen lytter etter pulsen. Musikken sier når noe nytt skal skje. Du trenger ikke mange trinn. Disse fire holder lenge.",
    { rad: [["steg", "steg"], ["hopp", "hopp"], ["snurr", "snurr"], ["klapp", "klapp"]].map(([k, t]) => ({ f: F.danser(k, { b: 110 }), t })) },
    dansen("klappedansen", "Denne dansen har ingen ord. Musikken stopper to ganger midt i. Hva skjer da? Det er **din** tur til å lage lyd!", "De to lange pausene er til klappene."),
    { eks: "Lær Klappedansen. Stå i ring, to og to.", f: trinnkart(), los: ["Gå åtte steg rundt i ringen. Snu, og gå åtte steg tilbake.", "Snu dere mot hverandre. Når musikken stopper, klapper dere tre ganger i egne hender.", "Neste gang den stopper, klapper dere tre ganger mot hendene til den dere danser med.", "Hekt armene sammen og sving rundt. Så går den innerste fram til neste par."], navn: "Tell til åtte" },
    { feil: "Jeg må se på føttene hele tiden.", rett: "Lytt i stedet. Tell til åtte, og se på den du danser med. Går det feil, venter du på neste ener og hopper inn igjen." },
    "Neste sang er en gammel norsk vise om en gutt som skal passe høner. Det går ikke så bra. **Trinnene har vi laget til denne boka.** Dere kan bytte dem ut med egne.",
    ...visa("paal_sine_hoener", { b: 720, delt: "Teksten er på gammel dialekt. «Haugen» er bakken. «Utsleppte» betyr slapp ut. «Rengde med augom» betyr rullet med øynene. «Ho mor» er mamma.", t: "Fire slag i hver takt." }),
    { gjor: "**Slik gjør dere (våre trinn):** Stå i ring og hold hender.\n\n1. **De to første linjene:** åtte rolige steg mot venstre.\n2. **De to neste:** åtte rolige steg mot høyre.\n3. **«Klukk, klukk, klukk!»:** Slipp hendene og klapp tre ganger. Snurr rundt på «sa høna på haugom». Gjør det én gang til den andre veien.\n4. **«Pål han sprang»:** Hekt armen i en ved siden av, og sving.\n5. **Siste linje:** tilbake i ringen, og tramp to ganger på «ho mor».", navn: "Hønsedansen" },
    { ...dansen("la_raspa", "Dansen er rask, og den er god å bli varm av.", "I første del er det en pause etter hver korte bit. Der klapper dere to ganger.", { b: 860 }), av: "Meksikansk folkedans. Opphav ukjent (folketone)" },
    { gjor: "**Slik gjør dere:** Stå to og to og hold hender.\n\n1. **Første del:** Hopp og sett høyre hæl fram. Hopp og bytt til venstre. Hopp og bytt til høyre. Klapp to ganger. Gjør alt fire ganger: hopp, hopp, hopp, klapp-klapp.\n2. **Andre del:** Hekt høyre arm sammen og løp rundt i åtte steg. Bytt arm, og løp åtte steg tilbake.\n\nDanser du sittende? Bytt hoppene med å sette fram hendene, høyre og venstre.", navn: "Hæl og klapp" },
    "Når de er ferdige, går klassen hjem gjennom Strandgata. Der er husene gamle og står tett. Plutselig stopper Mira så brått at alle går på henne.",
    { f: strandgata(), t: "Se opp! Ser du det Mira ser?" },
    "Over ei dør henger et gammelt skilt. På skiltet er det ei lita klokke. Una snur spilledåsen. Under den er det samme klokka, med den samme lille ringen rundt.\n\n«Her bodde det en **urmaker** før i tida», sier Tiril. «En som lagde klokker, med små tannhjul og fjærer.» Leo tenker så det knaker. «Da kunne han lage en spilledåse også!»\n\nMen Omar ser opp i smuget. I andre etasje er det to vinduer. De ser rett på hverandre. Det er så smalt mellom dem at man nesten kan ta hverandre i hånda.",
    { snakk: "Hvem kan ha stått i de to vinduene? Hva tror du de gjorde?" }],
  oppg: [
    O(1, "Dansen går i mønster: **steg, steg, klapp**. Hva kommer på plass 7? Sett ring rundt det.", ark(1000, 330, ["steg", "steg", "klapp", "steg", "steg", "klapp", "?"].map((k, i) => R(4 + i * 142, 4, 134, 170, k === "?" ? "#fff6dc" : "#fff", 12, 2.4) + (k === "?" ? TX(71 + i * 142, 108, "?", { s: 64 }) : G(71 + i * 142, 80, 1, DP(k, 118)())) + TX(71 + i * 142, 164, i + 1, { s: 24 })).join("") + ["klapp", "steg", "hopp"].map((k, i) => G(300 + i * 200, 250, 1, DP(k, 124)())).join(""), "Et mønster med sju plasser. Den siste er tom. Under står tre figurer"), "Steg. Etter klapp begynner mønsteret på nytt."),
    O(4, "I Klappedansen går dere 8 steg rundt og 8 steg tilbake. Dere danser den tre ganger. Hvor mange steg går dere til sammen?", "", "48 steg. Først 8 + 8 = 16, og så 16 + 16 + 16 = 48.", { linjer: 2 }),
    O(5, "Lag en egen dans på åtte slag. Skriv eller tegn ett trinn i hver rute. Dans den to ganger etter hverandre. Lær den bort til noen.", ark(1000, 300, [...Array(8)].map((_, i) => R(6 + (i % 4) * 249, 6 + Math.floor(i / 4) * 148, 240, 140, "#fff", 12, 2.4) + TX(30 + (i % 4) * 249, 40 + Math.floor(i / 4) * 148, i + 1, { s: 28 })).join(""), "Åtte tomme ruter til dansetrinn"), "", { fri: true })] }],
  sam: ["Sanger hører til dager og ting vi gjør: jul, bursdag, arbeid og natt. **Folkeviser** er så gamle at ingen vet hvem som laget dem.", "I en **sanglek** sier sangen hva vi skal gjøre. En **regle** er ord med fast rytme.", "En **dans** følger pulsen. Tell til åtte.", "**Spor 4:** Asta hører melodien, holder hånda bak øret og venter på noe.", "**Spor 5:** Klokka under dåsen henger også på et skilt i Strandgata. Der ser to vinduer rett på hverandre."],
  samf: sporkort(5) }];
}];
