/* Naturfag 2, kapittel 2: september. Stoffer, magnet, blanding, smelting og frysing. Dingsen dukker opp på stolpen. Plaskomat 2 (tråden) virker, til frosten kommer. */
BOKER["natur-2"].mer = [...(BOKER["natur-2"].mer || []), () => {
const { S, P, C, E, R, G, TX, EM, N, fig, klipp, scene, ark, person, selma, sol, sky, bolge, FOLK, hodet, ho, midt, d, dyr, bilde, ut, pil, merk, skilt, lys, farget, draape, lupen, dings, potte, plaskomat, glasset, TRAAD, vannet, drivhus, loggside, kort, strek, kasser, jn, felt, telletabell, soyle } = BOKER["natur-2"].v();
const mat = id => F.materiale(id), ting = id => F.ting(id);
/* ---------- Tegninger ---------- */
const bilde2 = () => drivhus("september", { alt: "Drivhuset i september. Barna fikser. Selma har flyttet inn i badekaret, og noe brunt henger på stolpen.", kar: { munn: "ler" },
  inne: G(724, 556, .8, person("una", { munn: "o", v: [-32, -112], se: -3 })), foran: G(470, 632, .9, person("omar", { munn: "smil", h: [44, -84], over: hestesko(56, -98, .5) })) + G(396, 634, .84, person("mira", { munn: "ler", v: [-40, -70] })) + G(884, 634, .84, person("leo", { munn: "smil", v: [-44, -70], over: G(-50, -46, .62, bottet("#4a8fd6")) })) + [[566, 620], [600, 628], [628, 616], [540, 630]].map(([x, y], i) => G(x, y, .5, spik(0, 0, i * 40))).join("") });
const bottet = f => P("M-30 -40H30L22 20H-22Z", f, 3) + E(0, -40, 30, 7, "#dfe9f5", 2.6) + farget("M-30 -42Q0 -88 30 -42", S, 3);
const spik = (x, y, v = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${v}) scale(${s})">` + P("M-30 -3H26L34 0L26 3H-30Z", "#aeb6c6", 2) + R(-36, -8, 6, 16, "#8d96a8", 2, 2) + "</g>";
const hestesko = (x, y, s = 1, v = 0) => `<g transform="translate(${x} ${y}) rotate(${v}) scale(${s})">` + P("M-40 40V-6C-40 -60 40 -60 40 -6V40H16V-4C16 -28 -16 -28 -16 -4V40Z", "#d8432a", 3) + P("M-40 40V18H-16V40ZM40 40V18H16V40Z", "#dfe3ec", 3) + lys("M-30 4V-8C-30 -26 -18 -38 -6 -41", 4) + "</g>";
const ding = () => fig(300, 360, `<rect width="300" height="360" rx="20" fill="#eef6ee"/>` + dings(132, 180, 1.55, { stolpe: true }), "Dingsen på stolpen: brun og spiss, med en tynn tråd rundt midten", 300);
// Tre glass: tråden suger eller suger ikke. nr 0 før, 1 etter
const sugeprove = () => { const V = [["bomullstråd", TRAAD, 1, 4], ["kjøkkenpapir", "#fff", 1, 9], ["bånd av plast", "#f09ac0", 0, 5]];
  return scene(1000, 400, `<rect width="1000" height="400" fill="#eef7fc"/>` + R(-10, 326, 1020, 90, "#d8a468", 0, 2.4) + V.map(([t, f, suger, w], i) => { const x = 170 + i * 330; const bue = `M${x - 52} 292C${x - 50} 220 ${x - 58} 142 ${x - 10} 142C${x + 40} 142 ${x + 48} 180 ${x + 50} 236`; return G(x - 58, 326, 1.35, glasset(.75, "#4a8fd6")) + G(x + 62, 326, 1.05, glasset(suger ? .3 : 0, "#4a8fd6")) + farget(bue, S, w + 5) + farget(bue, suger ? "#8fc0ef" : f, w) + (suger ? draape(x + 51, 258, .42, "#4a8fd6") : "") + TX(x, 376, t, { s: 32 }); }).join(""), "Tre glass med blått vann. Bomullstråd og kjøkkenpapir har sugd vann over i et tomt glass. Båndet av plast har ikke det."); };
const plask2 = () => scene(1000, 420, `<rect width="1000" height="420" fill="#eaf6fb"/>` + R(-10, 330, 1020, 100, "#d8a468", 0, 2.4) + plaskomat(330, 330, 2.7, { hva: "liten" }) + [[322, 164, 316, 132], [352, 86, 382, 80], [450, 104, 462, 134]].map(q => pil(...q, "#2f74c4", 5)).join("") + merk(150, 80, "tråd av bomull", 340, 92, { fx: 262, fy: 78 }) + merk(150, 250, "vann", 286, 240, { fx: 190, fy: 242 }) + merk(640, 250, "jord", 500, 226, { fx: 606, fy: 244 }) + G(820, 372, 1.45, person("mira", { munn: "ler", v: [-44, -104], h: [44, -104] })), "Plaskomat nummer 2: Tråden suger vann fra glasset og opp til jorda.");
const drypp = (tekst, f, b = 320) => scene(b, 260, `<rect width="${b}" height="260" fill="${f}"/>` + tekst, "");
const magnetfang = () => scene(1000, 380, `<rect width="1000" height="380" fill="#e6d8b8"/>` + [...Array(110)].map((_, i) => E((i * 173) % 1000, 60 + (i * 97 + 20) % 320, 8 + i % 4 * 3, 6 + i % 3 * 2, ["#cdbb92", "#b8a57c", "#ddcfa9", "#a99a7a"][i % 4], 1.2)).join("") + hestesko(500, 116, 2) + [[446, 216, 84], [466, 226, 100], [556, 220, 92], [534, 230, 76], [450, 250, 20], [548, 262, 160]].map(([x, y, v]) => spik(x, y, v, 1.1)).join("") + [[170, 240, 20], [760, 320, -30], [860, 160, 60], [300, 330, -12]].map(([x, y, v]) => spik(x, y, v, 1.1)).join("") + [[180, 240, 420, 200], [720, 300, 580, 220]].map(q => farget(`M${q[0] + 30} ${q[1] - 30}Q${(q[0] + q[2]) / 2} ${q[1] - 70} ${q[2]} ${q[3]}`, "#fff", 4, 'stroke-dasharray="4 12"')).join(""), "En magnet trekker spikre opp av grusen");
// Salt i vann: tre glass. Prikkene viser saltet
const saltglass = steg => (x, y, b, h) => G(x, y + h * .46, h / 74, glasset(.75, "#9ed2ee") + (steg === 0 ? P("M-14 -3Q0 -22 14 -3Z", "#fff", 1.6) : steg === 1 ? [[-10, -14], [6, -22], [-4, -32], [11, -9], [-12, -26], [3, -8]].map(([a, c]) => C(a, c, 1.6, "#fff", .6)).join("") + farget("M8 -76L-2 -12", S, 5) + farget("M8 -76L-2 -12", "#c9cfda", 2.6) : ""));
const fordamp = () => { const t = ["Dag 1", "Dag 3", "Dag 6"], n = [16, 8, 0]; return ark(1000, 270, t.map((q, i) => { const x = 170 + i * 330; return P(`M${x - 120} 150H${x + 120}Q${x + 104} 196 ${x + 60} 198H${x - 60}Q${x - 104} 196 ${x - 120} 150Z`, "#f4f6fa", 3) + (n[i] ? P(`M${x - 116 + (16 - n[i]) * 2} ${166 - n[i]}H${x + 116 - (16 - n[i]) * 2}Q${x + 96} 190 ${x + 58} 191H${x - 58}Q${x - 96} 190 ${x - 116 + (16 - n[i]) * 2} ${166 - n[i]}Z`, "#9ed2ee", 1.6) : [...Array(17)].map((_, k) => R(x - 74 + k * 9, 182 - (k * 7) % 9, 7, 7, "#fff", 1, 1.4)).join("")) + (n[i] ? [-50, 0, 50].map(k => farget(`M${x + k} 136q-10 -16 0 -30t0 -30`, "#8fb9d4", 4)).join("") : "") + TX(x, 244, q, { s: 32 }); }).join(""), "Vannet fordamper fra tallerkenen, og saltet ligger igjen"); };
const isglass = () => { const g = (x, hva) => { const y = 300; return (hva === "is" ? klipp(`<path d="M${x - 78} 90H${x + 78}L${x + 64} ${y}H${x - 64}Z"/>`, `<rect x="${x - 90}" y="122" width="180" height="200" fill="#d6ecfa"/>` + farget(`M${x - 40} 160l22 40l-14 30M${x + 30} 150l-10 34l22 26M${x - 10} 250l24 -20`, "#fff", 4)) : klipp(`<path d="M${x - 78} 90H${x + 78}L${x + 64} ${y}H${x - 64}Z"/>`, `<rect x="${x - 90}" y="146" width="180" height="200" fill="${vannet}"/>`)) + P(`M${x - 78} 90H${x + 78}L${x + 64} ${y}H${x - 64}Z`, "none", 3.4) + farget(`M${x - 92} 146H${x + 92}`, "#d8432a", 5) + TX(x, 344, hva === "is" ? "is" : "vann", { s: 34 }); };
  return ark(1000, 360, g(250, "vann") + g(700, "is") + TX(480, 130, "fryser", { s: 30 }) + pil(410, 190, 546, 190, S, 7) + EM(478, 250, "❄️", 52) + TX(890, 128, "Isen er", { s: 28, v: 600 }) + TX(890, 160, "over streken!", { s: 28, v: 600 }), "Et beger med vann til en strek. Når vannet fryser, står isen over streken."); };
const frosten = () => scene(1000, 400, `<rect width="1000" height="400" fill="#cfdff0"/>` + R(-10, 318, 1020, 90, "#d8a468", 0, 2.4) + G(300, 318, 2.5, R(-32, -14, 64, 14, "#c98f55", 2, 2.4) + potte(58, 0, 1, "vissen") + G(0, -14, 1, klipp('<path d="M-22 -62H22L18 0H-18Z"/>', '<rect x="-24" y="-52" width="48" height="60" fill="#d6ecfa"/>') + P("M-20 -52C-10 -66 12 -66 20 -52Z", "#d6ecfa", 1.6) + P("M-22 -62H22L18 0H-18Z", "none", 2.6) + farget("M-8 -62L-2 -44L-10 -30L0 -14L-6 0M-2 -44L12 -38L18 -26M0 -14L14 -8", S, 2.2))) + G(720, 372, 1.45, person("omar", { munn: "trist", v: [-40, -84], h: [40, -84] })) + G(888, 372, 1.45, person("una", { munn: "o", v: [-46, -80] })) + [[90, 70], [180, 40], [470, 60], [560, 110], [640, 40], [960, 90], [60, 200]].map(([x, y]) => EM(x, y, "❄️", 30)).join(""), "Vannet i glasset har frosset, og glasset er sprukket");
return [
{ navn: "Vi fikser", f: bilde2(),
  laer: ["å velge stoff som passer til jobben", "hva en magnet drar på", "å blande og å skille stoffer", "hva som skjer når noe smelter og fryser"],
  inn: [
    "**September.** Bladene på bjørka er gule. I drivhuset er det travelt. Barna har feid gulvet og vasket glasset. Selma har flyttet inn i det gamle badekaret. «Innendørs sjø!» sier Selma og plasker.",
    { f: ding(), side: true },
    "Una skal feie bak stolpen. Da stopper hun. «Se! Hva er dette?» Noe brunt sitter fast der. Det er spisst og tørt, og ikke lenger enn en tommel. En tynn tråd går rundt midten.",
    "Det var ikke der i august. Bla tilbake og se selv! Leo vil røre ved det. «Nei», sier Omar. «Vi vet ikke hva det er. Da lar vi det være i fred.» Barna kaller det **Dingsen**.",
    { gjor: "Les av termometrene, og tell pottene med noe grønt i.", navn: "Loggboka", f: loggside(1), bred: true }
  ],
  del: [
  { navn: "Riktig stoff til jobben", ferd: ["nf2-stoffer"], km: "KM13809", antall: 1, inn: [
    "Det blåser inn gjennom den knuste ruta. Hva skal den nye ruta være laget av? «Papp», sier Leo. «Tre», sier Omar. «Da blir det mørkt», sier Mira.",
    "Alt er laget av et **stoff**, for eksempel tre, glass, metall, plast eller ull. Hvert stoff har sine **egenskaper**. En egenskap forteller hvordan stoffet er.",
    { f: kort([[mat("glass"), "glass"], [mat("tre"), "tre"], [mat("metall"), "metall"], [mat("plast"), "plast"], [mat("ull"), "ull"], [mat("papir"), "papir"], [mat("gummi"), "gummi"], [mat("bomull"), "bomull"]], { kol: 4, h: 196 }), t: "Åtte stoffer. Hvilke har du på deg nå?" },
    "Disse ordene bruker vi om egenskaper:\n- **Gjennomsiktig**: Du kan se gjennom det.\n- **Vanntett**: Vannet kommer ikke gjennom.\n- **Stivt** eller **bøyelig**: Kan du bøye det?\n- **Hardt** eller **mykt**: Kan du trykke det sammen?\n- **Suger vann**: Vannet trekker inn i det.",
    { eks: "Hvilket stoff passer til ruta i drivhuset?", los: ["Lyset må inn. Da må stoffet være **gjennomsiktig**. Papp og tre er ute.", "Regnet må ikke komme inn. Stoffet må være **vanntett**.", "Vinden må ikke bøye det. Stoffet må være **stivt**.", "Glass passer. Noen harde typer plast passer også. De knuser ikke så lett."] },
    "Áhkku setter inn den nye ruta. Knust glass er en jobb for voksne. Nå kommer lyset inn, men ikke vinden.",
    { regel: "Først spør vi: **Hva skal det brukes til?** Så velger vi stoffet med de riktige egenskapene." },
    "### Hvilken tråd drikker?\nHusker du Plaskomaten? Vannet kom altfor fort. Mira har en idé. «Kjøkkenpapir suger vann. Kan en tråd suge vannet over til potta?» Hvilken tråd er best? Det må prøves.",
    { gjor: "Dere trenger tre glass med vann, tre tomme glass og litt matfarge. Finn en tykk bomullstråd, en strimmel kjøkkenpapir og et gavebånd av plast.\n\n1. Farg vannet.\n2. Gjør trådene våte først. Da er det likt for alle.\n3. Heng hver tråd fra et fullt til et tomt glass. Enden i det tomme glasset må henge lavest.\n4. Gjett: Hvilket tomt glass får mest vann?\n5. Se etter en time og neste dag.", f: sugeprove(), bred: true },
    "Bomull og papir har mange bitte små rom inni seg. Vannet klatrer fra rom til rom. Plastbåndet er glatt og tett. Der kommer vannet ikke inn.",
    { f: plask2(), t: "Plaskomat nummer 2. Tråden suger vannet opp fra glasset og ned i jorda. Sakte, sakte." },
    "Det virker! Jorda er fuktig hele dagen, og gulvet er tørt. Plaskomat nummer 2 er mye bedre enn nummer 1.",
    { feil: "Mange tror at det sterkeste stoffet alltid er best.", rett: "Det kommer an på jobben. En hammer av ull er dum. En pute av stein er heller ikke god." },
    { gjor: "**Et forsøk som varer til juni.** Grav ned fire ting i jorda: et epleskrott, et blad, et stykke papir og et plastlokk. Grav ti centimeter ned, og sett en pinne ved siden av. Hva tror dere er borte når dere graver dem opp til sommeren? Skriv det ned nå." }
  ], oppg: [
    { grad: 1, sp: "Hvilke ting kan du se gjennom? Sett kryss under.", f: kort([[mat("glass"), "glass"], [mat("stein"), "stein"], [mat("tre"), "tre"], [ting("glasskule"), "glasskule"]], { rute: true, h: 260 }), svar: "Glasset og glasskula." },
    { grad: 2, sp: "Hva er tingen laget av? Tegn strek.", f: strek([[ting("spiker"), mat("metall")], [ting("viskelaer"), mat("gummi")], [ting("trepinne"), mat("tre")], ["🧦", mat("ull")]], [3, 0, 2, 1]), svar: "Spiker: metall. Viskelær: gummi. Trepinne: tre. Sokk: ull." },
    { grad: 3, sp: "Finn tre ting i rommet av tre ulike stoffer. Skriv tingen, stoffet og én egenskap.", linjer: 3, svar: "For eksempel: Vinduet er av glass og er gjennomsiktig. Nøkkelen er av metall og er hard. Genseren er av bomull og er myk." },
    { grad: 4, sp: "Leo vil lage en regnjakke av kjøkkenpapir. Hvilke to egenskaper gjør at det blir en dårlig jakke?", linjer: 2, svar: "Kjøkkenpapir suger vann, så det er ikke vanntett. Og det går lett i stykker når det blir vått." },
    { grad: 5, sp: "En støvel har flere deler. Hvilke egenskaper må sålen, skaftet og fôret ha? Hvorfor er ikke alt laget av det samme?", linjer: 3, svar: "Sålen må være sterk og ikke glatt. Skaftet må være vanntett og bøyelig. Fôret må være mykt og varmt. Ett stoff har ikke alle egenskapene." }
  ] },
  { navn: "Magnetjakten", ferd: [], km: "KM13809 KM13806", inn: [
    "KLIRR! Leo mistet boksen med spikre. Nå ligger de mellom steinene på grusen. Selma kryper på magen. En spiker i magen er farlig!",
    "Å plukke dem med fingrene tar hele dagen. «Vi har en **magnet**», sier Omar. Han holder den over grusen. Klikk! Klikk! Spikrene hopper opp og henger fast.",
    { f: magnetfang(), t: "Magneten drar på spikrene, men ikke på steinene." },
    "En magnet drar på ting av **jern**. Stål er laget av jern, så stål henger også fast. Vi sier at jern og stål er **magnetisk**.",
    { rad: [{ f: ting("spiker"), t: "Spiker av stål: ja" }, { f: ting("binders"), t: "Binders av stål: ja" }, { f: ting("kobbertrad"), t: "Tråd av kobber: nei" }, { f: ting("trepinne"), t: "Pinne av tre: nei" }] },
    { feil: "Mange tror at alt metall henger fast på en magnet.", rett: "Bare noen metaller gjør det. Jern og stål henger fast. Kobber, gull, sølv og aluminium gjør det ikke. Prøv med en bit aluminiumsfolie!" },
    { gjor: "**Magnetjakt.** Ta en kjøleskapsmagnet med deg rundt. Finn ti ting. Gjett først, og prøv så. Legg dem i to hauger.\n\nHold magneten unna telefoner, nettbrett og bankkort." },
    "### Gjennom vann og papir\nMagneten virker uten å røre tingen. Den kan dra gjennom papir, stoff, glass og vann. Men den må være nær. Er den langt unna, skjer det ingenting.",
    { gjor: "**Hent bindersen uten å bli våt.** Slipp en binders i et glass med vann. Hold magneten på utsiden av glasset. Dra den sakte oppover. Klarer du å få bindersen over kanten?", f: fig(280, 280, G(120, 262, 3, glasset(.8)) + N(ting("binders"), 144, 128, 44) + hestesko(214, 150, .9, -90) + pil(256, 220, 256, 90, "#d8432a", 7), "En magnet utenfor et vannglass drar en binders oppover") },
    { regel: "**Voksen med:** Små, sterke magneter og flate knappbatterier er livsfarlige å svelge. Har noen svelget en, ringer dere **113** med en gang.", navn: "Pass på" },
    "Til slutt teller Omar spikrene. Det var 40 i boksen. Magneten fant 38. Hvor er de to siste? Han fører magneten en gang til over grusen. Klikk, klikk!"
  ], oppg: [
    { grad: 1, sp: "Hva henger fast på en magnet? Sett kryss.", f: kort([[ting("spiker"), "spiker"], [ting("korkpropp"), "kork"], [ting("binders"), "binders"], [ting("badeand"), "badeand"]], { rute: true, h: 260 }), svar: "Spikeren og bindersen." },
    { grad: 1, sp: "Hva er tingen laget av når den henger fast på magneten? Sett ring rundt ett ord: jern · tre · plast", svar: "Jern." },
    { grad: 2, sp: "Skriv **ja** eller **nei**. Drar magneten på tingen?\n\na) en skrue av stål\n\nb) et glass\n\nc) en ring av gull\n\nd) en saks av stål", svar: "a) ja, b) nei, c) nei, d) ja" },
    { grad: 3, sp: "Test åtte ting med en magnet. Sett strek i riktig rute for hver ting.", f: telletabell([["🧲", "henger fast"], ["🚫", "henger ikke fast"]], ["Streker", "Tall"]), svar: "Tallene du fant. Til sammen skal det bli 8." },
    { grad: 4, sp: "På en gjenvinningsstasjon ligger blikkbokser av stål og bokser av aluminium i samme haug. Hvordan kan de skilles?", linjer: 2, svar: "Med en stor magnet. Den drar på boksene av stål. Boksene av aluminium blir liggende igjen." },
    { grad: 5, sp: "Hvor tykt papir kan magneten din dra gjennom? Lag et forsøk. Legg ett og ett ark mellom magneten og en binders. Skriv hva du fant, og hva som var likt hver gang.", linjer: 3, svar: "For eksempel: Magneten holdt gjennom 12 ark. Magneten, bindersen og arkene var de samme hver gang. Bare antallet ark var ulikt." }
  ] },
  { navn: "Blande og skille", ferd: ["nf2-blande"], km: "KM13809 KM13806", antall: 1, inn: [
    "Selma sukker i badekaret. «Dette er jo bare vann. Det smaker ikke sjø.» Leo henter salt. Nå skal Selma få sjø!",
    "Når du har to stoffer sammen, har du en **blanding**. Leo heller salt i vannet. Først ligger saltet på bunnen. Han rører og rører. Så er det borte!",
    { f: kort([[saltglass(0), "salt på bunnen"], [saltglass(1), "røre"], [saltglass(2), "borte?"]], { h: 260 }), t: "Hvor ble saltet av?" },
    "Saltet er der ennå. Smak på en liten dråpe på fingeren: Salt! Saltet har **løst seg**. Det har delt seg i så små biter at vi ikke kan se dem.",
    "Sand gjør ikke det. Samme hvor lenge du rører, legger sanden seg på bunnen. Sand løser seg ikke i vann.",
    { gjor: "**Hva løser seg?** Sett fram fem glass med lunkent vann. Ha en teskje i hvert: sukker, salt, sand, ris og kakao. Rør like mange ganger i alle. Hva ser du? Sett en strek under det som ble borte.\n\nSmak aldri på en blanding når du ikke vet hva som er i den." },
    { visste: "Lag en liten sjø: En liter vann og to strøkne spiseskjeer salt er omtrent like salt som vannet i havet. Du skal ikke drikke det. Saltvann gjør deg bare mer tørst." },
    "### Få det tilbake\nKan vi få saltet ut av vannet igjen? Ja! Hell litt saltvann på en tallerken, og sett den i vinduet. Vannet blir til usynlig damp og går opp i lufta. Vannet **fordamper**. Saltet blir liggende igjen.",
    { f: fordamp(), t: "Vannet blir borte litt etter litt. Saltet blir igjen som små, blanke korn." },
    "### Fire måter å skille på",
    { rad: [{ f: bilde("filtrering"), t: "**Filter:** Vannet går gjennom. Sanden blir igjen." }, { f: bilde("magnetskille"), t: "**Magnet:** Drar ut det som er av jern." }] },
    "En **sil** har hull. Små ting faller gjennom, og store blir liggende. Slik skiller vi ris og nøtter. Når vi skal ha saltet tilbake, lar vi vannet **fordampe**.",
    { eks: "Uff! I bøtta er det en rotete blanding av spikre, sand og salt. Hvordan får vi skilt alt?", los: ["Bruk **magneten** først. Den drar ut spikrene.", "Hell i **vann** og rør. Saltet løser seg, men ikke sanden.", "Hell alt gjennom et **filter**. Sanden blir igjen i filteret. Det salte vannet går gjennom.", "La vannet **fordampe**. Nå har vi saltet også."] },
    { gjor: "**Rens vannet.** Bland vann, jord og små blader i et glass. Det er skittent! Legg et kaffefilter i en trakt eller en kopp. Hell sakte gjennom. Vannet blir klarere, men **ikke drikk det**. Bittesmå bakterier går rett gjennom filteret." },
    { tenk: "Kan vi skille sukker fra vann med et filter?", svar: "Nei. Sukkeret har løst seg i vannet og går gjennom filteret sammen med det. Vi må la vannet fordampe." }
  ], oppg: [
    { grad: 1, sp: "Løser det seg i vann? Sett kryss.", f: jn([[(x, y) => [[-34, 0], [0, 0], [-17, -30]].map(([a, b]) => R(x + a, y + b, 32, 30, "#fff", 4, 2.4)).join(""), "sukker"], [ting("stein"), "stein"], ["🧂", "salt"]]), svar: "Sukker: ja. Stein: nei. Salt: ja." },
    { grad: 2, sp: "Hva bruker du for å skille? Tegn strek.", f: strek([["t@binders\nog ris", "t@magnet"], ["t@sand\nog vann", "t@filter"], ["t@salt\nog vann", "t@la det\nfordampe"], ["t@ris\nog nøtter", "t@sil"]], [1, 3, 0, 2], { h: 380 }), svar: "Binders og ris: magnet. Sand og vann: filter. Salt og vann: la det fordampe. Ris og nøtter: sil." },
    { grad: 3, sp: "Finn tre blandinger på kjøkkenet. Hva er de laget av?", linjer: 3, svar: "For eksempel: Pannekakerøre er egg, melk og mel. Saft er vann, bær og sukker. Müsli er korn, nøtter og rosiner." },
    { grad: 4, sp: "Mira har to glass med vann. I det ene er det salt. Hun vil finne ut hvilket uten å smake. Hva kan hun gjøre?", linjer: 2, svar: "Hun kan helle litt på to tallerkener og la vannet fordampe. Der det ligger noe hvitt igjen, var det salt." },
    { grad: 5, sp: "Noen har blandet sagflis av tre, sand og sukker. Hvordan kan du få alle tre hver for seg? Tegn eller skriv stegene.", f: felt(["1", "2", "3"], { h: 250 }), svar: "Hell i vann og rør. Sagflisen flyter og kan skummes av. Hell resten gjennom et filter, så blir sanden igjen. La vannet fordampe, så blir sukkeret igjen." }
  ] },
  { navn: "Den første frostnatta", ferd: [], km: "KM13809 KM13811", inn: [
    "En morgen er gresset hvitt og sprøtt. Barna løper til drivhuset. Å nei! Glasset i Plaskomaten er sprukket.",
    { f: frosten(), t: "Hvem ødela Plaskomat nummer 2?" },
    "Det var ikke et dyr. Det var vannet! Om natta var det kuldegrader. Da **fryser** vann og blir til is. Når isen blir varm igjen, **smelter** den og blir til vann.",
    "Vann fryser når det blir kaldere enn **0 grader**. Se etter 0 på termometeret. Der går grensen mellom vann og is.",
    { gjor: "**Hvorfor sprakk glasset?** Fyll et mykt plastbeger halvfullt med vann. Sett en strek der vannet står. Sett begeret i fryseren til neste dag. Hvor står isen?\n\n**Bruk aldri glass.** Det kan sprekke.", f: isglass(), bred: true },
    "Isen står over streken! Når vann fryser, trenger det **mer plass**. I glasset var det ikke plass nok. Da presset isen så hardt at glasset sprakk.",
    { visste: "Det samme skjer i fjellet. Regnvann renner inn i sprekker. Når det fryser, sprenger isen steinen i stykker. Slik blir store fjell litt mindre år for år." },
    "### Fram og tilbake\nNoen forandringer kan vi gjøre om igjen. Vann blir is, og is blir vann. Sjokolade smelter i lomma og stivner i kjøleskapet. Det er det samme stoffet hele tida.",
    "Andre forandringer går bare én vei. Steker du et egg, får du aldri rått egg igjen. Brenner du ved, får du aske. Da har det blitt noe **nytt**.",
    { f: bilde("faser"), t: "Det samme vannet kan være is, vann og damp." },
    { tenk: "Omar lar en ispinne ligge i sola. Den smelter i en kopp. Kan han få den tilbake?", svar: "Ja, han kan fryse saften igjen. Den får bare en annen form, som koppen." },
    { gjor: "**Isjakt.** Frys en liten leke i en boks med vann. Hvordan kan dere få den ut fortest? Prøv med lunkent vann, salt eller varme hender på hver sin isbit. Hvem vinner? **Voksen med** hvis dere bruker varmt vann." },
    { regel: "Vann fryser og is smelter ved **0 grader**. Is tar mer plass enn vannet den ble laget av." },
    "Omar tenker så det knaker. «Plaskomat nummer 3 må tåle frost», skriver han i loggboka. «Den kan ikke være av glass. Og kanskje den må sove om vinteren?»"
  ], oppg: [
    { grad: 1, sp: "Hva er fast, og hva er flytende? Skriv **F** for fast og **V** for flytende.", f: kort([["🧊"], ["🥛"], ["🍫"], ["🧃"]], { rute: true, navn: false, h: 210 }), svar: "Isbit: F. Melk: V. Sjokolade: F. Juice: V." },
    { grad: 1, sp: "Hvor mange grader er det når vann begynner å fryse? Skriv tallet.", svar: "0 grader." },
    { grad: 2, sp: "Smelter det eller fryser det? Skriv **smelter** eller **fryser**.\n\na) Snømannen står i sola.\n\nb) Vannet i dammen blir hardt.\n\nc) Smøret ligger i den varme panna.", svar: "a) smelter, b) fryser, c) smelter" },
    { grad: 3, sp: "Kan vi få det tilbake? Sett kryss.", f: jn([["🧊", "is som har smeltet"], ["🍳", "et stekt egg"], ["🍫", "sjokolade som har smeltet"], ["🔥", "ved som har brent"]]), svar: "Is: ja. Stekt egg: nei. Sjokolade: ja. Ved: nei." },
    { grad: 4, sp: "Hvorfor skal du ikke legge en full glassflaske med saft i fryseren?", linjer: 2, svar: "Saften er mest vann. Når den fryser, trenger den mer plass. Da kan flaska sprekke." },
    { grad: 5, sp: "Leo sier: «Isbiten veier mer enn vannet, for den er større.» Hvordan kan dere finne ut om det stemmer?", linjer: 2, svar: "Vei begeret med vann før det settes i fryseren. Vei det igjen når vannet er blitt is. Da ser dere at det veier like mye. Det tar bare mer plass." }
  ] }
  ],
  sam: ["Stoffer har **egenskaper**. De kan være gjennomsiktige, vanntette, harde, myke, stive eller bøyelige.", "Velg stoff etter hva det skal brukes til.", "En magnet drar på jern og stål, men ikke på alle metaller.", "Salt og sukker **løser seg** i vann. Sand gjør ikke det.", "Vi kan skille med sil, filter, magnet eller ved å la vannet **fordampe**.", "Vann fryser og is smelter ved 0 grader. Is tar mer plass enn vann."] }
]; }];
