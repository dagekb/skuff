/* Naturfag 8, kapittel 4: celler. Prøvene undersøkes i mikroskop torsdag 14. januar 2027.
   Synsfeltet i skolens mikroskop: 4,5 mm ved 40 ganger, 1,8 mm ved 100 ganger og 0,45 mm ved 400 ganger.
   Klumpen viser tette, uordnede krystaller og ingen vekstlag: den er ikke laget av noe levende. Rustistappene er fulle av bakterier. */
{
const { S, SJO, DYP, BLEK, RUST, KALK, GUL, GRONN, ROD, BLA, GRA, BUNN, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, vrakplan } = BOKER["natur-8"].v;

/* ---------- Synsfeltet krymper når forstørrelsen øker ---------- */
const loekrute = (x, y, b, h, k) => R(x, y, b, h, "#f3e3ee", k, 1.8, "#9c5b86") + C(x + b * .24, y + h * .5, Math.min(h * .2, 7), "#b06a97", 1);
const synsfelt = () => { const felt = (cx, s, t, u) => { const id = "sf" + s; let c = ""; for (let r = -9; r < 9; r++) for (let k = -9; k < 9; k++) { const b = 22 * s, h = 9 * s, x = cx + k * b + (r % 2 ? b / 2 : 0) - 4, y = 92 + r * h - 3; if (x > cx + 88 || x + b < cx - 88 || y > 180 || y + h < 4) continue; c += loekrute(x, y, b, h, Math.min(5, s)); } return `<defs><clipPath id="${id}"><circle cx="${cx}" cy="92" r="84"/></clipPath></defs>` + C(cx, 92, 84, "#fff", 0) + `<g clip-path="url(#${id})">${c}</g>` + C(cx, 92, 84, "none", 4) + TX(cx, 204, t, { s: 19 }) + TX(cx, 228, u, { s: 17, v: 500 }); }; return fig(620, 236, felt(94, 1, "40 ganger", "4,5 mm bredt") + felt(310, 2.5, "100 ganger", "1,8 mm bredt") + felt(526, 8, "400 ganger", "0,45 mm bredt"), "Løkceller sett i mikroskop med tre forstørrelser. Jo større forstørrelse, jo færre celler er det plass til i synsfeltet", 600); };
/* ---------- Skall og klump side om side ---------- */
const kalktyper = () => { const r = terning(77), rund = (cx, id, t, u, c) => `<defs><clipPath id="${id}"><circle cx="${cx}" cy="104" r="92"/></clipPath></defs>` + C(cx, 104, 92, "#f4efe0", 0) + `<g clip-path="url(#${id})">${c}</g>` + C(cx, 104, 92, "none", 4) + TX(cx, 222, t, { s: 19 }) + TX(cx, 246, u, { s: 17, v: 500 });
  const skall = seri(11, i => R(20, 8 + i * 18, 200, 18, i % 2 ? "#e6d8b8" : "#f1e8cf", 0, 1.2, "#a8946a") + seri(24, k => strek(`M${22 + k * 9} ${9 + i * 18}l${i % 2 ? 6 : -6} 16`, "#a8946a", 1.1)));
  const klump = seri(120, () => { const x = 306 + r() * 200, y = 8 + r() * 196, a = 5 + r() * 9; return P(`M${rd(x)} ${rd(y)}l${rd(a)} ${rd(-a * .5)}l${rd(a * .7)} ${rd(a * .8)}l${rd(-a * .8)} ${rd(a * .9)}l${rd(-a)} ${rd(-a * .3)}Z`, r() > .12 ? "#fbf8ee" : "#b4582a", 1.2, "#a49c86"); });
  return fig(520, 254, rund(116, "kt1", "Skjell", "ordnede lag på lag", skall) + rund(404, "kt2", "Klumpen", "korn i alle retninger", klump), "To synsfelt i mikroskop. Skjellet til venstre har jevne lag av ordnede krystaller. Klumpen til høyre har korn som ligger hulter til bulter, med enkelte rustbiter", 500); };
/* ---------- Overflate og volum ---------- */
const kube = (x, y, a, n, f) => { const d = a * .34; let u = P(`M${x} ${y}l${d} ${-d}h${a}l${-d} ${d}Z`, f, 2) + P(`M${x + a} ${y}l${d} ${-d}v${a}l${-d} ${d}Z`, f, 2) + P(`M${x + a} ${y}l${d} ${-d}v${a}l${-d} ${d}Z`, "#00000022", 0) + R(x, y, a, a, f, 0, 2); for (let i = 1; i < n; i++) { const q = a / n * i, e = d / n * i; u += strek(`M${x + q} ${y + a}V${y}l${d} ${-d}M${x} ${y + q}H${x + a}l${d} ${-d}M${x + e} ${y - e}H${x + e + a}V${y - e + a}`, S, 1.2); } return u; };
const kuber = () => fig(620, 246, kube(24, 118, 44, 1, "#f3c98a") + kube(166, 74, 88, 2, "#a9cfa6") + kube(380, 48, 132, 3, "#a9c6e4") + TX(54, 192, "1 cm", { s: 19 }) + TX(216, 192, "2 cm", { s: 19 }) + TX(456, 208, "3 cm", { s: 19 }) + TX(54, 218, "6 : 1", { s: 19, v: 700, f: ROD }) + TX(216, 218, "24 : 8 = 3 : 1", { s: 19, v: 700, f: ROD }) + TX(456, 236, "54 : 27 = 2 : 1", { s: 19, v: 700, f: ROD }), "Tre terninger med sidekant 1, 2 og 3 centimeter. Forholdet mellom overflate og volum er 6 til 1, 3 til 1 og 2 til 1", 580);
/* ---------- Rustistapp ---------- */
const rustistapp = () => fig(560, 300, R(0, 0, 560, 34, "#7b5a48", 2) + TX(76, 23, "rekka på vraket", { s: 17, f: "#fff" }) + P("M62 34C60 96 76 160 92 252C98 270 108 270 112 252C124 160 142 92 144 34Z", RUST) + strek("M84 40C84 110 92 170 100 236M108 40C112 110 110 160 106 210M126 40C124 90 122 130 118 170", "#7f3512", 2.4) + P("M176 34C178 70 184 104 192 140C196 150 202 150 204 140C212 104 216 70 218 34Z", RUST) + strek("M194 40C196 72 198 92 199 124", "#7f3512", 2.2) + strek("M122 120L282 60M122 150L282 258", S, 1.4)
  + `<defs><clipPath id="ri8"><circle cx="374" cy="164" r="112"/></clipPath></defs>` + C(374, 164, 112, "#f1c79f", 0) + `<g clip-path="url(#ri8)">` + strek("M262 100C300 90 340 124 380 104S470 100 490 90M260 176C310 160 350 196 396 180S470 176 492 170M268 244C320 226 360 256 410 240S470 240 490 232", "#c07a48", 15, 'opacity=".55"') + [[310, 112, 20], [352, 146, -34], [404, 118, 60], [444, 156, 10], [318, 188, -60], [372, 206, 24], [430, 214, -20], [352, 82, 80], [402, 254, 40], [300, 232, 12], [456, 106, -50]].map(([x, y, v]) => G(x, y, 1, R(-19, -8, 38, 16, "#f7e9a8", 8, 2) + strek("M-19 0C-28 -8 -32 8 -40 0", S, 1.4) + C(-6, 0, 2.4, "#7d8f3a", 0) + C(5, 1, 2.4, "#7d8f3a", 0), v)).join("") + "</g>" + C(374, 164, 112, "none", 3.4) + TX(374, 298, "bakterier, 2–5 µm lange", { s: 17, v: 500 }), "Rustistapper henger fra rekka. Et utsnitt i mikroskop viser stavformede bakterier mellom rustmineralene", 520);

BOKER["natur-8"].mer = [...(BOKER["natur-8"].mer || []), () => [
/* ==================== 4 CELLER ==================== */
{ navn: "Celler", f: rustistapp(),
  laer: ["bruke mikroskop og regne ut forstørrelse og virkelig størrelse", "gjøre om mellom millimeter, mikrometer og nanometer", "sammenligne celler hos dyr, planter, sopp og bakterier", "forklare hvordan formen på en celle passer til oppgaven den har", "bruke mikroskopet til å avgjøre om noe er laget av levende organismer"],
  inn: [
    `Fra rekka på vraket henger det rødbrune tapper, noen av dem en halv meter lange. De ser ut som istapper av rust. Tar du på dem, smuldrer de opp. ROV-pilot Henrik har sett dem på mange vrak og har alltid regnet dem som død materie.

«De lever,» sier Priya. «En god del av dem, i hvert fall.»

I 1991 ble det hentet opp en slik tapp fra «Titanic», på 3800 meters dyp. I den fant forskere en bakterie ingen hadde beskrevet før. I 2010 fikk den navnet *Halomonas titanicae*. Den og naboene lever i og av rusten, og de er med på å bryte ned skipet.

Torsdag 14. januar har gruppa to spørsmål med seg til laboratoriet. Lever det noe i rustistappene på «Hauktind»? Og er den hvite klumpen bygd av noe som en gang levde? Begge kan avgjøres med det samme instrumentet.`
  ],
  del: [
  { navn: "Mikroskopet", ferd: ["nf8-mikroskop"], km: "KM13867", antall: [1, 1, 1, 2, 1], inn: [
    `I 1665 så engelskmannen Robert Hooke på en tynn skive kork gjennom et mikroskop. Den var full av små, tomme rom, og han syntes den lignet en bikake. Rommene kalte han *celler*, som betyr små kamre, og navnet ble hengende. Noen år senere lagde nederlenderen Antoni van Leeuwenhoek sterkere linser og så på dammvann, blod og belegget på sine egne tenner. Det krydde av bittesmå vesener. Han kalte dem «små dyr».

Det tok over 150 år før forskerne skjønte hvor viktig det var. I dag er **celleteorien** en av grunnsteinene i biologien.`,
    { regel: "1. Alt som lever, er bygd av én eller flere celler.\n2. Cellen er den minste enheten som er levende.\n3. Nye celler kommer bare fra celler som finnes fra før.", navn: "Celleteorien" },
    `### Slik er mikroskopet bygd

Lyset går nedenfra, gjennom det du ser på, og videre gjennom to linser. **Objektivet** sitter nærmest prøven, og **okularet** er der du setter øyet. Begge forstørrer.`,
    { f: F.bilde("mikroskop", { navn: true, anim: false }) },
    { regel: "**forstørrelse = okular · objektiv**\n\nMed okular 10 og objektiv 40 blir bildet 400 ganger så stort.", navn: "Forstørrelse" },
    `Prøven må være så tynn at lyset kommer gjennom. Den kalles et **preparat**, og den ligger mellom et objektglass og et tynt dekkglass, oftest i en dråpe vann. Mange celler er nesten gjennomsiktige, så vi farger dem med for eksempel jodløsning eller metylenblått.

Begynn alltid med det *svakeste* objektivet. Da ser du et stort område og finner fram. Still skarpt, flytt det du er ute etter til midten, og bytt så til et sterkere.`,
    { f: synsfelt(), stor: true, t: "Løkhud. Når forstørrelsen øker ti ganger, blir **synsfeltet** ti ganger smalere." },
    { gjor: "**Du trenger:** mikroskop, objektglass, dekkglass, rødløk, pinsett, vann, salt, pipette, kjøkkenpapir.\n\n1. Riv av en liten bit av den tynne, røde hinnen på utsiden av et løkskjell. Legg den flatt i en dråpe vann, og senk dekkglasset skrått ned så det ikke blir luftbobler.\n2. Se på 40 og så 100 ganger. Tegn tre celler med navn på delene du ser.\n3. Drypp sterkt saltvann ved den ene kanten av dekkglasset. Sug vannet over med papir ved den andre.\n4. Se på de samme cellene i fem minutter.\n\n**Det du ser:** Det røde trekker seg sammen midt i cellen, men selve formen på cellen er uendret.\n\n**Forklaringen:** Vann går ut av cellen, mot det salte vannet. Den myke innsiden krymper. Den stive **celleveggen** blir stående.\n\n**Sikkerhet:** Dekkglass knuser lett og er skarpe. Knust glass skal i egen boks.", navn: "Forsøk: Løk under press" },
    `### Å måle det du ikke kan se

En millimeter er for grovt når du snakker om celler. Vi trenger mindre enheter.`,
    { regel: "1 mm = 1000 µm (**mikrometer**)\n\n1 µm = 1000 nm (**nanometer**)\n\nFra mm til µm: gang med 1000. Fra µm til mm: del på 1000.", navn: "Små enheter" },
    { f: F.bilde("storrelser", { navn: true, anim: false }) },
    { eks: "Ravna ser på løkhud med 100 ganger forstørrelse. Synsfeltet er 1,8 mm bredt, og det er plass til ni celler på rad etter lengden. Hvor lang er en celle?", los: ["**Gjør om:** 1,8 mm · 1000 = 1800 µm.", "**Del på antallet:** 1800 µm : 9 = 200 µm.", "**Svar:** En celle er omtrent 200 µm, eller 0,2 mm, lang.", "**Rimelig?** Løkceller er store. En vanlig dyrecelle er 10–30 µm."] },
    { eks: "På et foto i en bok er en bakterie 24 mm lang. I virkeligheten er den 3 µm. Hvor mange ganger er bildet forstørret?", los: ["**Samme enhet:** 24 mm = 24 000 µm.", "**Forstørrelsen:** 24 000 µm : 3 µm = 8000.", "**Svar:** 8000 ganger. Så mye kan et vanlig lysmikroskop ikke gi med skarpt bilde. Fotoet må være tatt med et elektronmikroskop."] },
    `### Der lyset gir opp

Hvorfor ikke bare sette på sterkere linser? Fordi lyset selv er for grovt. Synlig lys er bølger som er 400–700 nm lange. Detaljer som er mye mindre enn halvparten av det, flyter sammen, akkurat som du ikke kan kjenne formen på et frø gjennom en vott. Grensen går ved omtrent 0,2 µm. Du kan godt forstørre mer, men bildet blir bare større, ikke skarpere.

Et **elektronmikroskop** bruker elektroner i stedet for lys, og de har mye kortere bølgelengde. Det kan vise virus og hinnene inni en celle. Men prøven må ligge i vakuum, så det du ser på, er dødt.`,
    { feil: "«Jo større forstørrelse, jo bedre bilde.»", rett: "Med større forstørrelse ser du et mindre område, bildet blir mørkere, og det er vanskeligere å stille skarpt. Bruk den *minste* forstørrelsen som viser det du trenger." }
  ], oppg: [
    { grad: 1, sp: "Et mikroskop har okular 10 og objektivene 4, 10 og 40. Hvilke tre forstørrelser kan det gi?", svar: "40, 100 og 400 ganger" },
    { grad: 2, sp: "Gjør om.\n\na) 0,05 mm til µm\n\nb) 250 µm til mm\n\nc) 0,3 µm til nm", svar: "a) 50 µm b) 0,25 mm c) 300 nm" },
    { grad: 3, sp: "Med 400 ganger forstørrelse er synsfeltet 0,45 mm bredt. En encellet alge dekker en tredel av bredden. Hvor lang er den i µm?", svar: "0,45 mm = 450 µm. 450 µm : 3 = 150 µm." },
    { grad: 4, sp: "En elev finner ingenting når objektivet er byttet fra 4 til 40, selv om bildet var skarpt og fint. Gi to mulige årsaker og hva eleven bør gjøre.", svar: "Det eleven så på, lå ikke midt i feltet. Synsfeltet blir ti ganger smalere og har mistet det. Eller bildet er ute av fokus, for skarphetsområdet er mye tynnere ved stor forstørrelse. Gå tilbake til det svakeste objektivet, midtstill og still skarpt, gå via det mellomste, og finjuster forsiktig." },
    { grad: 5, sp: "En nettbutikk selger et «digitalt mikroskop med 5000 ganger forstørrelse» som bruker vanlig lys. Forklar hva kunden kommer til å se, og hvorfor tallet ikke sier hvor godt mikroskopet er.", svar: "Bildet blir stort, men uskarpt. Med synlig lys kan man ikke skille detaljer som er mindre enn omtrent 0,2 µm. Det tilsvarer 1 mm på bildet når det er forstørret 5000 ganger, så alt blir grøtete. Det som teller, er hvor små detaljer som kan skilles, ikke hvor stort bildet er." },
    { grad: 5, sp: "Forklar hvorfor det var mulig å oppdage bakterier på 1600-tallet, men ikke virus før på 1900-tallet. Bruk størrelsene i forklaringen.", svar: "Bakterier er omtrent 1–5 µm og kan ses med gode linser og vanlig lys. De fleste virus er 0,02–0,3 µm, altså under eller rundt grensen for lysmikroskopet. Først da elektronmikroskopet kom på 1930-tallet, kunne man se dem." }
  ] },

  { navn: "Fire slags celler", ferd: ["nf8-celler"], km: "KM13867", antall: [1, 2, 1, 1, 1], inn: [
    `Alle celler har noen ting felles. De har en **cellemembran**, en tynn hinne som bestemmer hva som slipper inn og ut. De er fylt med **cytoplasma**, en geléaktig væske der det meste skjer. Og de har **DNA**, oppskriften på hvordan organismen skal bygges og drives.

Utover det er forskjellene store. Den største går ikke mellom planter og dyr, men mellom celler med og uten kjerne.

### Dyrecellen

I en dyrecelle ligger DNA-et i en **cellekjerne**. **Mitokondriene** er stedet for celleånding: Der reagerer sukker med oksygen, og energien blir gjort om til en form cellen kan bruke. En muskelcelle har tusenvis av dem. **Ribosomene** er små fabrikker som lager proteiner etter oppskriften i DNA-et.`,
    { f: F.bilde("dyrecelle", { navn: true, anim: false }) },
    `### Plantecellen

Plantecellen har de samme delene som dyrecellen, og tre til. **Celleveggen** av cellulose ligger utenpå membranen og gjør cellen stiv. **Kloroplastene** er grønne og driver fotosyntese. Den store **vakuolen** er en sekk med vann som presser mot veggen. Når planten tørster, synker trykket, og bladene henger.`,
    { f: F.bilde("plantecelle", { navn: true, anim: false }) },
    `Legg merke til at planter har *både* kloroplaster og mitokondrier. Kloroplastene lager sukker. Mitokondriene frigjør energien i det. Planter ånder hele døgnet, akkurat som du gjør.

### Soppcellen og bakterien

Sopp er verken planter eller dyr. Soppcellene har kjerne og cellevegg, men veggen er av **kitin**, det samme stoffet som i skallet til en krabbe. De har ikke kloroplaster og må få næring utenfra. Gjær er sopp med én celle. I andre sopper sitter cellene på rekke i lange tråder.

**Bakterien** er av et helt annet slag. Den er omtrent ti ganger mindre, og DNA-et ligger fritt i cytoplasmaet. Den har ingen kjerne og ingen mitokondrier. Til gjengjeld er den rask: Under gode forhold kan noen bakterier dele seg hvert tjuende minutt.`,
    { f: F.bilde("soppcelle", { navn: true, anim: false, maks: 380 }), t: "Celler i en sopptråd, 5–10 µm brede" },
    { f: F.bilde("bakterie", { navn: true, anim: false, maks: 380 }), t: "Bakterie, 1–5 µm" },
    { tab: [["", "Dyr", "Plante", "Sopp", "Bak\u00ADterie"], ["Celle\u00ADkjerne", "ja", "ja", "ja", "nei"], ["Celle\u00ADvegg", "nei", "cellu\u00ADlose", "kitin", "ja*"], ["Kloro\u00ADplast", "nei", "ja", "nei", "nei"], ["Mito\u00ADkondrie", "ja", "ja", "ja", "nei"], ["Ribo\u00ADsom", "ja", "ja", "ja", "ja"]], t: "* Veggen hos bakterier er av andre stoffer enn cellulose og kitin." },
    { visste: "Mitokondrier har sitt eget DNA og sin egen membran, og de deler seg på egen hånd inni cellen. De er på størrelse med bakterier. Forskerne mener at det er nettopp det de en gang *var*: For halvannen til to milliarder år siden tok en celle opp en bakterie uten å fordøye den. De to levde videre sammen. Kloroplastene har en lignende historie.", navn: "Gjesten som ble boende" },
    `### Form og oppgave

Kroppen din har rundt 200 ulike celletyper. Nesten alle har det samme DNA-et, men de bruker ulike deler av det. Slik blir de **spesialiserte**. Ser du på formen, kan du ofte gjette oppgaven.`,
    { f: F.bilde("celler", { navn: true, anim: false }), stor: true },
    { tab: [["Celle", "Bygning", "Oppgave"], ["Rød blodcelle", "Flat og bøyelig, uten kjerne", "Får plass til mye oksygen, og kommer gjennom trange årer"], ["Nervecelle", "Lange utløpere", "Sender signaler langt og fort"], ["Muskelcelle", "Mange mitokondrier", "Trenger mye energi for å trekke seg sammen"], ["Rothårscelle", "Lang, tynn utvekst", "Stor overflate som tar opp vann"]] },
    `Like celler som arbeider sammen, danner et **vev**. Flere slags vev danner et **organ**, som hjertet eller et blad. Organer som samarbeider, danner et **organsystem**.

### Hvorfor celler er små

Alt cellen trenger, må gjennom membranen, altså *overflaten*. Alt den bruker, bruker den i hele *volumet*. Se hva som skjer når noe vokser:`,
    { f: kuber(), t: "Overflate i cm² mot volum i cm³. Den største terningen har bare en tredel så mye overflate for hver kubikkcentimeter." },
    { eks: "Vis at tallene for terningen på 2 cm stemmer, og forklar hva det betyr for en celle.", los: ["**Overflaten:** Seks sider på 2 cm · 2 cm: 6 · 4 cm² = 24 cm².", "**Volumet:** 2 cm · 2 cm · 2 cm = 8 cm³.", "**Forholdet:** 24 : 8 = 3. Terningen på 1 cm har 6.", "**Betydningen:** Når sidekanten dobles, får innholdet halvparten så mye overflate per volum. En celle som vokser for mye, rekker ikke å ta opp nok oksygen og næring. Derfor deler den seg i stedet."] },
    `Dette er en viktig grunn til at cellene i en elefant stort sett ikke er større enn cellene i en mus. Elefanten har bare *flere*. Og det er grunnen til at celler som skal ta opp mye, er flate, lange eller fulle av folder.`,
    { tenk: "I tarmen har cellene tusenvis av små utvekster på den siden som vender mot maten. Hva er vitsen med dem?", svar: "De gjør overflaten mange ganger større uten at cellen får større volum. Da kan den ta opp mye mer næring på samme tid." }
  ], oppg: [
    { grad: 1, sp: "Hvilke av delene finnes både i dyreceller og planteceller: cellemembran, cellevegg, cellekjerne, kloroplast, mitokondrie?", svar: "Cellemembran, cellekjerne og mitokondrie. Cellevegg og kloroplast finnes bare i plantecellen." },
    { grad: 2, sp: "Hvilken celle er dette? «Den har cellevegg og kjerne, men ikke kloroplaster, og veggen er av kitin.»", svar: "En soppcelle." },
    { grad: 3, sp: "Forklar hvorfor en rød blodcelle er flat, og hva den vinner på å ikke ha kjerne.", svar: "Den flate formen gir stor overflate for volumet, så oksygen kommer raskt inn og ut. Uten kjerne er det mer plass til stoffet som binder oksygen (hemoglobin)." },
    { grad: 3, sp: "En salat som har vært frosset, er helt slapp når den tiner. Forklar hva som har skjedd med cellene.", svar: "Vann utvider seg når det fryser. Isen har sprengt hull i celleveggene og membranene. Når isen tiner, renner vannet ut, og vakuolene kan ikke lenger presse mot veggene. Derfor blir salaten slapp." },
    { grad: 4, sp: "Regn ut overflate, volum og forholdet mellom dem for en terning på 4 cm. Hva skjer med forholdet når sidekanten blir dobbelt så lang?", svar: "Overflate: 6 · 16 cm² = 96 cm². Volum: 64 cm³. Forhold: 96 : 64 = 1,5. For 2 cm var det 3. Når sidekanten dobles, blir forholdet halvert." },
    { grad: 5, sp: "Du får et mikroskopbilde av ukjente celler. De er 6 µm lange, har cellevegg og kjerne, ingen grønn farge, og flere av dem har en liten knopp på siden. Hva er det, og hvordan resonnerer du? Hva ville fått deg til å skifte mening?", svar: "Kjernen utelukker bakterier. Celleveggen utelukker dyr. Ingen kloroplaster og liten størrelse taler mot planter. Knoppene er celler som deler seg slik gjær gjør. Trolig gjær, en sopp. Hvis cellene viste seg å lage sukker i lys, eller hvis det «grønne» bare var falmet, måtte svaret vurderes på nytt. (Noen planteceller, som løk, mangler også kloroplaster.)" },
    { grad: 5, sp: "Antibiotika er medisiner som dreper bakterier uten å skade kroppens egne celler. Bruk tabellen til å foreslå hvilke deler av bakterien det er lurt å angripe, og hvorfor.", svar: "Celleveggen er et godt mål. Bakterier har den, men dyreceller har den ikke. Penicillin virker nettopp ved å ødelegge oppbyggingen av bakteriens cellevegg. Ribosomene kan også være et mål, fordi bakterienes er litt ulike våre. Men det krever at medisinen skiller godt mellom dem." }
  ] },

  { navn: "Test deg selv", km: "KM13867 KM13855", inn: [
    `En mikroskopoppgave består nesten alltid av to ting på en gang: *måling* og *tolking*. Målingen sier hvor stort noe er. Tolkingen sier hva det er. Hold dem fra hverandre. «Avlang, 4 µm, uten kjerne» er en observasjon. «Bakterie» er en konklusjon.

Tegn det du ser, ikke det du venter å se. En tegning fra mikroskopet skal ha ren strek, navn på delene, forstørrelsen og helst en målestokk.

Pass på det som bare *ligner*. Luftbobler er runde med tykk, svart kant. Støv og fibre fra papir er ofte skarpere enn alt annet i bildet. Begge er blitt tegnet som celler av mange elever før deg, med navn og piler. Er du i tvil, så lag et nytt preparat og se etter. Det som virkelig hører til prøven, finner du igjen der også.`,
    { eks: "Du ser celler i en prøve fra en dam. De er omtrent 30 µm lange, har kjerne, cellevegg og grønne korn, og noen av dem svømmer rundt med to tynne haler. Hva slags celler er det?", navn: "Mønstersvar: å bestemme en celle", los: ["**Observasjoner:** 30 µm, kjerne, cellevegg, grønne korn, haler.", "**Kjerne:** Det er ikke bakterier.", "**Grønne korn:** Trolig kloroplaster. Da er det ikke dyr eller sopp.", "**Haler:** Landplanter har ikke celler som svømmer slik. Det finnes en gruppe til med kloroplaster: alger.", "**Konklusjon:** En encellet grønnalge. Svaret er godt fordi hver observasjon brukes til å utelukke noe, og fordi den opplysningen som *ikke* passer med en vanlig plante, blir tatt på alvor og ikke hoppet over."] },
    `### Saken: levende eller dødt?

Først rustistappen. Med 400 ganger forstørrelse ser elevene et virvar av gule og brune korn. Priya drypper på litt farge som fester seg til levende celler, og plutselig er det staver overalt. De er 2 til 5 µm lange og har ingen kjerne.

«Så det er bakterier som ruster skipet?» spør Kasper.

«De hjelper til,» sier Priya. «Jern ruster uten dem også. Men noen av dem henter energi fra jernet, slik du henter energi fra brødskiva. Dypt inne i tappen er det ikke oksygen. Der lever det andre, som lager en gass som lukter råttent egg og tærer på stålet.»

Så klumpen. Ved siden av legger de et blåskjell fra fjæra. Begge er kalsiumkarbonat, og begge bruser med eddik. Konservatoren har slipt en skive av hver, så tynn at lyset går gjennom.`,
    { f: kalktyper() },
    `Et skjell blir bygd av levende celler, litt etter litt. Cellene styrer hvor krystallene får vokse, og de legger dem i jevne lag. Sånn er det med snegler, muslinger, koraller og kalkrørene til ormene også. Hver har sitt mønster, og mønsteret er signaturen til cellene.

Klumpen har ingen slik signatur. Kornene ligger hulter til bulter, med rustbiter imellom. Det er ikke spor av verken lag eller celler, bare noen kalkrør helt ytterst, der ormer har slått seg ned etterpå.

Dermed stryker de Kaspers andre hypotese også. Kalken er ikke laget av noe levende. Den er blitt til av kjemi alene, og den kom fra *noe i lasten*. Kasper tar det pent. «To strøkne hypoteser er to ting vi vet,» sier han.`
  ], oppg: [
    { grad: 1, sp: "Skriv de fire celletypene fra kapitlet, og ett kjennetegn på hver.", svar: "For eksempel: dyrecelle (ingen cellevegg), plantecelle (kloroplaster), soppcelle (vegg av kitin), bakterie (ingen kjerne)." },
    { grad: 2, sp: "En bakterie i rustistappen er 4 µm lang. Hvor lang blir den på et bilde som er forstørret 400 ganger? Svar i mm.", svar: "4 µm · 400 = 1600 µm = 1,6 mm" },
    { grad: 3, sp: "Skriv to observasjoner og én konklusjon fra undersøkelsen av rustistappen.", svar: "Observasjoner: Det er staver på 2–5 µm, og de har ingen kjerne. De tar opp farge som fester seg til levende celler. Konklusjon: Det lever bakterier i rustistappen." },
    { grad: 3, sp: "Hvorfor var det viktig å legge et blåskjell ved siden av klumpen? Hvilken rolle har blåskjellet i undersøkelsen?", svar: "Blåskjellet er en kontroll. Det viser hvordan kalk laget av levende celler ser ut med samme utstyr og samme framgangsmåte. Uten det ville de ikke visst hva de skulle se etter, eller om utstyret kunne vise det." },
    { grad: 4, sp: "En bakterie deler seg hvert tjuende minutt. Hvor mange blir det av én bakterie på fire timer? Hvorfor blir det likevel ikke så mange i virkeligheten?", svar: "Fire timer er 12 delinger: 2 ganget med seg selv 12 ganger er 4096. I virkeligheten tar næringen slutt, avfallsstoffene hoper seg opp, og noen dør eller blir spist. På bunnen av fjorden er det dessuten kaldt, og da går delingen mye saktere." },
    { grad: 4, sp: "Noen bakterier og alger lever ved vraket i 7 °C, andre i varme kilder på 70 °C. Forklar hvorfor alle likevel regnes som bygd etter samme plan. Nevn tre deler de har felles.", svar: "Alle celler har cellemembran, cytoplasma, DNA og ribosomer. Det tyder på at alt liv har felles opphav. Det som skiller dem, er blant annet hvilke proteiner de lager, og hvilken temperatur proteinene tåler." },
    { grad: 5, sp: "«Klumpen har ikke lag, altså har det aldri vært noe levende i den.» Er dette en gyldig slutning? Drøft hva undersøkelsen faktisk viser, og hva slags funn som ville gjort konklusjonen sterkere.", svar: "Undersøkelsen viser at *kalken* ikke er bygd opp slik levende celler bygger skjell. Den viser ikke at det aldri har levd noe i eller på klumpen. Det satt jo kalkrør utenpå. Konklusjonen blir sterkere hvis flere skiver fra ulike klumper viser det samme, og hvis de sammenligner med flere slags kalk fra dyr. Den leskede kalken i kjernen (kapittel 3) støtter også slutningen, for den finnes ikke i skjell." },
    { grad: 5, sp: "Lag en modell av en celle med ting du finner i et kjøkken. Velg selv celletype. Forklar hva hver ting står for, og skriv to ting modellen viser feil.", svar: "For eksempel plantecelle: skoeske (cellevegg), plastpose (membran), gelé eller vann (cytoplasma), plomme (kjerne), vannballong (vakuole), grønne druer (kloroplaster), bønner (mitokondrier). Feil: Målestokken stemmer ikke, membranen er i virkeligheten mye tynnere, delene beveger seg, og en ekte celle har tusenvis av ribosomer og mange flere slags deler." }
  ] }
  ],
  sam: ["Alt liv er bygd av celler, og nye celler kommer bare fra celler.", "Forstørrelse = okular · objektiv. Synsfeltet blir smalere når forstørrelsen øker.", "1 mm = 1000 µm, og 1 µm = 1000 nm. Lysmikroskopet kan ikke vise detaljer under omtrent 0,2 µm.", "Alle celler har membran, cytoplasma, DNA og ribosomer. Bakterier har ikke kjerne.", "Planteceller har cellevegg av cellulose, kloroplaster og stor vakuole. Soppceller har vegg av kitin.", "Formen på en celle passer til oppgaven: lang, flat eller full av folder.", "Små celler har mye overflate for hvert volum. Derfor vokser store dyr ved å få flere celler, ikke større."]
}
]];
}
