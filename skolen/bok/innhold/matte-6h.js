/* Matte 6, kapittel 9: Volum og måleenheter (bane 9, Dammen) og kapittel 10: Programmering med figurer (Sneglehuset). */
{
const { rens, fr, O, LAPP, TX, TK, R, P, C, L, D, svg, G, bane, ball, hull, flagg, tre, gran, bu, banebilde, TREL, FILT, SNEGL, trapp, kuber, eske, kloss3, riss, gjenta, skilp, snegl, snegl3, arket, form } = BOKER["matte-6"].h;
// Betongtrapp med tre trinn på skrå: hvert trinn 30 cm dypt og 20 cm høyt, 1 m bred
const trappFig = () => { const m = 50, x0 = 14, y0 = 152, dx = 58, dy = -34, p = [[0, 0], [3, 0], [3, .667], [2, .667], [2, 1.333], [1, 1.333], [1, 2], [0, 2]].map(([x, y]) => [x0 + x * m, y0 - y * m]), q = p.map(([x, y]) => [x + dx, y + dy]); let u = ""; [[1, 2, .5], [2, 3, .2], [3, 4, .5], [4, 5, .2], [5, 6, .5], [6, 7, .2]].forEach(([a, b, o]) => { u += P(D([p[a], p[b], q[b], q[a]]), "graa", { o, w: 2.4 }); }); return svg(x0 + 3 * m + dx + 40, 182, u + P(D(p), "graa", { o: .3, w: 2.8 }) + TX(p[1][0] - m / 2, y0 + 20, "30 cm", { s: 14, f: "rod", v: 700 }) + TX(p[1][0] - m / 2, y0 - 12, "20 cm", { s: 14, f: "gronn", v: 700 }) + TX(q[1][0] - 20, q[1][1] + 28, "1 m", { s: 15, f: "bla", v: 700, a: "start" }), "En trapp med tre like trinn, sett litt fra siden", 260); };
const KODE = (l, o = {}) => F.kode(l, o);
// Rutenettet 1 m² = 100 dm²
const kvm = () => svg(250, 236, (() => { let u = R(40, 26, 180, 180, "turkis", { o: .16, w: 3 }); for (let i = 1; i < 10; i++) u += `<path d="M${40 + i * 18} 26V206M40 ${26 + i * 18}H220" stroke="var(--ink)" stroke-width="1" opacity=".5"/>`; return u + R(40, 188, 18, 18, "rod", { w: 1.6 }) + TX(130, 18, "1 m = 10 dm", { f: "rod", v: 700 }) + `<g transform="translate(28 116) rotate(-90)">${TX(0, 0, "1 m = 10 dm", { f: "bla", v: 700 })}</g>` + TX(40, 226, "1 dm²", { s: 15, f: "rod", v: 700, a: "start" }); })(), "En kvadratmeter delt i ti ganger ti kvadratdesimeter, med én av dem farget", 250);
Object.assign(BOKER["matte-6"].h, { kvm });
// Skilpaddeprogrammer til figurene
const MANGE = (n, s, v = 360 / n) => gjenta(n, [["f", s], ["h", v]]);

BOKER["matte-6"].mer = [...(BOKER["matte-6"].mer || []), () => rens([
/* ============ 9. DAMMEN: VOLUM OG MÅLEENHETER ============ */
{ navn: "Volum og måleenheter",
  f: banebilde(246, 9, "Dammen", bane([[70, 74], [570, 74], [570, 190], [70, 190]]) + P("M232 104q-14 26 0 56q60 26 150 6q22 -30 4 -62q-70 -20 -154 0z", "#7cc4e8", { k: "#1d1a2f", w: 2.4 }) + P("M256 124q14 -7 28 0M320 146q14 -7 28 0M300 116q10 -5 20 0", "none", { k: "#fff", w: 2.4 }) + C(352, 122, 9, "#6cb56a", { w: 1.6 }) + C(268, 148, 7, "#6cb56a", { w: 1.6 }) + R(222, 82, 176, 15, TREL, { k: "#1d1a2f", w: 1.8 }) + [0, 1, 2, 3, 4, 5, 6].map(i => L(244 + i * 22, 82, 244 + i * 22, 97, { b: 1.4 })).join("") + hull(528, 134, 6) + flagg(528, 134, "9") + ball(104, 134, 6) + tre(610, 50, .8) + tre(30, 206, .9) + tre(612, 214, .7), "Bane 9, Dammen, sett ovenfra. Midt i banen ligger en dam med vannliljer, og langs den ene kanten går en smal bru"),
  laer: ["Velge om du skal finne lengde, areal eller volum, og velge en enhet som passer", "Gjøre om mellom enheter for areal og volum, og forklare hvorfor det blir 100 og 1000", "Regne ut volumet av prismer", "Løse oppgaver fra virkeligheten der flere enheter er blandet"],
  inn: [
`Dammen på bane 9 er tørr. I bunnen ligger det løv, en gammel sko og tre minigolfballer. Når den er tettet og vasket, skal den fylles igjen.

– Hvor mye vann trenger vi? spør Gry. – Det må kjøres hit i tank.

Adil måler. Dammen er formet som en eske: 2,5 m lang, 1,2 m bred og 40 cm dyp.

Levi regner: 2,5 · 1,2 · 40 = 120. Han ser stolt opp. – Vi trenger 120!

– 120 **hva?** sier Hodan.`,
    { tenk: "Hva er galt med regnestykket til Levi? Hvor mye vann tror du det er, i liter? Gjett om det er nærmest 12, 120, 1200 eller 12 000.", svar: "Han har blandet meter og centimeter, så 120 er verken m³ eller cm³. I meter er det 2,5 · 1,2 · 0,4 = 1,2 m³, og det er 1200 liter." }
  ],
  del: [
  { navn: "Riktig enhet", ferd: ["m6-praktisk"], km: "KM13280 KM13285", antall: [1, 1, 1, 0, 1],
    inn: [
`Tenk på det lille tallet i enheten som antall **retninger**. En list har én retning, lengde. Et teppe har to, lengde og bredde. En dam har tre, lengde, bredde og dybde.`,
      { rad: [{ f: svg(120, 90, L(20, 60, 100, 60, { b: 5, f: "rod" }) + L(20, 50, 20, 70, { b: 2.4 }) + L(100, 50, 100, 70, { b: 2.4 }), "En strek", 120), t: "**lengde**: cm, m, km" }, { f: svg(120, 90, R(26, 10, 68, 68, "bla", { o: .35, w: 2.6 }), "Et kvadrat", 120), t: "**areal**: cm², m², km²" }, { f: kuber(1, 1, 1, { s: 56, farge: () => "gronn", maks: 110, alt: "En terning" }), t: "**volum**: cm³, m³, liter" }] },
`### Hvor stort er det egentlig?

Det hjelper å ha noen størrelser i hodet som du kan sammenligne med.`,
      { tab: [["Mål", "Omtrent like stort som"], ["1 mm", "tykkelsen på et bankkort"], ["1 m²", "16 ark i A4-størrelse"], ["1 dl", "et lite glass"], ["1 liter", "en melkekartong"], ["1 m³", "en kasse du kan sitte oppreist i"]] },
`### Fra stor til liten enhet

En meter er 10 desimeter. Hvor mange kvadratdesimeter er en kvadratmeter? Mange svarer 10. Se på figuren.`,
      { f: kvm(), t: "10 rader med 10 ruter: 1 m² = 100 dm²" },
`Både lengden **og** bredden blir delt i ti. Derfor må vi gange med 10 to ganger, altså med **100**. Når det gjelder volum, er det tre retninger. Da blir det 10 · 10 · 10 = **1000**.`,
      { f: trapp([["m²"], ["dm²"], ["cm²"], ["mm²"]], "· 100", ": 100", { alt: "Arealenheter på rad: kvadratmeter, kvadratdesimeter, kvadratcentimeter og kvadratmillimeter, med 100 mellom hver" }), t: "**Areal:** 100 for hvert hopp" },
      { f: trapp([["m³", "1000 liter"], ["dm³", "1 liter"], ["cm³", "1 ml"], ["mm³"]], "· 1000", ": 1000", { alt: "Volumenheter på rad: kubikkmeter, kubikkdesimeter, kubikkcentimeter og kubikkmillimeter, med 1000 mellom hver" }), t: "**Volum:** 1000 for hvert hopp" },
      { feil: "1 m er 100 cm, så 1 m² er 100 cm².", rett: "1 m² er 100 cm · 100 cm = **10 000 cm²**. På 100 cm² får du bare plass til en ostehøvel." },
      { eks: "Gulvet i billettbua er 2,4 m · 1,5 m. Det skal legges fliser på 30 cm · 30 cm. Hvor mange fliser trengs?", f: riss([[0, 0], [2.4, 0], [2.4, 1.5], [0, 1.5]], { m: 110, rute: .3, sider: ["2,4 m", "1,5 m"], fyll: "gul", o: .4, alt: "Et gulv på 2,4 m ganger 1,5 m delt i fliser på 30 cm" }), los: ["Gjør om til samme enhet: 240 cm · 150 cm.", "**Tell i hver retning:** 240 : 30 = 8 fliser bortover og 150 : 30 = 5 oppover. 8 · 5 = **40 fliser**.", "**Eller regn med areal:** Gulvet er 36 000 cm², og en flis er 900 cm². 36 000 : 900 = 40.", "De to måtene gir samme svar her. Men hadde gulvet vært 2,5 m langt, måtte noen fliser kuttes, og da er den første måten tryggest."] },
      { regel: "1. Hva skal jeg finne: lengde, areal eller volum?\n\n2. Gjør om til **samme enhet**.\n\n3. Regn, og skriv enheten i svaret.\n\n4. Kan det stemme? Sammenlign med noe du kjenner.", navn: "Fire spørsmål" }
    ],
    oppg: [
      O(1, "Hvilken enhet passer best?\na) vannet i et badekar\nb) gulvet i klasserommet\nc) tykkelsen på en bok\nd) plassen i en varebil", "a) liter   b) m²   c) mm eller cm   d) m³"),
      O(2, "Gjør om.\na) 3 m² til dm²\nb) 250 dm² til m²\nc) 4 cm² til mm²\nd) 0,5 m² til cm²", "a) 300 dm²   b) 2,5 m²   c) 400 mm²   d) 5000 cm²"),
      O(2, "Gjør om.\na) 2 dm³ til cm³\nb) 1500 cm³ til liter\nc) 3 m³ til liter\nd) 750 ml til cm³", "a) 2000 cm³   b) 1,5 liter   c) 3000 liter   d) 750 cm³"),
      O(3, "Et A4-ark er 21 cm · 29,7 cm. Kontroller påstanden i tabellen: Er 16 ark omtrent 1 m²?", "21 · 29,7 = 623,7 cm². 16 · 623,7 = 9979,2 cm², og 1 m² er 10 000 cm². Det stemmer nesten helt."),
      O(3, "En vegg på 1,8 m · 1,2 m skal ha fliser på 15 cm · 15 cm. Hvor mange trengs? Flisene selges i esker med 25. Hvor mange esker?", "180 : 15 = 12 og 120 : 15 = 8. 12 · 8 = 96 fliser, altså 4 esker."),
      O(4, "Ett dekar er 1000 m². En fotballbane er 105 m · 68 m. Hvor mange dekar er det? Hvor mange fotballbaner er det på 1 km²?", "105 · 68 = 7140 m² = 7,14 dekar. 1 km² er 1 000 000 m². 1 000 000 : 7140 ≈ 140 baner."),
      O(4, "Finn feilen. «Frimerket er 2 cm · 3 cm = 6 cm². Det er 0,06 m².»", "Det er 10 000 cm² i en kvadratmeter, ikke 100. 6 : 10 000 = 0,0006 m²."),
      O(5, "Tenk at du deler 1 m² i ruter på 1 mm² og legger alle rutene på en lang rad. Hvor lang blir raden? Del så 1 m³ i terninger på 1 cm³, og stable dem i ett tårn. Hvor høyt blir det?", "1 m² er 1000 · 1000 = 1 000 000 mm². Raden blir 1 000 000 mm = 1000 m = 1 km. 1 m³ er 100 · 100 · 100 = 1 000 000 cm³. Tårnet blir 1 000 000 cm = 10 000 m = 10 km, høyere enn Mount Everest.")
    ] },

  { navn: "Volum av prismer", ferd: ["m6-volum"], km: "KM13280", antall: [1, 1, 0, 1, 1],
    inn: [
`**Volum** er hvor stor plass noe tar. Vi måler det i små terninger. Hvor mange terninger på 1 cm³ får plass i en eske som er 5 cm lang, 3 cm bred og 4 cm høy?`,
      { rad: [{ f: kuber(5, 3, 1, { s: 26, farge: () => "oransje", maal: ["5 cm", "3 cm"], alt: "Ett lag med fem ganger tre terninger" }), t: "Ett lag: 5 · 3 = 15" }, { f: kuber(5, 3, 4, { s: 26, farge: i => ["oransje", "gul", "gronn", "turkis"][i], maal: ["5 cm", "3 cm", "4 cm"], alt: "Fire lag med femten terninger i hvert" }), t: "Fire lag: 4 · 15 = 60 cm³" }] },
`Først fyller vi bunnen, så stabler vi lag. Det er hele formelen. Arealet av bunnen kaller vi **G**, for grunnflate. Det forteller hvor mange terninger det er i ett lag. Høyden forteller hvor mange lag det er.`,
      { regel: "Volum = grunnflate · høyde\n\nV = G · h\n\nFor en eske blir det V = lengde · bredde · høyde.", navn: "Volum av et prisme" },
`Det fine med G · h er at det virker for **alle** prismer, også når grunnflaten er en trekant eller en L. Så lenge figuren er like stor hele veien opp, er alle lagene like.`,
      { eks: "Hvor mye vann trengs til dammen på bane 9? Hvor lang tid tar det å fylle den når pumpa gir 40 liter i minuttet?", f: eske(250, 96, 44, ["2,5 m", "1,2 m", "40 cm"], { vann: .98, aapen: true, alt: "Dammen som en eske full av vann, 2,5 m lang, 1,2 m bred og 40 cm dyp" }), los: ["Samme enhet: 40 cm = 0,4 m.", "Grunnflaten: 2,5 · 1,2 = 3 m².", "Volumet: 3 · 0,4 = **1,2 m³**.", "1 m³ er 1000 liter, så det er **1200 liter**.", "Tiden: 1200 : 40 = **30 minutter**."] },
      { eks: "En hjørnekloss til Sneglehuset er 10 cm høy. Grunnflaten er en rettvinklet trekant der begge kortsidene er 80 cm. Hvor mye trevirke er det i klossen?", f: kloss3(3.4, 3.4, .5, { m: 46, v: 205, h: 28, fyll: "oransje", marg: 40, alt: "En lav, trekantet kloss. Kortsidene er 8 dm og høyden er 1 dm", tekst: [[1.7, 0, .5, "8 dm", { dy: -10 }], [0, 1.7, .5, "8 dm", { dx: 26, dy: -10 }], [3.4, 0, .25, "1 dm", { dx: -30, dy: 5, f: "gronn" }]] }), los: ["Velg en enhet som gir enkle tall: 80 cm = 8 dm og 10 cm = 1 dm.", "Grunnflaten: 8 · 8 : 2 = 32 dm².", "Volumet: 32 · 1 = **32 dm³**, altså 32 liter.", "Kontroll i cm: 80 · 80 : 2 · 10 = 32 000 cm³. Det er 32 dm³."] },
      { feil: "Esken er 5 cm, 3 cm og 4 cm. Volumet er 5 + 3 + 4 = 12.", rett: "12 forteller ingenting om hvor mange terninger det er plass til. Bare det nederste laget har 15! Volum er ganging, fordi det er rader, og lag av rader." },
      { tenk: "En kube har side 1 dm. Du dobler alle sidene. Hvor mange ganger større blir volumet? Hva hvis du tredobler dem? Bygg med terninger hvis du er i tvil.", svar: "Dobbelt så lange sider: 2 · 2 · 2 = 8 ganger så stort volum. Tre ganger så lange: 3 · 3 · 3 = 27 ganger." },
      { gjor: "Hvordan finner du volumet av en stein? Den har verken lengde, bredde eller høyde å snakke om. Fyll et litermål halvfullt med vann, og les av. Legg steinen forsiktig oppi, og les av igjen. Så mye som vannet har steget, så stor er steinen: 1 ml er 1 cm³. Finn fem ting, gjett volumet først, og mål etterpå.", navn: "Mål en stein" }
    ],
    oppg: [
      O(1, "Finn volumet av esken.\na) 4 cm, 3 cm og 2 cm\nb) en kube med side 3 cm\nc) 10 cm, 5 cm og 6 cm", "a) 24 cm³   b) 27 cm³   c) 300 cm³"),
      O(1, "Hvor mange terninger er det i figuren? Husk dem du ikke ser.", "Ett lag har 4 · 2 = 8. Tre lag er 24 terninger.", { f: kuber(4, 2, 3, { s: 28, farge: () => "lilla", alt: "En kloss av terninger, 4 lang, 2 bred og 3 høy" }) }),
      O(2, "Finn volumet når du vet grunnflaten.\na) G = 12 cm², h = 8 cm\nb) Grunnflaten er en trekant med grunnlinje 6 cm og høyde 4 cm. Prismet er 10 cm langt.", "a) 96 cm³   b) G = 12 cm². V = 120 cm³"),
      O(2, "Et akvarium er 60 cm langt, 30 cm bredt og 40 cm høyt. Vannet skal stå 5 cm under kanten. Hvor mange liter er det?", "60 · 30 · 35 = 63 000 cm³ = 63 liter"),
      O(3, "Sandkassa på Furumo er 3 m · 2 m. Den skal ha et lag på 30 cm sand. Sanda selges i sekker på 40 liter. Hvor mange sekker trengs?", "3 · 2 · 0,3 = 1,8 m³ = 1800 liter. 1800 : 40 = 45 sekker. (Det er nok billigere å bestille et lass.)"),
      O(3, "En natt regner det 15 mm på en plen som er 12 m · 8 m. Hvor mange liter vann har falt på plenen?", "15 mm = 0,015 m. 96 · 0,015 = 1,44 m³ = 1440 liter. Snarvei: 1 mm regn på 1 m² er akkurat 1 liter. 96 · 15 = 1440."),
      O(4, "Trappa ved boden skal støpes i betong. Hvert trinn er 20 cm høyt og 30 cm dypt, og trappa er 1 m bred. Hvor mange liter betong trengs?", "Sett fra siden er det 3 + 2 + 1 = 6 ruter på 30 · 20 = 600 cm², altså G = 3600 cm². Bredden er 100 cm: V = 360 000 cm³ = 360 liter.", { f: trappFig() }),
      O(4, "Finn feilen. «Esken er 40 cm · 30 cm · 1 m. Volumet er 40 · 30 · 1 = 1200 cm³.»", "1 m må gjøres om til 100 cm: 40 · 30 · 100 = 120 000 cm³ = 120 liter."),
      O(4, "En melkekartong har en bunn på 7 cm · 7 cm og rommer 1 liter. Hvor høyt står melka?", "1 liter er 1000 cm³. 1000 : 49 ≈ 20,4 cm"),
      O(5, "Du har et ark på 20 cm · 20 cm. Klipp bort et like stort kvadrat i hvert hjørne, og brett opp kantene til en eske uten lokk. Hvor stort må kvadratet være for at esken skal romme mest mulig? Lag en tabell for 1, 2, 3, 4 og 5 cm.", "18 · 18 · 1 = 324, 16 · 16 · 2 = 512, 14 · 14 · 3 = **588**, 12 · 12 · 4 = 576 og 10 · 10 · 5 = 500 cm³. 3 cm er best av de hele tallene. Med 3,3 cm blir det enda litt mer, omtrent 593 cm³."),
      O(5, "Et kar har en bunn på 25 cm · 20 cm. Vannet står 12 cm høyt. Du legger i en stein, og vannet stiger til 13,4 cm. Hvor stor er steinen? Så legger du i 8 kuler på 50 cm³ hver. Hvor høyt står vannet da?", "Bunnen er 500 cm². Steinen er 500 · 1,4 = 700 cm³. Kulene er 400 cm³ til sammen, og 400 : 500 = 0,8 cm. Vannet står på 14,2 cm.")
    ] },

  { navn: "Siste slag: Pass på enhetene", ferd: [], km: "KM13280 KM13285",
    inn: [
`«120 hva?» er kanskje det nyttigste spørsmålet i hele boka. Et tall uten enhet sier ingenting. Og to tall med **ulik** enhet kan ikke regnes sammen før du har gjort dem om.

Tenk på enheten hele veien. Skriv den på hver linje, ikke bare til slutt. Da ser du med en gang når noe er blandet.`,
      { eks: "En gangvei på 14 m skal få et lag med grus. Den er 80 cm bred, og laget skal være 4 cm tykt. Hvor mange liter grus trengs?", los: ["Her er det både m og cm, og svaret skal være i liter. En liter er 1 dm³, så la oss gjøre alt om til **dm**.", "14 m = 140 dm, 80 cm = 8 dm og 4 cm = 0,4 dm.", "140 · 8 · 0,4 = 1120 · 0,4 = **448 dm³ = 448 liter**.", "Kontroll i meter: 14 · 0,8 · 0,04 = 0,448 m³. Det er 448 liter.", "Kan det stemme? Et badekar rommer omtrent 150 liter. Tre badekar med grus på 14 meter høres rimelig ut."] },
      { f: svg(520, 134, G(36, 0, 1, P("M20 92L390 92L446 56L76 56z", "graa", { o: .35, w: 2.4 }) + P("M20 92H390V104H20z", "graa", { o: .6, w: 2.4 }) + P("M390 92L446 56V68L390 104z", "graa", { o: .5, w: 2.4 }) + TX(205, 126, "14 m = 140 dm", { f: "rod", v: 700 }) + TX(430, 92, "80 cm", { s: 14, f: "bla", v: 700, a: "start" })) + TX(10, 110, "4 cm", { s: 14, f: "gronn", v: 700, a: "start" }) + TX(230, 44, "Et langt og flatt prisme (ikke i riktige mål)", { s: 14 }), "Gruslaget som et langt, flatt prisme", 440) },
      { visste: "I 1999 mistet den amerikanske romfartsorganisasjonen NASA en romsonde på vei inn mot Mars. Ett lag hadde regnet i amerikanske enheter, og et annet trodde tallene var i metriske. Sonden kom altfor lavt og ble ødelagt. Alle hadde regnet riktig. Ingen hadde spurt: «Hva?»", navn: "En dyr feil" },
`Mens dammen fylles, flyter noe opp fra bunnen. Det er et syltetøyglass med skrulokk, helt tett. Inni ligger den siste lappen.

Hodan regner over arket sitt og stryker ut bokstav etter bokstav. A, B, C, D, E, F, G, H. Nå mangler bare én.`,
      LAPP("J", "I dammen på bane 9", "Under teppet i Sneglehuset skal det ligge et jevnt lag med grus. Det skal være 5 cm tykt og dekke hele gulvet.\n\nStørrelsen på gulvet fant du på bane 7.\n\nJ er hvor mange liter grus du trenger."),
      { tenk: "Finn J. Skriv enheten på hver linje.", svar: "G = 12,16 m² og 5 cm = 0,05 m. 12,16 m² · 0,05 m = 0,608 m³ = 608 liter. **J = 608.**" }
    ],
    oppg: [
      O(1, "Legg sammen.\na) 1,2 m + 45 cm + 300 mm\nb) 750 g + 1,2 kg + 0,35 kg", "a) 1,95 m   b) 2,3 kg"),
      O(2, "Hva er størst?\na) 2 m² eller 1500 dm²\nb) 0,5 liter eller 600 cm³\nc) 90 minutter eller 1,4 timer", "a) 1500 dm², som er 15 m²   b) 600 cm³, som er 0,6 liter   c) 90 minutter, som er 1,5 timer"),
      O(3, "Grus selges i sekker på 25 liter. En sekk koster 39,90 kr. Hvor mange sekker trengs til Sneglehuset, og hva koster de?", "608 : 25 = 24,32. Det må være 25 sekker. 25 · 39,90 = 997,50 kr."),
      O(4, "Fra åpningen i Sneglehuset og inn til hullet er det 15,2 m når du går midt i gangen. En hagesnegl kryper omtrent 1 mm i sekundet. Hvor lang tid bruker den på banen?", "15,2 m = 15 200 mm, altså 15 200 sekunder. 15 200 : 60 = 253 minutter og 20 sekunder, omtrent 4 timer og 13 minutter."),
      O(5, "En kran drypper 1 ml annethvert sekund. Tenk at du setter den til å fylle dammen på 1200 liter. Hvor mange døgn tar det?", "1200 liter = 1 200 000 ml. Det tar 2 400 000 sekunder. Et døgn har 24 · 60 · 60 = 86 400 sekunder. 2 400 000 : 86 400 ≈ 27,8 døgn, nesten fire uker.")
    ] }
  ],
  sam: ["Lengde har én retning, areal to og volum tre. Det ser du på det lille tallet: m, m², m³.", "Areal: 100 for hvert hopp mellom enheter. Volum: 1000 for hvert hopp.", "1 dm³ er 1 liter, og 1 cm³ er 1 ml. 1 m³ er 1000 liter.", "Volumet av et prisme er grunnflate ganger høyde: V = G · h.", "Dobler du alle sidene i en eske, blir volumet 8 ganger så stort.", "Gjør alltid om til samme enhet før du regner, og skriv enheten i svaret."] },

/* ============ 10. SNEGLEHUSET: PROGRAMMERING MED FIGURER ============ */
{ navn: "Programmering med figurer",
  f: banebilde(262, 10, "Sneglehuset", (() => { const m = 17, X = x => 250 + x * m, Y = y => 222 - y * m; return P(D(SNEGL.map(q => [X(q[0]), Y(q[1])]), false), "none", { k: "#1d1a2f", w: 2, st: "6 5" }) + SNEGL.map(q => R(X(q[0]) - 3, Y(q[1]) - 3, 6, 6, "#e8b04a", { w: 1.6, k: "#1d1a2f" })).join("") + [0, 1, 2, 3].map(i => R(456 + i * 4, 176 + i * 11, 128, 9, i % 2 ? "#c99b6a" : "#dbb080", { w: 1.6, k: "#1d1a2f" })).join("") + R(66, 178, 116, 34, FILT, { w: 2, k: "#1d1a2f", r: 16 }) + `<ellipse cx="180" cy="195" rx="10" ry="17" fill="#3d8a58" stroke="#1d1a2f" stroke-width="2"/><path d="M180 186a5 9 0 1 1 -1 0" fill="none" stroke="#1d1a2f" stroke-width="1.6"/>` + tre(600, 60, 1) + gran(60, 140, .8) + tre(520, 60, .7); })(), "Jordet der bane 10 skal ligge. Hjørnene er merket med pinner, og mellom dem er det spent snor i en spiral. Planker og en rull filt ligger klare"),
  laer: ["Lese og skrive programmer som tegner figurer", "Regne ut hvor mye skilpadda må dreie i hvert hjørne", "Bruke variabler, løkker, vilkår og funksjoner", "Sette sammen alt du har lært, og bygge ferdig den tiende banen"],
  inn: [
`Alle ni tallene er funnet. Hodan legger det gamle arket på bordet i bua. Bare ramma til høyre er uløst.`,
    { f: KODE(["TIL SNEGL :VEGG", "GJENTA D [", "  FRAM :VEGG", "  VENSTRE 90", "  VEGG = VEGG − C ]", "SLUTT", "", "SNEGL B"]) },
`– Det er ikke matte, sier Levi. – Det ser ut som noe en robot har skrevet.

– *Til* en robot, sier Gry. Hun bøyer seg over arket og smiler. – Det der har jeg sett før. Det er et program. Vi hadde det på skolen da jeg var liten. Man styrte en skilpadde.

Språket heter **LOGO**. Det ble laget i USA i 1967, og en av dem som fant det opp, var matematikeren Seymour Papert. Han mente at barn lærer mest når de får **bestemme over** maskinen, ikke omvendt. Skilpadda var først en liten robot med en penn under magen. Den kjørte rundt på et ark på gulvet.

Før du kan bygge banen, må du kunne lese oppskriften. Vi bruker et nyere språk med de samme tankene, slik det skrives i Python.`,
    { snakk: "Hvilke ord i ramma skjønner dere allerede? Hva tror dere **GJENTA** betyr? Hva skjer med tallet VEGG hver gang?", navn: "Gjett før dere lærer" }
  ],
  del: [
  { navn: "Skilpadda", ferd: ["m6-skilpadde"], km: "KM13282 KM13278", antall: [0, 1, 1, 1, 1],
    inn: [
`Tenk deg en skilpadde med en penn under magen. Den starter ved den grønne prikken og ser mot **høyre**. Den kan ikke mye, men den gjør nøyaktig det du sier.`,
      { tab: [["Kommando", "Hva skilpadda gjør"], ["fram(80)", "Går 80 skritt rett fram og tegner en strek."], ["høyre(90)", "Snur seg 90° mot høyre. Den går ikke."], ["venstre(90)", "Snur seg 90° mot venstre. Den går ikke."]] },
      { rad: [{ f: KODE(["fram(100)", "høyre(90)", "fram(60)", "venstre(90)", "fram(50)"]), t: "Programmet" }, { f: skilp([["f", 100], ["h", 90], ["f", 60], ["v", 90], ["f", 50]], { m: .95, marg: 26, alt: "Skilpadda går mot høyre, så ned og så mot høyre igjen", tekst: [[50, -10, "100", { f: "rod", v: 700 }], [108, 34, "60", { f: "rod", v: 700, a: "start" }], [122, 86, "50", { f: "rod", v: 700 }]] }), t: "Figuren" }] },
`Høyre og venstre er sett **fra skilpadda**, ikke fra deg. Når den går nedover på arket, er dens høyre side til venstre for deg. Drei boka hvis du blir i tvil. Eller reis deg og gå programmet på gulvet.

### Løkker

Et kvadrat er det samme fire ganger: fram og høyre. I stedet for å skrive åtte linjer bruker vi en **løkke**. Linjene som er rykket inn, gjentas.`,
      { rad: [{ f: KODE(["for i in range(4):", "  fram(80)", "  høyre(90)"]), t: "Gjenta 4 ganger" }, { f: skilp(MANGE(4, 80), { m: .85, marg: 20, alt: "Et kvadrat tegnet av skilpadda" }), t: "Et kvadrat med side 80" }] },
`### Hvor mye skal den dreie?

Når figuren er lukket og skilpadda ser samme vei som i starten, har den snudd seg nøyaktig **én hel omgang**: 360°. I en regulær figur er alle svingene like store. Da er det bare å dele.`,
      { regel: "Regulær figur med n hjørner: Drei **360° : n** i hvert hjørne.", navn: "Skilpaddas sving" },
      { tab: [["Figur", "Hjørner", "Sving"], ["likesidet trekant", "3", "360° : 3 = 120°"], ["kvadrat", "4", "360° : 4 = 90°"], ["femkant", "5", "360° : 5 = 72°"], ["sekskant", "6", "360° : 6 = 60°"], ["tikant", "10", "360° : 10 = 36°"]] },
      { feil: "En likesidet trekant har vinkler på 60°, så jeg skriver høyre(60).", rett: "Skilpadda snur seg fra retningen den **går i**. Den dreier på utsiden av hjørnet, og det er 180° − 60° = 120°. Med høyre(60) får du en halv sekskant." },
      { f: svg(360, 178, P("M40 140H200L120 1.4", "none", { k: "bla", w: 4 }).replace("L120 1.4", "L140 36") + L(200, 140, 330, 140, { stiplet: true, b: 2, f: "graa" }) + P("M176 140a24 24 0 0 1 12 -20.8", "none", { k: "oransje", w: 2.8 }) + P("M236 140A36 36 0 0 0 182 108.8", "none", { k: "rod", w: 2.8 }) + TX(158, 122, "60°", { f: "oransje", v: 700 }) + TX(246, 106, "120°", { f: "rod", v: 700 }) + C(40, 140, 7, "gronn", { w: 1.8 }) + TX(268, 160, "hit ville den gått", { s: 14, f: "graa" }), "Et hjørne i en likesidet trekant. Vinkelen inni er 60 grader, og skilpadda må snu 120 grader", 360), t: "Vinkelen i figuren er 60°, men svingen er 120°." },
      { eks: "Hvilken figur tegner programmet? Hvor lang er hele streken?", f: `<div>${KODE(["for i in range(3):", "  fram(40)", "  høyre(90)", "  fram(30)", "  venstre(90)"])}</div>`, los: ["Følg skilpadda én runde: 40 mot høyre, snu ned, 30 ned, snu mot høyre igjen.", "Den ser samme vei som før, men står lenger ned og lenger til høyre.", "Tre runder gir en **trapp** med tre trinn.", "Hver runde er 40 + 30 = 70 skritt. Tre runder er **210 skritt**."] },
      { eks: "Skriv et program som tegner en stjerne med fem spisser.", f: skilp(MANGE(5, 130, 144), { m: 1, alt: "En stjerne med fem spisser" }), los: ["En stjerne har fem streker, så løkka må gå 5 ganger.", "Men den snurrer mer enn en vanlig femkant. Følg stjernen med fingeren: Du snurrer **to** hele omganger før du er hjemme.", "To omganger er 720°. 720° : 5 = 144°.", "Programmet: **for i in range(5):** og så **fram(130)** og **høyre(144)**."] },
      { gjor: "En er skilpadde, en er programmerer. Programmereren skriver et program på et ark, uten å si hva det skal bli. Skilpadda går det på gulvet, ett skritt for hvert tiende skritt i programmet. Klarer de andre å se figuren? Bytt. Prøv også å gi skilpadda et program med **én** feil, og la de andre finne den.", navn: "Skilpadde på gulvet" }
    ],
    oppg: [
      O(1, "Skilpadda ser mot høyre. Hvilken vei ser den etter at den har gjort alt dette?\na) høyre(90)\nb) venstre(90), venstre(90)\nc) høyre(90), høyre(90), venstre(90)\nd) høyre(360)", "a) ned   b) mot venstre   c) ned   d) mot høyre"),
      O(1, "Tegn på ruteark. La én rute være 10 skritt.", "Tre sider av et rektangel på 60 · 30. Den siste siden, til venstre, mangler.", { f: KODE(["fram(60)", "høyre(90)", "fram(30)", "høyre(90)", "fram(60)"]) }),
      O(2, "Skriv det som mangler.\na) likesidet trekant: range(___), høyre(___)\nb) åttekant: range(___), høyre(___)\nc) tolvkant: range(___), høyre(___)", "a) 3 og 120   b) 8 og 45   c) 12 og 30"),
      O(2, "Skriv et program med en løkke som tegner et rektangel på 80 · 50.", "for i in range(2): fram(80), høyre(90), fram(50), høyre(90)"),
      O(3, "Finn feilen. Programmet skulle tegne en sekskant. Hva tegner det? Rett det.", "Med høyre(120) lukker figuren seg etter tre streker. Skilpadda går rundt trekanten to ganger. Det skal stå høyre(60).", { f: KODE(["for i in range(6):", "  fram(40)", "  høyre(120)"]) }),
      O(3, "En løkke går 10 ganger med fram(50) og høyre(36). Hva blir figuren, og hvor stor er omkretsen? Hva skjer hvis du bytter 36 med 72?", "En tikant med omkrets 500. Med 72 blir det en femkant, og skilpadda går to ganger rundt."),
      O(4, "Skriv et program som tegner et hus: et kvadrat med side 60 og et tak som er en likesidet trekant. Start nederst til venstre.", "For eksempel: for i in range(4): fram(60), venstre(90). Så venstre(90), fram(60), høyre(30), fram(60), høyre(120), fram(60)."),
      O(4, "Skilpadda skal tegne et parallellogram med sider på 70 og 40, der den ene vinkelen er 60°. Skriv programmet. Hva er summen av alle svingene?", "for i in range(2): fram(70), høyre(120), fram(40), høyre(60). Summen er 2 · (120 + 60) = 360."),
      O(5, "En stjerne med åtte spisser snurrer **tre** hele omganger. Hvor mye skal skilpadda dreie i hver spiss? Hva skjer hvis den i stedet snurrer to omganger på åtte streker?", "3 · 360 : 8 = 135°. Med to omganger blir det 720 : 8 = 90°, og da tegner den et kvadrat to ganger. Det blir bare stjerne når antall spisser og antall omganger ikke har en felles faktor."),
      O(5, "Hva tegner programmet? Hvor stor er omkretsen, og omtrent hvor stor er diameteren?", "En 360-kant, som ser ut som en sirkel. Omkretsen er 360, og diameteren er omtrent 360 : 3,14 ≈ 115.", { f: KODE(["for i in range(360):", "  fram(1)", "  høyre(1)"]) })
    ] },

  { navn: "Variabler, vilkår og funksjoner", ferd: ["m6-kode"], km: "KM13282", antall: [1, 1, 1, 0, 1],
    inn: [
`### Variabler

Hva hvis kvadratet skal være større? Du kunne byttet ut tallet på hver linje. Det er lurere å gi tallet et **navn**. En variabel er en merket boks der programmet legger et tall. Bytter du tallet i boksen, bytter alle steder som bruker navnet.

Det virkelig smarte er at tallet kan **endre seg underveis**. Linja s = s + 10 er ikke en likning. Den er en ordre: «Ta tallet i boksen, legg til 10, og legg det nye tallet tilbake i boksen.»`,
      { eks: "Hva tegner programmet?", f: `<div style="display:flex;gap:2em;align-items:center;justify-content:center"><div style="min-width:15em">${KODE(["s = 20", "for i in range(6):", "  fram(s)", "  høyre(90)", "  s = s + 20"])}</div><div>${skilp(gjenta(6, i => [["f", 20 + i * 20], ["h", 90]]), { m: 1.25, marg: 22, maks: 230, alt: "En firkantet spiral som vokser utover" })}</div></div>`, los: ["Vær maskinen selv. Lag en tabell, og skriv hva som er i boksen i hver runde. Det kalles å **spore** programmet.", "Runde 1: fram 20, så blir s 40. Runde 2: fram 40, så blir s 60. Og så videre.", "Strekene blir 20, 40, 60, 80, 100 og 120. Hver er lengre enn den forrige, så det blir en **spiral** som vokser.", "Etter siste runde er s = 140, men den streken blir aldri tegnet."] },
      { tab: [["Runde", "1", "2", "3", "4", "5", "6"], ["i", "0", "1", "2", "3", "4", "5"], ["s når streken tegnes", "20", "40", "60", "80", "100", "120"]], t: "i teller rundene, men den starter på 0." },
      { feil: "I range(6) er i lik 6 i den siste runden.", rett: "Tellingen starter på 0. De seks rundene er 0, 1, 2, 3, 4 og 5. Tallet 6 kommer aldri." },
`### Vilkår

Et **vilkår** lar programmet velge. **if** betyr «hvis», og **else** betyr «ellers». Under bestemmer det hvor lang streken skal bli.`,
      { rad: [{ f: KODE(["for i in range(8):", "  if i < 4:", "    fram(60)", "  else:", "    fram(30)", "  høyre(45)"]), t: "De fire første strekene er lange." }, { f: skilp(gjenta(8, i => [["f", i < 4 ? 60 : 30], ["h", 45]]), { m: .95, farger: i => i < 4 ? "rod" : "bla", alt: "Åtte streker. De fire første er lange og de fire siste korte, så figuren ikke lukker seg" }), t: "Figuren lukker seg ikke. Hvorfor?" }] },
`### Funksjoner

En **funksjon** er en oppskrift med navn. Du skriver den én gang med **def**, og så kan du **kalle** på den så ofte du vil, med nye tall hver gang.`,
      { eks: "Lag en funksjon som kan tegne alle regulære figurer. Bruk den til å lage en rose av sekskanter.", f: `<div style="display:flex;gap:2em;align-items:center;justify-content:center"><div style="min-width:17em">${KODE(["def figur(n, s):", "  for i in range(n):", "    fram(s)", "    høyre(360 / n)", "", "for j in range(8):", "  figur(6, 40)", "  høyre(45)"])}</div><div>${skilp(gjenta(8, () => [...MANGE(6, 40), ["h", 45]]), { m: 1.2, w: 2.6, vis: false, farger: i => ["bla", "rod", "gronn", "oransje"][Math.floor(i / 6) % 4], maks: 230, alt: "Åtte sekskanter rundt samme punkt, som en rose" })}</div></div>`, los: ["Oppskriften trenger å vite to ting: antall sider **n** og lengden **s**.", "Ingenting tegnes før vi kaller på den. figur(6, 40) tegner én sekskant med side 40.", "Etter hver sekskant dreier vi 45°. 8 · 45° = 360°, så åtte sekskanter går jevnt rundt.", "Rekkefølgen er viktig: figur(40, 6) ville blitt en figur med 40 sider som er 6 lange, nesten en sirkel."] },
      { feil: "Jeg skrev høyre(90) uten innrykk, så skilpadda gikk bare rett fram.", rett: "Bare linjene som er **rykket inn**, er med i løkka. Uten innrykk gjøres høyre(90) én gang, helt til slutt." },
      { gjor: "Skriv funksjonen **figur(n, s)** i et program som har skilpadde. I Python heter kommandoene **forward**, **right** og **left**, og du starter med **from turtle import \\***. Finnes ingen datamaskin, bruk linjal og gradskive.\n\nFinn tre tall som lager et mønster du synes er pent. Skriv dem ned, så andre kan lage det samme.", navn: "Lag en rose" }
    ],
    oppg: [
      O(1, "Hva er i i hver av rundene? for i in range(5)", "0, 1, 2, 3 og 4"),
      O(1, "s er 50. Hvor lange blir de to strekene?", "50 og 70", { f: KODE(["s = 50", "fram(s)", "høyre(90)", "fram(s + 20)"]) }),
      O(2, "Spor programmet i en tabell. Hvor lang er hele streken? Hva er s til slutt?", "Strekene er 20, 30, 40, 50 og 60, til sammen 200. s er 70 til slutt.", { f: KODE(["s = 20", "for i in range(5):", "  fram(s)", "  høyre(90)", "  s = s + 10"]) }),
      O(2, "Funksjonen figur(n, s) er den samme som i eksemplet. Hva tegner kallene, og hvor lang er streken?\na) figur(5, 40)\nb) figur(40, 5)\nc) figur(3, 100)", "a) En femkant, 200.\nb) En 40-kant som ligner en sirkel, 200.\nc) En likesidet trekant, 300."),
      O(3, "Hvor lang strek tegner programmet?", "i er 0, 1 og 2 i de tre første rundene: 3 · 60 = 180. De tre siste: 3 · 30 = 90. Til sammen 270.", { f: KODE(["for i in range(6):", "  if i < 3:", "    fram(60)", "  else:", "    fram(30)", "  høyre(60)"]) }),
      O(3, "Skriv en funksjon rektangel(l, b) som tegner et rektangel. Bruk den til å tegne et på 90 · 40.", "def rektangel(l, b): for i in range(2): fram(l), høyre(90), fram(b), høyre(90). Kallet er rektangel(90, 40)."),
      O(4, "Finn feilen. Funksjonen skulle tegne et kvadrat. Hva tegner den?", "høyre(90) står ikke inne i løkka. Skilpadda går 4 · s rett fram og snur seg til slutt. Det blir én lang strek. Rykk inn den siste linja.", { f: KODE(["def kvadrat(s):", "  for i in range(4):", "    fram(s)", "  høyre(90)"]) }),
      O(4, "Skriv et program som tegner fire kvadrater med samme hjørne. Det minste har side 30, og hvert er 10 større enn det forrige. Hvor lang er hele streken?", "for i in range(4): figur(4, 30 + i · 10). Omkretsene er 120, 160, 200 og 240, til sammen 720. (Gange skrives \\* i koden.)"),
      O(5, "s starter på 100. I hver runde går skilpadda fram(s) og venstre(90), og så blir s 10 mindre. Hvor lang er streken etter 10 runder? Bruk trikset med par. Hva skjer i runde 11 og 12 hvis løkka går videre?", "100 + 90 + … + 10 = 5 par på 110 = 550. I runde 11 er s = 0, så den går ingen steder. I runde 12 er s = −10, og da rygger den 10 skritt."),
      O(5, "Lag en funksjon stjerne(n, v) der n er antall spisser og v er antall hele omganger skilpadda snurrer. Hvor mye skal den dreie i hver spiss? Test med stjerne(5, 2) på papir.", "Den dreier 360 · v : n. For stjerne(5, 2) blir det 144°. def stjerne(n, v): for i in range(n): fram(100), høyre(360 \\* v / n).")
    ] },

  { navn: "Bygg bane 10", ferd: [], km: "KM13282 KM13281",
    inn: [
`Nå kan du lese det gamle arket. Sett inn tallene, og se hva ordene betyr.`,
      { rad: [{ f: KODE(["TIL SNEGL :VEGG", "GJENTA 8 [", "  FRAM :VEGG", "  VENSTRE 90", "  VEGG = VEGG − 40 ]", "SLUTT", "", "SNEGL 400"]), t: "LOGO, 1987" }, { f: KODE(["def snegl(s):", "  for i in range(8):", "    fram(s)", "    venstre(90)", "    s = s - 40", "", "", "snegl(400)"]), t: "Python, i dag" }] },
`Det er den samme oppskriften! **TIL** er en funksjon, **GJENTA** er en løkke, og **VEGG** er en variabel. Programmet tegner åtte vegger. Den første er 400 cm, og hver ny vegg er 40 cm kortere. For hver vegg svinger skilpadda mot venstre, altså innover.`,
      { eks: "Spor programmet. Hvor lange blir de åtte veggene, og hvor mange meter planke trengs?", los: ["Lag en tabell. s starter på 400 og blir 40 mindre for hver runde.", "Veggene blir 400, 360, 320, 280, 240, 200, 160 og 120 cm.", "Bruk par: 400 + 120 = 520, 360 + 160 = 520, 320 + 200 = 520 og 280 + 240 = 520.", "4 · 520 = 2080 cm = **20,8 m**."] },
      { f: snegl({ m: 25, marg: [40, 30, 44, 54], maks: 345, rute: true, tall: true, hullet: true, kloss: true, vei: true, mal: ["4,0 m", "3,6 m", "3,2 m", "2,8 m", "2,4 m", "2,0 m", "1,6 m", "1,2 m"], alt: "Sneglehuset sett ovenfra med alle åtte veggene, sju hjørneklosser, hullet i (5, 4) og veien til ballen" }), t: "Bane 10. Én rute er 40 cm. Ballen spretter på de sju klossene og ender i hullet." },
      { gjor: "Tegn banen i ruteboka. La én rute være 40 cm.\n\n- Start nederst til venstre, og følg programmet: 10 ruter mot høyre, 9 opp, 8 mot venstre, 7 ned …\n- Sett en trekantet kloss med vinkler på 45° i hvert av de sju hjørnene.\n- Marker hullet i (5, 4). Er det 10 cm i diameter, blir det en fjerdedels rute bredt.\n- Tegn veien til ballen midt i gangen.\n\nMål med linjalen at gangen er like bred overalt. Da har du bygd den tiende banen, på papir.", navn: "Tegn Sneglehuset" },
`### Holder pengene?

Fra regnskapet har komiteen 5354,80 kr igjen. Hodan fører opp det som trengs.`,
      { tab: [["Hva", "Hvor mye", "Pris", "Sum"], ["Teppe (G)", "12,16 m²", "174,30 kr/m²", "2119,49 kr"], ["Planker", "20,8 m", "39,50 kr/m", "821,60 kr"], ["Grus (J)", "608 liter, 25 sekker", "39,90 kr per sekk", "997,50 kr"], ["**Til sammen**", "", "", "**3938,59 kr**"]] },
`5354,80 − 3938,59 = **1416,21 kr** til overs. Hjørneklossene sager Mathea av planker som ble til overs fra bane 2.

– Det går, sier Gry stille. – Det går faktisk.`
    ],
    oppg: [
      O(1, "Hvor lang er\n\na) den tredje veggen?\n\nb) den siste veggen?\n\nc) forskjellen på den første og den siste?", "a) 320 cm   b) 120 cm   c) 280 cm, som er 7 · 40"),
      O(2, "Plankene selges i lengder på 4,8 m. Hvor mange må de kjøpe til 20,8 m hvis det er lov å skjøte? Hvor mye blir til overs?", "20,8 : 4,8 ≈ 4,33, altså 5 planker. 24 − 20,8 = 3,2 m til overs."),
      O(3, "Lag en mindre snegl: Den første veggen er 300 cm, hver ny vegg er 30 cm kortere, og det er 8 vegger. Skriv programmet. Hvor lange er alle veggene til sammen? Hvor bred blir gangen?", "def som før, men s = s − 30 og kallet snegl(300). Vegger: 300, 270, 240, 210, 180, 150, 120, 90, til sammen 1560 cm = 15,6 m. Gangen blir 60 cm."),
      O(4, "Gangen i Sneglehuset er 80 cm, dobbelt så mye som C. Er det tilfeldig? Se på vegg 3 og vegg 5 på tegningen, og forklar.", "Nei. Vegg 5 går tilbake forbi vegg 3 og er to runder nyere, altså 2 · 40 cm kortere. Derfor er det alltid 2 · C mellom to vegger som ligger ved siden av hverandre."),
      O(4, "Hva ville skjedd hvis D hadde vært 9? Tegn den niende veggen. Kan banen fortsatt brukes?", "Den niende veggen blir 80 cm (2 ruter) og går fra (4, 4) til (6, 4). Den går rett over hullet i (5, 4), så banen blir ødelagt."),
      O(5, "Lag en snegl med seks sider rundt i stedet for fire: venstre(60). Prøv med en første vegg på 12 ruter, og la hver ny vegg være 1 rute kortere. Tegn på prikkark, eller bruk linjal og gradskive. Hvor mange vegger er det plass til før gangen blir trang i midten? Skriv programmet.", "def sekssnegl(s): for i in range(11): fram(s), venstre(60), s = s − 1. Med 11 vegger er de 12, 11, 10 … 2 ruter. Hvor mange du vil ha, avhenger av hvor stor plass du trenger rundt hullet.")
    ] },

  { navn: "Siste slag: Åpningsdagen", ferd: [], km: "KM13281 KM13280",
    inn: [
`Den andre lørdagen i juni henger det vimpler mellom trærne på Furumo. Køen går helt ned til veien. Borte ved jordet, der det i alle år bare sto et skilt, ligger det nå en grønn spiral med lyse trevegger.`,
      { f: (() => { const { u } = snegl3(620, 330, { cx: 5, d: 8.5, H: 5.6, f: 425, hor: 16, vegg: .8 }); return svg(620, 330, `<clipPath id="apn"><rect width="620" height="330" rx="12"/></clipPath><g clip-path="url(#apn)"><rect width="620" height="330" fill="#cfe9f7"/><path d="M0 78Q160 46 320 74T620 66V330H0z" fill="#a9d08c"/>` + u + gran(48, 112, .8) + tre(588, 88, 1) + P("M-10 14Q150 52 310 20T640 16", "none", { k: "#1d1a2f", w: 1.8 }) + Array.from({ length: 13 }, (_, i) => { const x = 14 + i * 49, y = 17 + 17 * Math.abs(Math.sin((x + 10) / 100)); return P(`M${x} ${rd(y)}h22l-11 26z`, ["#d8432a", "#f0c33c", "#3b7fc4", "#3f9b5c"][i % 4], { k: "#1d1a2f", w: 1.4 }); }).join("") + "</g>", "Sneglehuset ferdig bygd, med vegger av tre, grønt teppe og flagg med tallet 10, og vimpler over", 600); })(), stor: true },
`En eldre dame med stokk stopper foran banen. Hun sier ingenting på lenge. Så går hun langs den ytterste veggen og teller plankene med stokken.

– Fire meter, sier hun. – Og tre seksti.

– Hjørdis Furu? sier Hodan.

– Det var klassen min i 1987, sier hun. – Skolen hadde fått sin aller første datamaskin. De skrev programmet selv, og de brukte tre uker på å få spiralen til å stoppe i tide. Alt var klart. Vi manglet bare én ting.

– Teppe, sier Mathea. – Tolv kvadratmeter og litt til.

– Vi hadde ikke råd. Og så ble det sommer, og klassen gikk ut. Jeg klarte ikke å kaste arket. Men jeg ville ikke gi det bort heller. En tegning kan hvem som helst kopiere. Jeg ville at de som bygde den, skulle **forstå** den.

Hun ser på de fire. – Så jeg delte den opp i ni biter.

Mathea har brukt 27 slag på de ni første banene. Hun legger ballen på startmerket, sikter på midten av den første klossen og slår. Den treffer den første klossen, den andre, den tredje. Den forsvinner inn i spiralen. Det blir helt stille.

*Klonk.*`,
      { eks: "Hva ble gjennomsnittet til Mathea på de ti banene?", los: ["27 slag og 1 til er 28.", "28 : 10 = **2,8** slag per bane.", "Husker du kapittel 4? For å få 2,8 måtte hun klare den tiende på ett eneste slag."] },
`### Verktøykassa di

Hver bane lærte deg også en måte å arbeide på. De virker på nesten alle problemer, også dem som ikke ligner på matte.`,
      { tab: [["Når du …", "… kan du prøve"], ["har tall på ulike former", "å skrive dem på samme form"], ["ikke vet om svaret er rimelig", "et overslag først"], ["ikke ser hva som skjer", "å tegne det"], ["kjenner slutten, men ikke starten", "å gå baklengs"], ["ikke kan se det for deg", "å lage en modell"], ["har noe som er likt på to sider", "å bruke symmetri"], ["har noe stort og innviklet", "å dele det opp"], ["ikke vet hvor du skal begynne", "en tabell med små tall"], ["har målt med ulike enheter", "å gjøre om først"]] },
      { gjor: "Lag din egen minigolfbane. Tegn den på ruteark med mål, og skriv\n\n- hvor mye teppe og hvor mange meter planke den trenger\n- hva den koster\n- hvor hullet er, med koordinater\n- et program som tegner veggene\n\nBytt så ut tre av tallene med bokstaver, og skriv en lapp til hver. La noen andre finne dem.", navn: "Den ellevte banen" }
    ],
    oppg: [
      O(1, "På åpningsdagen kom det 64 voksne og 118 barn. En voksen betaler 60 kr og et barn 40 kr. Hvor mye fikk de inn?", "64 · 60 + 118 · 40 = 3840 + 4720 = 8560 kr"),
      O(2, "15 % av billettpengene går til vedlikehold. Hvor mange kroner er det av 8560 kr? Hvor mye går til leirskolen?", "10 % er 856 og 5 % er 428, til sammen 1284 kr. Til leirskolen: 7276 kr."),
      O(3, "Leirskolen koster 1450 kr for hver av de 48 elevene. Hvor mange åpningsdager som den første trengs for å samle inn alt? (Bruk 7276 kr per dag.)", "48 · 1450 = 69 600 kr. 69 600 : 7276 ≈ 9,57, altså 10 dager."),
      O(4, "En ny gruppe starter på bane 1 hvert 5. minutt, og den første starter klokka 12.00. Hver bane tar 3 minutter. Når er gruppe nummer 12 ferdig med alle ti banene?", "Gruppe 12 starter 11 · 5 = 55 minutter etter den første, klokka 12.55. Ti baner tar 30 minutter. De er ferdige 13.25."),
      O(4, "Levi står midt på bane 7 og ser at skyggen av flaggstanga er 3 m lang. Skyggen av en pinne på 1 m er 60 cm i samme øyeblikk. Hvor høy er flaggstanga?", "Skyggen er 60 % av høyden, eller 0,6 m for hver meter. 3 : 0,6 = 5 m."),
      O(5, "Bokstaven I finnes ikke på arket til Hjørdis. Hun hoppet over den fordi den ligner på tallet 1. Lag en ekstra lapp I som røper noe nytt om Sneglehuset. Svaret skal være **nøyaktig ett tall**, og den som løser den, må bruke minst to kapitler.", "Et eksempel: «I er hvor mange prosent grunnflaten til de sju klossene dekker av teppet.» 7 · 0,32 = 2,24 m². 2,24 : 12,16 ≈ 18,4 %.")
    ] }
  ],
  sam: ["Skilpadda gjør nøyaktig det du skriver: fram, høyre og venstre, sett fra dens side.", "I en regulær figur med n hjørner dreier den 360° : n i hvert hjørne.", "En løkke gjentar det som er rykket inn. i starter på 0.", "En variabel er et navn på et tall som kan endre seg. Spor programmet i en tabell når du er i tvil.", "Et vilkår (if og else) lar programmet velge. En funksjon er en oppskrift med navn som du kan bruke igjen.", "Store problemer løses med små verktøy, brukt i riktig rekkefølge."] }
])];
}
