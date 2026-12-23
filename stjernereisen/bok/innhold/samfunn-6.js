/* Samfunnsfag 6: verden på kartet, middelalderen og møtene (kapittel 1 og 2). Kapittel 3 til 5 står i samfunn-6b.js.
   Klimatallene er gjennomsnitt for 1991–2020. Folketall er fra FN (World Population Prospects 2024 og World Urbanization Prospects 2025). */
{
const MB = "JFMAMJJASOND";
// Klimadiagram: søyler for nedbør (høyre akse) og linje for temperatur (venstre akse), likt det i oppgavene
const klima = (T0, P, o = {}) => {
  const b = 400, h = 250, x0 = 44, x1 = 352, y0 = 26, y1 = 218, w = (x1 - x0) / 12, pm = Math.max(...P) > 400 ? 1000 : Math.max(...P) > 200 ? 400 : 200, yt = t => y1 - (t + 30) / 70 * (y1 - y0), yp = p => y1 - p / pm * (y1 - y0); let u = "";
  for (let t = -30; t <= 40; t += 10) u += `<path d="M${x0} ${rd(yt(t))}H${x1}" stroke="var(--ink)" stroke-width="${t ? .8 : 1.8}" opacity="${t ? .22 : .7}"/>` + F.tx(x0 - 6, yt(t) + 4, tall(t), { s: 12, a: "end", v: 600, f: "rod" });
  for (let i = 0; i <= 4; i++) u += F.tx(x1 + 6, yp(pm * i / 4) + 4, tall(pm * i / 4), { s: 12, a: "start", v: 600, f: "bla" });
  u += P.map((p, i) => `<rect x="${rd(x0 + i * w + w * .16)}" y="${rd(yp(p))}" width="${rd(w * .68)}" height="${rd(Math.max(.6, y1 - yp(p)))}" fill="${FARGE.bla}" opacity=".8"/>`).join("");
  u += `<path d="M${T0.map((t, i) => rd(x0 + (i + .5) * w) + " " + rd(yt(t))).join("L")}" fill="none" stroke="${FARGE.rod}" stroke-width="3.5" stroke-linejoin="round"/>` + T0.map((t, i) => `<circle cx="${rd(x0 + (i + .5) * w)}" cy="${rd(yt(t))}" r="3.5" fill="${FARGE.rod}"/>`).join("");
  return F.svg(b, h, u + [...MB].map((m, i) => F.tx(x0 + (i + .5) * w, y1 + 18, m, { s: 13 })).join("") + F.tx(4, 13, "°C (linje)", { s: 13, a: "start", f: "rod" }) + F.tx(b - 4, 13, "mm (søyler)", { s: 13, a: "end", f: "bla" }), { alt: o.alt || "Klimadiagram", maks: o.maks || 400 });
};
const ROMA = [[7.9, 8.6, 11.2, 14.2, 18.7, 23.1, 26, 26.1, 21.9, 17.4, 12.4, 8.7], [65.6, 62.8, 58.6, 68.6, 56.9, 30.1, 19.8, 30.2, 64.9, 88.1, 108.2, 98.3]];
const LONDON = [[5.6, 5.8, 7.9, 10.5, 13.7, 16.8, 19, 18.7, 15.9, 12.3, 8.4, 5.9], [58.8, 45, 38.8, 42.3, 45.9, 47.3, 45.8, 52.8, 49.6, 65.1, 66.6, 57.1]];
const IRKUTSK = [[-17.6, -14.1, -5.5, 3.6, 10.4, 16.4, 19, 16.4, 9.5, 2, -7.6, -15.4], [14, 9, 12, 21, 36, 69, 107, 96, 53, 21, 20, 19]];
const MUMBAI = [[24.6, 25.3, 27.6, 28.8, 30.2, 29.3, 27.9, 27.8, 27.9, 29, 28, 25.8], [.2, .2, .1, .1, 7.3, 526.3, 919.9, 560.8, 383.5, 91.3, 11, 1.6]];
const KAUTOKEINO = [[-14.1, -13.7, -9.2, -3, 3.7, 9.9, 13.4, 11.1, 6, -1.2, -8.4, -11.8], [22.1, 19.4, 13.8, 17.5, 33.5, 58.5, 71.5, 64.8, 42.4, 31.3, 24.4, 25]];
// Verdenskart med klimasonene, og eventuelt steder oppå
const soner = (o = {}) => {
  const K = KARTET.kart.verden, y = b => kartPunkt("verden", b, 0)[1], bånd = [[90, 66.5, "bla"], [66.5, 40, "gronn"], [40, 23.5, "oransje"], [23.5, -23.5, "rod"], [-23.5, -40, "oransje"], [-40, -66.5, "gronn"], [-66.5, -90, "bla"]];
  const felt = bånd.map(([a, b, f], i) => { const y0 = i ? Math.max(0, y(a)) : 0, y1 = i === 6 ? K.h : Math.min(K.h, y(b)); return `<rect x="0" y="${rd(y0)}" width="${K.b}" height="${rd(y1 - y0)}" fill="${FARGE[f]}" opacity=".32"/>` + (i < 4 ? `<text x="16" y="${rd((y0 + y1) / 2 + 9)}" font-size="25" font-weight="800" fill="var(--ink)" paint-order="stroke" stroke="var(--kort)" stroke-width="6">${["polar", "temperert", "subtropisk", "tropisk"][i]}</text>` : ""); }).join("") + `<path d="M0 ${rd(y(0))}H${K.b}" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="11 9"/><text x="${K.b - 14}" y="${rd(y(0) - 8)}" text-anchor="end" font-size="23" font-weight="800" fill="var(--ink)" paint-order="stroke" stroke="var(--kort)" stroke-width="6">ekvator</text>`;
  const k = F.kart("verden", { d: -1, ...o }), i = k.indexOf('<circle'), sted = o.punkt && i > 0 ? k.slice(i) : "</svg>", foran = o.punkt && i > 0 ? k.slice(0, i) : k.replace("</svg>", "");
  return foran + felt + sted;
};
// Sola midt på dagen i mars og september: samme lysbunt, ulik flate
const solstraaler = () => {
  const cx = 300, cy = 128, R = 96, x = y => cx - Math.sqrt(R * R - (y - cy) ** 2), bunt = (a, b, f) => [a, (a + b) / 2, b].map(y => `<path d="M66 ${y}H${rd(x(y) - 3)}" stroke="${FARGE[f]}" stroke-width="4" stroke-linecap="round"/>`).join("") + `<path d="M${rd(x(a))} ${a}A${R} ${R} 0 0 0 ${rd(x(b))} ${b}" stroke="${FARGE[f]}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  return F.svg(430, 250, `<circle cx="28" cy="${cy}" r="26" fill="${FARGE.gul}" stroke="var(--ink)" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${FARGE.bla}" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M${cx - R} ${cy}H${cx + R}" stroke="var(--ink)" stroke-width="2" stroke-dasharray="7 6"/>` + bunt(cy - 10, cy + 10, "rod") + bunt(cy - 88, cy - 68, "lilla") + F.tx(cx + 8, cy - 8, "ekvator", { s: 16, f: "rod" }) + F.tx(cx + 6, 62, "langt mot nord", { s: 16, f: "lilla" }) + F.tx(28, cy + 48, "sola", { s: 15 }), { alt: "Solstråler treffer ekvator rett på og dekker en liten flate. Langt mot nord treffer de på skrå og dekker en større flate.", maks: 420 });
};
// Høydesoner i Andes: fjellside med felt
const andes = () => {
  const S = [[0, 900, "Varm sone", "bananer, kakao", "27 °C", "rod"], [900, 2000, "Mild sone", "kaffe, mais", "20 °C", "oransje"], [2000, 3500, "Kjølig sone", "hvete, poteter, Quito", "14 °C", "gronn"], [3500, 4700, "Kald sone", "poteter, quinoa, lamaer", "7 °C", "turkis"], [4700, 6000, "Snø og is", "ingen dyrker noe her", "under 0 °C", "bla"]], H = 300, y = m => 286 - m / 6000 * 270, x = m => 30 + m / 6000 * 200;
  return F.svg(560, H, S.map(([a, b, n, d, t, f]) => `<path d="M${rd(x(a))} ${rd(y(a))}L${rd(x(b))} ${rd(y(b))}H238V${rd(y(a))}z" fill="${FARGE[f]}" opacity=".55" stroke="var(--ink)" stroke-width="1.5"/>` + `<path d="M238 ${rd(y(a))}H555" stroke="var(--ink)" stroke-width=".8" opacity=".4"/>` + F.tx(250, (y(a) + y(b)) / 2 - 2, n, { s: 16, a: "start" }) + F.tx(250, (y(a) + y(b)) / 2 + 15, d, { s: 13.5, a: "start", v: 500 }) + F.tx(552, (y(a) + y(b)) / 2 + 5, t, { s: 15, a: "end", v: 600 }) + F.tx(x(a) - 6 < 60 ? 24 : x(a) - 6, y(a) + (a ? 4 : 0), a ? tall(a) + " m" : "", { s: 13, a: "end", v: 600 })).join("") + F.tx(28, 298, "havet", { s: 13, a: "start", v: 600 }), { alt: "Høydesonene i Andes nær ekvator, fra varm sone ved havet til snø og is over 4 700 meter", maks: 540 });
};
const ORDLISTA = { klima: "Hvordan været pleier å være på et sted, målt over mange år." };
bok("samfunn-6", {
  navn: "Samfunnsfag 6", under: "Verden, middelalderen og veien til demokrati",
  fag: ["samfunn"], trinn: 6, sett: ["samfunn-7"], tegn: ["tro", "jord", "rom", "natur"],
  om: "Hvorfor er det frost i Kautokeino og badevær i Buenos Aires på samme dag? Hvordan havnet en Buddha-figur fra India i jorda i Sverige? Og hvorfor måtte halvparten av folket vente i 99 år på å få stemme?\n\nDenne boka tar deg med til Afrika, Asia og Amerika, langs Silkeveien og over Atlanterhavet, inn i en middelalderby og til Eidsvoll i 1814. Du lærer å lese kart, klimadiagrammer og gamle kilder, å gjøre dine egne undersøkelser og å sjekke om en nyhet er sann. Boka har fortellinger, forklaringer, oppgaver på fem nivåer, fasit og ordliste.",
  forside: () => F.kart("verden", { d: -1, farg: { NO: "rod", EG: "oransje", ML: "oransje", KE: "oransje", CN: "gul", IN: "gul", UZ: "gul", IQ: "gul", MX: "gronn", PE: "gronn", BR: "gronn", CA: "gronn" }, linje: [{ p: [[34.3, 108.9], [40, 94], [39.7, 67], [33.3, 44.4], [41, 29], [45.4, 12.3]], farge: "lilla", pil: false }, { p: [[37.2, -7], [28, -16], [24, -74]], farge: "rod" }, { p: [[38.7, -9.1], [15, -20], [-20, -15], [-35.5, 18], [-15, 42], [11.3, 75.8]], farge: "bla" }], maks: 900 }),
  ord: ORDLISTA
}, () => [

/* ==================== 1 VERDEN PÅ KARTET ==================== */
{
  navn: "Verden på kartet",
  f: soner({ punkt: [["Kautokeino", 69, 23, "ink"], ["Mumbai", 19.1, 72.9, "ink"], ["Quito", -.2, -78.5, "ink"], ["Buenos Aires", -34.6, -58.4, "ink"]] }),
  laer: ["Forklare forskjellen på vær og klima, og hvorfor jorda har klimasoner", "Lese klimadiagrammer og tematiske kart", "Finne land, byer, elver og fjell i Afrika, Asia, Nord-Amerika og Sør-Amerika", "Forklare hvordan naturen påvirker hvordan folk bor og lever, og hva mennesker selv kan endre", "Fortelle om folk og land uten å gjøre dem likere enn de er"],
  inn: [
    `Det er 15. januar, og klokka er tolv i Norge.

    I **Kautokeino** er Ánte ute i friminuttet. Gradestokken viser 14 minusgrader, og snøen knirker under støvlene. Sola har så vidt vist seg over åsen.

    I **Mumbai** i India er klokka halv fem om ettermiddagen. Meera spiller cricket i T-skjorte i en bakgate. Det er nesten 30 grader, og det har ikke regnet på over to måneder.

    I **Quito** i Ecuador er klokka seks om morgenen. Mateo tar på seg jakka før han går til skolebussen. Det er 9 grader nå, men det blir 20 til lunsj. Slik er det i juli også.

    I **Buenos Aires** i Argentina er klokka åtte. Valentina sover lenge, for hun har sommerferie. I dag skal familien bade.`,
    `Barna er funnet på, men klokkeslettene og temperaturene er slik de pleier å være. Fire barn på samme klode, på samme tid, og likevel er dagene deres helt ulike. Hvorfor er det slik? Og hva gjør det med måten folk bor, spiser og arbeider på? Det er spørsmålene i dette kapitlet.`,
    { snakk: "Hva ville du ha byttet med Ánte, Meera, Mateo eller Valentina, hvis dere kunne bytte én dag? Hva tror du de ville ha lurt mest på hos deg?" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Vær, klima og klimasoner", ferd: ["sf6-klimasoner"], km: "KM14688", inn: [
    `### Været i dag, klimaet hele livet
    **Vær** er det du ser ut av vinduet: regn nå, sol om en time. **Klima** er hvordan været *pleier* å være på et sted. For å finne klimaet måler folk temperatur og nedbør hver eneste dag i 30 år, og så regner de ut gjennomsnittet.

    Du kan tenke på det slik: Været bestemmer hvilken jakke du tar på deg i dag. Klimaet bestemmer hvilke jakker du har i skapet.

    Derfor kan ikke én kald sommerdag fortelle at klimaet er kaldt. Én dag er vær. Det er bare et lite frimerke i et svært album.`,
    `### Hvorfor er det varmest ved ekvator?
    **Ekvator** er en tenkt strek midt rundt jorda, like langt fra Nordpolen som fra Sørpolen. Der står sola høyt på himmelen midt på dagen hele året, og lyset treffer nesten rett ned. Lenger mot nord og sør kommer lyset mer på skrå. Da blir den samme mengden lys spredt over et større stykke av bakken, og hver flekk får mindre varme.`,
    { f: solstraaler(), t: "To like brede bunter med sollys. Hvilken bunt dekker det største stykket av jorda? Det stykket får minst varme på hver flekk." },
    `I mars og september, når dag og natt er like lange, må det samme sollyset dekke dobbelt så stor flate på 60 grader nord som ved ekvator. På 60 grader nord ligger Oslo og Bergen.`,
    { gjor: "Hold en lommelykt rett over et ark i et mørkt rom, og tegn rundt den lyse flekken. Hold så lykta like langt unna, men på skrå. Tegn rundt den nye flekken. Hvilken flekk er størst? Hvilken er lysest? Forklar for noen hva dette har å gjøre med Nordpolen.", navn: "Lag ditt eget ekvatorlys" },
    `### Fire klimasoner
    Fordi sola varmer så ulikt, deler vi jorda i belter som vi kaller **klimasoner**. På kartet i starten av kapitlet ser du at de samme beltene kommer to ganger: én gang nord for ekvator og én gang sør for ekvator.`,
    { tab: [["Sone", "Slik er klimaet", "Natur du kan finne", "Steder"], ["**Tropisk**", "Varmt hele året. Noen steder regner det nesten hver dag, andre steder er det regntid og tørketid.", "Regnskog, savanne", "Singapore, Nairobi, Mumbai"], ["**Subtropisk**", "Varme somre og milde vintre.", "Middelhavsskog, ørken", "Roma, Kairo, Cape Town"], ["**Temperert**", "Fire årstider. Kaldere vintre jo lenger fra havet du er.", "Løvskog, barskog, gressletter", "Oslo, London, Irkutsk"], ["**Polar**", "Kaldt hele året. Den varmeste måneden er under 10 grader.", "Tundra, is", "Longyearbyen, Antarktis"]], t: "De fire klimasonene. Finn hver av dem på kartet, både nord og sør for ekvator." },
    `Grensene på kartet er trukket med linjal. I virkeligheten går sonene gradvis over i hverandre, og både hav, vind og fjell flytter på dem.

    På halvkula sør for ekvator er årstidene motsatt av våre. Når det er vinter i Norge, er det sommer i Argentina, Sør-Afrika og Australia. Det er derfor Valentina har sommerferie i januar.`,
    { tenk: "Finn kloden eller et kart. Hvilken klimasone ligger Madagaskar i? Hva med Japan, Island og New Zealand?", svar: "Madagaskar: mest tropisk. Japan: subtropisk i sør og temperert i nord. Island: temperert, helt på grensen til polar. New Zealand: temperert (den nordligste delen er subtropisk)." },
    `### Et helt år i én figur
    Et **klimadiagram** viser temperaturen og nedbøren på et sted gjennom et gjennomsnittlig år. Bokstavene under er månedene, fra januar til desember. Den røde linja er temperaturen, og den leser du av til venstre. De blå søylene er nedbøren, altså regn og snø, og dem leser du av til høyre.`,
    { eks: "Slik leser du klimadiagrammet for **Roma**, hovedstaden i Italia.", f: klima(...ROMA, { alt: "Klimadiagram for Roma" }), los: ["Begynn med den røde linja. Den er lavest i januar, rundt 8 grader, og høyest i august, rundt 26 grader. Vinteren er altså mild, og sommeren er varm.", "Se på søylene. Den høyeste står over november, litt over 100 mm. Den laveste står over juli, rundt 20 mm.", "Sett de to sammen: Det er *varmt og tørt* om sommeren og *mildt og vått* om vinteren. Slik er klimaet rundt hele Middelhavet.", "Spør til slutt hva det betyr for folk. Når det er varmest, regner det minst. Da må bøndene samle vann om vinteren og vanne om sommeren."] },
    { visste: "Når vi sier at det har kommet 1 mm regn, betyr det at vannet ville ha stått 1 mm høyt hvis det ikke rant bort. Det er nøyaktig én liter på hver kvadratmeter. I Bergen kommer det rundt 2 500 mm i året. Det er 2 500 liter på et sted som er så stort som et lite bord!", navn: "Hva er en millimeter regn?" },
    `### Samme bredde, helt ulik vinter
    London i Storbritannia og Irkutsk i Russland ligger nesten like langt nord. Da burde de vel ha samme klima? Se på diagrammene.`,
    { rad: [{ f: klima(...LONDON, { alt: "Klimadiagram for London" }), t: "London, 52 grader nord" }, { f: klima(...IRKUTSK, { alt: "Klimadiagram for Irkutsk" }), t: "Irkutsk, 52 grader nord" }], t: "I juli er det 19 grader begge steder. Men se på januar!" },
    `Forklaringen er havet. Vann blir sakte varmt om sommeren og sakte kaldt om vinteren. Et sted ved kysten får derfor milde vintre og kjølige somre: **kystklima**. Irkutsk ligger midt inne i Asia, godt over 150 mil fra nærmeste hav. Der er det **innlandsklima**, med iskald vinter og varm sommer.

    Slik kan du forklare hvorfor et sted er varmere eller kaldere enn du skulle tro:
    - **Hav eller innland.** Havet jevner ut forskjellen mellom sommer og vinter.
    - **Høyde over havet.** Det blir omtrent 6 grader kaldere for hver 1 000 meter du går opp. Mateos by Quito ligger nesten på ekvator, men 2 850 meter over havet. Derfor er det rundt 14 grader hele året.
    - **Havstrømmer.** En **havstrøm** er havvann som beveger seg i en bestemt retning. En varm strøm fra Atlanterhavet følger kysten av Norge. Derfor er havnene i Nord-Norge isfrie om vinteren, enda de ligger lenger nord enn store deler av Sibir.`,
    { feil: "«Norge ligger så langt nord at vi har polarklima.»", rett: "Det meste av Norge har temperert klima, takket være det varme havvannet. Bare Svalbard, Jan Mayen og de høyeste fjellene er så kalde at vi regner dem som polare." },
    `### Klimaet merkes i hverdagen
    Folk er flinke til å tilpasse seg. Se på hus rundt om i verden, så ser du klimaet:`,
    { tab: [["Utfordringen", "Hva folk har funnet på", "Eksempel"], ["Mye snø", "Bratte tak, så snøen glir av", "Gamle gårdshus i Shirakawa i Japan"], ["Sterk sol", "Tykke, lyse vegger, små vinduer og hvile midt på dagen", "Landsbyer i Hellas og Marokko"], ["Flom i regntida", "Hus på høye påler, så vannet går under", "Landsbyer ved Tonlé Sap i Kambodsja"], ["Bakke som er frossen året rundt", "Hus på påler, så varmen fra huset ikke smelter bakken", "Longyearbyen på Svalbard"]], t: "Hus på påler finnes både der det er varmest og der det er kaldest, men av helt ulike grunner." },
    `Bakke som er frossen hele året, heter **permafrost**. Der vokser det **tundra**: mose, lav og lave busker, men ingen skog.

    Klimaet bestemmer også mye om maten. Ris trenger varme og mye vann, hvete tåler tørrere og kjøligere vær, og på tundraen har folk levd av reindrift, fangst og fiske.

    Men naturen bestemmer ikke alt. Mennesker leder vann til ørkenen, bygger drivhus på Island som varmes av jordas egen varme, og kjøler ned hus i Dubai. Naturen setter noen grenser. Hva folk får til innenfor dem, og hvem som har råd til det, avgjør mennesker.`,
    `### Når klimaet endrer seg
    I dag blir klimaet på jorda varmere, mest fordi mennesker brenner kull, olje og gass. Isbreer på land smelter, og vannet renner ut i havet. Da stiger havet, og flate øyer og lave kyster kan bli oversvømt. Noen steder må folk flytte. Andre steder blir tørken lengre, eller regnet kraftigere. De som merker det mest, er ofte de som har minst å bygge seg vern for.`,
    { regel: "**Vær** er i dag. **Klima** er gjennomsnittet over mange år. Klimaet på et sted kommer an på hvor langt det er fra ekvator, hvor nær havet det ligger, og hvor høyt det ligger. I klimadiagrammet leser du først linja og så søylene." }
  ], oppg: [
    { grad: 1, sp: "Vær eller klima?\n- a) Det regnet på 17. mai i fjor.\n- b) Somrene i Roma er varme og tørre.\n- c) I morgen blåser det opp til storm.\n- d) I Kautokeino er januar vanligvis den kaldeste måneden.", svar: "a) vær, b) klima, c) vær, d) klima" },
    { grad: 2, sp: "Se på klimadiagrammet for Roma. Hvilke tre måneder har minst nedbør? Hvilke tre har mest?", svar: "Minst: juni, juli og august. Mest: oktober, november og desember." },
    { grad: 3, sp: "Se på diagrammene for London og Irkutsk. a) Omtrent hvor stor er temperaturforskjellen mellom byene i januar? b) Hvilken by har mest regn i juli? c) Forklar med egne ord hvorfor vintrene er så ulike.", svar: "a) Rundt 23 grader (6 grader i London og −18 i Irkutsk). b) Irkutsk, med rundt 107 mm. c) London ligger ved havet, som varmer om vinteren. Irkutsk ligger langt inne i landet, der det ikke er noe hav som jevner ut." },
    { grad: 4, sp: "Nede ved kysten er det 28 grader. En landsby ligger 2 000 meter høyere oppe. Omtrent hvor varmt er det der?", svar: "Rundt 16 grader. Det blir omtrent 6 grader kaldere for hver 1 000 meter: 28 − 6 − 6 = 16." },
    { grad: 4, sp: "Her er tallene for et sted. Tegn et klimadiagram i ruteboka, og skriv hva slags klima det er.", f: F.tabell([["", "J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"], ["°C", "14", "16", "18", "22", "26", "28", "29", "29", "28", "25", "20", "16"], ["mm", "5", "4", "6", "1", "0", "0", "0", "0", "0", "1", "4", "3"]]), svar: "Varmt hele året, svært varm sommer og nesten ikke regn: ørkenklima. Tallene er fra Kairo i Egypt.", bred: true },
    { grad: 5, sp: "Hus på påler finnes både i Longyearbyen og ved sjøen Tonlé Sap i Kambodsja. Forklar hvorfor folk har valgt det samme, men av ulike grunner. Finn på et tredje sted i verden der det kunne være lurt, og begrunn det.", linjer: 5, svar: "For eksempel: I Longyearbyen skal ikke varmen fra huset smelte den frosne bakken, for da synker huset. I Kambodsja skal vannet kunne gå under huset i regntida. Et tredje sted kan være en lav øy eller en elvebredd der det ofte er flom." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "Afrika", ferd: ["sf6-afrika"], km: "KM14688", inn: [
    `På mange verdenskart ser Afrika ut til å være omtrent like stort som Grønland. I virkeligheten er Afrika 14 ganger så stort. Du kunne ha lagt hele Kina, hele USA og hele India inn i Afrika, og fortsatt hatt plass til overs. Skal du si noe om Afrika, bør du derfor begynne med å spørre: Hvor i Afrika?`,
    { f: F.kart("afrika", { d: -1, farg: { MA: "oransje", EG: "gul", NG: "gronn", ET: "rosa", KE: "rod", ZA: "lilla", MG: "turkis", CI: "brun", GH: "bla", CD: "graa" }, navn: ["MA", "EG", "NG", "ET", "KE", "ZA", "MG", "GH", "CD"], tekst: [["Middelhavet", 35.6, 18], ["Atlanterhavet", -8, -8], ["Det indiske hav", -14, 53]], maks: 520 }), t: "Ti av de 54 landene i Afrika har fått farge. Bruk Egypt, Nigeria, Kenya, Sør-Afrika og Madagaskar som holdepunkter når du skal finne de andre. Det brune landet er Elfenbenskysten." },
    `### Fra ørken til regnskog og tilbake
    Ekvator går tvers over Afrika. Det gjør kartet ganske lett å huske, for naturen kommer i belter som speiler seg. Midt på, rundt elva **Kongo**, ligger en av verdens største regnskoger. Går du nordover eller sørover derfra, blir det tørrere. Først kommer **savannen**, som er gress med spredte trær. Den har én regntid og én tørketid. Så kommer ørkenen: **Sahara** i nord, som er verdens største varme ørken, og **Namib** og **Kalahari** i sør. Aller lengst nord og aller lengst sør er det middelhavsklima, med vinmarker og appelsintrær.`,
    { f: F.kart("afrika", { d: -1, elver: ["Nilen", "Kongo", "Niger"], fjell: ["Atlas", "Den etiopiske høysletta"], tekst: [["SAHARA", 23, 10, "oransje", 15], ["savanne", 12, 12, "gronn", 13], ["regnskog", -1, 21, "gronn", 13], ["savanne", -12, 26, "gronn", 13], ["Kalahari", -24, 21, "oransje", 13]], punkt: [["Kairo", 30, 31.2, "rod"], ["Lagos", 6.5, 3.4, "rod", "v"], ["Nairobi", -1.3, 36.8, "rod"], ["Kilimanjaro", -3.1, 37.4, "bla"], ["Addis Abeba", 9, 38.7, "rod"], ["Johannesburg", -26.2, 28, "rod"]], linje: [{ p: [[0, -16], [0, 0], [0, 20], [0, 50]], farge: "rod", stiplet: true, pil: false }], maks: 520 }), t: "Den røde, stiplede linja er ekvator. Hvilken by ligger nærmest den? Hvilke byer ligger ved en stor elv?" },
    { tenk: "Følg Nilen på kartet fra Øst-Afrika til Middelhavet. Hvilken natur renner den gjennom på den siste halvdelen? Hvorfor kan det likevel bo folk der?", svar: "Den renner gjennom Sahara. Folk kan bo langs elva fordi den bringer vann fra områder lenger sør, der det regner mye." },
    `### Elva alle trenger
    **Nilen** er rundt 6 700 kilometer lang og blir vanligvis regnet som verdens lengste elv. Nesten hele Egypt er ørken, og derfor bor de aller fleste av landets mer enn 100 millioner innbyggere på en smal, grønn stripe langs elva. Slik henger natur og mennesker sammen mange steder i verden:`,
    { f: F.flyt(["Elva gir vann og god jord", "Folk kan dyrke mye mat", "Mange kan bo tett", "Byer vokser fram"], { d: -1 }) },
    `Men elva går gjennom mange land, og alle trenger vannet. I september 2025 åpnet Etiopia en svær demning i den største av elvene som blir til Nilen. Den gir strøm til et land der millioner av hus har manglet det. Lenger nede ved elva er Egypt og Sudan bekymret for å få mindre vann, særlig i tørre år. Hvem har rett til å bestemme over en elv som renner gjennom flere land? Det krangler landene om, og det finnes gode grunner på begge sider.`,
    `### Verdens yngste verdensdel
    I 2025 bodde det rundt 1,5 milliarder mennesker i Afrika. Halvparten av dem er under 20 år. I Norge er den midterste alderen rundt 40. Det betyr mange skolebarn, mange nye ideer og mange som snart skal ha jobb.

    Flere og flere bor i by. **Kairo** er en av de ti største byene i verden, og **Lagos** er en av dem som vokser raskest. Når folk flytter fra landet til byene, kaller vi det **urbanisering**. Her møter du to barn på en helt vanlig skoledag:`,
    { rad: [{ f: F.ark("**Zainab, 12 år, Lagos i Nigeria**\n\nHun står opp klokka fem for å rekke skolebussen før den verste trafikken. På skolen snakker hun engelsk, hjemme yoruba, og med vennene en blanding. Etter leksene ser hun film. Nigeria lager rundt tusen filmer i året, og filmbransjen har fått navnet *Nollywood*.", { farge: "bla" }) }, { f: F.ark("**Abel, 11 år, en landsby i Etiopia**\n\nHan bor 2 400 meter over havet, der lufta er kjølig om morgenen. Etter skolen hjelper han til med geitene og kaffebuskene. Til middag er det *injera*, en myk pannekake av kornet teff. Han lærer å skrive med over 200 tegn, i en egen skrift som har vært i bruk i over 1 600 år.", { farge: "gronn" }) }], t: "Zainab og Abel er tenkte barn, men dagene er satt sammen av det som er vanlig der de bor." },
    { visste: "I Etiopia har året 13 måneder! De tolv første har 30 dager hver, og den siste har fem eller seks. Kalenderen ligger dessuten sju til åtte år bak vår. Da vi skrev september 2026, feiret etiopierne nyttår og begynte på år 2019." },
    `### Fra kakaobønne til sjokolade
    Elfenbenskysten i Vest-Afrika dyrker nesten fire av ti kakaobønner i hele verden (2023/24). Kakaotrær trenger varme, regn og skygge, og alt det finnes i det tropiske beltet nær ekvator. Kakaobønner er et **råstoff**: noe som kommer fra naturen, og som brukes til å lage noe annet.

    De fleste bønnene sendes ut av landet før de blir sjokolade. Den som bare selger råstoffet, får en liten del av pengene. Mye mer tjenes av dem som lager sjokoladen, pakker den, reklamerer for den og selger den. Derfor bygger Elfenbenskysten og Ghana nå flere egne fabrikker.`,
    { eks: "Hvorfor er det så vanskelig å bli rik av å selge kakaobønner? Slik kan du forklare det i flere ledd.", navn: "Slik forklarer du en årsak", los: ["*Begynn med naturen:* Kakao kan bare dyrkes i varme, fuktige land nær ekvator.", "*Legg til det mennesker har gjort:* I kolonitiden bygde europeerne opp landbruket for å få råstoffer til egne fabrikker.", "*Si hva det fører til i dag:* Landet selger bønner billig og kjøper ferdige varer dyrt. Faller prisen på kakao, får hele landet mindre penger.", "*Avslutt med hva som kan endre det:* Egne fabrikker, bedre betaling til bøndene og flere ting å selge enn én vare."] },
    `### Da Europa delte opp Afrika
    Afrika har hatt store riker, handelsbyer og universiteter lenge før europeerne kom. Du kan lese om kong Mansa Musa og byen Timbuktu i neste kapittel. Så, i 1884 og 1885, møttes utsendinger fra 14 land i Berlin. Nesten alle landene var europeiske, og også unionen Sverige–Norge var med. De ble enige om regler for hvordan Afrika skulle deles. Ingen afrikanere var invitert.

    På få tiår var nesten hele verdensdelen gjort til **kolonier**, altså områder som blir styrt av et annet land. Folk mistet jorda si, måtte betale skatt til fremmede herrer og ble mange steder tvunget til å arbeide. De som gjorde motstand, ble møtt med våpen. Etiopia klarte å stå imot: I 1896 vant hæren deres over Italia ved byen Adwa.

    Etter 1950 ble land etter land selvstendige, noen etter forhandlinger og noen etter lange kriger. **Ghana** ble fritt i 1957. I 1960 ble hele 17 land i Afrika selvstendige på ett år.`,
    { tenk: "Se på grensene på kartet over Afrika. Noen er helt rette. Hvorfor er de det, tror du? Hvilke problemer kan det gi?", svar: "Mange grenser ble trukket på et kart av europeere, uten hensyn til folkene som bodde der. Ett folk kunne bli delt mellom flere land, og folk med ulike språk kunne havne i samme land." },
    `Sporene er lette å høre. I Senegal er fransk skolespråket, i Kenya engelsk og i Angola portugisisk. Men i Afrika snakker folk også rundt 2 000 egne språk, som swahili, hausa, amharisk og zulu. Mange barn kan tre eller fire språk før de er ti år.

    Afrika i dag har både rike og fattige, slik andre verdensdeler har. Noen land har hatt krig og dårlige styrer, andre har vokst raskt. Kenya var først i verden med å la nesten alle betale med mobiltelefonen, allerede fra 2007. Marokko har hurtigtog, i Rwanda er det en større del kvinner i parlamentet enn i noe annet land (2025), og Sør-Afrika har store bilfabrikker og er med på å bygge et av verdens største teleskoper.`,
    { feil: "«I Afrika spiser de …», «I Afrika er det …»", rett: "Afrika er 54 land. Det er like lite presist som å si «I Europa spiser de tacos på fredager». Si hvilket land, hvilken by eller hvilket område du mener: «I Etiopia spiser mange injera.»" },
    { gjor: "Velg ett land i Afrika. Finn hovedstaden, to språk, en matrett, noe landet selger til andre land, og en nyhet fra landet som *ikke* handler om krig eller nød. Hvor lett var det å finne den nyheten? Hva sier det om hva vi får høre her hjemme?", navn: "Ett land på alvor" }
  ], oppg: [
    { grad: 1, sp: "Hva heter det?\n- a) elva som renner gjennom Egypt\n- b) gress med spredte trær\n- c) den store ørkenen i nord\n- d) den store øya i øst", svar: "a) Nilen, b) savanne, c) Sahara, d) Madagaskar" },
    { grad: 2, sp: "Du reiser rett sørover fra Kairo til Johannesburg. Skriv naturtypene du passerer, i riktig rekkefølge.", svar: "Ørken (Sahara), savanne, regnskog (eller høyslette litt lenger øst), savanne, og så tørrere sletter i sør." },
    { grad: 3, sp: "Forklar hvorfor Etiopia og Egypt kan se ulikt på demningen i Nilen. Skriv ett argument for hvert land.", svar: "For eksempel: Etiopia trenger strøm til folk og fabrikker, og elva begynner hos dem. Egypt får nesten alt vannet sitt fra Nilen og er redd for at det blir for lite til maten de dyrker." },
    { grad: 4, sp: "Hvem tjener på sjokoladen din? Tegn en kjede fra kakaobonden til butikken der du bor. Skriv ved hvert ledd hva slags arbeid som blir gjort.", linjer: 5, svar: "For eksempel: bonde (dyrker og tørker bønner), oppkjøper, skip, fabrikk (brenner, maler og blander), reklame og pakking, butikk. Bonden får som regel bare en liten del av prisen." },
    { grad: 5, sp: "«Det er kolonitidens skyld at noen land i Afrika er fattige.» Skriv ett argument som støtter påstanden, og ett som viser at det finnes flere årsaker.", linjer: 6, svar: "For eksempel. Støtter: Koloniene ble bygd for å gi Europa råstoffer, og grensene ble trukket uten hensyn til folkene. Flere årsaker: Krig og dårlig styre etter at landene ble frie, tørke, gjeld og lave priser på råstoffer. Land med samme kolonimakt har også gått ulike veier." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Asia", ferd: ["sf6-asia"], km: "KM14688", inn: [
    `Tenk deg at hele verden var ei bygd med 100 mennesker. Da ville 59 av dem ha bodd i Asia, 19 i Afrika, 9 i Europa, 8 i Latin-Amerika og 5 i Canada og USA. Fra Oseania ville det bare så vidt ha blitt plass til én eneste, hvis vi regnet litt snilt.`,
    { f: F.kart("asia", { d: -1, farg: { IN: "gul", CN: "rod", ID: "turkis", JP: "rosa", SA: "oransje", MN: "brun", BD: "gronn", RU: "graa", TR: "lilla" }, navn: ["IN", "CN", "ID", "JP", "SA", "MN", "RU", "TR"], maks: 560 }), t: "Asia. Russland og Tyrkia ligger både i Europa og i Asia. Kjennetegn du kan bruke: India er en trekant som peker mot sør, Japan er en bue av øyer, og Den arabiske halvøya ligner en støvel." },
    `**India** og **Kina** har mer enn 1,4 milliarder innbyggere hver. I 2023 gikk India forbi Kina og ble landet med flest mennesker i verden. Men folk bor svært ulikt fordelt. Hvor mange det bor på hver kvadratkilometer, kaller vi **befolkningstetthet**. I Bangladesh bor det over 1 300 på en kvadratkilometer. I **Mongolia** bor det bare to.`,
    { tenk: "Norge har 5,6 millioner innbyggere, og India har rundt 1 450 millioner. Omtrent hvor mange ganger så mange er det?", svar: "Rundt 260 ganger så mange: 1 450 : 5,6 ≈ 259." },
    `### Fjellene som ble til da to land kolliderte
    Jordskorpa er delt i store plater som flytter seg noen få centimeter i året. For rundt 50 millioner år siden krasjet platen med India på inn i resten av Asia. Der de møttes, ble berget presset oppover, og slik ble **Himalaya** til. Platene skyver fortsatt på, så fjellene vokser litt hvert år. Høyest er **Mount Everest** med 8 849 meter, på grensen mellom Nepal og Kina. Det er mer enn tre ganger så høyt som Galdhøpiggen.`,
    { f: F.bilde("platerkollisjon", { anim: false }), t: "To plater med land på møtes. Ingen av dem vil synke, og derfor blir berget presset oppover til en fjellkjede." },
    `Snøen og isen i Himalaya smelter om våren og sommeren og fyller elver som **Ganges**, **Indus** og **Chang Jiang**. Hundrevis av millioner mennesker får vann til mat, drikke og byer fra dem. Der elvene når havet, legger de fra seg sand og jord. Slik blir det et flatt, fruktbart land som heter **delta**. Det meste av Bangladesh er et delta. Jorda er blant den beste i verden, men landet ligger så lavt at både elveflom og stormflo gjør stor skade.`,
    { f: F.kart("asia", { d: -1, elver: ["Ganges", "Indus", "Chang Jiang", "Huang He", "Mekong"], fjell: ["Himalaya", "Ural", "Kaukasus"], punkt: [["Everest", 28, 86.9, "bla", "v"], ["Mumbai", 19.1, 72.9, "rod", "v"], ["Dhaka", 23.8, 90.4, "rod"], ["Beijing", 39.9, 116.4, "rod", "v"], ["Tokyo", 35.7, 139.7, "rod", "v"], ["Jakarta", -6.2, 106.8, "rod", "v"]], tekst: [["Stillehavet", 25, 150], ["Gobi", 44.5, 104, "oransje"]], maks: 560 }), t: "Se hvor elvene begynner, og hvor de ender. Hva har de aller fleste til felles?" },
    `Isbreene blir mindre når klimaet blir varmere. De første årene gir det mer vann i elvene, men på lang sikt kan det bli for lite i den tørre tida av året.`,
    `### Monsunen: vinden som snur
    I Sør-Asia venter folk hvert år på regnet. Det kommer med **monsunen**, en vind som skifter retning med årstiden. Slik virker den:
    1. Om sommeren blir landet mye varmere enn havet. Varm luft stiger opp over landet.
    2. Fuktig luft fra havet strømmer inn for å fylle plassen.
    3. Lufta stiger, blir avkjølt, og det regner i flere måneder.
    4. Om vinteren er landet kaldere enn havet. Da snur vinden og blåser tørr luft ut fra land.`,
    { rad: [{ f: F.kart("asia", { d: -1, utsnitt: [2, 64, 32, 98], linje: [{ p: [[5, 66], [10, 69], [16, 72]], farge: "bla" }, { p: [[4, 75], [8.5, 79], [15, 86]], farge: "bla" }, { p: [[6, 88], [13, 90], [21, 89]], farge: "bla" }], tekst: [["varmt land", 23, 78, "rod", 15], ["fuktig luft", 5.5, 82, "bla", 15]], maks: 300 }), t: "**Sommer:** vinden kommer inn fra havet. Det regner." }, { f: F.kart("asia", { d: -1, utsnitt: [2, 64, 32, 98], linje: [{ p: [[21, 78], [16, 72], [9, 68]], farge: "oransje" }, { p: [[17, 80], [10, 78], [5, 75]], farge: "oransje" }, { p: [[23, 88], [15, 88], [7, 85]], farge: "oransje" }], tekst: [["kaldere land", 25, 78, "bla", 15], ["varmere hav", 4, 90, "rod", 15]], maks: 300 }), t: "**Vinter:** vinden blåser ut mot havet. Det er tørt." }] },
    { f: klima(...MUMBAI, { alt: "Klimadiagram for Mumbai" }), t: "Mumbai i India. Se godt på tallene til høyre: Her går de helt til 1 000 mm. I hvilken måned begynner regntida?" },
    `I Mumbai kommer nesten alt regnet på fire måneder. I juli alene kommer det mer enn det gjør i Oslo på et helt år. Bøndene planter ris i åkrer som skal stå under vann, og barna leker i sølepyttene. Kommer regnet for sent, blir avlingen dårlig. Kommer det for mye, blir det flom. Derfor er værmeldingen om monsunen en av årets viktigste nyheter i India.`,
    { gjor: "Fyll to like glass, ett med vann og ett med tørr jord eller sand. Sett dem i sola eller under en sterk lampe, og mål temperaturen etter en halvtime. Hvilket ble varmest? Sett dem så i skyggen. Hvilket blir fortest kaldt? Forklar hva dette har å gjøre med monsunen.", navn: "Land og hav i to glass" },
    `### Byer med flere folk enn hele Norden
    I 2025 regnet FN **Jakarta** i Indonesia som den største byen i verden, med nesten 42 millioner mennesker i byen og forstedene. Etterpå fulgte **Dhaka** i Bangladesh og **Tokyo** i Japan. I hele Norden bor det 28 millioner.

    Mange store byer ligger ved kysten eller ved en elvemunning. Der er det lett å frakte varer, og der er jorda god. Asia lager i dag flere varer enn noen annen verdensdel: biler, båter, klær, telefoner og solceller. Se etter på ting du har hjemme. Hvor er de laget?`,
    { f: F.soyler([["Jakarta", 42, "turkis"], ["Dhaka", 37, "gronn"], ["Tokyo", 33, "rosa"], ["Hele Norden", 28, "graa"]], { d: -1, over: true, steg: 10, enhet: "millioner" }), t: "Folketallet i verdens tre største byer sammenlignet med hele Norden, 2025." },
    `Men Asia er mye mer enn storbyer. I Mongolia flytter mange familier fortsatt med dyrene sine og bor i runde filttelt som kalles *ger*, gjerne med solceller på taket og mobil i lomma. Indonesia består av mer enn 17 000 øyer og har over 700 språk. I Nord-Sibir er bakken frossen hele året, og i De arabiske emirater er det bygd byer midt i ørkenen.`,
    { visste: "På de fleste skoler i Japan er det elevene selv som serverer skolematen og vasker klasserommet. De har på seg hvite frakker og luer når det er deres tur, og de spiser den samme varme maten som læreren.", navn: "Skoledagen i Japan" },
    `### Der mange religioner begynte
    Hinduismen og buddhismen oppsto i India. Jødedommen, kristendommen og islam oppsto i Midtøsten, helt vest i Asia. Alle fem har i dag tilhengere over hele verden, også i Norge. Midt i Asia møttes folk med ulik tro langs handelsveiene i mer enn tusen år. Det skal du lese mer om i kapittel 2.

    ### Koloniene som ble selvstendige
    Store deler av Asia var kolonier under land i Europa. **India** var styrt av Storbritannia i nesten 200 år. **Mahatma Gandhi** ledet mange av dem som krevde frihet. I 1930 gikk han og tusenvis av andre til havet for å lage sitt eget salt, for britene hadde bestemt at bare staten fikk selge det. Det var ulovlig, men de brukte ikke vold. I 1947 ble India fritt. Samtidig ble landet delt i India og Pakistan, og millioner av mennesker måtte flykte fra hjemmene sine.`,
    { regel: "Forklar gjerne et sted med tre spørsmål: **Hva gir naturen?** (elver, regn, jord, kyst) **Hva har folk gjort?** (demninger, rismarker, havner, fabrikker) **Hva har skjedd før?** (handel, kolonitid, kriger, selvstendighet) Da har du med mer enn bare naturen.", navn: "Tre spørsmål til et sted" }
  ], oppg: [
    { grad: 1, sp: "Skriv riktig ord: *monsun, delta, Himalaya, Chang Jiang*.\n- a) verdens høyeste fjellkjede\n- b) en stor elv i Kina\n- c) flatt land der en elv når havet\n- d) vind som snur med årstiden", svar: "a) Himalaya, b) Chang Jiang, c) delta, d) monsun" },
    { grad: 2, sp: "Se på klimadiagrammet for Mumbai. a) Hvilke fire måneder regner det mest? b) Er det størst forskjell på temperaturen eller på nedbøren gjennom året?", svar: "a) Juni, juli, august og september. b) Nedbøren. Temperaturen holder seg mellom 24 og 31 grader hele året." },
    { grad: 3, sp: "Forklar monsunen for en venn, med ordene *land*, *hav*, *varm luft* og *regn*. Tegn gjerne.", linjer: 4, svar: "For eksempel: Om sommeren blir landet varmere enn havet. Den varme lufta over landet stiger, og fuktig luft fra havet strømmer inn. Når den stiger og blir kald, blir det regn." },
    { grad: 4, sp: "Hvorfor bor det så mange i deltaene, selv om det er fare for flom der?", svar: "For eksempel: Jorda er svært god fordi elva legger fra seg næring, det er nok vann til ris, og det er lett å frakte varer på elva og havet. For mange er det også der familien, jobben og jorda er." },
    { grad: 5, sp: "Finn fem ting hjemme som er laget i Asia. Lag en tabell med ting, land og hva du tror er grunnen til at den ble laget akkurat der. Skriv til slutt hva som ville blitt annerledes for deg hvis varer ikke kunne sendes mellom land.", linjer: 6, svar: "For eksempel: telefon fra Kina eller Vietnam (store fabrikker og mange som kan faget), T-skjorte fra Bangladesh (lave lønninger, mange syfabrikker). Uten handel ville mange ting blitt dyrere, og noen ville du ikke fått tak i." }
  ] },
  /* ---------- 1D ---------- */
  { navn: "Nord- og Sør-Amerika", ferd: ["sf6-amerika"], km: "KM14688", inn: [
    `Hvis du kunne kjøre fra Nord-Canada til sørspissen av Chile, ville du ha reist gjennom alle klimasonene på jorda, og de fleste av dem to ganger. Turen er på over 1 300 mil i luftlinje. Vi tar den her, med seks stopp.`,
    { rad: [{ f: F.kart("nordamerika", { d: -1, farg: { CA: "rosa", US: "gul", MX: "gronn", PA: "rod" }, navn: ["CA", "US", "MX"], elver: ["Mississippi"], fjell: ["Rocky Mountains"], punkt: [["1", 63.7, -68.5, "lilla"], ["2", 41.6, -97, "lilla"], ["3", 19.4, -99.1, "lilla"]], maks: 330 }), t: "**1** Iqaluit, **2** prærien, **3** Mexico by" }, { f: F.kart("soramerika", { d: -1, farg: { BR: "gronn", PE: "rosa", CL: "lilla", AR: "bla", BO: "oransje", EC: "gul", CO: "turkis" }, navn: ["BR", "AR", "PE", "CO"], elver: ["Amazonas"], fjell: ["Andes"], punkt: [["4", 9.1, -79.7, "rod"], ["5", -16.5, -68.1, "rod"], ["6", -3.1, -60, "rod"]], maks: 300 }), t: "**4** Panamakanalen, **5** La Paz, **6** Manaus ved Amazonas" }], t: "Amerika er to verdensdeler. Mexico, landene sør til Panama og øyene i Karibia hører til Nord-Amerika. De små trekantene er fjellkjedene Rocky Mountains og Andes." },
    `### 1 Nord i isen
    I byen **Iqaluit** i Nord-Canada er det snø på bakken rundt åtte måneder i året. De fleste som bor her, er **inuitter**. Inuittene er **urfolk**, altså etterkommere av dem som bodde i området før andre kom og lagde statsgrensene. I 1999 fikk de sitt eget område i Canada, **Nunavut**, som er mer enn fem ganger så stort som Norge. Der er inuittisk skolespråk sammen med engelsk. Lenger sør, i Québec, snakker de fleste fransk.

    ### 2 Brødkorga
    Midt i Canada og USA ligger **prærien**, store og flate sletter som før var gress så langt øyet rakk. Jorda er dyp og god, og elva **Mississippi** og sideelvene hennes gir vann og transport. Her dyrkes det enorme mengder mais og hvete. Urfolk hadde jaktet bison her i tusenvis av år. På 1800-tallet ble folk som lakotaene presset vekk av nybyggere som ville ha jorda. Blant nybyggerne var det mange fra Norge. USA er delt i 50 **delstater**. En delstat er en del av landet som har egne lover om for eksempel skole og veier.`,
    { visste: "Mer enn 800 000 nordmenn flyttet til Amerika fra 1825 til rundt 1930. Fremdeles heter det steder som *Oslo* og *Trondhjem* i delstaten Minnesota." },
    `### 3 Byen på innsjøen
    **Mexico by** er en av de største byene i Amerika. Den er bygd oppå aztekernes hovedstad, som lå på en øy i en innsjø. Du får se den i kapittel 2. Fordi innsjøen er tørket ut, synker deler av byen mange centimeter hvert år! I Mexico snakker nesten alle spansk, men også over 60 urfolksspråk er i bruk. Avokado, sjokolade, tomat og chili har alle navn som kommer fra et av dem, *nahuatl*.

    ### 4 Snarveien
    Der Amerika er på det smaleste, ligger **Panamakanalen**. Den er rundt 80 kilometer lang og åpnet i 1914. Før det måtte et skip fra New York til San Francisco seile helt rundt Sør-Amerika.`,
    { f: F.kart("verden", { d: -1, utsnitt: [-62, -140, 58, -20], farg: { PA: "rod" }, linje: [{ p: [[40, -73], [20, -55], [-5, -33], [-35, -48], [-56, -64], [-52, -80], [-20, -80], [5, -92], [22, -115], [37, -124]], farge: "lilla" }, { p: [[40, -72], [28, -71], [19, -74.5], [9.3, -79.9], [6, -81], [14, -98], [24, -114], [36.5, -123]], farge: "rod" }], punkt: [["New York", 40.7, -74, "ink"], ["San Francisco", 37.8, -122.4, "ink", "h"]], tekst: [["rundt 22 500 km", -40, -98, "lilla", 15], ["rundt 9 500 km", 14, -120, "rod", 15]], maks: 380 }), t: "Den lilla ruta går rundt Kapp Horn, den røde gjennom Panamakanalen. Hvor mange kilometer sparer skipet?" },
    { tenk: "Regn ut hvor mye kortere ruta gjennom kanalen er. Hva tror du skjer med prisen på varer når skipene får så mye kortere vei?", svar: "22 500 − 9 500 = 13 000 km kortere. Det går fortere og trengs mindre drivstoff, og derfor kan varene bli billigere." },
    `I havet her inne ligger øyene i **Karibia**. Fra juni til november blir havet så varmt at stormer kan hente kraft fra det og vokse til **orkaner**. Derfor bygger folk hus som tåler vind, og myndighetene varsler flere dager før en orkan når land.

    ### 5 Byen i skyene
    **Andes** er verdens lengste fjellkjede på land, rundt 7 000 kilometer. Den går som en ryggrad langs hele vestkysten av Sør-Amerika. Nær ekvator avgjør høyden nesten alt om klimaet, og derfor dyrker folk ulike ting i ulike høyder:`,
    { f: andes(), t: "Høydesonene i Andes nær ekvator. Temperaturene er omtrentlige gjennomsnitt for hele året. Hvor mange grader kaldere blir det omtrent for hver 1 000 meter?" },
    `Poteten kommer herfra. For flere tusen år siden begynte folk i Andes å dyrke ville planter med små knoller, og i dag finnes det over 4 000 sorter. **La Paz** i Bolivia ligger rundt 3 600 meter over havet, høyere enn noe fjell i Norge. Byen er så bratt at de har bygd taubaner i stedet for T-bane. Mange her snakker *aymara* eller *quechua* hjemme og spansk på skolen.

    ### 6 Elva og skogen
    **Amazonas** frakter mer vann enn noen annen elv i verden. Rundt den ligger verdens største regnskog, som er delt mellom **Brasil** og åtte andre land og områder. Skogen er hjem for hundrevis av urfolk og for flere arter enn noe annet sted på land. Trærne lagrer også **karbon**. Når skogen brennes, slippes karbonet ut i lufta som CO₂ og gjør klimaet varmere.

    Likevel blir skog hogd hvert år. Det kalles **avskoging**. Noen rydder jord til beitemark for kyr og til å dyrke soya, andre selger tømmer eller leter etter gull. Her kan du høre fire stemmer:`,
    { f: F.chat([["João, bonde", "Jeg har tre barn og litt jord. Hvis jeg ikke rydder et stykke til, får vi ikke nok å leve av."], ["Txai, urfolksleder", "Skogen er ikke tom. Den er apoteket, matbutikken og hjemmet vårt."], ["Lívia, forsker", "Hogger vi for mye, kommer det mindre regn. Da taper bøndene også."], ["Marcos, politiker", "Folk her trenger jobber. Rike land hogde sine skoger for lenge siden og ble rike."]], { d: -1 }), t: "Personene er tenkte, men meningene finnes. Hvem er du mest enig med? Hva kunne ha hjulpet både bonden og skogen?" },
    `De siste tjue årene har hogsten i Brasil gått både opp og ned. Den faller når staten passer på loven, og når bøndene får hjelp til å dyrke mer på jorda de alt har. Det viser at det går an å gjøre noe med problemet.`,
    `### Hvorfor snakker de spansk og portugisisk?
    I Brasil snakker folk portugisisk, og i de fleste andre landene i Sør-Amerika spansk. Det er fordi **Portugal** og **Spania** erobret landene på 1500-tallet og styrte dem i 300 år. De fleste landene ble selvstendige mellom 1810 og 1825. Men det bodde folk her i minst 15 000 år før europeerne kom. **Mayaene** i Guatemala og Mexico, **mapuchene** i Chile og Argentina og **navajoene** i USA lever der den dag i dag, med egne språk, skoler og aviser.`,
    { feil: "«Jeg var i Amerika i sommer.»", rett: "Mange sier Amerika når de mener landet USA. Men folk i Brasil, Peru og Canada bor også i Amerika. Si USA når du mener USA." },
    { gjor: "Lag en stor plakat eller en lysbildeserie om reisen fra Iqaluit til Kapp Horn. Velg fem steder. Skriv for hvert sted: klimasone, hva du ser, hva du spiser, hvilket språk du hører, og ett spørsmål du ville ha stilt til et barn som bor der.", navn: "Reisebyrået" }
  ], oppg: [
    { grad: 1, sp: "Hvilken verdensdel ligger landet i, Nord-Amerika eller Sør-Amerika?\n- a) Mexico\n- b) Chile\n- c) Cuba\n- d) Colombia\n- e) Canada", svar: "Nord-Amerika: a), c) og e). Sør-Amerika: b) og d)." },
    { grad: 2, sp: "Bruk figuren av Andes. Hva dyrker folk a) 500 meter over havet, b) 1 500 meter over havet, c) 4 000 meter over havet?", svar: "a) bananer og kakao, b) kaffe og mais, c) poteter og quinoa (og de har lamaer)" },
    { grad: 3, sp: "Når elevene i Norge begynner på skolen i august, er det vinter i Buenos Aires. Forklar hvorfor.", svar: "Argentina ligger sør for ekvator. Når den nordlige halvkula heller mot sola og har sommer, heller den sørlige bort fra sola og har vinter." },
    { grad: 4, sp: "En kaffebonde bor 1 400 meter over havet. Når klimaet blir varmere, passer det ikke lenger å dyrke kaffe akkurat der. Hva kan bonden gjøre? Foreslå to løsninger, og skriv en ulempe ved hver.", linjer: 5, svar: "For eksempel: Flytte plantene høyere opp (men der blir det mindre jord, og kanskje må skog hogges). Dyrke noe annet som tåler varmen (men da må bonden lære noe nytt og finne nye kjøpere). Plante trær som gir skygge (men det tar tid)." },
    { grad: 5, sp: "Velg to av de fire stemmene om regnskogen. Skriv en samtale på minst seks replikker der de prøver å bli enige om noe.", linjer: 8, svar: "For eksempel kan bonden og forskeren bli enige om at staten betaler for at skogen får stå, og at bonden får lære å få større avlinger på jorda si." }
  ] }
  ],
  sam: [
    "**Vær** er det som skjer i dag. **Klima** er hvordan været pleier å være, målt over 30 år.",
    "Jorda har tropisk, subtropisk, temperert og polar sone. Det er varmest ved ekvator fordi sola treffer rettest på der.",
    "Hav gir milde vintre, innland gir store forskjeller, og høyde gir kulde: omtrent 6 grader for hver 1 000 meter.",
    "Et klimadiagram har temperaturen som linje og nedbøren som søyler. Et tematisk kart viser én ting, for eksempel klima, elver eller handelsveier.",
    "Afrika har 54 land og verdens yngste befolkning. Nesten hele verdensdelen var kolonier under Europa rundt 1900.",
    "Asia har nesten seks av ti mennesker på jorda. Elvene fra Himalaya og regnet fra monsunen gir mat til milliarder.",
    "Amerika er to verdensdeler, med Rocky Mountains, prærien, Panamakanalen, Andes og Amazonas. Urfolk har bodd der i minst 15 000 år.",
    "Naturen setter grenser, men mennesker, historie og penger bestemmer også hvordan folk lever."
  ]
},
]);
}
